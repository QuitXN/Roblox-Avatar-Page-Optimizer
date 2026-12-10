(() => {
  const API = 'https://avatar.roblox.com';
  const ITEM_ATTR = 'data-acsh-item';
  const nativeFetch = window.fetch;
  let currentIds = [];
  let ready = null;
  let annotateTimer = 0;

  function uniq(values) {
    const seen = new Set();
    return values.filter((value) => {
      if (!value || seen.has(value)) return false;
      seen.add(value);
      return true;
    });
  }

  function idsFromPayload(payload) {
    if (!payload) return [];
    if (Array.isArray(payload.assets)) {
      return uniq(payload.assets.map((item) => Number(item && item.id)).filter(Boolean));
    }
    if (Array.isArray(payload.assetIds)) {
      return uniq(payload.assetIds.map(Number).filter(Boolean));
    }
    return [];
  }

  function assetsFromData(data) {
    if (!data || !Array.isArray(data.assets)) return [];
    return uniq(data.assets.map((item) => Number(item && item.id)).filter(Boolean));
  }

  function reactItemsFrom(node) {
    let fiber = null;
    try {
      const key = Object.keys(node).find((name) => name.startsWith('__reactFiber'));
      fiber = key ? node[key] : null;
    } catch (e) {
      return null;
    }
    for (let depth = 0; fiber && depth < 12; depth += 1, fiber = fiber.return) {
      const props = fiber.memoizedProps;
      if (props && Array.isArray(props.items)) return props.items;
    }
    return null;
  }

  function assetData(item) {
    const type = item && (item.assetType || item.type || {});
    return {
      id: Number(item && item.id) || 0,
      type: typeof type === 'string' ? type : String((type && type.name) || ''),
      typeId: Number(typeof type === 'number' ? type : (type && type.id)) || 0
    };
  }

  function readCardItem(card) {
    const thumb = card.querySelector('.item-card-thumb');
    const thumbId = Number(thumb && thumb.getAttribute('data-thumbnail-target-id')) || 0;
    const link = card.querySelector('a.item-card-thumb-container');
    const name = String(
      (link && link.getAttribute('data-item-name')) ||
      (card.querySelector('.item-card-name') && (
        card.querySelector('.item-card-name').getAttribute('title') ||
        card.querySelector('.item-card-name').textContent
      )) ||
      ''
    ).trim();
    const items = reactItemsFrom(card);
    if (!items || !items.length) return null;
    const item =
      (thumbId && items.find((entry) => Number(entry.id) === thumbId)) ||
      (name && items.find((entry) => String(entry.name || '').trim() === name)) ||
      null;
    if (!item) return null;

    const isBundle = /^bundle$/i.test(String(item.itemType || ''));
    const assets = (Array.isArray(item.assets) ? item.assets : [])
      .map(assetData)
      .filter((entry) => entry.id > 0);
    const id = thumbId || Number(item.id) || (assets[0] && assets[0].id) || 0;
    if (!id) return null;
    return {
      id,
      kind: isBundle ? (assets.length ? 'assets' : 'bundle') : 'asset',
      name: String(item.name || name || ''),
      itemType: String(item.itemType || ''),
      bundleType: String(item.outfitType || item.bundleType || ''),
      assetIds: assets.map((entry) => entry.id),
      assets
    };
  }

  function annotateCards(root) {
    const cards = [];
    if (root && root.matches && root.matches('li.item-card')) cards.push(root);
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll('li.item-card').forEach((card) => cards.push(card));
    for (const card of cards) {
      try {
        const item = readCardItem(card);
        if (!item) {
          if (card.hasAttribute(ITEM_ATTR)) card.removeAttribute(ITEM_ATTR);
          continue;
        }
        const next = JSON.stringify(item);
        if (card.getAttribute(ITEM_ATTR) !== next) card.setAttribute(ITEM_ATTR, next);
      } catch (e) {
      }
    }
  }

  function scheduleAnnotate(root) {
    clearTimeout(annotateTimer);
    annotateTimer = setTimeout(() => annotateCards(root || document), 0);
  }

  function startAnnotating() {
    annotateCards(document);
    if (!document.body) return;
    new MutationObserver(() => scheduleAnnotate()).observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  async function refresh() {
    for (const route of ['/v2/avatar/avatar', '/v1/avatar']) {
      try {
        const res = await nativeFetch.call(window, API + route, { credentials: 'include' });
        if (!res.ok) continue;
        const data = await res.json();
        const ids = assetsFromData(data);
        if (ids.length) {
          currentIds = ids;
          return;
        }
      } catch (e) {
      }
    }
    currentIds = [];
  }

  function ensureReady() {
    if (!ready) ready = refresh().catch(() => { currentIds = []; });
    return ready;
  }

  function applyMerge(payload, incoming) {
    const added = incoming.filter((id) => !currentIds.includes(id));
    const removed = currentIds.filter((id) => !incoming.includes(id));
    if (!added.length || !removed.length) return null;

    const merged = uniq(currentIds.concat(added));
    if (Array.isArray(payload.assets)) {
      const known = new Map(payload.assets.map((item) => [Number(item && item.id), item]));
      payload.assets = merged.map((id) => known.get(id) || { id });
    } else {
      payload.assetIds = merged;
    }
    return merged;
  }

  window.fetch = async function (input, init) {
    let url = '';
    try {
      url = typeof input === 'string' ? input : (input && input.url) || '';
    } catch (e) {
      return nativeFetch.apply(this, arguments);
    }
    if (!url.includes('/avatar/set-wearing-assets')) {
      return nativeFetch.apply(this, arguments);
    }

    await ensureReady();
    let payload = null;
    let parsed = false;
    let nextInit = init;
    let submitted = null;
    try {
      if (init && typeof init.body === 'string') {
        payload = JSON.parse(init.body);
        parsed = true;
        const incoming = idsFromPayload(payload);
        if (incoming.length) {
          const merged = applyMerge(payload, incoming);
          submitted = merged || incoming;
          if (merged) nextInit = Object.assign({}, init, { body: JSON.stringify(payload) });
        } else {
          submitted = [];
        }
      }
    } catch (e) {
      parsed = false;
    }

    const res = nextInit === init
      ? await nativeFetch.apply(this, arguments)
      : await nativeFetch.call(this, input, nextInit);

    if (res && res.ok) {
      try {
        const copy = res.clone();
        const data = await copy.json();
        const returned = assetsFromData(data);
        if (returned.length) currentIds = returned;
        else if (parsed) currentIds = submitted;
      } catch (e) {
        if (parsed) currentIds = submitted;
      }
      window.postMessage({ source: 'acsh', ids: currentIds }, '*');
    }
    return res;
  };

  window.addEventListener('message', (event) => {
    if (event.source !== window || !event.data || event.data.source !== 'acsh') return;
    if (Array.isArray(event.data.ids)) currentIds = uniq(event.data.ids.map(Number).filter(Boolean));
  });

  ready = refresh().catch(() => { currentIds = []; });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startAnnotating, { once: true });
  } else {
    startAnnotating();
  }
})();
