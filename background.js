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
  'Hat',
  'Hair',
  'HairAccessory',
  'FaceAccessory',
  'NeckAccessory',
  'ShoulderAccessory',
  'FrontAccessory',
  'BackAccessory',
  'WaistAccessory',
  'EyebrowAccessory',
  'EyelashAccessory',
  'EarAccessory',
  'EyeAccessory'
]);
const ACCESSORY_TYPE_IDS = new Set([
  8, 41, 42, 43, 44, 45, 46, 47, 57, 58, 76, 77
]);
const CLOTHING_TYPES = new Set([
  'Hair',
  'HairAccessory',
  'TShirtAccessory',
  'ShirtAccessory',
  'PantsAccessory',
  'JacketAccessory',
  'SweaterAccessory',
  'ShortsAccessory',
  'LeftShoeAccessory',
  'RightShoeAccessory',
  'DressSkirtAccessory'
]);
const CLOTHING_TYPE_IDS = new Set([
  41, 64, 65, 66, 67, 68, 69, 70, 71, 72
]);
const ALLOWED_ASSET_TYPES = new Set([
  'Hat',
  'Hair',
  'HairAccessory',
  'FaceAccessory',
  'NeckAccessory',
  'ShoulderAccessory',
  'FrontAccessory',
  'BackAccessory',
  'WaistAccessory',
  'EyebrowAccessory',
  'EyelashAccessory',
  'EarAccessory',
  'EyeAccessory',
  'TShirtAccessory',
  'ShirtAccessory',
  'PantsAccessory',
  'JacketAccessory',
  'SweaterAccessory',
  'ShortsAccessory',
  'LeftShoeAccessory',
  'RightShoeAccessory',
  'DressSkirtAccessory'
]);
const ALLOWED_ASSET_TYPE_IDS = new Set([
  8, 41, 42, 43, 44, 45, 46, 47, 57, 58,
  64, 65, 66, 67, 68, 69, 70, 71, 72, 76, 77
]);

let csrfToken = null;

async function fetchWithTimeout(url, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
  } catch (e) {
    if (e && e.name === 'AbortError') throw new Error('请求超时');
    throw new Error('网络请求失败');
  } finally {
    clearTimeout(timer);
  }
}

async function getCsrf(tokenOverride) {
  if (tokenOverride) {
    csrfToken = tokenOverride;
    return tokenOverride;
  }
  if (csrfToken) return csrfToken;
  const res = await fetchWithTimeout(AUTH_API + '/v2/logout', {
    method: 'POST',
    credentials: 'include'
  });
  const token = res.headers.get('x-csrf-token');
  if (!token) {
    if (res.status === 401 || res.status === 403) throw new Error('未登录 Roblox，请先登录');
    throw new Error('获取安全令牌失败 (HTTP ' + res.status + ')');
  }
  csrfToken = token;
  return token;
}

async function postJson(url, body, tokenOverride) {
  const token = await getCsrf(tokenOverride);
  let res = await fetchWithTimeout(url, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': token
    },
    body: JSON.stringify(body)
  });
  if (res.status === 403) {
    const fresh = res.headers.get('x-csrf-token');
    if (fresh) {
      csrfToken = fresh;
      res = await fetchWithTimeout(url, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': fresh
        },
        body: JSON.stringify(body)
      });
    }
  }
  return res;
}

