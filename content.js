(() => {
  const PANEL_ID = 'acsh-panel';
  if (document.getElementById(PANEL_ID)) return;

  const I18N = {
    zh: {
      title: '叠加助手',
      badge: '已开启',
      placeholder: '粘贴缺失 ID，分号分隔\n例如：123456;234567',
      wear: '穿上这些饰品',
      busy: '正在处理…',
      processing: '正在处理上一条请求',
      reading: '正在读取当前形象…',
      switching: '正在切换 ID {id}…',
      overlaying: '正在叠加 {n} 个 ID…',
      wearing: '正在穿戴 ID {id}…',
      removing: '正在取消 ID {id}…',
      removed: '已取消穿戴，剩余 {total} 件',
      stacked: '已叠加，共 {total} 件',
      stackedInvalid: '已叠加，共 {total} 件；无效 ID：{ids}',
      noIds: '先粘贴缺失 ID，用分号分隔',
      notLogged: '未检测到登录，请先登录 Roblox',
      backgroundDown: '扩展后台未响应，请刷新页面后重试',
      failed: '操作失败，请重试',
      limit: '请检测是否达到上限',
      clothingLimit: '服装池已叠满',
      accessoryLimit: '饰品池已叠满',
      bothLimits: '服装池和饰品池均已叠满',
      readFailed: '读取当前形象失败，请刷新页面后重试',
      missingId: '缺少饰品 ID',
      unsupported: '该物品不支持叠加',
      notOwned: '未拥有该物品，无法穿戴',
      saveFailed: '保存失败，请检查物品是否已拥有或穿搭数量是否过多'
    },
    en: {
      title: 'Stack Helper',
      badge: 'On',
      placeholder: 'Paste missing IDs, separated by semicolons\ne.g. 123456;234567',
      wear: 'Wear these items',
      busy: 'Processing…',
      processing: 'Previous request is still running',
      reading: 'Reading current avatar…',
      switching: 'Switching ID {id}…',
      overlaying: 'Stacking {n} IDs…',
      wearing: 'Wearing ID {id}…',
      removing: 'Removing ID {id}…',
      removed: 'Removed. {total} items remain',
      stacked: 'Stacked. {total} items total',
      stackedInvalid: 'Stacked. {total} items total; invalid IDs: {ids}',
      noIds: 'Paste missing IDs first, separated by semicolons',
      notLogged: 'Not logged in to Roblox',
      backgroundDown: 'Extension background did not respond. Refresh the page and retry.',
      failed: 'Operation failed. Try again.',
      limit: 'Please check whether the limit is reached',
      clothingLimit: 'Clothing pool is full',
      accessoryLimit: 'Accessory pool is full',
      bothLimits: 'Both pools are full',
      readFailed: 'Could not read current avatar. Refresh and retry.',
      missingId: 'Missing item ID',
      unsupported: 'This item type does not support stacking',
      notOwned: 'You do not own this item',
      saveFailed: 'Save failed. Check ownership or the number of items.'
    }
  };

  function readLang() {
    try {
      return localStorage.getItem('acsh-lang') === 'en' ? 'en' : 'zh';
    } catch (e) {
      return 'zh';
    }
  }

  let lang = readLang();
  let panel = null;
  let busy = false;
  let suppressClickUntil = 0;
  let wornIds = new Set();
  let bundleStates = new Map();
  let support = new Map();
  let supportPending = new Set();
  let supportQueue = [];
  let supportActive = 0;
  let markTimer = null;
  let statusState = { key: '', params: null, text: '', kind: '' };

  function tr(key, params) {
    const template = (I18N[lang] && I18N[lang][key]) || key;
    return template.replace(/\{(\w+)\}/g, (match, name) => (
      params && params[name] != null ? String(params[name]) : match
    ));
  }

  function renderStatus() {
    const el = panel && panel.querySelector('#acsh-status');
    if (!el) return;
    el.textContent = statusState.text || tr(statusState.key, statusState.params);
    el.className = 'acsh-status' + (statusState.kind ? ' acsh-' + statusState.kind : '');
  }

  function setStatus(key, params, kind) {
    statusState = { key, params: params || null, text: '', kind: kind || '' };
    renderStatus();
  }

  function errorKey(message) {
    if (!message) return 'failed';
    if (/均已叠满|both pools/i.test(message)) return 'bothLimits';
    if (/服装池|clothing pool/i.test(message)) return 'clothingLimit';
    if (/饰品池|accessory pool/i.test(message)) return 'accessoryLimit';
    if (/上限|limit/i.test(message)) return 'limit';
    if (/不支持叠加|not support/i.test(message)) return 'unsupported';
    if (/未拥有|not owned|purchase|购买/i.test(message)) return 'notOwned';
    if (/保存失败|save failed/i.test(message)) return 'saveFailed';
    if (/未登录|not logged/i.test(message)) return 'notLogged';
    if (/读取当前形象|read current avatar/i.test(message)) return 'readFailed';
    if (/后台未响应|background did not respond/i.test(message)) return 'backgroundDown';
    if (/缺少|missing/i.test(message)) return 'missingId';
    return '';
  }

  function setStatusError(message, fallbackKey) {
    const key = errorKey(message);
    if (key) {
      setStatus(key, null, 'error');
    } else {
      statusState = { key: '', params: null, text: message || tr(fallbackKey, null), kind: 'error' };
      renderStatus();
    }
  }

  function applyLang() {
    if (!panel) return;
    const title = panel.querySelector('#acsh-title');
    const badge = panel.querySelector('#acsh-badge');
    const input = panel.querySelector('#acsh-ids');
    const btn = panel.querySelector('#acsh-wear');
    if (title) title.textContent = tr('title');
    if (badge) badge.textContent = tr('badge');
    if (input) input.placeholder = tr('placeholder');
    if (btn) btn.textContent = busy ? tr('busy') : tr('wear');
    panel.querySelectorAll('[data-lang]').forEach((el) => {
      el.classList.toggle('acsh-lang-active', el.getAttribute('data-lang') === lang);
    });
    renderStatus();
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'zh';
    try {
      localStorage.setItem('acsh-lang', lang);
    } catch (e) {
    }
    applyLang();
  }

  function setBusy(value) {
    busy = value;
    const btn = panel && panel.querySelector('#acsh-wear');
    if (!btn) return;
    btn.disabled = value;
    btn.textContent = value ? tr('busy') : tr('wear');
  }

  function parseIds(text) {
    const found = String(text || '').match(/\d{5,}/g) || [];
    return Array.from(new Set(found.map(Number)));
  }

  function requestSupport(info) {
    if (!info || support.has(info.id) || supportPending.has(info.id)) return;
    supportPending.add(info.id);
    supportQueue.push(info);
    pumpSupport();
  }

  function pumpSupport() {
    while (supportActive < 6 && supportQueue.length) {
      const info = supportQueue.shift();
      supportActive += 1;
      const payload = {
        type: 'classify',
        id: info.id,
        kind: info.kind || '',
        assetIds: info.assetIds || [],
        bundleType: info.bundleType || '',
        assets: info.assets || []
      };
      chrome.runtime.sendMessage(payload, (res) => {
        supportActive -= 1;
        supportPending.delete(info.id);
        if (!chrome.runtime.lastError && res && res.ok) {
          support.set(info.id, {
            allowed: Boolean(res.allowed),
            isBundle: Boolean(res.isBundle),
            bundleType: res.bundleType || ''
          });
          scheduleMarks();
        }
        pumpSupport();
      });
    }
  }

  function supportFor(info) {
    if (!info) return null;
    return support.get(info.id) || null;
  }

  function primeSupport() {
    if (!document.body) return;
    const infos = [];
    const seen = new Set();
    const push = (info) => {
      if (!info || seen.has(info.id)) return;
      seen.add(info.id);
      infos.push(info);
    };
    for (const link of document.querySelectorAll('a[href*="/catalog/"], a[href*="/bundles/"]')) {
      push(itemInfoFromNode(link));
    }
    for (const card of document.querySelectorAll('li')) {
      if (!card.querySelector('img')) continue;
      push(findItemInfo(card));
    }
    const shoes = infos.filter((info) => isKnownAllowed(info));
    const rest = infos.filter((info) => !isKnownAllowed(info));
    shoes.concat(rest).slice(0, 24).forEach(requestSupport);
  }

  function hideNativeMark(mark) {
    if (!mark || mark.classList.contains('acsh-check')) return;
    mark.setAttribute('data-acsh-hid', '1');
    mark.style.display = 'none';
  }

  function clearCardMark(card) {
    if (!card) return;
    const ownCheck = card.querySelector('.acsh-check');
    if (ownCheck) ownCheck.remove();
    card.classList.remove('acsh-worn', 'acsh-unworn');
    card.removeAttribute('data-acsh-card');
    card.querySelectorAll('[data-acsh-hid]').forEach((mark) => {
      mark.style.display = '';
      mark.removeAttribute('data-acsh-hid');
    });
  }

  function markCard(card, isWorn) {
    if (!card) return;
    if (!card.hasAttribute('data-acsh-card')) {
      card.setAttribute('data-acsh-card', '');
      if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
    }
    const ownCheck = card.querySelector('.acsh-check');
    card.classList.toggle('acsh-worn', isWorn);
    card.classList.toggle('acsh-unworn', !isWorn);
    if (isWorn) {
      if (!ownCheck) {
        const mark = document.createElement('span');
        mark.className = 'acsh-check';
        mark.textContent = '✓';
        mark.setAttribute('aria-label', '已穿戴');
        card.appendChild(mark);
      }
      card.querySelectorAll('[aria-label*="Wearing" i], [aria-label*="已穿戴" i], .item-card-equipped, [class*="equipped-icon" i]').forEach(hideNativeMark);
    } else {
      if (ownCheck) ownCheck.remove();
      card.querySelectorAll('[aria-label*="Wearing" i], [aria-label*="已穿戴" i], .item-card-equipped, [class*="equipped-icon" i]').forEach(hideNativeMark);
    }
  }

  function nativeCheckWorn(card) {
    const status = card.querySelector('[data-item-status]');
    if (status && /^(?:equipped|wearing|true|已穿戴)$/i.test(String(status.getAttribute('data-item-status') || '').trim())) {
      return true;
    }
    const marks = card.querySelectorAll(
      '[aria-label*="Wearing" i], [aria-label*="已穿戴" i], [class*="check" i]'
    );
    for (const mark of marks) {
      if (mark.classList.contains('acsh-check')) continue;
      const style = getComputedStyle(mark);
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
      if (mark.getClientRects().length) return true;
    }
    return false;
  }

  function syncMarks(ids) {
    wornIds = new Set((ids || []).map(Number).filter(Boolean));
    if (!document.body) return;
    for (const link of document.querySelectorAll('a[href*="/catalog/"], a[href*="/bundles/"]')) {
      const info = itemInfoFromNode(link);
      if (!info) continue;
      const possible = supportFor(info);
      if (!possible) {
        requestSupport(info);
        continue;
      }
      if (!possible.allowed) continue;
      const card = link.closest('li') || link;
      if (!card) continue;
      const isBundle = isBundleLike(info);
      const isWorn = isBundle
        ? (bundleStates.has(info.id) ? bundleStates.get(info.id) : nativeCheckWorn(card))
        : (wornIds.has(info.id) || (wornIds.size === 0 && nativeCheckWorn(card)));
      markCard(card, isWorn);
    }
    for (const card of document.querySelectorAll('li')) {
      if (!card.querySelector('img')) continue;
      const info = findItemInfo(card);
      if (!info) continue;
      const possible = supportFor(info);
      if (!possible && !isKnownAllowed(info)) {
        requestSupport(info);
        continue;
      }
      if (possible && !possible.allowed) continue;
      const isBundle = isBundleLike(info);
      const isWorn = bundleStates.has(info.id)
        ? bundleStates.get(info.id)
        : (isBundle ? nativeCheckWorn(card) : (wornIds.has(info.id) || nativeCheckWorn(card)));
      markCard(card, isWorn);
    }
    for (const card of document.querySelectorAll('[data-acsh-card]')) {
      const info = findItemInfo(card);
      const possible = info ? supportFor(info) : null;
      if (!info || (!possible && !isKnownAllowed(info)) || (possible && !possible.allowed)) clearCardMark(card);
    }
  }

  function scheduleMarks() {
    clearTimeout(markTimer);
    markTimer = setTimeout(() => {
      syncMarks([...wornIds]);
      primeSupport();
    }, 120);
  }

  function refreshMarks() {
    chrome.runtime.sendMessage({ type: 'current' }, (res) => {
      if (chrome.runtime.lastError) return;
      if (res && res.ok && Array.isArray(res.ids)) syncMarks(res.ids);
    });
  }

  function redrawAvatar() {
    const button = Array.from(document.querySelectorAll('button')).find(
      (item) => (item.textContent || '').trim() === '重绘'
    );
    if (button && !button.disabled) button.click();
  }

  function getPageCsrf() {
    const meta = document.querySelector('meta[name="csrf-token"]');
    return (meta && (meta.getAttribute('data-token') || meta.getAttribute('content'))) || '';
  }

  function sendWear(ids, statusKey, statusParams, action, kind, info) {
    if (busy) {
      setStatus('processing', null, 'info');
      return;
    }
    setBusy(true);
    setStatus(statusKey || 'reading', statusParams, 'info');
    const type = action === 'toggle' ? 'toggle' : 'wear';
    const csrfToken = getPageCsrf();
    const payload = type === 'toggle'
      ? {
        type,
        id: ids[0],
        kind: kind || '',
        csrfToken,
        assetIds: (info && info.assetIds) || [],
        bundleType: (info && info.bundleType) || '',
        assets: (info && info.assets) || []
      }
      : { type, ids, csrfToken };
    chrome.runtime.sendMessage(payload, (res) => {
      setBusy(false);
      if (chrome.runtime.lastError) {
        setStatus('backgroundDown', null, 'error');
        return;
      }
      if (!res || !res.ok) {
        setStatusError(res && res.error, 'failed');
        return;
      }
      window.postMessage({ source: 'acsh', ids: res.ids || [] }, '*');
      if (action === 'toggle' && res.isBundle && res.assetId) {
        bundleStates.set(Number(res.assetId), !res.removed);
      }
      syncMarks(res.ids || []);
      setTimeout(redrawAvatar, 250);
      if (res.removed) {
        setStatus('removed', { total: res.total }, 'ok');
        return;
      }
      const invalid = res.invalid || [];
      if (invalid.length) {
        setStatus('stackedInvalid', { total: res.total, ids: invalid.join(';') }, 'warn');
      } else {
        setStatus('stacked', { total: res.total }, 'ok');
      }
    });
  }

  function normalizeText(element) {
    const main = element ? (element.innerText || element.textContent || '') : '';
    const label = element ? (element.getAttribute('aria-label') || element.title || '') : '';
    return (main + ' ' + label).replace(/\s+/g, ' ').trim();
  }

  function readAnnotatedCard(node) {
    if (!node || !node.closest) return null;
    const card = node.closest('li[data-acsh-item]');
    if (!card) return null;
    try {
      const data = JSON.parse(card.getAttribute('data-acsh-item'));
      const id = Number(data && data.id);
      if (!id) return null;
      const assets = (Array.isArray(data.assets) ? data.assets : [])
        .map((item) => ({
          id: Number(item && item.id) || 0,
          type: String((item && item.type) || ''),
          typeId: Number(item && item.typeId) || 0
        }))
        .filter((item) => item.id > 0);
      return {
        id,
        kind: data.kind === 'assets' ? 'assets' : (data.kind === 'bundle' ? 'bundle' : 'asset'),
        name: String(data.name || ''),
        itemType: String(data.itemType || ''),
        bundleType: String(data.bundleType || ''),
        assetIds: assets.map((item) => item.id),
        assets
      };
    } catch (e) {
      return null;
    }
  }

  function itemInfoFromNode(node) {
    if (!node) return null;
    const annotated = readAnnotatedCard(node);
    if (annotated) return annotated;
    for (const name of ['data-bundle-id', 'data-bundleid', 'data-bundle']) {
      const value = node.getAttribute && node.getAttribute(name);
      if (value && /^\d+$/.test(value)) return { id: Number(value), kind: 'bundle' };
    }
    for (const name of ['data-asset-id', 'data-assetid', 'data-asset']) {
      const value = node.getAttribute && node.getAttribute(name);
      if (value && /^\d+$/.test(value)) return { id: Number(value), kind: 'asset' };
    }
    for (const name of ['data-item-id', 'data-itemid', 'data-catalog-id', 'data-catalog-item-id']) {
      const value = node.getAttribute && node.getAttribute(name);
      if (value && /^\d+$/.test(value)) return { id: Number(value), kind: '' };
    }

    const href = (node.getAttribute && node.getAttribute('href')) || '';
    let match = href.match(/\/bundles\/(\d+)/i);
    if (match) return { id: Number(match[1]), kind: 'bundle' };
    match = href.match(/\/catalog\/(\d+)/i);
    if (match) return { id: Number(match[1]), kind: '' };
    match = href.match(/[?&](?:bundleId|bundle_id)=(\d+)/i);
    if (match) return { id: Number(match[1]), kind: 'bundle' };
    match = href.match(/[?&](?:assetId|itemId)=(\d+)/i);
    if (match) return { id: Number(match[1]), kind: '' };

    const link = node.querySelector && node.querySelector('a[href*="/catalog/"], a[href*="/bundles/"]');
    if (link) {
      const info = itemInfoFromNode(link);
      if (info) return info;
    }

    const image = node.querySelector && node.querySelector(
      'img[src*="assetId="], img[src*="bundleId="], img[src*="asset-thumbnail"], img[src*="bundle-thumbnail"]'
    );
    const src = image ? image.getAttribute('src') || '' : '';
    match = src.match(/[?&](?:bundleId|bundle_id)=(\d+)/i) || src.match(/\/bundles\/(\d+)/i);
    if (match) return { id: Number(match[1]), kind: 'bundle' };
    match = src.match(/[?&](?:assetId|asset_id)=(\d+)/i) || src.match(/\/catalog\/(\d+)/i);
    if (match) return { id: Number(match[1]), kind: 'asset' };
    return null;
  }

  function findItemInfo(element) {
    if (!element) return null;
    const anchor = element.closest('a[href*="/catalog/"], a[href*="/bundles/"]');
    if (anchor) {
      const info = itemInfoFromNode(anchor);
      if (info) return info;
    }
    for (let node = element, depth = 0; node && node !== document.body && depth < 10; node = node.parentElement, depth += 1) {
      const info = itemInfoFromNode(node);
      if (!info) continue;
      const card = node.closest('li');
      if (card && card.querySelector('img')) return info;
      if (node.hasAttribute('data-asset-id') || node.hasAttribute('data-bundle-id')) return info;
    }
    return null;
  }

  function findAssetId(element) {
    const info = findItemInfo(element);
    return info ? info.id : null;
  }

  function isWearText(text) {
    if (/remove|脱下|卸下|wearing|已穿戴/i.test(text)) return false;
    return /\b(?:wear(?:\s+it)?|put on|equip)\b|穿上|穿戴|佩戴/i.test(text);
  }

  function isKnownAllowed(info) {
    return Boolean(info && info.kind === 'assets' && /^shoes$/i.test(info.bundleType || ''));
  }

  function isBundleLike(info) {
    return Boolean(info && (info.kind === 'bundle' || info.kind === 'assets' || info.id < 100000));
  }

  function canHandle(info) {
    if (!info) return false;
    const possible = supportFor(info);
    if (!possible) {
      requestSupport(info);
      return isKnownAllowed(info);
    }
    return possible.allowed;
  }

  function handleWearEvent(event) {
    if (event.button !== 0 || event.defaultPrevented) return false;
    const target = event.target;
    if (!(target instanceof Element)) return false;
    if (panel && panel.contains(target)) return false;

    const anchor = target.closest('a[href*="/catalog/"], a[href*="/bundles/"]');
    const anchorInfo = anchor ? itemInfoFromNode(anchor) : null;
    if (anchorInfo && canHandle(anchorInfo)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      suppressClickUntil = Date.now() + 900;
      sendWear([anchorInfo.id], 'switching', { id: anchorInfo.id }, 'toggle', anchorInfo.kind, anchorInfo);
      return true;
    }

    const bundleInfo = findItemInfo(target);
    if (bundleInfo && isBundleLike(bundleInfo) && canHandle(bundleInfo)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const info = bundleInfo;
      const isAssets = info.kind === 'assets';
      suppressClickUntil = Date.now() + 900;
      sendWear(
        [info.id],
        isAssets ? 'wearing' : 'switching',
        { id: info.id },
        'toggle',
        info.kind,
        info
      );
      return true;
    }

    const cardInfo = findItemInfo(target);
    if (
      cardInfo &&
      canHandle(cardInfo) &&
      !target.closest('button, [role="button"], .item-card-menu')
    ) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      suppressClickUntil = Date.now() + 900;
      sendWear(
        [cardInfo.id],
        isBundleLike(cardInfo) ? 'switching' : 'wearing',
        { id: cardInfo.id },
        'toggle',
        cardInfo.kind,
        cardInfo
      );
      return true;
    }

    const button = target.closest('button, [role="button"], a, [class*="btn" i], [class*="wear" i]');
    if (!button || (panel && panel.contains(button))) return false;
    if (button.disabled || button.getAttribute('aria-disabled') === 'true') return false;
    if (!isWearText(normalizeText(button))) return false;

    const info = findItemInfo(button);
    if (!info || !canHandle(info)) return false;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    suppressClickUntil = Date.now() + 900;
    sendWear([info.id], 'wearing', { id: info.id }, 'toggle', info.kind);
    return true;
  }

  function isPanelEvent(event) {
    return Boolean(panel && event.target instanceof Element && panel.contains(event.target));
  }

  function onPointerDown(event) {
    if (isPanelEvent(event)) return;
    if (Date.now() < suppressClickUntil) return;
    handleWearEvent(event);
  }

  function onPointerOver(event) {
    if (isPanelEvent(event)) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href*="/catalog/"], a[href*="/bundles/"]');
    const info = anchor ? itemInfoFromNode(anchor) : findItemInfo(target);
    if (info) requestSupport(info);
  }

  function onClick(event) {
    if (isPanelEvent(event)) return;
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      return;
    }
    handleWearEvent(event);
  }

  function makePanel() {
    if (panel || !document.body) return;
    panel = document.createElement('div');
    panel.id = PANEL_ID;
    panel.innerHTML = `
      <div class="acsh-head" id="acsh-head">
        <span class="acsh-logo"></span>
        <div class="acsh-titlebox">
          <span class="acsh-title" id="acsh-title">${tr('title')}</span>
          <button class="acsh-lang" id="acsh-lang" type="button" title="切换中文 / English">
            <span data-lang="zh">简中</span><span class="acsh-lang-sep">|</span><span data-lang="en">EN</span>
          </button>
        </div>
        <span class="acsh-badge" id="acsh-badge">${tr('badge')}</span>
        <span class="acsh-user" id="acsh-user"></span>
        <button class="acsh-min" id="acsh-min" type="button" title="收起">–</button>
      </div>
      <div class="acsh-body" id="acsh-body">
        <textarea id="acsh-ids" spellcheck="false"></textarea>
        <button class="acsh-btn" id="acsh-wear" type="button">${tr('wear')}</button>
        <p class="acsh-status" id="acsh-status"></p>
      </div>`;
    document.body.appendChild(panel);

    const idsInput = panel.querySelector('#acsh-ids');
    const wearBtn = panel.querySelector('#acsh-wear');
    const userEl = panel.querySelector('#acsh-user');
    const bodyEl = panel.querySelector('#acsh-body');
    const minBtn = panel.querySelector('#acsh-min');
    const head = panel.querySelector('#acsh-head');
    const langBtn = panel.querySelector('#acsh-lang');
    applyLang();

    langBtn.addEventListener('click', (event) => {
      const item = event.target.closest('[data-lang]');
      setLang(item ? item.getAttribute('data-lang') : (lang === 'zh' ? 'en' : 'zh'));
    });

    wearBtn.addEventListener('click', () => {
      const ids = parseIds(idsInput.value);
      if (!ids.length) {
        setStatus('noIds', null, 'warn');
        idsInput.focus();
        return;
      }
      sendWear(ids, 'overlaying', { n: ids.length });
    });

    minBtn.addEventListener('click', () => {
      const hidden = bodyEl.classList.toggle('acsh-hidden');
      minBtn.textContent = hidden ? '+' : '–';
      minBtn.title = hidden ? '展开' : '收起';
    });

    let drag = null;
    head.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || event.target.closest('button')) return;
      const rect = panel.getBoundingClientRect();
      drag = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
      panel.style.left = rect.left + 'px';
      panel.style.top = rect.top + 'px';
      panel.style.right = 'auto';
      panel.classList.add('acsh-dragging');
      event.preventDefault();
    });
    window.addEventListener('pointermove', (event) => {
      if (!drag) return;
      const maxX = Math.max(8, window.innerWidth - panel.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - panel.offsetHeight - 8);
      const left = Math.min(maxX, Math.max(8, drag.left + event.clientX - drag.x));
      const top = Math.min(maxY, Math.max(8, drag.top + event.clientY - drag.y));
      panel.style.left = left + 'px';
      panel.style.top = top + 'px';
    });
    window.addEventListener('pointerup', () => {
      drag = null;
      panel && panel.classList.remove('acsh-dragging');
    });

    chrome.runtime.sendMessage({ type: 'status' }, (res) => {
      if (chrome.runtime.lastError) return;
      if (res && res.ok && res.user) {
        userEl.textContent = res.user.displayName || res.user.name;
      } else if (res && res.error) {
        setStatusError(res.error, 'failed');
      } else {
        setStatus('notLogged', null, 'warn');
      }
    });
    refreshMarks();
  }

  function startMarksObserver() {
    if (!document.body) return;
    new MutationObserver(scheduleMarks).observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('click', onClick, true);
  document.addEventListener('pointerover', onPointerOver, true);
  window.addEventListener('message', (event) => {
    if (event.source !== window || !event.data || event.data.source !== 'acsh') return;
    if (Array.isArray(event.data.ids)) syncMarks(event.data.ids);
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', makePanel, { once: true });
    document.addEventListener('DOMContentLoaded', startMarksObserver, { once: true });
  } else {
    makePanel();
    startMarksObserver();
  }
})();
