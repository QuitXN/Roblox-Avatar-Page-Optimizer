(function () {
  const parts = globalThis.__AVATAR_RENDER_PARTS__ || {};
  const cache = new Map();
  const load = (id) => {
    if (cache.has(id)) return cache.get(id).exports;
    const factory = parts[id];
    if (!factory) throw new Error('[RobloxLocalRenderer] missing module: ' + id);
    const module = { exports: {} };
    cache.set(id, module);
    factory(load, module, module.exports, (name) => {
      throw new Error('[RobloxLocalRenderer] lazy module unavailable: ' + name);
    });
    return module.exports;
  };
  const THREE = globalThis.__AVATAR_THREE_LOCAL__;
  if (!THREE) throw new Error('[RobloxLocalRenderer] three bundle missing');
  const rendererChunk = load('chunk-28');
  rendererChunk.Ic();
  const detail = rendererChunk.vb;
  globalThis.RobloxLocalRenderer = {
    THREE,
    AvatarRenderer: rendererChunk.Hc,
    AssetTypes: detail.AssetTypeIds,
    BodyPartTypes: new Set(detail.BodyPartAssetTypeIds),
    AccessoryTypes: new Set(detail.AccessoryAssetTypeIds),
    ClothingTypes: new Set(detail.ClothingAssetTypeIds),
    MakeupTypes: new Set(detail.MakeupAssetTypeIds)
  };
})();