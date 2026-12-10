// ==UserScript==
// @name         Avatar Stack Helper · 叠加助手（油猴版）
// @namespace    https://www.roblox.com/
// @version      1.0
// @description  允许在 Roblox 虚拟形象页进行叠加服装和饰品；点击商品卡片可切换穿戴
// @match        https://www.roblox.com/my/avatar*
// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @connect      avatar.roblox.com
// @connect      users.roblox.com
// @connect      auth.roblox.com
// @connect      economy.roblox.com
// @connect      catalog.roblox.com
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const AVATAR_API = 'https://avatar.roblox.com';
  const USERS_API = 'https://users.roblox.com';
  const AUTH_API = 'https://auth.roblox.com';
  const ECONOMY_API = 'https://economy.roblox.com';
  const CATALOG_API = 'https://catalog.roblox.com';
  const MAX_ACCESSORY_POOL = 10;
  const MAX_CLOTHING_POOL = 10;
  const LIMIT_MESSAGE = '请检测是否达到上限';
  const LIMIT_CLOTHING = '服装池已叠满';
  const LIMIT_ACCESSORY = '饰品池已叠满';
  const LIMIT_BOTH = '服装池和饰品池均已叠满';
  const PANEL_ID = 'acsh-panel';
  const ASSET_TYPE_BY_ID = {
    8: 'Hat',
    41: 'HairAccessory',
    42: 'FaceAccessory',
    43: 'NeckAccessory',
    44: 'ShoulderAccessory',
    45: 'FrontAccessory',
    46: 'BackAccessory',
    47: 'WaistAccessory',
    57: 'EarAccessory',
    58: 'EyeAccessory',
    64: 'TShirtAccessory',
    65: 'ShirtAccessory',
    66: 'PantsAccessory',
    67: 'JacketAccessory',
    68: 'SweaterAccessory',
    69: 'ShortsAccessory',
    70: 'LeftShoeAccessory',
    71: 'RightShoeAccessory',
    72: 'DressSkirtAccessory',
    76: 'EyebrowAccessory',
    77: 'EyelashAccessory'
  };
  const ACCESSORY_TYPES = new Set([
    'Hat', 'Hair', 'HairAccessory', 'FaceAccessory', 'NeckAccessory',
    'ShoulderAccessory', 'FrontAccessory', 'BackAccessory', 'WaistAccessory',
    'EyebrowAccessory', 'EyelashAccessory', 'EarAccessory', 'EyeAccessory'
  ]);
  const ACCESSORY_TYPE_IDS = new Set([
    8, 41, 42, 43, 44, 45, 46, 47, 57, 58, 76, 77
  ]);
  const CLOTHING_TYPES = new Set([
    'Hair', 'HairAccessory', 'TShirtAccessory', 'ShirtAccessory',
    'PantsAccessory', 'JacketAccessory', 'SweaterAccessory', 'ShortsAccessory',
    'LeftShoeAccessory', 'RightShoeAccessory', 'DressSkirtAccessory'
  ]);
  const CLOTHING_TYPE_IDS = new Set([
    41, 64, 65, 66, 67, 68, 69, 70, 71, 72
  ]);
  const ALLOWED_ASSET_TYPES = new Set([
    'Hat', 'Hair', 'HairAccessory', 'FaceAccessory', 'NeckAccessory',
    'ShoulderAccessory', 'FrontAccessory', 'BackAccessory', 'WaistAccessory',
    'EyebrowAccessory', 'EyelashAccessory', 'EarAccessory', 'EyeAccessory',
    'TShirtAccessory', 'ShirtAccessory', 'PantsAccessory', 'JacketAccessory',
    'SweaterAccessory', 'ShortsAccessory', 'LeftShoeAccessory', 'RightShoeAccessory',
    'DressSkirtAccessory'
  ]);
  const ALLOWED_ASSET_TYPE_IDS = new Set([
    8, 41, 42, 43, 44, 45, 46, 47, 57, 58,
    64, 65, 66, 67, 68, 69, 70, 71, 72, 76, 77
  ]);

  const I18N = {
    zh: {
      title: '叠加助手', badge: '已开启',
      placeholder: '粘贴缺失 ID，分号分隔\n例如：123456;234567',
      wear: '穿上这些饰品', busy: '正在处理…', processing: '正在处理上一条请求',
      reading: '正在读取当前形象…', switching: '正在切换 ID {id}…',
      overlaying: '正在叠加 {n} 个 ID…', wearing: '正在穿戴 ID {id}…',
      removed: '已取消穿戴，剩余 {total} 件', stacked: '已叠加，共 {total} 件',
      stackedInvalid: '已叠加，共 {total} 件；无效 ID：{ids}',
      noIds: '先粘贴缺失 ID，用分号分隔', notLogged: '未检测到登录，请先登录 Roblox',
      backgroundDown: '脚本未响应，请刷新页面后重试', failed: '操作失败，请重试',
      limit: '请检测是否达到上限', readFailed: '读取当前形象失败，请刷新页面后重试',
      clothingLimit: '服装池已叠满', accessoryLimit: '饰品池已叠满',
      bothLimits: '服装池和饰品池均已叠满',
      missingId: '缺少饰品 ID', unsupported: '该物品不支持叠加',
      notOwned: '未拥有该物品，无法穿戴',
      saveFailed: '保存失败，请检查物品是否已拥有或穿搭数量是否过多'
    },
    en: {
      title: 'Stack Helper', badge: 'On',
      placeholder: 'Paste missing IDs, separated by semicolons\ne.g. 123456;234567',
      wear: 'Wear these items', busy: 'Processing…', processing: 'Previous request is still running',
      reading: 'Reading current avatar…', switching: 'Switching ID {id}…',
      overlaying: 'Stacking {n} IDs…', wearing: 'Wearing ID {id}…',
      removed: 'Removed. {total} items remain', stacked: 'Stacked. {total} items total',
      stackedInvalid: 'Stacked. {total} items total; invalid IDs: {ids}',
      noIds: 'Paste missing IDs first, separated by semicolons', notLogged: 'Not logged in to Roblox',
      backgroundDown: 'Script did not respond. Refresh the page and retry.', failed: 'Operation failed. Try again.',
      limit: 'Please check whether the limit is reached', readFailed: 'Could not read current avatar. Refresh and retry.',
      clothingLimit: 'Clothing pool is full', accessoryLimit: 'Accessory pool is full',
      bothLimits: 'Both pools are full',
      missingId: 'Missing item ID', unsupported: 'This item type does not support stacking',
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
  let csrfToken = null;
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

  function headerValue(headers, name) {
    const match = String(headers || '').match(new RegExp('^' + name + ':\\s*(.+)$', 'im'));
    return match ? match[1].trim() : '';
  }

  async function fetchRequest(options) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(options.url, {
        method: options.method || 'GET',
        headers: options.headers || {},
        body: options.data,
        credentials: 'include',
        signal: controller.signal
      });
      const text = await res.text();
      let data = null;
      try {
        data = JSON.parse(text);
      } catch (e) {
        data = null;
      }
      const csrf = res.headers.get('x-csrf-token') || '';
      return {
        status: res.status,
        ok: res.ok,
        headers: csrf ? 'x-csrf-token: ' + csrf : '',
        data
      };
    } finally {
      clearTimeout(timer);
    }
  }

  function gmRequest(options) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: options.method || 'GET',
        url: options.url,
        headers: options.headers || {},
        data: options.data,
        anonymous: false,
        withCredentials: true,
        timeout: 15000,
        onload: (res) => {
          let data = null;
          try {
            data = JSON.parse(res.responseText || '');
          } catch (e) {
            data = null;
          }
          resolve({
            status: res.status,
            ok: res.status >= 200 && res.status < 300,
            headers: res.responseHeaders || '',
            data
          });
        },
        onerror: (err) => {
          const detail = (err && (err.error || err.statusText)) || '被拦截或无法连接';
          reject(new Error(detail));
        },
        ontimeout: () => reject(new Error('请求超时'))
      });
    });
  }

  async function request(options) {
    try {
      return await fetchRequest(options);
    } catch (fetchErr) {
      if (fetchErr && fetchErr.name === 'AbortError') {
        throw new Error('请求超时');
      }
      try {
        return await gmRequest(options);
      } catch (gmErr) {
        let host = options.url;
        try {
          host = new URL(options.url).hostname;
        } catch (e) {
        }
        throw new Error('网络请求失败 [' + host + ']：' + gmErr.message);
      }
    }
  }

  async function getCsrf() {
    if (csrfToken) return csrfToken;
    const meta = document.querySelector('meta[name="csrf-token"]');
    const metaToken = meta && meta.getAttribute('data-token');
    if (metaToken) {
      csrfToken = metaToken;
      return metaToken;
    }
    const res = await request({ method: 'POST', url: AUTH_API + '/v2/logout' });
    const token = headerValue(res.headers, 'x-csrf-token');
    if (!token) throw new Error('未登录 Roblox，请先登录');
    csrfToken = token;
    return token;
  }

  async function postJson(url, body) {
    const token = await getCsrf();
    const headers = {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': token
    };
    let res = await request({
      method: 'POST',
      url,
      headers,
      data: JSON.stringify(body)
    });
    if (res.status === 403) {
      const fresh = headerValue(res.headers, 'x-csrf-token');
      if (fresh) {
        csrfToken = fresh;
        headers['X-CSRF-TOKEN'] = fresh;
        res = await request({
          method: 'POST',
          url,
          headers,
          data: JSON.stringify(body)
        });
      }
    }
    return res;
  }

  function parseAssets(payload) {
    const list = payload && payload.assets;
    if (!Array.isArray(list)) return [];
    return list
      .map((item) => ({
        id: Number(item && item.id),
        type: (item && item.assetType && item.assetType.name) || '',
        typeId: Number(item && item.assetType && item.assetType.id) || 0
      }))
      .filter((item) => Number.isFinite(item.id) && item.id > 0);
  }

  async function getMe() {
    const res = await request({ url: USERS_API + '/v1/users/authenticated' });
    if (res.status === 401 || res.status === 403) {
      throw new Error('未登录 Roblox，请先登录');
    }
    if (!res.ok) {
      throw new Error('获取账号信息失败 (HTTP ' + res.status + ')');
    }
    return res.data;
  }

  async function fetchCurrentAssets() {
    for (const route of ['/v2/avatar/avatar', '/v1/avatar']) {
      try {
        const res = await request({ url: AVATAR_API + route });
        if (!res.ok) continue;
        const assets = parseAssets(res.data);
        if (assets.length) return assets;
      } catch (e) {
      }
    }
    const me = await getMe();
    const res = await request({ url: AVATAR_API + '/v1/users/' + me.id + '/currently-wearing' });
    if (res.ok) {
      const ids = (res.data && res.data.assetIds) || [];
      return ids
        .map((id) => ({ id: Number(id), type: '', typeId: 0 }))
        .filter((item) => Number.isFinite(item.id) && item.id > 0);
    }
    throw new Error('读取当前形象失败，请刷新页面后重试');
  }

  async function resolveAssetType(id) {
    try {
      const res = await request({ url: ECONOMY_API + '/v2/assets/' + id + '/details' });
      if (!res.ok) return { type: '', typeId: 0 };
      const typeId = Number(res.data && res.data.AssetTypeId) || 0;
      return { type: ASSET_TYPE_BY_ID[typeId] || '', typeId };
    } catch (e) {
      return { type: '', typeId: 0 };
    }
  }

  async function resolveAssetInfo(id) {
    try {
      const res = await request({ url: ECONOMY_API + '/v2/assets/' + id + '/details' });
      if (!res.ok) return null;
      const typeId = Number(res.data && res.data.AssetTypeId) || 0;
      return { id: Number(id), type: ASSET_TYPE_BY_ID[typeId] || '', typeId };
    } catch (e) {
      return null;
    }
  }

  async function resolveBundleInfo(id) {
    try {
      const res = await request({ url: CATALOG_API + '/v1/bundles/' + id + '/details' });
      if (!res.ok) return null;
      const items = ((res.data && res.data.items) || []).filter(
        (item) => item && Number(item.id) > 0 && (!item.type || /^asset$/i.test(item.type))
      );
      if (!items.length) return null;
      return {
        isBundle: true,
        bundleType: String((res.data && res.data.bundleType) || ''),
        ids: items.map((item) => Number(item.id)),
        items: items.map((item) => {
          const assetType = item.assetType;
          let type = '';
          let typeId = 0;
          if (typeof assetType === 'number') {
            typeId = assetType;
          } else if (assetType && typeof assetType === 'object') {
            typeId = Number(assetType.id) || 0;
            type = assetType.name || '';
          } else if (typeof assetType === 'string') {
            type = assetType;
          }
          return { id: Number(item.id), type, typeId };
        })
      };
    } catch (e) {
      return null;
    }
  }

  async function resolveItem(id, kind, extra) {
    const itemId = Number(id);
    if (!Number.isFinite(itemId) || itemId <= 0) throw new Error('缺少饰品 ID');
    if (kind === 'assets') {
      const rawAssets = (extra && (extra.assets || extra.assetIds)) || [];
      const assets = rawAssets
        .map((item) => {
          if (item && typeof item === 'object') {
            const type = item.assetType || item.type || {};
            return {
              id: Number(item.id),
              type: typeof type === 'string' ? type : (type.name || ''),
              typeId: Number(typeof type === 'number' ? type : type.id) || 0
            };
          }
          return { id: Number(item), type: '', typeId: 0 };
        })
        .filter((item) => Number.isFinite(item.id) && item.id > 0);
      if (!assets.length) throw new Error('无法读取物品');
      return {
        isBundle: true,
        bundleType: String((extra && (extra.bundleType || extra.outfitType)) || ''),
        ids: assets.map((item) => item.id),
        items: assets
      };
    }
    if (kind === 'bundle') {
      const bundle = await resolveBundleInfo(itemId);
      if (!bundle) throw new Error('无法读取套装');
      return bundle;
    }
    if (!kind && itemId < 100000) {
      const bundle = await resolveBundleInfo(itemId);
      if (bundle) return bundle;
    }
    const asset = await resolveAssetInfo(itemId);
    if (asset) return { isBundle: false, ids: [itemId], items: [asset] };
    const bundle = await resolveBundleInfo(itemId);
    if (bundle) return bundle;
    return { isBundle: false, ids: [itemId], items: [{ id: itemId, type: '', typeId: 0 }] };
  }

  function isAllowedItem(target) {
    if (target.isBundle) return /^shoes$/i.test(target.bundleType || '');
    return target.items.some(
      (item) => ALLOWED_ASSET_TYPES.has(item.type) || ALLOWED_ASSET_TYPE_IDS.has(item.typeId)
    );
  }

  function assertAllowed(target) {
    if (!isAllowedItem(target)) throw new Error('该物品不支持叠加');
  }

  function mergeAssets(current, ids) {
    const seen = new Set();
    const out = [];
    for (const item of current) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        out.push({ id: item.id, type: item.type, typeId: item.typeId || 0 });
      }
    }
    for (const id of ids) {
      if (!seen.has(id)) {
        seen.add(id);
        out.push({ id, type: '', typeId: 0 });
      }
    }
    return out;
  }

  function poolCounts(list) {
    let accessory = 0;
    let clothing = 0;
    for (const item of list) {
      const isHair = item.type === 'Hair' || item.type === 'HairAccessory' || item.typeId === 41;
      if (isHair) {
        accessory += 1;
        clothing += 1;
        continue;
      }
      if (ACCESSORY_TYPES.has(item.type) || ACCESSORY_TYPE_IDS.has(item.typeId)) {
        accessory += 1;
      } else if (CLOTHING_TYPES.has(item.type) || CLOTHING_TYPE_IDS.has(item.typeId)) {
        clothing += 1;
      }
    }
    return { accessory, clothing };
  }

  async function setWearingAssets(list) {
    let res = await postJson(AVATAR_API + '/v2/avatar/set-wearing-assets', {
      assets: list.map((item) => ({ id: item.id }))
    });
    if (res.status === 404 || res.status === 405 || res.status === 410) {
      res = await postJson(AVATAR_API + '/v1/avatar/set-wearing-assets', {
        assetIds: list.map((item) => item.id)
      });
    }
    return res;
  }

  async function commitAssets(list) {
    const res = await setWearingAssets(list);
    const detail =
      (res.data && res.data.errors && res.data.errors[0] &&
        (res.data.errors[0].userMessage || res.data.errors[0].message)) ||
      (res.data && res.data.message) ||
      '';
    if (!res.ok) {
      if (/limit|maximum|too many|上限|槽位|叠满/i.test(detail)) throw new Error(LIMIT_MESSAGE);
      if (/own|not owned|purchase|未拥有|购买/i.test(detail)) {
        throw new Error('未拥有该物品，无法穿戴');
      }
      if (res.status === 400) throw new Error('未拥有或无效物品，无法穿戴');
      throw new Error(detail || '保存失败，请检查物品是否已拥有或穿搭数量是否过多');
    }
    if (res.data && res.data.success === false) {
      if (/limit|maximum|too many|上限|槽位|叠满/i.test(detail)) throw new Error(LIMIT_MESSAGE);
      if (/own|not owned|purchase|未拥有|购买/i.test(detail)) {
        throw new Error('未拥有该物品，无法穿戴');
      }
      if (Array.isArray(res.data.invalidAssets) && res.data.invalidAssets.length) {
        throw new Error('未拥有该物品，无法穿戴');
      }
      throw new Error(detail || '保存失败，请检查物品是否已拥有或穿搭数量是否过多');
    }
    const invalid = ((res.data && res.data.invalidAssets) || [])
      .map((item) => (item && item.id) || item)
      .filter(Boolean);
    return {
      total: list.length,
      ids: list.map((item) => item.id),
      invalid
    };
  }

  async function addAssets(current, ids, knownItems) {
    const merged = mergeAssets(current, ids);
    const known = new Map(
      (knownItems || []).map((item) => [Number(item.id), item])
    );
    for (const item of merged) {
      const info = known.get(item.id);
      if (info && (!item.type && !item.typeId)) {
        item.type = info.type || '';
        item.typeId = info.typeId || 0;
      }
    }
    await Promise.all(
      merged
        .filter((item) => !item.type && !item.typeId)
        .map(async (item) => {
          const resolved = await resolveAssetType(item.id);
          item.type = resolved.type;
          item.typeId = resolved.typeId;
        })
    );
    const counts = poolCounts(merged);
    const overAccessory = counts.accessory > MAX_ACCESSORY_POOL;
    const overClothing = counts.clothing > MAX_CLOTHING_POOL;
    try {
      return await commitAssets(merged);
    } catch (e) {
      const message = (e && e.message) || '';
      if (/上限|limit|maximum|too many/i.test(message)) {
        if (overClothing && overAccessory) throw new Error(LIMIT_BOTH);
        if (overClothing) throw new Error(LIMIT_CLOTHING);
        if (overAccessory) throw new Error(LIMIT_ACCESSORY);
      }
      throw e;
    }
  }

  async function wear(ids) {
    await getMe();
    const targets = [];
    for (const id of ids) {
      const target = await resolveItem(id, '');
      assertAllowed(target);
      targets.push(target);
    }
    const targetIds = targets.flatMap((target) => target.ids);
    const targetItems = targets.flatMap((target) => target.items);
    const current = await fetchCurrentAssets();
    return addAssets(current, targetIds, targetItems);
  }

  async function toggle(id, kind, extra) {
    const target = await resolveItem(id, kind, extra);
    assertAllowed(target);
    const current = await fetchCurrentAssets();
    const targetIds = new Set(target.ids);
    if (current.some((item) => targetIds.has(item.id))) {
      const result = await commitAssets(current.filter((item) => !targetIds.has(item.id)));
      result.removed = true;
      result.assetId = Number(id);
      result.isBundle = Boolean(target.isBundle);
      return result;
    }
    const result = await addAssets(current, target.ids, target.items);
    result.removed = false;
    result.assetId = Number(id);
    result.isBundle = Boolean(target.isBundle);
    return result;
  }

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
    if (/未响应|did not respond/i.test(message)) return 'backgroundDown';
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
    while (supportActive < 4 && supportQueue.length) {
      const info = supportQueue.shift();
      supportActive += 1;
      resolveItem(info.id, info.kind || '', info)
        .then((target) => {
          support.set(info.id, {
            allowed: isAllowedItem(target),
            isBundle: Boolean(target.isBundle),
            bundleType: target.bundleType || ''
          });
          scheduleMarks();
        })
        .catch(() => {})
        .finally(() => {
          supportActive -= 1;
          supportPending.delete(info.id);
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

  function redrawAvatar() {
    const button = Array.from(document.querySelectorAll('button')).find(
      (item) => (item.textContent || '').trim() === '重绘'
    );
    if (button && !button.disabled) button.click();
  }

  async function refreshMarks() {
    try {
      const current = await fetchCurrentAssets();
      syncMarks(current.map((item) => item.id));
    } catch (e) {
    }
  }

  async function sendAction(ids, statusKey, statusParams, action, kind, info) {
    if (busy) {
      setStatus('processing', null, 'info');
      return;
    }
    setBusy(true);
    setStatus(statusKey || 'reading', statusParams, 'info');
    try {
      const res = action === 'toggle' ? await toggle(ids[0], kind, info) : await wear(ids);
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
    } catch (e) {
      setStatusError(e.message, 'failed');
    } finally {
      setBusy(false);
    }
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

  function reactCardItem(element) {
    const card = element && element.closest && element.closest('li');
    if (!card || !card.querySelector('img')) return null;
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
      .map((entry) => {
        const type = entry && (entry.assetType || entry.type || {});
        return {
          id: Number(entry && entry.id) || 0,
          type: typeof type === 'string' ? type : String((type && type.name) || ''),
          typeId: Number(typeof type === 'number' ? type : (type && type.id)) || 0
        };
      })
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

  function itemInfoFromNode(node) {
    if (!node) return null;
    const annotated = readAnnotatedCard(node);
    if (annotated) return annotated;
    const react = reactCardItem(node);
    if (react) return react;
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
    if (!target || target.nodeType !== 1) return false;
    if (panel && panel.contains(target)) return false;

    const anchor = target.closest('a[href*="/catalog/"], a[href*="/bundles/"]');
    const anchorInfo = anchor ? itemInfoFromNode(anchor) : null;
    if (anchorInfo && canHandle(anchorInfo)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      suppressClickUntil = Date.now() + 900;
      sendAction([anchorInfo.id], 'switching', { id: anchorInfo.id }, 'toggle', anchorInfo.kind, anchorInfo);
      return true;
    }

    const bundleInfo = findItemInfo(target);
    if (bundleInfo && isBundleLike(bundleInfo) && canHandle(bundleInfo)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const isAssets = bundleInfo.kind === 'assets';
      suppressClickUntil = Date.now() + 900;
      sendAction(
        [bundleInfo.id],
        isAssets ? 'wearing' : 'switching',
        { id: bundleInfo.id },
        'toggle',
        bundleInfo.kind,
        bundleInfo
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
      sendAction(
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
    sendAction([info.id], 'wearing', { id: info.id }, 'toggle', info.kind);
    return true;
  }

  function isPanelEvent(event) {
    return Boolean(panel && event.target && panel.contains(event.target));
  }

  function onPointerDown(event) {
    if (isPanelEvent(event)) return;
    if (Date.now() < suppressClickUntil) return;
    handleWearEvent(event);
  }

  function onPointerOver(event) {
    if (isPanelEvent(event)) return;
    const target = event.target;
    if (!target || target.nodeType !== 1) return;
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
      sendAction(ids, 'overlaying', { n: ids.length }, 'wear');
    });

    minBtn.addEventListener('click', () => {
      const hidden = bodyEl.classList.toggle('acsh-hidden');
      minBtn.textContent = hidden ? '+' : '–';
      minBtn.title = hidden ? '展开' : '收起';
    });

    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;
    head.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || event.target.closest('button')) return;
      dragging = true;
      const rect = panel.getBoundingClientRect();
      offsetX = event.clientX - rect.left;
      offsetY = event.clientY - rect.top;
      panel.classList.add('acsh-dragging');
      panel.style.left = rect.left + 'px';
      panel.style.top = rect.top + 'px';
      panel.style.right = 'auto';
      head.setPointerCapture(event.pointerId);
    });
    head.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      const left = Math.min(Math.max(0, event.clientX - offsetX), window.innerWidth - panel.offsetWidth);
      const top = Math.min(Math.max(0, event.clientY - offsetY), window.innerHeight - 40);
      panel.style.left = left + 'px';
      panel.style.top = top + 'px';
    });
    head.addEventListener('pointerup', (event) => {
      dragging = false;
      panel.classList.remove('acsh-dragging');
      if (head.hasPointerCapture(event.pointerId)) head.releasePointerCapture(event.pointerId);
    });

    getMe()
      .then((me) => {
        userEl.textContent = me.displayName || me.name;
      })
      .catch((err) => {
        setStatusError(err && err.message, 'notLogged');
      });
    refreshMarks();
  }

  GM_addStyle(`
    #acsh-panel {
      position: fixed; top: 84px; right: 16px; z-index: 2147483000;
      width: 292px; box-sizing: border-box; border-radius: 12px;
      background: #171922; border: 1px solid rgba(255, 255, 255, 0.09);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.48); color: #eef0ff;
      font-family: "Builder Sans", "Gotham", "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
      font-size: 13px; line-height: 1.4; overflow: hidden;
    }
    #acsh-panel .acsh-head {
      display: flex; align-items: center; gap: 8px; height: 40px;
      padding: 0 8px 0 12px; background: linear-gradient(180deg, #222533 0%, #1b1d27 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      cursor: grab; touch-action: none; user-select: none;
    }
    #acsh-panel.acsh-dragging .acsh-head, #acsh-panel.acsh-dragging { cursor: grabbing; }
    #acsh-panel .acsh-logo {
      width: 18px; height: 18px; border-radius: 5px; flex: none; position: relative;
      background: linear-gradient(135deg, #6b7cff 0%, #9b5cff 100%);
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    }
    #acsh-panel .acsh-logo::after {
      content: ""; position: absolute; left: 4px; top: 4px; width: 10px; height: 10px;
      border-radius: 3px; background: rgba(255, 255, 255, 0.55);
    }
    #acsh-panel .acsh-titlebox {
      display: flex; align-items: center; gap: 6px; flex: 1; min-width: 0;
    }
    #acsh-panel .acsh-title {
      flex: 0 1 auto; overflow: hidden; text-overflow: ellipsis;
      font-size: 13px; font-weight: 700; white-space: nowrap;
    }
    #acsh-panel .acsh-lang {
      flex: none; padding: 0 2px; border: none; background: transparent;
      color: #69708a; font-size: 10px; line-height: 1; cursor: pointer; white-space: nowrap;
    }
    #acsh-panel .acsh-lang:hover { color: #c7ccdf; }
    #acsh-panel .acsh-lang .acsh-lang-active { color: #8fa4ff; font-weight: 700; }
    #acsh-panel .acsh-lang .acsh-lang-sep { color: #4d5368; margin: 0 1px; }
    #acsh-panel .acsh-badge {
      padding: 2px 6px; border-radius: 999px; background: rgba(74, 222, 128, 0.12);
      color: #4ade80; font-size: 10px; font-weight: 600; white-space: nowrap;
    }
    #acsh-panel .acsh-user {
      max-width: 58px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      font-size: 11px; color: #8b90a8;
    }
    #acsh-panel .acsh-min {
      flex: none; width: 24px; height: 24px; padding: 0; border: none; border-radius: 6px;
      background: transparent; color: #aab0c6; font-size: 14px; line-height: 1; cursor: pointer;
    }
    #acsh-panel .acsh-min:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }
    #acsh-panel .acsh-body { padding: 10px 12px 12px; }
    #acsh-panel .acsh-body.acsh-hidden { display: none; }
    #acsh-panel #acsh-ids {
      display: block; width: 100%; box-sizing: border-box; height: 72px; padding: 8px 9px;
      border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; outline: none;
      background: #101118; color: #eef0ff; font-family: Consolas, "SF Mono", monospace;
      font-size: 12px; line-height: 1.5; resize: vertical; user-select: text;
    }
    #acsh-panel #acsh-ids:focus { border-color: #6b7cff; box-shadow: 0 0 0 2px rgba(107, 124, 255, 0.16); }
    #acsh-panel #acsh-ids::placeholder { color: #5c6178; }
    #acsh-panel .acsh-btn {
      display: block; width: 100%; height: 34px; margin-top: 9px; border: none; border-radius: 8px;
      background: linear-gradient(135deg, #5568ff 0%, #8a5cff 100%); color: #fff;
      font-size: 13px; font-weight: 700; cursor: pointer; transition: filter 0.15s ease;
    }
    #acsh-panel .acsh-btn:hover { filter: brightness(1.1); }
    #acsh-panel .acsh-btn:disabled { opacity: 0.6; cursor: default; filter: none; }
    #acsh-panel .acsh-status {
      min-height: 15px; margin: 8px 1px 0; color: #8b90a8; font-size: 11px;
      line-height: 1.45; word-break: break-word; user-select: text;
    }
    #acsh-panel .acsh-status.acsh-ok { color: #4ade80; }
    #acsh-panel .acsh-status.acsh-warn { color: #fbbf24; }
    #acsh-panel .acsh-status.acsh-error { color: #f87171; }
    #acsh-panel .acsh-status.acsh-info { color: #8fa4ff; }
    .acsh-check {
      position: absolute; top: 4px; left: 4px; z-index: 5; display: flex;
      align-items: center; justify-content: center; width: 18px; height: 18px;
      border-radius: 50%; background: #00b06b; color: #fff; font-size: 12px;
      line-height: 1; pointer-events: none; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }
    [data-acsh-card] { overflow: hidden; }
    [data-acsh-card].acsh-unworn [class*="check" i],
    [data-acsh-card].acsh-unworn [aria-label*="Wearing" i],
    [data-acsh-card].acsh-unworn [aria-label*="已穿戴" i],
    [data-acsh-card].acsh-worn [class*="check" i]:not(.acsh-check),
    [data-acsh-card].acsh-worn [aria-label*="Wearing" i],
    [data-acsh-card].acsh-worn [aria-label*="已穿戴" i]:not(.acsh-check) {
      display: none !important;
    }
  `);

  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('click', onClick, true);
  document.addEventListener('pointerover', onPointerOver, true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', makePanel, { once: true });
    document.addEventListener('DOMContentLoaded', () => {
      if (document.body) {
        new MutationObserver(scheduleMarks).observe(document.body, { childList: true, subtree: true });
      }
    }, { once: true });
  } else {
    makePanel();
    if (document.body) {
      new MutationObserver(scheduleMarks).observe(document.body, { childList: true, subtree: true });
    }
  }
})();