async function readJson(res) {
  try {
    return await res.json();
  } catch (e) {
    return null;
  }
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

async function resolveAssetInfo(id) {
  try {
    const res = await fetchWithTimeout(ECONOMY_API + '/v2/assets/' + id + '/details', {
      credentials: 'include'
    });
    if (!res.ok) return null;
    const data = await readJson(res);
    const typeId = Number(data && data.AssetTypeId) || 0;
    return { id: Number(id), type: ASSET_TYPE_BY_ID[typeId] || '', typeId };
  } catch (e) {
    return null;
  }
}

async function resolveAssetType(id) {
  const info = await resolveAssetInfo(id);
  return info || { type: '', typeId: 0 };
}

async function resolveBundleInfo(id) {
  try {
    const res = await fetchWithTimeout(CATALOG_API + '/v1/bundles/' + id + '/details', {
      credentials: 'include'
    });
    if (!res.ok) return null;
    const data = await readJson(res);
    const items = ((data && data.items) || []).filter(
      (item) => item && Number(item.id) > 0 && (!item.type || /^asset$/i.test(item.type))
    );
    if (!items.length) return null;
    return {
      isBundle: true,
      bundleType: String((data && data.bundleType) || ''),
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

async function getMe() {
  const res = await fetchWithTimeout(USERS_API + '/v1/users/authenticated', {
    credentials: 'include'
  });
  if (res.status === 401 || res.status === 403) throw new Error('未登录 Roblox，请先登录');
  if (!res.ok) throw new Error('获取账号信息失败 (HTTP ' + res.status + ')');
  return res.json();
}

async function fetchCurrentAssets() {
  for (const route of ['/v2/avatar/avatar', '/v1/avatar']) {
    try {
      const res = await fetchWithTimeout(AVATAR_API + route, { credentials: 'include' });
      if (!res.ok) continue;
      const data = await readJson(res);
      const assets = parseAssets(data);
      if (assets.length) return assets;
    } catch (e) {
    }
  }
  const me = await getMe();
  const res = await fetchWithTimeout(AVATAR_API + '/v1/users/' + me.id + '/currently-wearing', {
    credentials: 'include'
  });
  if (res.ok) {
    const data = await readJson(res);
    const ids = (data && data.assetIds) || [];
    return ids
      .map((id) => ({ id: Number(id), type: '', typeId: 0 }))
      .filter((item) => Number.isFinite(item.id) && item.id > 0);
  }
  throw new Error('读取当前形象失败，请刷新页面后重试');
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

async function setWearingAssets(list, tokenOverride) {
  let res = await postJson(AVATAR_API + '/v2/avatar/set-wearing-assets', {
    assets: list.map((item) => ({ id: item.id }))
  }, tokenOverride);
  if (res.status === 404 || res.status === 405 || res.status === 410) {
    res = await postJson(AVATAR_API + '/v1/avatar/set-wearing-assets', {
      assetIds: list.map((item) => item.id)
    }, tokenOverride);
  }
  return res;
}

async function commitAssets(list, tokenOverride) {
  const res = await setWearingAssets(list, tokenOverride);
  const data = await readJson(res);
  const detail =
    (data &&
      data.errors &&
      data.errors[0] &&
      (data.errors[0].userMessage || data.errors[0].message)) ||
    (data && data.message) ||
    '';
  if (!res.ok) {
    if (/limit|maximum|too many|上限|槽位|叠满/i.test(detail)) throw new Error(LIMIT_MESSAGE);
    if (/own|not owned|purchase|未拥有|购买/i.test(detail)) {
      throw new Error('未拥有该物品，无法穿戴');
    }
    if (res.status === 400) throw new Error('未拥有或无效物品，无法穿戴');
    throw new Error(detail || '保存失败，请检查物品是否已拥有或穿搭数量是否过多');
  }
  if (data && data.success === false) {
    if (/limit|maximum|too many|上限|槽位|叠满/i.test(detail)) throw new Error(LIMIT_MESSAGE);
    if (/own|not owned|purchase|未拥有|购买/i.test(detail)) {
      throw new Error('未拥有该物品，无法穿戴');
    }
    if (Array.isArray(data.invalidAssets) && data.invalidAssets.length) {
      throw new Error('未拥有该物品，无法穿戴');
    }
    throw new Error(detail || '保存失败，请检查物品是否已拥有或穿搭数量是否过多');
  }
  const invalid = ((data && data.invalidAssets) || [])
    .map((item) => (item && item.id) || item)
    .filter(Boolean);
  return {
    total: list.length,
    ids: list.map((item) => item.id),
    invalid
  };
}

async function addAssets(current, ids, knownItems, tokenOverride) {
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
    return await commitAssets(merged, tokenOverride);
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

async function wear(ids, tokenOverride) {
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
  return addAssets(current, targetIds, targetItems, tokenOverride);
}

async function toggle(id, kind, tokenOverride, extra) {
  const target = await resolveItem(id, kind, extra);
  assertAllowed(target);
  await getMe();
  const current = await fetchCurrentAssets();
  const targetIds = new Set(target.ids);
  if (current.some((item) => targetIds.has(item.id))) {
    const result = await commitAssets(
      current.filter((item) => !targetIds.has(item.id)),
      tokenOverride
    );
    result.removed = true;
    result.assetId = Number(id);
    result.isBundle = Boolean(target.isBundle);
    return result;
  }
  const result = await addAssets(current, target.ids, target.items, tokenOverride);
  result.removed = false;
  result.assetId = Number(id);
  result.isBundle = Boolean(target.isBundle);
  return result;
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || !msg.type) return;
  const respond = (payload) => sendResponse(payload);
  if (msg.type === 'status') {
    getMe()
      .then((me) => respond({ ok: true, user: { id: me.id, name: me.name, displayName: me.displayName } }))
      .catch((e) => respond({ ok: false, error: e.message }));
    return true;
  }
  if (msg.type === 'current') {
    fetchCurrentAssets()
      .then((assets) => respond({
        ok: true,
        ids: assets.map((item) => item.id),
        total: assets.length
      }))
      .catch((e) => respond({ ok: false, error: e.message || String(e) }));
    return true;
  }
  if (msg.type === 'wear') {
    wear(msg.ids || [], msg.csrfToken)
      .then((result) => respond(Object.assign({ ok: true }, result)))
      .catch((e) => respond({ ok: false, error: e.message || String(e) }));
    return true;
  }
  if (msg.type === 'toggle') {
    toggle(msg.id, msg.kind, msg.csrfToken, msg)
      .then((result) => respond(Object.assign({ ok: true }, result)))
      .catch((e) => respond({ ok: false, error: e.message || String(e) }));
    return true;
  }
  if (msg.type === 'classify') {
    resolveItem(msg.id, msg.kind, msg)
      .then((target) => respond({
        ok: true,
        allowed: isAllowedItem(target),
        isBundle: Boolean(target.isBundle),
        bundleType: target.bundleType || '',
        ids: target.ids
      }))
      .catch((e) => respond({ ok: false, error: e.message || String(e) }));
    return true;
  }
});
