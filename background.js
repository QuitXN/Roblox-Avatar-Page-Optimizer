const AVATAR_API = 'https://avatar.roblox.com';
const USERS_API = 'https://users.roblox.com';
const AUTH_API = 'https://auth.roblox.com';
const ECONOMY_API = 'https://economy.roblox.com';
const CATALOG_API = 'https://catalog.roblox.com';
const THUMB_API = 'https://thumbnails.roblox.com';
const INVENTORY_API = 'https://inventory.roblox.com';

const MAX_ACCESSORY_POOL = 10;
const MAX_CLOTHING_POOL = 10;
const MAX_MAKEUP_OTHER = 6;
const LIMIT_MESSAGE = '请检测是否达到上限';
const LIMIT_CLOTHING = '服装池已叠满';
const LIMIT_ACCESSORY = '饰品池已叠满';
const LIMIT_BOTH = '服装池和饰品池均已叠满';
const LIMIT_EYEBROW = '眉毛最多只能装备 1 个';
const LIMIT_EYELASH = '睫毛最多只能装备 1 个';
const LIMIT_MAKEUP = '其他妆容最多只能装备 6 个';

const ASSET_TYPE_BY_ID = {
  2: 'TShirt',
  8: 'Hat',
  11: 'Shirt',
  12: 'Pants',
  17: 'Head',
  18: 'Face',
  19: 'Gear',
  27: 'Torso',
  28: 'RightArm',
  29: 'LeftArm',
  30: 'LeftLeg',
  31: 'RightLeg',
  41: 'HairAccessory',
  42: 'FaceAccessory',
  43: 'NeckAccessory',
  44: 'ShoulderAccessory',
  45: 'FrontAccessory',
  46: 'BackAccessory',
  47: 'WaistAccessory',
  48: 'ClimbAnimation',
  49: 'DeathAnimation',
  50: 'FallAnimation',
  51: 'IdleAnimation',
  52: 'JumpAnimation',
  53: 'RunAnimation',
  54: 'SwimAnimation',
  55: 'WalkAnimation',
  56: 'PoseAnimation',
  61: 'EmoteAnimation',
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
  77: 'EyelashAccessory',
  78: 'MoodAnimation',
  79: 'DynamicHead',
  88: 'FaceMakeup',
  89: 'LipMakeup',
  90: 'EyeMakeup',
  92: 'AvatarBackground'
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
  'FaceMakeup',
  'LipMakeup',
  'EyeMakeup'
]);
const ACCESSORY_TYPE_IDS = new Set([8, 41, 42, 43, 44, 45, 46, 47, 76, 77, 88, 89, 90]);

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
const CLOTHING_TYPE_IDS = new Set([41, 64, 65, 66, 67, 68, 69, 70, 71, 72]);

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
  'FaceMakeup',
  'LipMakeup',
  'EyeMakeup',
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
  8, 41, 42, 43, 44, 45, 46, 47, 76, 77, 88, 89, 90,
  64, 65, 66, 67, 68, 69, 70, 71, 72
]);

const BACKGROUND_TYPES = new Set(['AvatarBackground']);
const BACKGROUND_TYPE_IDS = new Set([92]);
const ANIMATION_TYPES = new Set([
  'ClimbAnimation', 'FallAnimation', 'IdleAnimation', 'JumpAnimation',
  'RunAnimation', 'SwimAnimation', 'WalkAnimation', 'PoseAnimation', 'MoodAnimation'
]);
const ANIMATION_TYPE_IDS = new Set([48, 49, 50, 51, 52, 53, 54, 55, 78]);
const EMOTE_TYPES = new Set(['EmoteAnimation']);
const EMOTE_TYPE_IDS = new Set([61]);
const BODY_COLOR_KEYS = ['headColor', 'torsoColor', 'leftArmColor', 'rightArmColor', 'leftLegColor', 'rightLegColor'];
const DEFAULT_SCALES = { height: 1, width: 1, head: 1, depth: 1, proportion: 0, bodyType: 0 };
const RENDER_CACHE_TTL = 2 * 60 * 1000;
const renderCache = new Map();
const inventoryBundleCache = new Map();
const INVENTORY_PAGE_LIMIT = 100;
const INVENTORY_MAX_PAGES = 8;
const INVENTORY_CACHE_TTL = 15 * 60 * 1000;
const inventoryCache = new Map();
const inventoryAllCache = new Map();
let inventoryMultiDisabled = false;

const thumbCache = new Map();
const outfitThumbCache = new Map();
let csrfToken = null;
let avatarRulesCache = null;
let renderBaseCache = null;
let apiLocale = '';

function typeNameFrom(value) {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return ASSET_TYPE_BY_ID[value] || '';
  if (value && typeof value === 'object') {
    return String(value.name || ASSET_TYPE_BY_ID[Number(value.id)] || '');
  }
  return '';
}

function typeIdFrom(value) {
  if (typeof value === 'number') return Number(value) || 0;
  if (value && typeof value === 'object') return Number(value.id) || 0;
  if (typeof value === 'string') {
    const found = Object.keys(ASSET_TYPE_BY_ID).find((id) => ASSET_TYPE_BY_ID[id] === value);
    return found ? Number(found) : 0;
  }
  return 0;
}

function bundleTypeName(value) {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') {
    return { 1: 'BodyParts', 2: 'Animations', 3: 'Shoes', 4: 'DynamicHead', 5: 'DynamicHeadAvatar' }[value] || '';
  }
  if (value && typeof value === 'object') return String(value.name || bundleTypeName(value.id) || '');
  return '';
}


function cleanVec3(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const x = Number(raw.X != null ? raw.X : raw.x);
  const y = Number(raw.Y != null ? raw.Y : raw.y);
  const z = Number(raw.Z != null ? raw.Z : raw.z);
  if (![x, y, z].every(Number.isFinite)) return null;
  return { X: x, Y: y, Z: z };
}

function sanitizeMeta(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const out = {};
  if (raw.order != null && Number.isFinite(Number(raw.order))) out.order = Math.trunc(Number(raw.order));
  if (raw.puffiness != null && Number.isFinite(Number(raw.puffiness))) out.puffiness = Number(raw.puffiness);
  for (const key of ['position', 'rotation', 'scale']) {
    const vec = cleanVec3(raw[key]);
    if (vec) out[key] = vec;
  }
  if (raw.headShape != null && Number.isFinite(Number(raw.headShape))) out.headShape = Math.trunc(Number(raw.headShape));
  if (typeof raw.staticFacialAnimation === 'boolean') out.staticFacialAnimation = raw.staticFacialAnimation;
  if (raw.version != null && Number.isFinite(Number(raw.version))) out.version = Math.trunc(Number(raw.version));
  return Object.keys(out).length ? out : null;
}

function isAllowedAssetItem(item) {
  if (!item) return false;
  return ALLOWED_ASSET_TYPES.has(item.type || '') || ALLOWED_ASSET_TYPE_IDS.has(Number(item.typeId) || 0);
}

function makeupKindOf(item) {
  if (!item) return '';
  const name = item.type || '';
  const id = Number(item.typeId) || 0;
  if (name === 'EyebrowAccessory' || id === 76) return 'eyebrow';
  if (name === 'EyelashAccessory' || id === 77) return 'eyelash';
  if (['FaceMakeup', 'LipMakeup', 'EyeMakeup'].includes(name) || [88, 89, 90].includes(id)) return 'other';
  return '';
}

function isBackgroundItem(item) {
  if (!item) return false;
  return BACKGROUND_TYPES.has(item.type || '') || BACKGROUND_TYPE_IDS.has(Number(item.typeId) || 0);
}

function isAnimationItem(item) {
  if (!item) return false;
  return ANIMATION_TYPES.has(item.type || '') || ANIMATION_TYPE_IDS.has(Number(item.typeId) || 0);
}

function isEmoteItem(item) {
  if (!item) return false;
  return EMOTE_TYPES.has(item.type || '') || EMOTE_TYPE_IDS.has(Number(item.typeId) || 0);
}

function normalizeEmotes(raw) {
  const list = Array.isArray(raw) ? raw : [];
  const usedPos = new Set();
  const seen = new Set();
  const out = [];
  for (const entry of list) {
    const assetId = Number(entry && (entry.assetId != null ? entry.assetId : entry.id));
    if (!Number.isFinite(assetId) || assetId <= 0 || seen.has(assetId)) continue;
    const rawPos = Number(entry && entry.position);
    const position = Number.isFinite(rawPos) ? Math.trunc(rawPos) : out.length;
    if (position < 0 || position > 7 || usedPos.has(position)) continue;
    seen.add(assetId);
    usedPos.add(position);
    out.push({
      assetId,
      assetName: String((entry && (entry.assetName || entry.name)) || ''),
      position
    });
  }
  out.sort((a, b) => (a.position - b.position) || (a.assetId - b.assetId));
  return out;
}

function sameEmotes(a, b) {
  if (a.length !== b.length) return false;
  return a.every((entry, index) => entry.assetId === b[index].assetId && entry.position === b[index].position);
}

function withLocaleHeaders(options) {
  const next = Object.assign({}, options || {});
  const headers = Object.assign({}, next.headers || {});
  const has = Object.keys(headers).some((key) => key.toLowerCase() === 'accept-language');
  if (apiLocale && !has) headers['Accept-Language'] = apiLocale;
  next.headers = headers;
  return next;
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs || 15000);
  try {
    return await fetch(url, Object.assign({}, withLocaleHeaders(options), { signal: controller.signal }));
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

async function requestJson(method, url, body, tokenOverride) {
  const token = await getCsrf(tokenOverride);
  const send = (csrf) => fetchWithTimeout(url, {
    method,
    credentials: 'include',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': csrf
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  let res = await send(token);
  if (res.status === 403) {
    const fresh = res.headers.get('x-csrf-token');
    if (fresh) {
      csrfToken = fresh;
      res = await send(fresh);
    }
  }
  return res;
}

async function postJson(url, body, tokenOverride) {
  return requestJson('POST', url, body, tokenOverride);
}

async function readJson(res) {
  try {
    return await res.json();
  } catch (e) {
    return null;
  }
}

function errorDetail(data) {
  if (!data) return '';
  if (Array.isArray(data.errors) && data.errors.length) {
    return data.errors
      .map((item) => (item && (item.userMessage || item.message)) || '')
      .filter(Boolean)
      .join('; ');
  }
  if (data.message) return String(data.message);
  return '';
}

function parseAssets(payload) {
  const list = payload && payload.assets;
  if (!Array.isArray(list)) return [];
  return list
    .map((item) => {
      const rawType = item && item.assetType;
      const asset = {
        id: Number(item && item.id),
        name: String((item && item.name) || ''),
        type: typeNameFrom(rawType),
        typeId: typeIdFrom(rawType),
        meta: sanitizeMeta(item && item.meta)
      };
      if (item && item.currentVersionId != null) asset.currentVersionId = Number(item.currentVersionId);
      return asset;
    })
    .filter((item) => Number.isFinite(item.id) && item.id > 0);
}

function normalizeCatalogItem(raw) {
  if (!raw || !Number(raw.id)) return null;
  const hasBundleType = raw.bundleType != null || raw.outfitType != null;
  const isBundle = /^bundle$/i.test(String(raw.itemType || raw.type || '')) || hasBundleType;
  const assetTypeRaw = raw.assetType != null ? raw.assetType : raw.assetTypeId;
  const typeId = isBundle ? 0 : typeIdFrom(assetTypeRaw);
  const price = Number(raw.price != null ? raw.price : raw.lowestPrice);
  const status = Array.isArray(raw.priceStatus)
    ? raw.priceStatus.join(',')
    : String(raw.priceStatus || '');
  return {
    id: Number(raw.id),
    kind: isBundle ? 'bundle' : 'asset',
    itemType: isBundle ? 'Bundle' : 'Asset',
    name: String(raw.name || ''),
    assetTypeId: typeId,
    assetType: isBundle ? '' : (typeNameFrom(assetTypeRaw) || ASSET_TYPE_BY_ID[typeId] || ''),
    bundleType: isBundle ? bundleTypeName(raw.bundleType != null ? raw.bundleType : raw.outfitType) : '',
    price: Number.isFinite(price) ? price : 0,
    priceStatus: status,
    creatorName: String(raw.creatorName || (raw.creator && raw.creator.name) || ''),
    favoriteCount: Number(raw.favoriteCount) || 0,
    description: String(raw.description || '')
  };
}

async function fetchAssetCard(id) {
  try {
    const res = await fetchWithTimeout(ECONOMY_API + '/v2/assets/' + id + '/details', {
      credentials: 'include'
    });
    if (!res.ok) return null;
    const data = await readJson(res);
    if (!data) return null;
    const typeId = Number(data.AssetTypeId) || 0;
    return {
      id: Number(id),
      kind: 'asset',
      itemType: 'Asset',
      name: String(data.Name || ''),
      assetTypeId: typeId,
      assetType: ASSET_TYPE_BY_ID[typeId] || '',
      bundleType: '',
      price: Number(data.PriceInRobux) || 0,
      priceStatus: data.IsForSale === false ? 'Off Sale' : (Number(data.PriceInRobux) > 0 ? '' : 'Free'),
      creatorName: String((data.Creator && data.Creator.Name) || ''),
      favoriteCount: 0,
      description: String(data.Description || '')
    };
  } catch (e) {
    return null;
  }
}

async function fetchBundleCard(id) {
  try {
    const res = await fetchWithTimeout(CATALOG_API + '/v1/bundles/' + id + '/details', {
      credentials: 'include'
    });
    if (!res.ok) return null;
    const data = await readJson(res);
    if (!data) return null;
    const assets = ((data.items) || [])
      .filter((item) => item && Number(item.id) > 0 && (!item.type || /^asset$/i.test(item.type)))
      .map((item) => ({
        id: Number(item.id),
        type: typeNameFrom(item.assetType || item.assetTypeName),
        typeId: typeIdFrom(item.assetType || item.assetTypeName)
      }));
    return {
      id: Number(id),
      kind: assets.length ? 'assets' : 'bundle',
      itemType: 'Bundle',
      name: String(data.name || ''),
      assetTypeId: 0,
      assetType: '',
      bundleType: bundleTypeName(data.bundleType),
      price: Number(data.price) || 0,
      priceStatus: data.isForSale === false || data.IsForSale === false ? 'Off Sale' : '',
      creatorName: '',
      favoriteCount: 0,
      description: String(data.description || ''),
      assets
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

async function fetchAvatarV4() {
  try {
    const res = await fetchWithTimeout(
      AVATAR_API + '/v4/avatar?selectionTypes=1&selectionTypes=5',
      { credentials: 'include', headers: { accept: 'application/json' } }
    );
    if (!res.ok) return null;
    const data = await readJson(res);
    const model = data && data.avatarModel;
    if (!model) return null;
    const assets = parseAssets(model);
    const background = data.avatarConfigurations && data.avatarConfigurations.background
      ? data.avatarConfigurations.background.backgroundAsset
      : null;
    const backgroundId = Number(background && background.id) || 0;
    if (backgroundId) {
      let name = String(background.name || '');
      if (!name) {
        const card = await fetchAssetCard(backgroundId);
        name = (card && card.name) || ('#' + backgroundId);
      }
      assets.push({ id: backgroundId, name, type: 'AvatarBackground', typeId: 92, meta: null });
    }
    const rawEmotes = data.avatarConfigurations && Array.isArray(data.avatarConfigurations.emotes)
      ? data.avatarConfigurations.emotes
      : [];
    const emotes = rawEmotes.map((entry) => ({
      assetId: Number(entry && entry.assetId),
      assetName: String((entry && entry.assetName) || ''),
      position: Number(entry && entry.position)
    })).filter((entry) => Number.isFinite(entry.assetId) && entry.assetId > 0 && Number.isFinite(entry.position));
    return {
      assets,
      bodyColors: model.bodyColors || null,
      scales: model.scales || model.scale || null,
      playerAvatarType: model.playerAvatarType || null,
      backgroundId,
      emotes
    };
  } catch (e) {
    return null;
  }
}

async function fetchCurrentAvatar() {
  const current = await fetchAvatarV4();
  if (current) return current;
  for (const route of ['/v1/avatar', '/v2/avatar/avatar']) {
    try {
      const res = await fetchWithTimeout(AVATAR_API + route, { credentials: 'include' });
      if (!res.ok) continue;
      const data = await readJson(res);
      if (!data || typeof data !== 'object') continue;
      return {
        assets: parseAssets(data),
        bodyColors: data.bodyColors || null,
        scales: data.scales || data.scale || null,
        playerAvatarType: data.playerAvatarType || null,
        backgroundId: 0,
        emotes: []
      };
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
    return {
      assets: ids
        .map((id) => ({ id: Number(id), name: '', type: '', typeId: 0, meta: null }))
        .filter((item) => Number.isFinite(item.id) && item.id > 0),
      bodyColors: null,
      scales: null,
      playerAvatarType: null,
      backgroundId: 0,
      emotes: []
    };
  }
  throw new Error('读取当前形象失败，请刷新页面后重试');
}

async function fetchCurrentAssets() {
  const model = await fetchCurrentAvatar();
  return model.assets;
}

async function catalogSearch(params) {
  const source = params || {};
  const assetTypeIds = Array.isArray(source.assetTypeIds)
    ? source.assetTypeIds.map(Number).filter((id) => id > 0)
    : [];
  const bundleTypeIds = Array.isArray(source.bundleTypeIds)
    ? source.bundleTypeIds.map(Number).filter((id) => id > 0)
    : [];
  if (assetTypeIds.length || bundleTypeIds.length) {
    const qs = new URLSearchParams();
    for (const id of assetTypeIds) qs.append('AssetTypeIds', String(id));
    for (const id of bundleTypeIds) qs.append('BundleTypeIds', String(id));
    if (source.keyword) qs.set('Keyword', String(source.keyword));
    if (source.sortType !== undefined && source.sortType !== null && source.sortType !== '') {
      qs.set('SortType', String(source.sortType));
    } else {
      qs.set('SortType', source.keyword ? '0' : '2');
    }
    if (source.sortAggregation) qs.set('SortAggregation', String(source.sortAggregation));
    if (source.cursor) qs.set('cursor', String(source.cursor));
    qs.set('limit', String(Number(source.limit) || 30));
    qs.set('SalesTypeFilter', '1');
    const res = await fetchWithTimeout(CATALOG_API + '/v2/search/items/details?' + qs.toString(), {
      credentials: 'include',
      headers: { accept: 'application/json' }
    });
    if (res.status === 429) throw new Error('目录请求过快，请稍后重试');
    if (!res.ok) throw new Error('读取目录失败 (HTTP ' + res.status + ')');
    const data = await readJson(res);
    const items = ((data && data.data) || [])
      .map(normalizeCatalogItem)
      .filter(Boolean);
    return {
      ok: true,
      items,
      nextCursor: String((data && data.nextPageCursor) || '')
    };
  }
  const qs = new URLSearchParams();
  const mapping = {
    keyword: 'Keyword',
    sortType: 'SortType',
    sortAggregation: 'SortAggregation',
    limit: 'Limit',
    cursor: 'Cursor'
  };
  for (const key of Object.keys(mapping)) {
    const value = source[key];
    if (value === undefined || value === null || value === '') continue;
    qs.set(mapping[key], String(value));
  }
  if (!qs.has('Limit')) qs.set('Limit', '30');
  if (!qs.has('SortType')) qs.set('SortType', source.keyword ? '0' : '2');
  const res = await fetchWithTimeout(CATALOG_API + '/v1/search/items/details?' + qs.toString(), {
    credentials: 'include',
    headers: { accept: 'application/json' }
  });
  if (res.status === 429) throw new Error('目录请求过快，请稍后重试');
  if (!res.ok) throw new Error('读取目录失败 (HTTP ' + res.status + ')');
  const data = await readJson(res);
  const items = ((data && data.data) || [])
    .map(normalizeCatalogItem)
    .filter(Boolean);
  return {
    ok: true,
    items,
    nextCursor: String((data && data.nextPageCursor) || '')
  };
}

async function fetchInventoryType(userId, assetTypeId) {
  const key = userId + ':' + assetTypeId;
  const cached = inventoryCache.get(key);
  if (cached && Date.now() - cached.at < INVENTORY_CACHE_TTL) return cached.rows;
  const rows = [];
  const seen = new Set();
  let cursor = '';
  let page = 0;
  while (page < INVENTORY_MAX_PAGES) {
    const qs = new URLSearchParams();
    qs.set('limit', String(INVENTORY_PAGE_LIMIT));
    qs.set('sortOrder', 'Desc');
    if (cursor) qs.set('cursor', cursor);
    let res;
    try {
      res = await fetchWithTimeout(INVENTORY_API + '/v2/users/' + userId + '/inventory/' + assetTypeId + '?' + qs.toString(), {
        credentials: 'include',
        headers: { accept: 'application/json' }
      });
    } catch (e) {
      if (page === 0) throw new Error('读取我的物品失败，请检查网络');
      break;
    }
    if (res.status === 401 || res.status === 403) {
      if (page === 0) throw new Error('无法读取我的物品，请确认已登录 Roblox');
      break;
    }
    if (res.status === 429) {
      if (page === 0) throw new Error('库存请求过快，请稍后重试');
      break;
    }
    if (!res.ok) {
      if (page === 0) throw new Error('读取我的物品失败 (HTTP ' + res.status + ')');
      break;
    }
    const data = await readJson(res);
    const list = (data && data.data) || [];
    for (const row of list) {
      const assetId = Number(row && (row.assetId || row.id));
      if (!assetId || seen.has(assetId)) continue;
      seen.add(assetId);
      rows.push({
        assetId,
        name: String((row && (row.assetName || row.name)) || ('#' + assetId)),
        created: String((row && row.created) || '')
      });
    }
    const next = data && data.nextPageCursor;
    if (!next || typeof next !== 'string') break;
    cursor = next;
    page += 1;
  }
  inventoryCache.set(key, { rows, at: Date.now() });
  return rows;
}

async function fetchInventoryAllMulti(userId, typeIds) {
  if (inventoryMultiDisabled || typeIds.length < 2) return null;
  const uid = Number(userId);
  const nameById = {};
  const idByName = {};
  for (const id of typeIds) {
    const name = ASSET_TYPE_BY_ID[id];
    if (!name) return null;
    nameById[id] = name;
    idByName[name] = id;
  }
  const cached = inventoryAllCache.get(uid);
  if (cached && Date.now() - cached.at < INVENTORY_CACHE_TTL) {
    const covered = typeIds.every((id) => cached.types.has(id));
    if (covered) return cached.rows.filter((row) => typeIds.includes(row.typeId));
  }
  const rows = [];
  const seen = new Set();
  let cursor = '';
  let page = 0;
  try {
    while (page < INVENTORY_MAX_PAGES) {
      const qs = new URLSearchParams();
      qs.set('limit', String(INVENTORY_PAGE_LIMIT));
      qs.set('sortOrder', 'Desc');
      qs.set('assetTypes', typeIds.map((id) => nameById[id]).join(','));
      if (cursor) qs.set('cursor', cursor);
      const res = await fetchWithTimeout(INVENTORY_API + '/v2/users/' + uid + '/inventory?' + qs.toString(), {
        credentials: 'include',
        headers: { accept: 'application/json' }
      });
      if (!res.ok) {
        if ([400, 401, 403, 404].includes(res.status)) inventoryMultiDisabled = true;
        return null;
      }
      const data = await readJson(res);
      const list = (data && data.data) || [];
      for (const row of list) {
        const assetId = Number(row && (row.assetId || row.id));
        if (!assetId || seen.has(assetId)) continue;
        const rawType = row && (row.assetType != null ? row.assetType : (row.type != null ? row.type : (row.assetTypeId != null ? row.assetTypeId : row.typeId)));
        let typeId = 0;
        if (typeof rawType === 'number') typeId = rawType;
        else if (typeof rawType === 'string') typeId = idByName[rawType] || Number(rawType) || 0;
        else if (rawType && typeof rawType === 'object') typeId = Number(rawType.id) || idByName[rawType.name] || 0;
        if (!typeId || !nameById[typeId]) return null;
        seen.add(assetId);
        rows.push({
          assetId,
          name: String((row && (row.assetName || row.name)) || ('#' + assetId)),
          created: String((row && row.created) || ''),
          typeId
        });
      }
      const next = data && data.nextPageCursor;
      if (!next || typeof next !== 'string') break;
      cursor = next;
      page += 1;
    }
  } catch (e) {
    return null;
  }
  const types = new Set(rows.map((row) => row.typeId));
  typeIds.forEach((id) => types.add(id));
  inventoryAllCache.set(uid, { rows, types, at: Date.now() });
  return rows.filter((row) => typeIds.includes(row.typeId));
}

async function runInventoryPool(tasks, limit) {
  const out = new Array(tasks.length);
  let cursor = 0;
  const worker = async () => {
    while (cursor < tasks.length) {
      const index = cursor;
      cursor += 1;
      out[index] = await tasks[index]();
    }
  };
  const workers = [];
  for (let i = 0; i < Math.min(limit, tasks.length); i += 1) workers.push(worker());
  await Promise.all(workers);
  return out;
}

async function fetchBundleAssetMap(bundleIds) {
  const map = new Map();
  const ids = Array.from(new Set(bundleIds.map(Number).filter((id) => id > 0))).slice(0, 100);
  if (!ids.length) return map;
  try {
    const qs = new URLSearchParams();
    qs.set('bundleIds', ids.join(','));
    const res = await fetchWithTimeout(CATALOG_API + '/v1/bundles/details?' + qs.toString(), {
      credentials: 'include',
      headers: { accept: 'application/json' }
    });
    if (!res.ok) return map;
    const data = await readJson(res);
    const list = Array.isArray(data) ? data : ((data && (data.data || data.bundles)) || []);
    for (const bundle of list) {
      const id = Number(bundle && bundle.id);
      if (!id) continue;
      const assetIds = ((bundle && bundle.items) || [])
        .filter((item) => item && Number(item.id) > 0 && (!item.type || /^asset$/i.test(String(item.type))))
        .map((item) => Number(item.id));
      if (assetIds.length) map.set(id, Array.from(new Set(assetIds)));
    }
  } catch (e) {
  }
  return map;
}

async function fetchInventoryBundles(userId, bundleTypeId) {
  const key = userId + ':bundle:' + bundleTypeId;
  const cached = inventoryBundleCache.get(key);
  if (cached && Date.now() - cached.at < INVENTORY_CACHE_TTL) return cached.rows;
  const rows = [];
  const seen = new Set();
  let cursor = '';
  let limit = '100';
  let loaded = false;
  let failStatus = 0;
  for (let page = 0; page < INVENTORY_MAX_PAGES; page += 1) {
    const requestPage = async () => {
      const qs = new URLSearchParams();
      qs.set('limit', limit);
      if (cursor) qs.set('cursor', cursor);
      return fetchWithTimeout(
        CATALOG_API + '/v1/users/' + userId + '/bundles/' + bundleTypeId + '?' + qs.toString(),
        { credentials: 'include', headers: { accept: 'application/json' } }
      );
    };
    let res = null;
    try {
      res = await requestPage();
      if (res.status === 400 && limit !== '10') {
        limit = '10';
        res = await requestPage();
      }
    } catch (e) {
      failStatus = 0;
      break;
    }
    if (!res.ok) {
      failStatus = res.status;
      break;
    }
    loaded = true;
    const data = await readJson(res);
    const rawList = Array.isArray(data) ? data : ((data && (data.data || data.items)) || []);
    for (const raw of rawList) {
      const id = Number(raw && (raw.id || raw.bundleId));
      if (!id || seen.has(id)) continue;
      seen.add(id);
      rows.push({
        id,
        name: String((raw && (raw.name || raw.bundleName)) || ('#' + id)),
        bundleType: bundleTypeName(raw && (raw.bundleType || raw.outfitType)) || bundleTypeName(bundleTypeId)
      });
    }
    const next = data && data.nextPageCursor;
    if (!next || typeof next !== 'string' || !rawList.length) break;
    cursor = next;
  }
  if (!loaded) throw new Error('读取套装失败' + (failStatus ? ' (HTTP ' + failStatus + ')' : ''));
  const assetMap = await fetchBundleAssetMap(rows.map((row) => row.id));
  for (const row of rows) {
    const assetIds = assetMap.get(row.id);
    if (assetIds && assetIds.length) row.assetIds = assetIds;
  }
  inventoryBundleCache.set(key, { rows, at: Date.now() });
  return rows;
}

async function inventorySearch(userId, assetTypeIds, bundleTypeIds, keyword) {
  const uid = Number(userId) || (await getMe()).id;
  const ids = Array.from(new Set((assetTypeIds || []).map(Number).filter((id) => id > 0)));
  const bundleIds = Array.from(new Set((bundleTypeIds || []).map(Number).filter((id) => id > 0)));
  if (!ids.length && !bundleIds.length) return { ok: true, items: [] };
  const tasks = [];
  let multiRows = null;
  if (ids.length > 1) {
    multiRows = await fetchInventoryAllMulti(uid, ids);
  }
  if (multiRows) {
    const byType = new Map();
    for (const row of multiRows) {
      if (!byType.has(row.typeId)) byType.set(row.typeId, []);
      byType.get(row.typeId).push(row);
    }
    for (const typeId of ids) {
      tasks.push(async () => ({ typeId, rows: byType.get(typeId) || [] }));
    }
  } else {
    for (const typeId of ids) {
      tasks.push(async () => {
        try {
          const rows = await fetchInventoryType(uid, typeId);
          return { typeId, rows };
        } catch (e) {
          return { typeId, rows: [], error: (e && e.message) || '读取我的物品失败' };
        }
      });
    }
  }
  for (const bundleTypeId of bundleIds) {
    tasks.push(async () => {
      try {
        const rows = await fetchInventoryBundles(uid, bundleTypeId);
        return { bundleTypeId, rows };
      } catch (e) {
        return { bundleTypeId, rows: [], error: (e && e.message) || '读取我的套装失败' };
      }
    });
  }
  const results = await runInventoryPool(tasks, 8);
  const errors = results.filter((entry) => entry.error);
  if (errors.length === tasks.length) throw new Error(errors[0].error || '读取我的物品失败');
  const items = [];
  const seen = new Set();
  for (const entry of results) {
    if (entry.bundleTypeId) {
      for (const row of entry.rows) {
        const key = 'bundle:' + row.id;
        if (seen.has(key)) continue;
        seen.add(key);
        items.push({
          id: row.id,
          kind: 'bundle',
          itemType: 'Bundle',
          name: row.name || ('#' + row.id),
          assetTypeId: 0,
          assetType: '',
          bundleType: row.bundleType || bundleTypeName(entry.bundleTypeId),
          price: 0,
          priceStatus: '',
          creatorName: '',
          favoriteCount: 0,
          description: '',
          owned: true,
          created: '',
          assetIds: Array.isArray(row.assetIds) ? row.assetIds.slice() : []
        });
      }
      continue;
    }
    const typeId = Number(entry.typeId);
    for (const row of entry.rows) {
      const id = Number(row.assetId);
      if (!id || seen.has('asset:' + id)) continue;
      seen.add('asset:' + id);
      items.push({
        id,
        kind: 'asset',
        itemType: 'Asset',
        name: row.name || ('#' + id),
        assetTypeId: typeId,
        assetType: ASSET_TYPE_BY_ID[typeId] || '',
        bundleType: '',
        price: 0,
        priceStatus: '',
        creatorName: '',
        favoriteCount: 0,
        description: '',
        owned: true,
        created: row.created || ''
      });
    }
  }
  items.sort((a, b) => String(b.created || '').localeCompare(String(a.created || '')) || Number(b.id) - Number(a.id));
  const kw = String(keyword || '').trim().toLowerCase();
  return { ok: true, items: kw ? items.filter((item) => String(item.name || '').toLowerCase().includes(kw)) : items };
}

async function catalogDetails(ids, tokenOverride) {
  const list = Array.from(new Set((ids || []).map(Number).filter((id) => id > 0)));
  if (!list.length) return { ok: true, items: [] };
  const out = [];
  for (let i = 0; i < list.length; i += 60) {
    const chunk = list.slice(i, i + 60);
    try {
      const res = await postJson(CATALOG_API + '/v1/catalog/items/details', {
        items: chunk.map((id) => ({ itemType: 'Asset', id }))
      }, tokenOverride);
      if (!res.ok) continue;
      const data = await readJson(res);
      for (const raw of ((data && data.data) || [])) {
        const item = normalizeCatalogItem(raw);
        if (item) out.push(item);
      }
    } catch (e) {
    }
  }
  return { ok: true, items: out };
}

async function resolveBundleAssetsFallback(bundleId) {
  const map = await fetchBundleAssetMap([bundleId]);
  const ids = map.get(bundleId) || [];
  if (!ids.length) return null;
  const assets = [];
  await Promise.all(ids.map(async (assetId) => {
    const card = await fetchAssetCard(assetId);
    if (!card) return;
    assets.push({
      id: assetId,
      type: card.assetType || '',
      typeId: card.assetTypeId || 0
    });
  }));
  if (!assets.length) return null;
  return { id: bundleId, kind: 'assets', assetTypeId: 0, assetType: '', bundleType: '', assets };
}

async function lookupItem(id, kind) {
  const itemId = Number(id);
  if (!Number.isFinite(itemId) || itemId <= 0) return { ok: false };
  let item = null;
  if (kind === 'bundle') {
    item = await fetchBundleCard(itemId);
    if (!item || !(item.assets || []).length) item = (await resolveBundleAssetsFallback(itemId)) || item;
  } else if (kind === 'asset') {
    item = await fetchAssetCard(itemId);
  } else {
    item = itemId < 100000
      ? (await fetchBundleCard(itemId)) || (await fetchAssetCard(itemId))
      : (await fetchAssetCard(itemId)) || (await fetchBundleCard(itemId));
    if (!item) item = await resolveBundleAssetsFallback(itemId);
  }
  if (!item) return { ok: false };
  return { ok: true, item };
}

async function fetchThumbnails(payload) {
  const assetIds = Array.from(new Set(((payload && payload.assetIds) || []).map(Number).filter((id) => id > 0)));
  const bundleIds = Array.from(new Set(((payload && payload.bundleIds) || []).map(Number).filter((id) => id > 0)));
  const result = {};
  const request = async (url) => {
    try {
      const res = await fetchWithTimeout(url, { credentials: 'include' });
      if (!res.ok) return [];
      const data = await readJson(res);
      return (data && data.data) || [];
    } catch (e) {
      return [];
    }
  };
  for (let i = 0; i < assetIds.length; i += 50) {
    const chunk = assetIds.slice(i, i + 50);
    const missing = chunk.filter((id) => !thumbCache.has('a' + id));
    if (missing.length) {
      const rows = await request(
        THUMB_API + '/v1/assets?assetIds=' + missing.join(',') + '&size=150x150&format=Png&isCircular=false'
      );
      for (const row of rows) {
        const id = Number(row && row.targetId);
        if (id && row.imageUrl) {
          thumbCache.set('a' + id, row.imageUrl);
          result['a' + id] = row.imageUrl;
        }
      }
    }
    for (const id of chunk) {
      if (thumbCache.has('a' + id)) result['a' + id] = thumbCache.get('a' + id);
    }
  }
  for (let i = 0; i < bundleIds.length; i += 50) {
    const chunk = bundleIds.slice(i, i + 50);
    const missing = chunk.filter((id) => !thumbCache.has('b' + id));
    if (missing.length) {
      const rows = await request(
        THUMB_API + '/v1/bundles/thumbnails?bundleIds=' + missing.join(',') + '&size=150x150&format=Png&isCircular=false'
      );
      for (const row of rows) {
        const id = Number(row && row.targetId);
        if (id && row.imageUrl) {
          thumbCache.set('b' + id, row.imageUrl);
          result['b' + id] = row.imageUrl;
        }
      }
    }
    for (const id of chunk) {
      if (thumbCache.has('b' + id)) result['b' + id] = thumbCache.get('b' + id);
    }
  }
  return { ok: true, thumbs: result };
}

async function fetchOutfitThumbs(ids) {
  const list = Array.from(new Set((ids || []).map(Number).filter((id) => id > 0)));
  const result = {};
  for (let i = 0; i < list.length; i += 50) {
    const chunk = list.slice(i, i + 50);
    const missing = chunk.filter((id) => !outfitThumbCache.has(id));
    if (missing.length) {
      try {
        const res = await fetchWithTimeout(
          THUMB_API + '/v1/users/outfits?userOutfitIds=' + missing.join(',') + '&size=150x150&format=Png&isCircular=false',
          { credentials: 'include' }
        );
        if (res.ok) {
          const data = await readJson(res);
          for (const row of ((data && data.data) || [])) {
            const id = Number(row && row.targetId);
            if (id && row.imageUrl) {
              outfitThumbCache.set(id, row.imageUrl);
              result[id] = row.imageUrl;
            }
          }
        }
      } catch (e) {
      }
    }
    for (const id of chunk) {
      if (outfitThumbCache.has(id)) result[id] = outfitThumbCache.get(id);
    }
  }
  return { ok: true, thumbs: result };
}

async function redrawThumbnail() {
  try {
    await postJson(AVATAR_API + '/v1/avatar/redraw-thumbnail', {});
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message || String(e) };
  }
}

async function fetchAvatarRules() {
  if (avatarRulesCache) return avatarRulesCache;
  const res = await fetchWithTimeout(AVATAR_API + '/v1/avatar-rules', {
    credentials: 'include'
  });
  if (!res.ok) throw new Error('读取饰品微调规则失败 (HTTP ' + res.status + ')');
  const data = await readJson(res);
  const rules = {
    accessoryRefinementTypes: Array.isArray(data && data.accessoryRefinementTypes)
      ? data.accessoryRefinementTypes.map(Number).filter((id) => id > 0)
      : [],
    accessoryRefinementLowerBounds: (data && data.accessoryRefinementLowerBounds) || {},
    accessoryRefinementUpperBounds: (data && data.accessoryRefinementUpperBounds) || {},
    scales: sanitizeScaleRules(data && data.scales),
    bodyColorsPalette: Array.isArray(data && data.bodyColorsPalette)
      ? data.bodyColorsPalette
        .map((entry) => ({ hexColor: renderHex(entry && entry.hexColor) }))
        .filter((entry) => entry.hexColor)
      : []
  };
  avatarRulesCache = rules;
  return rules;
}

function normalizeAssetList(rawAssets) {
  return (rawAssets || [])
    .map((item) => {
      if (item && typeof item === 'object') {
        const rawType = item.assetType || item.type || '';
        return {
          id: Number(item.id),
          name: String(item.name || ''),
          type: typeNameFrom(rawType),
          typeId: typeIdFrom(rawType) || Number(item.typeId) || 0,
          meta: sanitizeMeta(item.meta)
        };
      }
      return { id: Number(item), name: '', type: '', typeId: 0, meta: null };
    })
    .filter((item) => Number.isFinite(item.id) && item.id > 0);
}

function normalizeDraftAssets(rawAssets) {
  return normalizeAssetList(rawAssets).map((item) => {
    const type = item.type || ASSET_TYPE_BY_ID[item.typeId] || '';
    const typeId = item.typeId || typeIdFrom(type);
    return {
      id: item.id,
      name: item.name || '',
      type,
      typeId,
      meta: sanitizeMeta(item.meta)
    };
  });
}

function poolLimitMessage(list) {
  let accessory = 0;
  let clothing = 0;
  const makeupCounts = { eyebrow: 0, eyelash: 0, other: 0 };
  for (const item of list) {
    if (!isAllowedAssetItem(item)) continue;
    const makeupKind = makeupKindOf(item);
    if (makeupKind) {
      makeupCounts[makeupKind] += 1;
      continue;
    }
    if (item.type === 'Hair' || item.type === 'HairAccessory' || Number(item.typeId) === 41) {
      accessory += 1;
      clothing += 1;
      continue;
    }
    if (ACCESSORY_TYPES.has(item.type) || ACCESSORY_TYPE_IDS.has(item.typeId)) accessory += 1;
    else if (CLOTHING_TYPES.has(item.type) || CLOTHING_TYPE_IDS.has(item.typeId)) clothing += 1;
  }
  if (makeupCounts.eyebrow > 1) return LIMIT_EYEBROW;
  if (makeupCounts.eyelash > 1) return LIMIT_EYELASH;
  if (makeupCounts.other > MAX_MAKEUP_OTHER) return LIMIT_MAKEUP;
  if (accessory > MAX_ACCESSORY_POOL && clothing > MAX_CLOTHING_POOL) return LIMIT_BOTH;
  if (clothing > MAX_CLOTHING_POOL) return LIMIT_CLOTHING;
  if (accessory > MAX_ACCESSORY_POOL) return LIMIT_ACCESSORY;
  return '';
}

function renderHex(raw) {
  if (raw && typeof raw === 'object') {
    const r = Number(raw.r != null ? raw.r : raw.R);
    const g = Number(raw.g != null ? raw.g : raw.G);
    const b = Number(raw.b != null ? raw.b : raw.B);
    if ([r, g, b].every(Number.isFinite)) {
      const scale = (r > 1 || g > 1 || b > 1) ? 1 : 255;
      raw = [r, g, b]
        .map((channel) => Math.round(channel * scale).toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
    }
  }
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    raw = (raw & 0xffffff).toString(16).padStart(6, '0').toUpperCase();
  }
  const hex = String(raw == null ? '' : raw).replace(/^#/, '').toUpperCase();
  return /^[0-9A-F]{6}$/.test(hex) ? '#' + hex : '';
}

function renderColors(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const out = {};
  for (const key of BODY_COLOR_KEYS) {
    const value = source[key] != null ? source[key] : source[key.replace('Color', 'Color3')];
    out[key] = renderHex(value) || '#A3A2A5';
  }
  return out;
}

function sanitizeScaleRules(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const out = {};
  for (const key of ['height', 'width', 'head', 'depth', 'proportion', 'bodyType']) {
    const rule = raw[key];
    if (!rule || typeof rule !== 'object') continue;
    const min = Number(rule.min);
    const max = Number(rule.max);
    const increment = Number(rule.increment);
    if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) continue;
    out[key] = {
      min,
      max,
      increment: Number.isFinite(increment) && increment > 0 ? increment : 0.01
    };
  }
  return Object.keys(out).length ? out : null;
}

function buildAvatarUpdate(assets, avatarType, previous, rawColors, rawScales, rawEmotes) {
  const modelAssets = assets.filter((item) => !isBackgroundItem(item) && !isEmoteItem(item));
  const updateTypes = ['UpdateAssets'];
  const updateAvatarModel = {
    assets: modelAssets.map((item) => {
      const meta = sanitizeMeta(item.meta);
      return meta ? { id: item.id, meta } : { id: item.id };
    })
  };
  const desiredType = avatarTypeValue(avatarType) || avatarTypeValue(previous.playerAvatarType) || 3;
  const previousType = avatarTypeValue(previous.playerAvatarType) || 3;
  if (desiredType !== previousType) {
    updateTypes.push('UpdateAvatarType');
    updateAvatarModel.playerAvatarType = desiredType === 1 ? 'R6' : 'R15';
  }
  const previousColors = renderColors(previous.bodyColors);
  const desiredColors = rawColors ? renderColors(rawColors) : previousColors;
  if (BODY_COLOR_KEYS.some((key) => desiredColors[key] !== previousColors[key])) {
    updateTypes.push('UpdateBodyColors');
    updateAvatarModel.bodyColors = desiredColors;
  }
  if (desiredType !== 1) {
    const previousScales = normalizeScales(previous.scales) || Object.assign({}, DEFAULT_SCALES);
    const desiredScales = rawScales ? (normalizeScales(rawScales) || previousScales) : previousScales;
    if (Object.keys(DEFAULT_SCALES).some((key) => Math.abs(desiredScales[key] - previousScales[key]) > 0.0001)) {
      updateTypes.push('UpdateScales');
      updateAvatarModel.scales = desiredScales;
    }
  }
  const avatarDefinition = { updateAvatarModel };
  const background = assets.find(isBackgroundItem);
  const backgroundId = background ? Number(background.id) || 0 : 0;
  const previousBackgroundId = Number(previous.backgroundId) || 0;
  const configUpdate = {};
  if (backgroundId !== previousBackgroundId) {
    updateTypes.push('UpdateBackground');
    configUpdate.backgroundRequestModel = { id: backgroundId };
  }
  const previousEmotes = normalizeEmotes(previous.emotes);
  const desiredEmotes = rawEmotes !== undefined && rawEmotes !== null
    ? normalizeEmotes(rawEmotes)
    : previousEmotes;
  if (!sameEmotes(previousEmotes, desiredEmotes)) {
    updateTypes.push('UpdateEmotes');
    configUpdate.emoteRequestModels = desiredEmotes.map((entry) => ({
      assetId: entry.assetId,
      position: entry.position
    }));
  }
  if (Object.keys(configUpdate).length) avatarDefinition.updateAvatarConfig = configUpdate;
  return {
    body: { updateTypes, avatarDefinition },
    avatarType: desiredType === 1 ? 'R6' : 'R15',
    bodyColors: desiredColors,
    emotes: desiredEmotes,
    scales: desiredType === 1
      ? (normalizeScales(previous.scales) || Object.assign({}, DEFAULT_SCALES))
      : (normalizeScales(rawScales) || normalizeScales(previous.scales) || Object.assign({}, DEFAULT_SCALES))
  };
}

function saveInvalidAssetNames(data, assets, update) {
  const byId = new Map();
  for (const item of assets) {
    const id = Number(item.id);
    if (!Number.isFinite(id) || id <= 0 || byId.has(id)) continue;
    byId.set(id, String(item.name || '').trim() || ('#' + id));
  }
  const ids = new Set();
  const scan = (value, depth) => {
    if (value == null || depth > 5) return;
    if (Array.isArray(value)) {
      value.forEach((entry) => scan(entry, depth + 1));
      return;
    }
    if (typeof value === 'number') {
      if (byId.has(value)) ids.add(value);
      return;
    }
    if (typeof value === 'string') {
      const trimmed = value.trim();
      const direct = Number(trimmed);
      if (byId.has(direct)) ids.add(direct);
      const matches = trimmed.match(/\d+/g) || [];
      matches.forEach((raw) => {
        const id = Number(raw);
        if (byId.has(id)) ids.add(id);
      });
      return;
    }
    if (typeof value === 'object') {
      ['id', 'assetId', 'assetID'].forEach((key) => {
        if (value[key] != null) scan(value[key], depth + 1);
      });
      ['invalidAssets', 'invalidAssetIds', 'invalidIds', 'assetIds', 'assets', 'failedAssets', 'errors', 'details', 'validation', 'userMessage', 'message'].forEach((key) => {
        if (value[key] != null) scan(value[key], depth + 1);
      });
    }
  };
  scan(data, 0);
  let text = '';
  try {
    text = JSON.stringify(data || {}).toLowerCase();
  } catch (e) {
    text = String(data || '').toLowerCase();
  }
  const backgrounds = assets.filter(isBackgroundItem);
  const backgroundNames = Array.from(new Set(backgrounds.map((item) => String(item.name || '').trim() || ('#' + Number(item.id)))));
  const updateTypes = update && update.body && Array.isArray(update.body.updateTypes) ? update.body.updateTypes : [];
  const backgroundTouched = updateTypes.includes('UpdateBackground') && backgroundNames.length > 0;
  const backgroundBlocked = backgroundTouched && (/background|premium|plus|membership|subscription|背景|会员|订阅/i.test(text) || ids.size >= byId.size);
  if (backgroundBlocked) return backgroundNames;
  const picked = Array.from(ids).map((id) => byId.get(id)).filter(Boolean);
  if (picked.length) return Array.from(new Set(picked));
  const named = Array.from(byId.values()).filter((name) => name.length >= 4 && text.includes(name.toLowerCase()));
  if (named.length) return Array.from(new Set(named));
  return [];
}

async function saveAvatarDraft(rawAssets, playerAvatarType, tokenOverride, rawColors, rawScales, rawEmotes) {
  const assets = normalizeDraftAssets(rawAssets);
  if (!assets.length) throw new Error('形象中没有物品');
  const limitError = poolLimitMessage(assets);
  if (limitError) throw new Error(limitError);
  const previous = await fetchCurrentAvatar();
  const update = buildAvatarUpdate(assets, playerAvatarType, previous, rawColors, rawScales, rawEmotes);
  const res = await requestJson('PATCH', AVATAR_API + '/v4/avatar', update.body, tokenOverride);
  const data = await readJson(res);
  const itemsError = (detail) => {
    const err = new Error(detail || '保存失败');
    err.items = saveInvalidAssetNames(data, assets, update);
    return err;
  };
  if (!res.ok) {
    const detail = errorDetail(data);
    throw itemsError(detail);
  }
  const validation = (data && data.validation) || {};
  const invalid = (data && data.invalidAssets) || validation.invalidAssets || [];
  if ((data && data.success === false) || (Array.isArray(invalid) && invalid.length)) {
    throw itemsError(errorDetail(data));
  }
  renderBaseCache = null;
  return {
    ok: true,
    total: assets.length,
    ids: assets.map((item) => item.id),
    invalid: [],
    assets,
    playerAvatarType: update.avatarType,
    bodyColors: update.bodyColors,
    emotes: update.emotes,
    scales: update.scales
  };
}

async function renderBase() {
  if (renderBaseCache && Date.now() - renderBaseCache.at < 30000) return renderBaseCache.data;
  const model = await fetchCurrentAvatar();
  const data = {
    bodyColors: renderColors(model.bodyColors),
    scales: normalizeScales(model.scales) || Object.assign({}, DEFAULT_SCALES),
    playerAvatarType: avatarTypeValue(model.playerAvatarType) === 1 ? 'R6' : 'R15'
  };
  renderBaseCache = { data, at: Date.now() };
  return data;
}

function renderCacheKey(mode, assets, avatarType, colors, scales) {
  return mode + '|' + avatarType + '|' + JSON.stringify(assets.map((item) => ({
    id: item.id,
    meta: sanitizeMeta(item.meta) || null
  }))) + '|' + BODY_COLOR_KEYS.map((key) => colors[key]).join(',')
    + '|' + Object.keys(DEFAULT_SCALES).map((key) => scales[key]).join(',');
}

function bufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function resolveUrl(value, base) {
  const raw = String(value || '');
  if (!raw) return '';
  try {
    return new URL(raw, base).href;
  } catch (e) {
    return raw;
  }
}

function rbxCdnUrl(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  const path = raw.replace(/^\/+/, '');
  if (!path) return '';
  let hash = 31;
  for (let i = 0; i < path.length; i += 1) hash ^= path.charCodeAt(i);
  return 'https://t' + (hash % 8) + '.rbxcdn.com/' + path;
}

const renderTextureCache = new Map();

async function hydrateRender3d(payload) {
  const modelUrl = resolveUrl(payload.imageUrl, THUMB_API);
  if (!modelUrl) throw new Error('缺少 3D 模型地址');
  const data = await fetchWithTimeout(modelUrl, { credentials: 'omit' }, 30000);
  if (!data.ok) throw new Error('读取 3D 形象失败 (HTTP ' + data.status + ')');
  const info = await readJson(data);
  if (!info || !info.obj) throw new Error('3D 形象数据无效');
  const objUrl = rbxCdnUrl(info.obj);
  const mtlUrl = info.mtl ? rbxCdnUrl(info.mtl) : '';
  const objRes = await fetchWithTimeout(objUrl, { credentials: 'omit' }, 30000);
  if (!objRes.ok) throw new Error('读取 3D 模型失败 (OBJ HTTP ' + objRes.status + ')');
  let mtl = '';
  if (mtlUrl) {
    try {
      const mtlRes = await fetchWithTimeout(mtlUrl, { credentials: 'omit' }, 30000);
      if (mtlRes.ok) mtl = await mtlRes.text();
    } catch (e) {
    }
  }
  const obj = await objRes.text();
  const textures = [];
  const list = Array.isArray(info.textures) ? info.textures : [];
  const mapRefs = [];
  for (const line of mtl.split(/\r?\n/)) {
    const match = line.trim().match(/^map_Kd\s+(.+)$/i);
    if (!match) continue;
    const tokens = match[1].replace(/\\ /g, ' ').trim().split(/\s+/);
    const ref = tokens[tokens.length - 1];
    if (ref) mapRefs.push(ref);
  }
  const refs = [];
  if (mapRefs.length) {
    refs.push(...mapRefs);
  } else {
    for (const entry of list) {
      const raw = typeof entry === 'string'
        ? entry
        : (entry && (entry.url || entry.textureUrl || entry.imageUrl)) || '';
      if (raw) refs.push(raw);
    }
  }
  const seenUrls = new Set();
  const jobs = [];
  refs.forEach((raw, index) => {
    const url = rbxCdnUrl(raw);
    if (!url || seenUrls.has(url)) return;
    seenUrls.add(url);
    jobs.push({ raw, url, index });
  });
  await runInventoryPool(jobs.map((job) => async () => {
    const { raw, url, index } = job;
    const cleanRaw = String(raw).split('?')[0].replace(/\\/g, '/');
    const name = decodeURIComponent(cleanRaw.slice(cleanRaw.lastIndexOf('/') + 1)) || ('texture' + index);
    const cached = renderTextureCache.get(url);
    if (cached && Date.now() - cached.at < 1800000) {
      textures.push({ name, url: String(url).split('?')[0], index, dataUrl: cached.dataUrl });
      return;
    }
    try {
      const res = await fetchWithTimeout(url, { credentials: 'omit' }, 30000);
      if (!res.ok) return;
      const contentType = res.headers.get('content-type') || 'image/png';
      const buf = await res.arrayBuffer();
      const dataUrl = 'data:' + contentType + ';base64,' + bufferToBase64(buf);
      renderTextureCache.set(url, { dataUrl, at: Date.now() });
      if (renderTextureCache.size > 160) {
        const oldest = Array.from(renderTextureCache.keys()).slice(0, renderTextureCache.size - 160);
        for (const key of oldest) renderTextureCache.delete(key);
      }
      textures.push({
        name,
        url: String(url).split('?')[0],
        index,
        dataUrl
      });
    } catch (e) {
    }
  }), 10);
  textures.sort((a, b) => a.index - b.index);
  return {
    camera: info.camera || null,
    aabb: info.aabb || null,
    obj,
    mtl,
    textures
  };
}

async function requestAvatarRender(requestBody) {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const res = await postJson(AVATAR_API + '/v1/avatar/render', requestBody);
    const data = await readJson(res);
    if (!res.ok) {
      const detail = errorDetail(data);
      if (/limit|too many/i.test(detail)) throw new Error(LIMIT_MESSAGE);
      throw new Error(detail || '形象预览生成失败 (HTTP ' + res.status + ')');
    }
    const state = String((data && data.state) || '');
    if (state === 'Pending' || state === 'InReview') {
      await new Promise((resolve) => setTimeout(resolve, 200));
      continue;
    }
    if (state === 'Completed' && data && data.imageUrl) return String(data.imageUrl);
    throw new Error(errorDetail(data) || '形象预览生成失败（' + (state || '无响应') + '）');
  }
  throw new Error('形象预览生成超时');
}

async function renderAvatarDraft(rawAssets, mode, avatarType, rawColors, rawScales) {
  const assets = normalizeDraftAssets(rawAssets)
    .filter((item) => !isBackgroundItem(item) && !isAnimationItem(item) && !isEmoteItem(item));
  const renderMode = mode === '3d' ? '3d' : '2d';
  const base = await renderBase();
  const typeValue = avatarTypeValue(avatarType) || avatarTypeValue(base.playerAvatarType) || 3;
  const playerAvatarType = typeValue === 1 ? 'R6' : 'R15';
  const bodyColors = rawColors ? renderColors(rawColors) : base.bodyColors;
  const scales = playerAvatarType === 'R6'
    ? base.scales
    : (rawScales ? (normalizeScales(rawScales) || base.scales) : base.scales);
  const key = renderCacheKey(renderMode, assets, playerAvatarType, bodyColors, scales);
  const cached = renderCache.get(key);
  if (cached && Date.now() - cached.at < RENDER_CACHE_TTL) return Object.assign({ ok: true }, cached.value, { cached: true });
  const makeBody = (thumbnailId) => ({
    avatarDefinition: {
      assets: assets.map((item) => {
        const entry = { id: String(item.id) };
        const meta = sanitizeMeta(item.meta);
        if (meta) entry.meta = meta;
        return entry;
      }),
      bodyColors,
      playerAvatarType: { playerAvatarType },
      scales
    },
    thumbnailConfig: {
      thumbnailId,
      thumbnailType: renderMode,
      size: '420x420'
    }
  });
  let imageUrl = '';
  let lastError = null;
  const candidates = [3, 1];
  for (const thumbnailId of candidates) {
    try {
      imageUrl = await requestAvatarRender(makeBody(thumbnailId));
      break;
    } catch (e) {
      lastError = e;
      const message = String((e && e.message) || '');
      if (renderMode !== '3d' || /未登录|上限/.test(message)) throw e;
    }
  }
  if (!imageUrl) throw lastError || new Error('形象预览生成失败');
  let value;
  if (renderMode === '3d') {
    value = { model: await hydrateRender3d({ imageUrl }) };
  } else {
    value = { url: imageUrl };
  }
  renderCache.set(key, { value, at: Date.now() });
  if (renderCache.size > 24) {
    const oldest = Array.from(renderCache.keys()).slice(0, renderCache.size - 24);
    for (const item of oldest) renderCache.delete(item);
  }
  return Object.assign({ ok: true }, value);
}

async function fetchOutfitDetails(id) {
  const outfitId = Number(id);
  if (!Number.isFinite(outfitId) || outfitId <= 0) throw new Error('无效的装扮 ID');
  const res = await fetchWithTimeout(AVATAR_API + '/v4/outfits/' + outfitId + '/details', {
    credentials: 'include'
  });
  if (!res.ok) throw new Error('读取装扮失败 (HTTP ' + res.status + ')');
  const data = await readJson(res);
  const model = data && data.outfitModel;
  if (!model) throw new Error('读取装扮失败');
  return {
    ok: true,
    assets: normalizeDraftAssets(model.assets || []),
    bodyColors: model.bodyColors || null,
    scales: normalizeScales(model.scale || model.scales),
    playerAvatarType: avatarTypeValue(model.playerAvatarType)
  };
}

function avatarTypeValue(raw) {
  if (typeof raw === 'number') {
    return raw === 1 ? 1 : (raw === 3 ? 3 : 0);
  }
  if (typeof raw === 'string') {
    if (/^r6$/i.test(raw) || raw === '1') return 1;
    if (/^r15$/i.test(raw) || raw === '3') return 3;
  }
  return 0;
}

function normalizeScales(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const keys = ['height', 'width', 'head', 'depth', 'proportion', 'bodyType'];
  const out = {};
  for (const key of keys) {
    const value = Number(raw[key]);
    if (!Number.isFinite(value)) return null;
    out[key] = value;
  }
  return out;
}

async function fetchOutfits() {
  const me = await getMe();
  const items = [];
  let token = '';
  let page = 1;
  while (page <= 5) {
    const qs = new URLSearchParams();
    qs.set('outfitType', 'Avatar');
    qs.set('page', String(page));
    qs.set('itemsPerPage', '50');
    if (token) qs.set('paginationToken', token);
    const res = await fetchWithTimeout(AVATAR_API + '/v2/avatar/users/' + me.id + '/outfits?' + qs.toString(), {
      credentials: 'include'
    });
    if (!res.ok) {
      throw new Error(res.status === 429 ? '请求过快，请稍后重试' : '读取形象失败 (HTTP ' + res.status + ')');
    }
    const data = await readJson(res);
    const rows = (data && data.data) || [];
    for (const raw of rows) {
      const id = Number(raw && raw.id);
      if (!id) continue;
      const outfitType = String((raw && raw.outfitType) || 'Avatar');
      if (!/^avatar$/i.test(outfitType)) continue;
      if (raw && raw.isEditable === false) continue;
      items.push({
        id,
        name: String((raw && raw.name) || ('#' + id)),
        isEditable: true,
        outfitType: 'Avatar'
      });
    }
    token = String((data && data.paginationToken) || '');
    if (!token || !rows.length) break;
    page += 1;
  }
  return { ok: true, items };
}

async function buildOutfitUpdateModel(name, rawAssets, playerAvatarType) {
  const outfitName = String(name || '').trim();
  if (!outfitName) throw new Error('请输入装扮名称');
  if (outfitName.length > 50) throw new Error('装扮名称不能超过 50 个字符');
  const avatarRes = await fetchWithTimeout(AVATAR_API + '/v4/avatar?selectionTypes=AvatarModel', {
    credentials: 'include'
  });
  if (!avatarRes.ok) throw new Error('读取当前形象失败');
  const avatarData = await readJson(avatarRes);
  const model = avatarData && avatarData.avatarModel;
  if (!model) throw new Error('读取当前形象失败');
  const draftAssets = Array.isArray(rawAssets) && rawAssets.length ? normalizeDraftAssets(rawAssets) : null;
  const sourceAssets = draftAssets || model.assets || [];
  const assets = sourceAssets
    .filter((item) => !isBackgroundItem(item))
    .map((item) => {
      const id = Number(item && item.id);
      const meta = sanitizeMeta(item && item.meta);
      const entry = { id };
      if (meta) entry.meta = meta;
      return entry;
    })
    .filter((item) => item.id > 0);
  const update = { name: outfitName, assets };
  const bodyColors = model.bodyColors || null;
  if (bodyColors) {
    const colors = {};
    const mapping = {
      headColor: 'headColor',
      torsoColor: 'torsoColor',
      rightArmColor: 'rightArmColor',
      leftArmColor: 'leftArmColor',
      rightLegColor: 'rightLegColor',
      leftLegColor: 'leftLegColor'
    };
    let ok = true;
    for (const src of Object.keys(mapping)) {
      if (bodyColors[src] == null) {
        ok = false;
        break;
      }
      colors[src] = String(bodyColors[src]).replace(/^#/, '');
    }
    if (ok) update.bodyColors = colors;
  }
  const scale = normalizeScales(model.scales || model.scale);
  if (scale) update.scale = scale;
  const avatarType = avatarTypeValue(playerAvatarType) || avatarTypeValue(model.playerAvatarType);
  if (avatarType) update.playerAvatarType = avatarType;
  return { update, outfitName };
}

async function saveOutfit(name, rawAssets, playerAvatarType, tokenOverride) {
  const { update, outfitName } = await buildOutfitUpdateModel(name, rawAssets, playerAvatarType);
  const res = await postJson(AVATAR_API + '/v4/outfits/create', {
    outfitDefinition: { updateOutfitModel: update }
  }, tokenOverride);
  const data = await readJson(res);
  if (!res.ok || (data && data.success === false)) {
    throw new Error(errorDetail(data) || '保存装扮失败');
  }
  return { ok: true, name: outfitName };
}

async function updateOutfit(id, name, rawAssets, playerAvatarType, tokenOverride) {
  const outfitId = Number(id);
  if (!Number.isFinite(outfitId) || outfitId <= 0) throw new Error('无效的装扮 ID');
  const { update, outfitName } = await buildOutfitUpdateModel(name, rawAssets, playerAvatarType);
  const res = await requestJson('PATCH', AVATAR_API + '/v4/outfits/' + outfitId, {
    updateTypes: ['UpdateAvatarType', 'UpdateBodyColors', 'UpdateAssets', 'UpdateScales'],
    outfitDefinition: { updateOutfitModel: update }
  }, tokenOverride);
  const data = await readJson(res);
  if (!res.ok || (data && data.success === false)) {
    throw new Error(errorDetail(data) || '更新装扮失败');
  }
  return { ok: true, name: outfitName };
}

async function deleteOutfit(id, tokenOverride) {
  const outfitId = Number(id);
  if (!Number.isFinite(outfitId) || outfitId <= 0) throw new Error('无效的装扮 ID');
  const res = await postJson(AVATAR_API + '/v1/outfits/' + outfitId + '/delete', {}, tokenOverride);
  if (!res.ok) {
    const data = await readJson(res);
    throw new Error(errorDetail(data) || '删除装扮失败');
  }
  return { ok: true };
}

async function renameOutfit(id, name, tokenOverride) {
  const outfitId = Number(id);
  const outfitName = String(name || '').trim();
  if (!Number.isFinite(outfitId) || outfitId <= 0) throw new Error('无效的装扮 ID');
  if (!outfitName) throw new Error('请输入装扮名称');
  if (outfitName.length > 50) throw new Error('装扮名称不能超过 50 个字符');
  const res = await requestJson('PATCH', AVATAR_API + '/v4/outfits/' + outfitId, {
    updateTypes: ['UpdateName'],
    outfitDefinition: { updateOutfitModel: { name: outfitName } }
  }, tokenOverride);
  const data = await readJson(res);
  if (!res.ok || (data && data.success === false)) {
    throw new Error(errorDetail(data) || '重命名装扮失败');
  }
  return { ok: true, name: outfitName };
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || !msg.type) return;
  if (msg.locale) apiLocale = String(msg.locale);
  const respond = (payload) => sendResponse(payload);
  const fail = (e) => {
    const payload = { ok: false, error: (e && e.message) || String(e) };
    if (e && Array.isArray(e.items)) payload.items = e.items;
    respond(payload);
  };

  if (msg.type === 'status') {
    getMe()
      .then((me) => respond({
        ok: true,
        user: {
          id: me.id,
          name: me.name,
          displayName: me.displayName,
          avatarUrl: ''
        }
      }))
      .catch(fail);
    return true;
  }
  if (msg.type === 'avatar') {
    fetchCurrentAvatar()
      .then((model) => respond({
        ok: true,
        ids: model.assets.map((item) => item.id),
        assets: model.assets,
        total: model.assets.length,
        bodyColors: model.bodyColors,
        scales: model.scales,
        playerAvatarType: model.playerAvatarType,
        emotes: model.emotes || []
      }))
      .catch(fail);
    return true;
  }
  if (msg.type === 'current') {
    fetchCurrentAssets()
      .then((assets) => respond({ ok: true, ids: assets.map((item) => item.id), total: assets.length }))
      .catch(fail);
    return true;
  }
  if (msg.type === 'catalog') {
    catalogSearch(msg.params || {})
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'inventory') {
    inventorySearch(msg.userId, msg.assetTypeIds || [], msg.bundleTypeIds || [], msg.keyword || '')
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'catalogDetails') {
    catalogDetails(msg.ids || [], msg.csrfToken)
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'lookupItem') {
    lookupItem(msg.id, msg.kind || '')
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'thumbnails') {
    fetchThumbnails(msg)
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'outfitThumbs') {
    fetchOutfitThumbs(msg.ids || [])
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'redraw') {
    redrawThumbnail()
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'avatarRules') {
    fetchAvatarRules()
      .then((rules) => respond(Object.assign({ ok: true }, rules)))
      .catch(fail);
    return true;
  }
  if (msg.type === 'saveAvatarDraft') {
    saveAvatarDraft(msg.assets || [], msg.playerAvatarType, msg.csrfToken, msg.bodyColors, msg.scales, msg.emotes)
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'renderAvatar') {
    renderAvatarDraft(msg.assets || [], msg.mode, msg.playerAvatarType, msg.bodyColors, msg.scales)
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'outfits') {
    fetchOutfits()
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'saveOutfit') {
    saveOutfit(msg.name, msg.assets, msg.playerAvatarType, msg.csrfToken)
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'updateOutfit') {
    updateOutfit(msg.id, msg.name, msg.assets, msg.playerAvatarType, msg.csrfToken)
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'outfitDetails') {
    fetchOutfitDetails(msg.id)
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'deleteOutfit') {
    deleteOutfit(msg.id, msg.csrfToken)
      .then(respond)
      .catch(fail);
    return true;
  }
  if (msg.type === 'renameOutfit') {
    renameOutfit(msg.id, msg.name, msg.csrfToken)
      .then(respond)
      .catch(fail);
    return true;
  }
});