(() => {
  const APP_ID = 'acsh-app';
  if (document.getElementById(APP_ID)) return;

  const DEFAULT_ENTRY = 'tshirt-acc';

  const AUTO_LANG = (() => {
    const list = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || 'zh'];
    const first = String(list[0] || 'zh').toLowerCase();
    return first.startsWith('zh') ? 'zh' : 'en';
  })();
  const lang = AUTO_LANG;
  const API_LOCALE = lang === 'zh' ? 'zh-CN' : 'en-US';

  let savedViewportContent = null;
  let addedViewportMeta = null;
  function enablePageZoom() {
    try {
      let meta = document.querySelector('meta[name="viewport"]');
      const head = document.head || document.documentElement;
      if (!meta) {
        if (!head) return;
        meta = document.createElement('meta');
        meta.setAttribute('name', 'viewport');
        meta.setAttribute('content', 'width=980, minimum-scale=0.25, maximum-scale=5, user-scalable=yes');
        head.appendChild(meta);
        addedViewportMeta = meta;
        return;
      }
      if (savedViewportContent === null) savedViewportContent = meta.getAttribute('content') || '';
      let content = meta.getAttribute('content') || '';
      content = content.replace(/user-scalable\s*=\s*(no|0)/gi, 'user-scalable=yes');
      if (!/user-scalable\s*=/i.test(content)) content += ', user-scalable=yes';
      content = content.replace(/maximum-scale\s*=\s*[\d.]+/gi, 'maximum-scale=5');
      if (!/maximum-scale\s*=/i.test(content)) content += ', maximum-scale=5';
      content = content.replace(/minimum-scale\s*=\s*[\d.]+/gi, 'minimum-scale=0.25');
      if (!/minimum-scale\s*=/i.test(content)) content += ', minimum-scale=0.25';
      if (meta.getAttribute('content') !== content) meta.setAttribute('content', content);
    } catch (e) {}
  }

  function restorePageZoom() {
    try {
      if (addedViewportMeta && addedViewportMeta.parentNode) addedViewportMeta.parentNode.removeChild(addedViewportMeta);
      addedViewportMeta = null;
      if (savedViewportContent !== null) {
        const meta = document.querySelector('meta[name="viewport"]');
        if (meta) meta.setAttribute('content', savedViewportContent);
      }
    } catch (e) {}
    savedViewportContent = null;
  }

  const I18N = {
    zh: {
      categories: '分类',
      inventory: '库存',
      catalog: '目录',
      clothing: '服装',
      classic: '经典服装',
      body: '身体',
      accessory: '饰品',
      poolAccessory: '饰品',
      poolClothing: '服装',
      poolFull: '已满',
      poolHairNote: '头发各池子占用一位置',
      avatarPageTitle: '我的形象',
      avatarPageSub: '你保存的形象',
      searchPlaceholder: '搜索物品名称…',
      clearSearch: '清空',
      sortDefault: '推荐排序',
      sortSales: '最畅销',
      sortUpdated: '最新上架',
      sortPriceAsc: '价格从低到高',
      sortPriceDesc: '价格从高到低',
      batchBtn: '批量ID穿戴',
      batchTitle: '批量穿戴物品',
      batchDesc: '输入物品 ID，用分号、逗号、空格或换行分隔。',
      batchPlaceholder: '例如：123456; 234567; 345678',
      batchWear: '穿戴这些物品',
      cancel: '取消',
      close: '关闭',
      resultSearch: '搜索 “{q}”',
      resultCount: '{n} 件物品',
      outfitCount: '{n} 个形象',
      loading: '正在加载物品…',
      loadingMore: '正在加载更多…',
      loadMore: '加载更多',
      emptyTitle: '没有找到物品',
      emptyBody: '换个关键词或分类试试。',
      emptyInventoryTitle: '这个分类还没有物品',
      emptyInventoryBody: '你的账号里没有这个分类的物品，可以切换到“目录”看看。',
      emptyInventorySearchTitle: '库存里没有匹配项',
      emptyInventorySearchBody: '换个名称试试，或切换到“目录”搜索。',
      errorTitle: '加载失败',
      retry: '重试',
      endOfList: '已经到底了',
      previewTitle: '形象预览',
      previewSub: '当前 Roblox 形象',
      previewDraftSub: '试穿预览（未保存）',
      preview3d: '3D',
      preview2d: '2D',
      skinTonePartAll: '全身',
      skinTonePartHead: '头部',
      skinTonePartTorso: '躯干',
      skinTonePartLeftArm: '左臂',
      skinTonePartRightArm: '右臂',
      skinTonePartLeftLeg: '左腿',
      skinTonePartRightLeg: '右腿',
      skinToneCustom: '自定义颜色',
      skinToneApply: '应用',
      skinToneHint: '选择部位后点击色块或自定义颜色',
      scaleAvatarType: 'R6/R15',
      scaleR6Note: '切换为 R15 后可调整体型与尺寸。',
      scaleBodyTypeSection: '体型',
      scaleBodySize: '身体尺寸',
      scaleHeadSize: '头部尺寸',
      scaleTypeR6: '6 型号',
      scaleTypeR15: '15 型号',
      preview3dFallback: '3D 预览加载失败，已切换到 2D',
      refreshPreview: '重构一次',
      previewNote: '试穿不会自动保存，点击“保存”后生效',
      undo: '撤销',
      redo: '恢复',
      reset: '重置',
      save: '保存',
      buy: '购买',
      wornTitle: '已穿戴',
      wornEmptyTitle: '还没有穿戴物品',
      wornEmptyBody: '点击物品即可穿戴。',
      wornGroupClothing: '服装',
      wornGroupClassic: '经典服装',
      wornGroupAccessory: '饰品',
      wornGroupMakeup: '妆容',
      wornGroupBody: '身体',
      wornGroupBackground: '背景',
      wornGroupAnimation: '动画',
      defaultAnimPack: 'Rthro 动画包',
      ownedTag: '已拥有',
      moveUp: '上移',
      moveDown: '下移',
      adjust: '饰品微调',
      remove: '脱下',
      exit: '返回',
      notLogged: '未登录 Roblox',
      userFallback: '访客',
      free: '免费',
      offSale: '已下架',
      unsupported: '该物品不支持叠加',
      unknown: '未知类型',
      statusReading: '正在读取当前形象…',
      statusProcessing: '正在处理上一条请求',
      statusWearing: '正在穿戴…',
      statusRemoved: '已脱下，剩余 {total} 件',
      statusInvalid: '已穿戴，但部分 ID 无效：{ids}',
      emoteFull: '动作栏最多放置 8 个动作',
      statusPreviewUpdated: '已重构',
      statusOutfitSaving: '正在保存形象…',
      statusOutfitSaved: '形象已保存',
      statusOutfitWearing: '正在读取形象…',
      statusOutfitWorn: '已应用到试穿，点击保存生效',
      statusOutfitDeleted: '形象已删除',
      statusSaving: '正在保存形象…',
      statusSaved: '形象已保存',
      statusUndone: '已撤销',
      statusRedone: '已恢复',
      statusReset: '已重置为当前形象',
      statusNoChanges: '没有需要保存的更改',
      statusAdjusted: '微调已应用，保存后生效',
      statusOrderSaved: '顺序已更新，保存后生效',
      statusBatch: '已加入试穿 {n} 件物品',
      errFailed: '操作失败，请重试',
      errNotLogged: '未检测到登录，请先登录 Roblox',
      errBackgroundDown: '扩展后台未响应，请刷新页面后重试',
      errReadFailed: '读取当前形象失败，请刷新页面后重试',
      errLimit: '请检测是否达到上限',
      errClothingLimit: '服装池已叠满',
      errAccessoryLimit: '饰品池已叠满',
      errBothLimits: '服装池和饰品池均已叠满',
      errEyebrowLimit: '眉毛最多只能装备 1 个',
      errEyelashLimit: '睫毛最多只能装备 1 个',
      errMakeupLimit: '其他妆容最多只能装备 6 个',
      errMissingId: '缺少物品 ID',
      errUnsupported: '该物品不支持穿戴',
      errNotOwned: '未拥有该物品',
      errSaveFailed: '保存失败，请检查物品状态或穿搭数量',
      errSaveItems: '保存失败，请检查：{items}',
      errNoIds: '请先输入物品 ID',
      searchHintKeyword: '按 Enter 搜索',
      outfitPageTitle: '我的形象',
      outfitPageSub: '你保存的形象',
      outfitSaveTitle: '保存当前形象',
      outfitSaveDesc: '把当前穿戴保存为你的形象。',
      outfitNamePlaceholder: '输入形象名称',
      outfitSaveBtn: '保存当前形象',
      outfitAddEdit: '添加/编辑',
      outfitUpdateOption: '更新已有形象',
      outfitUpdatePick: '请点击要更新的形象',
      outfitUpdateEmpty: '没有可更新的形象',
      outfitWear: '穿戴',
      outfitDelete: '删除',
      outfitRename: '重命名',
      outfitRenameConfirm: '确认重命名',
      outfitDeleteConfirm: '确定删除“{name}”吗？',
      statusOutfitRenamed: '形象已重命名',
      statusOutfitUpdating: '正在更新形象…',
      statusOutfitUpdated: '形象已更新',
      outfitEmptyTitle: '还没有保存的形象',
      outfitEmptyBody: '在上方输入名称，保存当前形象。',
      outfitErrorTitle: '读取形象失败',
      errOutfitName: '请输入形象名称',
      errOutfitNameLong: '形象名称不能超过 50 个字符',
      errOutfitRead: '读取形象失败，请重试',
      errOutfitSave: '保存形象失败，请重试',
      errOutfitDelete: '删除形象失败，请重试',
      errOutfitRename: '重命名形象失败，请重试',
      errOutfitUpdate: '更新形象失败，请重试',
      adjustTitle: '饰品微调',
      adjustDesc: '调整后点击应用即可试穿，保存形象后生效。',
      adjustPosition: '位置',
      adjustRotation: '旋转',
      adjustScale: '缩放',
      adjustReset: '恢复默认',
      adjustCancel: '取消',
      adjustApply: '应用微调'
    },
    en: {
      categories: 'Categories',
      inventory: 'Inventory',
      catalog: 'Catalog',
      clothing: 'Clothing',
      classic: 'Classic clothing',
      body: 'Body',
      accessory: 'Accessories',
      poolAccessory: 'Accessories',
      poolClothing: 'Clothing',
      poolFull: 'Full',
      poolHairNote: 'Hair fills both pools',
      avatarPageTitle: 'My Avatars',
      avatarPageSub: 'Your saved avatars',
      searchPlaceholder: 'Search by item name…',
      clearSearch: 'Clear',
      sortDefault: 'Recommended',
      sortSales: 'Best selling',
      sortUpdated: 'Recently updated',
      sortPriceAsc: 'Price: low to high',
      sortPriceDesc: 'Price: high to low',
      batchBtn: 'Batch ID Wear',
      batchTitle: 'Wear multiple items',
      batchDesc: 'Enter item IDs separated by semicolons, commas, spaces or new lines.',
      batchPlaceholder: 'e.g. 123456; 234567; 345678',
      batchWear: 'Wear these items',
      cancel: 'Cancel',
      close: 'Close',
      resultSearch: 'Search “{q}”',
      resultCount: '{n} items',
      outfitCount: '{n} avatars',
      loading: 'Loading items…',
      loadingMore: 'Loading more…',
      loadMore: 'Load more',
      emptyTitle: 'No items found',
      emptyBody: 'Try another keyword or category.',
      emptyInventoryTitle: 'No owned items in this category',
      emptyInventoryBody: 'Your account has no items here yet. Switch to Catalog to browse more.',
      emptyInventorySearchTitle: 'No matching owned items',
      emptyInventorySearchBody: 'Try another name or switch to Catalog.',
      errorTitle: 'Failed to load',
      retry: 'Retry',
      endOfList: 'You have reached the end',
      previewTitle: 'Avatar Preview',
      previewSub: 'Current Roblox avatar',
      previewDraftSub: 'Try-on preview (unsaved)',
      preview3d: '3D',
      preview2d: '2D',
      skinTonePartAll: 'All',
      skinTonePartHead: 'Head',
      skinTonePartTorso: 'Torso',
      skinTonePartLeftArm: 'Left Arm',
      skinTonePartRightArm: 'Right Arm',
      skinTonePartLeftLeg: 'Left Leg',
      skinTonePartRightLeg: 'Right Leg',
      skinToneCustom: 'Custom color',
      skinToneApply: 'Apply',
      skinToneHint: 'Pick a body part, then click a swatch or use a custom color',
      scaleAvatarType: 'R6/R15',
      scaleR6Note: 'Switch to R15 to adjust body type and size.',
      scaleBodyTypeSection: 'Body type',
      scaleBodySize: 'Body size',
      scaleHeadSize: 'Head size',
      scaleTypeR6: 'Type 6',
      scaleTypeR15: 'Type 15',
      preview3dFallback: '3D preview failed. Switched to 2D.',
      refreshPreview: 'Rebuild once',
      previewNote: 'Try-ons are not saved until you click Save',
      undo: 'Undo',
      redo: 'Redo',
      reset: 'Reset',
      save: 'Save',
      buy: 'Buy',
      wornTitle: 'Wearing',
      wornEmptyTitle: 'Nothing worn yet',
      wornEmptyBody: 'Click any item to wear it.',
      wornGroupClothing: 'Clothing',
      wornGroupClassic: 'Classic clothing',
      wornGroupAccessory: 'Accessories',
      wornGroupMakeup: 'Makeup',
      wornGroupBody: 'Body',
      wornGroupBackground: 'Background',
      wornGroupAnimation: 'Animations',
      defaultAnimPack: 'Rthro Animation Package',
      ownedTag: 'Owned',
      moveUp: 'Move up',
      moveDown: 'Move down',
      adjust: 'Adjust accessory',
      remove: 'Remove',
      exit: 'Back',
      notLogged: 'Not logged in',
      userFallback: 'Guest',
      free: 'Free',
      offSale: 'Off sale',
      unsupported: 'This item does not support wearing',
      unknown: 'Unknown type',
      statusReading: 'Reading current avatar…',
      statusProcessing: 'Previous request is still running',
      statusWearing: 'Wearing item…',
      statusRemoved: 'Removed. {total} items remain',
      statusInvalid: 'Worn, but some IDs were invalid: {ids}',
      emoteFull: 'You can equip up to 8 emotes',
      statusPreviewUpdated: 'Rebuilt',
      statusOutfitSaving: 'Saving avatar…',
      statusOutfitSaved: 'Avatar saved',
      statusOutfitWearing: 'Loading avatar…',
      statusOutfitWorn: 'Applied as try-on. Click Save to apply.',
      statusOutfitDeleted: 'Avatar deleted',
      statusSaving: 'Saving avatar…',
      statusSaved: 'Avatar saved',
      statusUndone: 'Undone',
      statusRedone: 'Redone',
      statusReset: 'Reset to current avatar',
      statusNoChanges: 'No changes to save',
      statusAdjusted: 'Adjustment applied. Save to keep it.',
      statusOrderSaved: 'Order updated. Save to keep it.',
      statusBatch: 'Added {n} items to try-on',
      errFailed: 'Operation failed. Try again.',
      errNotLogged: 'Not logged in to Roblox',
      errBackgroundDown: 'Extension background did not respond. Refresh the page and retry.',
      errReadFailed: 'Could not read current avatar. Refresh and retry.',
      errLimit: 'Please check whether the limit is reached',
      errClothingLimit: 'Clothing pool is full',
      errAccessoryLimit: 'Accessory pool is full',
      errBothLimits: 'Both pools are full',
      errEyebrowLimit: 'Only 1 eyebrow can be equipped',
      errEyelashLimit: 'Only 1 eyelash can be equipped',
      errMakeupLimit: 'Up to 6 other makeup items can be equipped',
      errMissingId: 'Missing item ID',
      errUnsupported: 'This item type does not support wearing',
      errNotOwned: 'You do not own this item',
      errSaveFailed: 'Save failed. Check the items or the number of items.',
      errSaveItems: 'Save failed. Check: {items}',
      errNoIds: 'Enter at least one item ID first',
      searchHintKeyword: 'Press Enter to search',
      outfitPageTitle: 'My Avatars',
      outfitPageSub: 'Your saved avatars',
      outfitSaveTitle: 'Save current avatar',
      outfitSaveDesc: 'Save what you are wearing as your avatar.',
      outfitNamePlaceholder: 'Enter avatar name',
      outfitSaveBtn: 'Save current avatar',
      outfitAddEdit: 'Add/Edit',
      outfitUpdateOption: 'Update existing avatar',
      outfitUpdatePick: 'Click the avatar to update',
      outfitUpdateEmpty: 'No avatars to update',
      outfitWear: 'Wear',
      outfitDelete: 'Delete',
      outfitRename: 'Rename',
      outfitRenameConfirm: 'Confirm rename',
      outfitDeleteConfirm: 'Delete “{name}”?',
      statusOutfitRenamed: 'Avatar renamed',
      statusOutfitUpdating: 'Updating avatar…',
      statusOutfitUpdated: 'Avatar updated',
      outfitEmptyTitle: 'No saved avatars yet',
      outfitEmptyBody: 'Enter a name above to save the current avatar.',
      outfitErrorTitle: 'Failed to load avatars',
      errOutfitName: 'Enter an avatar name',
      errOutfitNameLong: 'Avatar name cannot exceed 50 characters',
      errOutfitRead: 'Could not load avatars. Try again.',
      errOutfitSave: 'Could not save avatar. Try again.',
      errOutfitDelete: 'Could not delete avatar. Try again.',
      errOutfitRename: 'Could not rename avatar. Try again.',
      errOutfitUpdate: 'Could not update avatar. Try again.',
      adjustTitle: 'Adjust accessory',
      adjustDesc: 'Click Apply to try it on. Click Save to keep it.',
      adjustPosition: 'Position',
      adjustRotation: 'Rotation',
      adjustScale: 'Scale',
      adjustReset: 'Reset',
      adjustCancel: 'Cancel',
      adjustApply: 'Apply'
    }
  };

  const ICONS = {
    logo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z"/><path d="m4.5 12.2 7.5 4 7.5-4"/><path d="m4.5 16.7 7.5 4 7.5-4"/></svg>',
    shirt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4 4 6.5l1.5 4L8 9.4V20h8V9.4l2.5 1.1L20 6.5 15.5 4a3.5 3.5 0 0 1-7 0Z"/></svg>',
    hat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15c0-4.2 2.7-7 7-7s7 2.8 7 7"/><path d="M3 15.5c3 1.6 6 2.4 9 2.4s6-.8 9-2.4"/><path d="M9.5 8.2V6.8a2.5 2.5 0 0 1 5 0v1.4"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0 .3 3"/><path d="M20 4v7h-7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z"/><path d="m4.5 12.2 7.5 4 7.5-4"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 6.5"/></svg>',
    empty: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="m8 14 2.5-2.5 2.5 2.5 3-3"/><path d="M8 8.5h4"/></svg>',
    error: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.3v.2"/></svg>',
    image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.2"/><path d="m5.5 17 4.5-4 3 2.7 2.2-2 3.3 3.3"/></svg>',
    chevronUp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h7M15 7h5M4 17h3M11 17h9"/><circle cx="13" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 3.6-6 7.5-6s6.7 2 7.5 6"/></svg>',
    makeup: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15.5c0-3 2.2-5 5.5-5.5V6a1.5 1.5 0 0 1 3 0v4c3.3.5 5.5 2.5 5.5 5.5 0 2.5-2 4.5-5 4.5h-4c-3 0-5-2-5-4.5Z"/><path d="M9.5 18.5h5"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12h9.4l.8-12M10 11v5M14 11v5"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 1-4L16.5 4.5a2 2 0 0 1 3 3L8 19Z"/><path d="m14.5 6.5 3 3"/></svg>',
    save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4h8.4l3.1 3.1V19a1 1 0 0 1-1 1h-10.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/><path d="M9.5 4v3.8h4.6V4"/><rect x="8.6" y="12.4" width="7" height="4.6" rx=".8"/><path d="M8.6 14.7h7"/></svg>',
    smile: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.2 14.2c.9 1.5 2.2 2.3 3.8 2.3s2.9-.8 3.8-2.3"/><path d="M9 9.7v.4M15 9.7v.4"/></svg>',
    motion: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="14.5" cy="5.5" r="2.2"/><path d="M13.5 8.5 9.5 15l4 .5 2.5 4M9.5 15l-4.5 2M13.2 10.2l4 1.8 3-1"/></svg>',
    undo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7 4.5 11.5 9 16"/><path d="M5 11.5h8.5a5.5 5.5 0 0 1 0 11H10"/></svg>',
    redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 7 4.5 4.5L15 16"/><path d="M19 11.5h-8.5a5.5 5.5 0 0 0 0 11H14"/></svg>',
    reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 11a7.5 7.5 0 1 1 2.2 6.1"/><path d="M4.5 5.5V11h5.2"/></svg>'
  };

  const GROUPS = [
    {
      id: 'body',
      icon: 'user',
      entries: [
        { id: 'skin-tone', special: 'skin' },
        { id: 'body-scale', special: 'scale' },
        { id: 'full-bodies', bundleTypeIds: [1], fullBody: true },
        { id: 'hair', assetTypeIds: [41] },
        { id: 'head', bundleTypeIds: [4], assetTypeIds: [17, 79] },
        { id: 'torso', assetTypeIds: [27], inventoryOnly: true },
        { id: 'left-arm', assetTypeIds: [29], inventoryOnly: true },
        { id: 'right-arm', assetTypeIds: [28], inventoryOnly: true },
        { id: 'left-leg', assetTypeIds: [30], inventoryOnly: true },
        { id: 'right-leg', assetTypeIds: [31], inventoryOnly: true }
      ]
    },
    {
      id: 'clothing',
      icon: 'shirt',
      entries: [
        { id: 'tshirt-acc', assetTypeIds: [64] },
        { id: 'shirt-acc', assetTypeIds: [65] },
        { id: 'sweater-acc', assetTypeIds: [68] },
        { id: 'jacket-acc', assetTypeIds: [67] },
        { id: 'pants-acc', assetTypeIds: [66] },
        { id: 'shorts-acc', assetTypeIds: [69] },
        { id: 'dress-skirt', assetTypeIds: [72] },
        { id: 'shoes', assetTypeIds: [70, 71], bundleTypeIds: [3], shoes: true }
      ]
    },
    {
      id: 'classic',
      icon: 'shirt',
      entries: [
        { id: 'classic-tshirt', assetTypeIds: [2] },
        { id: 'classic-shirt', assetTypeIds: [11] },
        { id: 'classic-pants', assetTypeIds: [12] }
      ]
    },
    {
      id: 'accessory',
      icon: 'hat',
      entries: [
        { id: 'hat', assetTypeIds: [8] },
        { id: 'face-acc', assetTypeIds: [42] },
        { id: 'neck', assetTypeIds: [43] },
        { id: 'shoulder', assetTypeIds: [44] },
        { id: 'front', assetTypeIds: [45] },
        { id: 'back', assetTypeIds: [46] },
        { id: 'waist', assetTypeIds: [47] }
      ]
    },
    {
      id: 'makeup',
      icon: 'makeup',
      entries: [
        { id: 'makeup-eyes', assetTypeIds: [90] },
        { id: 'makeup-face', assetTypeIds: [88] },
        { id: 'makeup-lips', assetTypeIds: [89] },
        { id: 'eyelashes', assetTypeIds: [77] },
        { id: 'eyebrows', assetTypeIds: [76] }
      ]
    },
    {
      id: 'emotes',
      icon: 'smile',
      direct: true,
      entries: [
        { id: 'emotes', assetTypeIds: [61] }
      ]
    },
    {
      id: 'animation-packs',
      icon: 'motion',
      direct: true,
      entries: [
        { id: 'animation-packs', bundleTypeIds: [2], animationPacks: true }
      ]
    },
    {
      id: 'background',
      icon: 'image',
      direct: true,
      entries: [
        { id: 'background', assetTypeIds: [92] }
      ]
    }
  ];

  const ENTRY_LABELS = {
    'skin-tone': ['肤色', 'Skin tone'],
    'body-scale': ['体型', 'Body scale'],
    'full-bodies': ['套装', 'Full Bodies'],
    head: ['头部', 'Heads'],
    torso: ['躯干', 'Torso'],
    'left-arm': ['左臂', 'Left Arm'],
    'right-arm': ['右臂', 'Right Arm'],
    'left-leg': ['左腿', 'Left Leg'],
    'right-leg': ['右腿', 'Right Leg'],
    background: ['背景', 'Backgrounds'],
    emotes: ['动作', 'Emotes'],
    'animation-packs': ['动画包', 'Animation packs'],
    'tshirt-acc': ['T恤', 'T-Shirts'],
    'shirt-acc': ['衬衫', 'Shirts'],
    'sweater-acc': ['卫衣', 'Sweaters'],
    'jacket-acc': ['夹克', 'Jackets'],
    'pants-acc': ['裤子', 'Pants'],
    'shorts-acc': ['短裤', 'Shorts'],
    'dress-skirt': ['连衣裙与短裙', 'Dresses & Skirts'],
    shoes: ['鞋子', 'Shoes'],
    'classic-tshirt': ['经典T恤', 'Classic T-Shirts'],
    'classic-shirt': ['经典衬衫', 'Classic Shirts'],
    'classic-pants': ['经典裤子', 'Classic Pants'],
    hat: ['帽子', 'Hats'],
    hair: ['发型', 'Hair'],
    'face-acc': ['脸部饰品', 'Face Accessories'],
    neck: ['颈部', 'Neck'],
    shoulder: ['肩部', 'Shoulder'],
    front: ['前部', 'Front'],
    back: ['背部', 'Back'],
    waist: ['腰部', 'Waist'],
    'makeup-eyes': ['眼妆', 'Eyes'],
    'makeup-face': ['面妆', 'Face'],
    'makeup-lips': ['唇妆', 'Lips'],
    eyelashes: ['睫毛', 'Eyelashes'],
    eyebrows: ['眉毛', 'Eyebrows']
  };

  const GROUP_LABELS = {
    body: ['身体', 'Body'],
    clothing: ['服装', 'Clothing'],
    classic: ['经典服装', 'Classic clothing'],
    accessory: ['饰品', 'Accessories'],
    makeup: ['妆容', 'Makeup'],
    emotes: ['动作', 'Emotes'],
    'animation-packs': ['动画包', 'Animation packs'],
    background: ['背景', 'Background']
  };

  const TYPE_LABELS = {
    Hat: ['帽子', 'Hat'],
    Hair: ['头发', 'Hair'],
    HairAccessory: ['头发', 'Hair'],
    FaceAccessory: ['脸部饰品', 'Face accessory'],
    NeckAccessory: ['颈部', 'Neck'],
    ShoulderAccessory: ['肩部', 'Shoulder'],
    FrontAccessory: ['前部', 'Front'],
    BackAccessory: ['背部', 'Back'],
    WaistAccessory: ['腰部', 'Waist'],
    EyebrowAccessory: ['眉毛', 'Eyebrows'],
    EyelashAccessory: ['睫毛', 'Eyelashes'],
    TShirtAccessory: ['T恤', 'T-shirt'],
    ShirtAccessory: ['衬衫', 'Shirt'],
    PantsAccessory: ['裤子', 'Pants'],
    JacketAccessory: ['夹克', 'Jacket'],
    SweaterAccessory: ['卫衣', 'Sweater'],
    ShortsAccessory: ['短裤', 'Shorts'],
    LeftShoeAccessory: ['左鞋', 'Left shoe'],
    RightShoeAccessory: ['右鞋', 'Right shoe'],
    DressSkirtAccessory: ['裙装', 'Dress & skirt'],
    Head: ['头部', 'Head'],
    DynamicHead: ['头部', 'Head'],
    Face: ['脸', 'Face'],
    Torso: ['躯干', 'Torso'],
    RightArm: ['右臂', 'Right arm'],
    LeftArm: ['左臂', 'Left arm'],
    LeftLeg: ['左腿', 'Left leg'],
    RightLeg: ['右腿', 'Right leg'],
    TShirt: ['经典T恤', 'Classic T-shirt'],
    Shirt: ['经典衬衫', 'Classic shirt'],
    Pants: ['经典裤子', 'Classic pants'],
    AvatarBackground: ['背景', 'Background'],
    FaceMakeup: ['面妆', 'Face makeup'],
    LipMakeup: ['唇妆', 'Lip makeup'],
    EyeMakeup: ['眼妆', 'Eye makeup'],
    EmoteAnimation: ['动作', 'Emote'],
    ClimbAnimation: ['攀爬动作', 'Climb'],
    DeathAnimation: ['倒地动作', 'Death'],
    FallAnimation: ['下落动作', 'Fall'],
    IdleAnimation: ['待机动作', 'Idle'],
    JumpAnimation: ['跳跃动作', 'Jump'],
    RunAnimation: ['跑步动作', 'Run'],
    SwimAnimation: ['游泳动作', 'Swim'],
    WalkAnimation: ['行走动作', 'Walk'],
    PoseAnimation: ['姿势动作', 'Pose'],
    MoodAnimation: ['表情动作', 'Mood']
  };

  const BUNDLE_TYPE_LABELS = {
    BodyParts: ['套装', 'Full body'],
    Animations: ['动画包', 'Animation pack'],
    Shoes: ['鞋子', 'Shoes'],
    DynamicHead: ['头部', 'Head'],
    DynamicHeadAvatar: ['头部', 'Head']
  };

  const ALLOWED_TYPES = new Set([
    'Hat', 'Hair', 'HairAccessory', 'FaceAccessory', 'NeckAccessory', 'ShoulderAccessory',
    'FrontAccessory', 'BackAccessory', 'WaistAccessory', 'EyebrowAccessory', 'EyelashAccessory',
    'FaceMakeup', 'LipMakeup', 'EyeMakeup',
    'TShirtAccessory', 'ShirtAccessory', 'PantsAccessory', 'JacketAccessory', 'SweaterAccessory',
    'ShortsAccessory', 'LeftShoeAccessory', 'RightShoeAccessory', 'DressSkirtAccessory'
  ]);
  const ALLOWED_TYPE_IDS = new Set([
    8, 41, 42, 43, 44, 45, 46, 47, 64, 65, 66, 67, 68, 69, 70, 71, 72, 76, 77, 88, 89, 90
  ]);
  const ACCESSORY_TYPES = new Set([
    'Hat', 'Hair', 'HairAccessory', 'FaceAccessory', 'NeckAccessory', 'ShoulderAccessory',
    'FrontAccessory', 'BackAccessory', 'WaistAccessory', 'EyebrowAccessory', 'EyelashAccessory',
    'FaceMakeup', 'LipMakeup', 'EyeMakeup'
  ]);
  const ACCESSORY_IDS = new Set([8, 41, 42, 43, 44, 45, 46, 47, 76, 77, 88, 89, 90]);
  const CLOTHING_TYPES = new Set([
    'Hair', 'HairAccessory', 'TShirtAccessory', 'ShirtAccessory', 'PantsAccessory', 'JacketAccessory',
    'SweaterAccessory', 'ShortsAccessory', 'LeftShoeAccessory', 'RightShoeAccessory', 'DressSkirtAccessory'
  ]);
  const CLOTHING_IDS = new Set([41, 64, 65, 66, 67, 68, 69, 70, 71, 72]);
  const LAYERED_TYPES = new Set([
    'TShirtAccessory', 'ShirtAccessory', 'PantsAccessory', 'JacketAccessory', 'SweaterAccessory',
    'ShortsAccessory', 'LeftShoeAccessory', 'RightShoeAccessory', 'DressSkirtAccessory'
  ]);
  const LAYERED_IDS = new Set([64, 65, 66, 67, 68, 69, 70, 71, 72]);
  const BODY_TYPES = new Set(['Head', 'DynamicHead', 'Face', 'Torso', 'RightArm', 'LeftArm', 'LeftLeg', 'RightLeg']);
  const BODY_IDS = new Set([17, 79, 18, 27, 28, 29, 30, 31]);
  const CLASSIC_TYPES = new Set(['TShirt', 'Shirt', 'Pants']);
  const CLASSIC_IDS = new Set([2, 11, 12]);
  const BACKGROUND_TYPES = new Set(['AvatarBackground']);
  const BACKGROUND_IDS = new Set([92]);
  const ANIMATION_TYPES = new Set([
    'ClimbAnimation', 'DeathAnimation', 'FallAnimation', 'IdleAnimation', 'JumpAnimation',
    'RunAnimation', 'SwimAnimation', 'WalkAnimation', 'PoseAnimation', 'MoodAnimation'
  ]);
  const ANIMATION_IDS = new Set([48, 49, 50, 51, 52, 53, 54, 55, 56, 78]);
  const EMOTE_TYPES = new Set(['EmoteAnimation']);
  const EMOTE_IDS = new Set([61]);
  const MAX_EMOTES = 8;
  const ALL_INVENTORY_BUNDLE_TYPES = [1, 2, 3, 4];
  const STACK_POOL_LIMIT = 10;
  const MAX_MAKEUP_OTHER = 6;
  const BUNDLE_TYPE_ID_BY_NAME = { BodyParts: 1, Animations: 2, Shoes: 3, DynamicHead: 4 };
  const BUNDLE_TYPE_NAME_BY_ID = { 1: 'BodyParts', 2: 'Animations', 3: 'Shoes', 4: 'DynamicHead' };
  const ANIMATION_CATEGORIES = [
    { id: 'full', label: ['全套', 'Full set'] },
    { id: 'idle', typeId: 51, label: ['闲置', 'Idle'] },
    { id: 'walk', typeId: 55, label: ['步行', 'Walk'] },
    { id: 'run', typeId: 53, label: ['奔跑', 'Run'] },
    { id: 'jump', typeId: 52, label: ['跳跃', 'Jump'] },
    { id: 'fall', typeId: 50, label: ['下落', 'Fall'] },
    { id: 'climb', typeId: 48, label: ['攀爬', 'Climb'] },
    { id: 'swim', typeId: 54, label: ['游泳', 'Swim'] }
  ];
  const SLOT_KEY_BY_ID = {
    17: 'head',
    79: 'head',
    18: 'face',
    27: 'torso',
    28: 'rightArm',
    29: 'leftArm',
    30: 'leftLeg',
    31: 'rightLeg',
    2: 'classicTShirt',
    11: 'classicShirt',
    12: 'classicPants',
    92: 'background',
    48: 'animClimb',
    49: 'animDeath',
    50: 'animFall',
    51: 'animIdle',
    52: 'animJump',
    53: 'animRun',
    54: 'animSwim',
    55: 'animWalk',
    56: 'animPose',
    78: 'animMood',
    76: 'eyebrow',
    77: 'eyelash'
  };
  const SLOT_KEY_BY_TYPE = {
    Head: 'head',
    DynamicHead: 'head',
    Face: 'face',
    Torso: 'torso',
    RightArm: 'rightArm',
    LeftArm: 'leftArm',
    LeftLeg: 'leftLeg',
    RightLeg: 'rightLeg',
    TShirt: 'classicTShirt',
    Shirt: 'classicShirt',
    Pants: 'classicPants',
    AvatarBackground: 'background',
    ClimbAnimation: 'animClimb',
    DeathAnimation: 'animDeath',
    FallAnimation: 'animFall',
    IdleAnimation: 'animIdle',
    JumpAnimation: 'animJump',
    RunAnimation: 'animRun',
    SwimAnimation: 'animSwim',
    WalkAnimation: 'animWalk',
    PoseAnimation: 'animPose',
    MoodAnimation: 'animMood',
    EyebrowAccessory: 'eyebrow',
    EyelashAccessory: 'eyelash'
  };
  const TYPE_BY_ID = {
    2: 'TShirt', 11: 'Shirt', 12: 'Pants',
    8: 'Hat', 17: 'Head', 18: 'Face', 27: 'Torso', 28: 'RightArm', 29: 'LeftArm',
    30: 'LeftLeg', 31: 'RightLeg', 41: 'HairAccessory', 42: 'FaceAccessory', 43: 'NeckAccessory',
    44: 'ShoulderAccessory', 45: 'FrontAccessory', 46: 'BackAccessory', 47: 'WaistAccessory',
    64: 'TShirtAccessory', 65: 'ShirtAccessory', 66: 'PantsAccessory', 67: 'JacketAccessory',
    68: 'SweaterAccessory', 69: 'ShortsAccessory', 70: 'LeftShoeAccessory', 71: 'RightShoeAccessory',
    72: 'DressSkirtAccessory', 76: 'EyebrowAccessory', 77: 'EyelashAccessory', 79: 'DynamicHead',
    88: 'FaceMakeup', 89: 'LipMakeup', 90: 'EyeMakeup', 92: 'AvatarBackground',
    48: 'ClimbAnimation', 49: 'DeathAnimation', 50: 'FallAnimation', 51: 'IdleAnimation',
    52: 'JumpAnimation', 53: 'RunAnimation', 54: 'SwimAnimation', 55: 'WalkAnimation',
    56: 'PoseAnimation', 61: 'EmoteAnimation', 78: 'MoodAnimation'
  };
  const ALL_INVENTORY_TYPE_IDS = Array.from(new Set([
    ...GROUPS.flatMap((group) => group.entries.flatMap((entry) => entry.assetTypeIds || [])),
    48, 50, 51, 52, 53, 54, 55, 78
  ]));
  const DEFAULT_REFINEMENT_IDS = new Set([8, 42, 43, 44, 45, 46]);
  const ADJUST_DEFAULTS = {
    position: { min: -0.25, max: 0.25, step: 0.01, digits: 2, neutral: 0 },
    rotation: { min: -30, max: 30, step: 1, digits: 0, neutral: 0 },
    scale: { min: 0.8, max: 1.2, step: 0.01, digits: 2, neutral: 1 }
  };
  const SKIN_COLOR_KEYS = ['headColor', 'torsoColor', 'leftArmColor', 'rightArmColor', 'leftLegColor', 'rightLegColor'];
  const SKIN_PARTS = [
    { id: 'all', labelKey: 'skinTonePartAll', key: '' },
    { id: 'head', labelKey: 'skinTonePartHead', key: 'headColor' },
    { id: 'torso', labelKey: 'skinTonePartTorso', key: 'torsoColor' },
    { id: 'leftArm', labelKey: 'skinTonePartLeftArm', key: 'leftArmColor' },
    { id: 'rightArm', labelKey: 'skinTonePartRightArm', key: 'rightArmColor' },
    { id: 'leftLeg', labelKey: 'skinTonePartLeftLeg', key: 'leftLegColor' },
    { id: 'rightLeg', labelKey: 'skinTonePartRightLeg', key: 'rightLegColor' }
  ];
  const DEFAULT_BODY_COLORS = {
    headColor: '#A3A2A5',
    torsoColor: '#A3A2A5',
    leftArmColor: '#A3A2A5',
    rightArmColor: '#A3A2A5',
    leftLegColor: '#A3A2A5',
    rightLegColor: '#A3A2A5'
  };
  const DEFAULT_SCALES = { height: 1, width: 1, head: 1, depth: 1, proportion: 0, bodyType: 0 };
  const DEFAULT_SCALE_LIMITS = {
    height: { min: 0.9, max: 1.05, increment: 0.01 },
    width: { min: 0.7, max: 1, increment: 0.01 },
    head: { min: 0.95, max: 1, increment: 0.01 },
    depth: { min: 0.7, max: 1, increment: 0.01 },
    proportion: { min: 0, max: 1, increment: 0.01 },
    bodyType: { min: 0, max: 1, increment: 0.01 }
  };
  const FALLBACK_PALETTE = [
    '#F5CD30', '#E8BAC8', '#D7C49E', '#E7C9A7', '#E5B98F', '#D9A066',
    '#C68642', '#A86B3C', '#8D5524', '#6B4423', '#4B2E1F', '#2F1B12',
    '#F8F8F8', '#D6D6D6', '#B3B3B3', '#8C8C8C', '#666666', '#3F3F3F',
    '#F2D4C2', '#EAC0A5', '#DDA48C', '#C98B72', '#A66A55', '#7D4B3A'
  ];

  let user = null;
  let app = null;
  let els = {};
  let busy = false;
  let avatarRules = null;

  const avatar = {
    ids: new Set(),
    assets: [],
    savedAssets: [],
    avatarType: 'R15',
    savedAvatarType: 'R15',
    undoStack: [],
    redoStack: [],
    saving: false,
    loaded: false,
    bodyColors: null,
    savedBodyColors: null,
    scales: null,
    savedScales: null,
    emotes: [],
    savedEmotes: []
  };
  let skinPart = 'all';
  let scaleDragSnapshot = null;
  let animCategory = 'full';
  let emoteSlot = null;

  const view = {
    mode: 'category',
    source: 'inventory',
    entryId: DEFAULT_ENTRY,
    keyword: '',
    sort: ''
  };

  const gridState = {
    items: [],
    cursor: '',
    hasMore: false,
    loading: false,
    error: '',
    reqId: 0
  };

  const outfitsState = {
    items: [],
    loading: false,
    loaded: false,
    error: '',
    reqId: 0
  };

  const viewCache = new Map();
  const scrollPositions = new Map();
  const thumbCache = new Map();
  const pendingThumbKeys = new Set();
  let thumbBatch = Promise.resolve();
  const outfitThumbCache = new Map();
  const pendingOutfitThumbs = new Set();
  const wornMeta = new Map();
  const wornRequested = new Set();
  const bundleAssetCache = new Map();
  const collapsedGroups = new Set();
  const renderCache = new Map();
  const renderCacheKeys = [];

  let previewMode = '3d';
  let previewUrl = '';
  let previewBase = '';
  let previewReq = 0;
  let previewLoading = false;
  let previewTimer = 0;
  let modelViewer = null;

  let modalOpen = false;
  let adjustOpen = false;
  let outfitPopOpen = false;
  let outfitPopAnchor = null;
  let outfitPickMode = false;
  let adjustAssetId = 0;
  let adjustBounds = null;
  let adjustOriginalMeta = null;
  let toastTimer = 0;
  let searchTimer = 0;
  let scrollRaf = 0;

  function t(key, params) {
    const dict = I18N[lang] || I18N.zh;
    let text = dict[key] != null ? dict[key] : key;
    if (params) {
      text = text.replace(/\{(\w+)\}/g, (match, name) => (
        params[name] != null ? String(params[name]) : match
      ));
    }
    return text;
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function send(msg) {
    const payload = Object.assign({ locale: API_LOCALE }, msg);
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(payload, (res) => {
          if (chrome.runtime.lastError) {
            resolve({ ok: false, error: 'backgroundDown' });
            return;
          }
          resolve(res || { ok: false, error: 'failed' });
        });
      } catch (e) {
        resolve({ ok: false, error: (e && e.message) || 'failed' });
      }
    });
  }

  function errorKey(message) {
    const m = String(message || '');
    if (/眉毛|eyebrow/i.test(m)) return 'errEyebrowLimit';
    if (/睫毛|eyelash/i.test(m)) return 'errEyelashLimit';
    if (/其他妆容|other makeup/i.test(m)) return 'errMakeupLimit';
    if (/均已叠满|both pools/i.test(m)) return 'errBothLimits';
    if (/服装池|clothing pool/i.test(m)) return 'errClothingLimit';
    if (/饰品池|accessory pool/i.test(m)) return 'errAccessoryLimit';
    if (/上限|limit/i.test(m)) return 'errLimit';
    if (/不支持叠加|not support/i.test(m)) return 'errUnsupported';
    if (/未拥有|not owned|purchase|购买/i.test(m)) return 'errNotOwned';
    if (/请输入装扮名称|enter an outfit name/i.test(m)) return 'errOutfitName';
    if (/装扮名称不能超过|outfit name cannot/i.test(m)) return 'errOutfitNameLong';
    if (/读取装扮|load outfits/i.test(m)) return 'errOutfitRead';
    if (/保存装扮失败|could not save outfit/i.test(m)) return 'errOutfitSave';
    if (/删除装扮失败|could not delete outfit/i.test(m)) return 'errOutfitDelete';
    if (/重命名装扮失败|could not rename outfit/i.test(m)) return 'errOutfitRename';
    if (/更新装扮失败|could not update outfit/i.test(m)) return 'errOutfitUpdate';
    if (/保存失败|save failed/i.test(m)) return 'errSaveFailed';
    if (/未登录|not logged|not logged in/i.test(m)) return 'errNotLogged';
    if (/读取当前形象|read current avatar/i.test(m)) return 'errReadFailed';
    if (/后台未响应|background did not respond/i.test(m)) return 'errBackgroundDown';
    if (/缺少|missing/i.test(m)) return 'errMissingId';
    return '';
  }

  function showToast(kind, text) {
    if (!els.toast) return;
    clearTimeout(toastTimer);
    els.toast.textContent = text;
    els.toast.className = 'acsh-toast is-visible is-' + (kind || 'info');
    toastTimer = setTimeout(() => {
      if (els.toast) els.toast.className = 'acsh-toast';
    }, kind === 'error' ? 4200 : 2800);
  }

  function toastError(message) {
    const key = errorKey(message);
    if (key) showToast('error', t(key));
    else showToast('error', message ? String(message) : t('errFailed'));
  }

  function toastSuccess(key, params) {
    showToast('success', t(key, params));
  }

  function icon(name) {
    return ICONS[name] || ICONS.logo;
  }

  function bodyIcon(kind) {
    const common = 'viewBox="0 0 24 24" aria-hidden="true"';
    if (kind === 'wide') {
      return '<svg ' + common + '><circle cx="12" cy="4.8" r="2.4"/><rect x="7.4" y="7.8" width="9.2" height="7.8" rx="2.1"/><rect x="4.4" y="8.4" width="2.2" height="6.6" rx="1.1"/><rect x="17.4" y="8.4" width="2.2" height="6.6" rx="1.1"/><rect x="8.2" y="15.2" width="3" height="5" rx="1"/><rect x="12.8" y="15.2" width="3" height="5" rx="1"/></svg>';
    }
    if (kind === 'blocky') {
      return '<svg ' + common + '><rect x="8.6" y="2.4" width="6.8" height="6.4" rx="1.2"/><rect x="8.4" y="9" width="7.2" height="6.4" rx="1.2"/><rect x="5.6" y="9.8" width="2" height="5.2" rx=".6"/><rect x="16.4" y="9.8" width="2" height="5.2" rx=".6"/><rect x="8.6" y="15.8" width="2.8" height="5.4" rx=".8"/><rect x="12.6" y="15.8" width="2.8" height="5.4" rx=".8"/></svg>';
    }
    if (kind === 'tall') {
      return '<svg ' + common + '><circle cx="12" cy="3.6" r="2.1"/><rect x="9.6" y="6.2" width="4.8" height="7.2" rx="1.4"/><rect x="7.6" y="6.8" width="1.4" height="5.8" rx=".7"/><rect x="15" y="6.8" width="1.4" height="5.8" rx=".7"/><rect x="9.8" y="13.4" width="1.8" height="7.6" rx=".7"/><rect x="12.4" y="13.4" width="1.8" height="7.6" rx=".7"/></svg>';
    }
    if (kind === 'short') {
      return '<svg ' + common + '><circle cx="12" cy="6.2" r="2.3"/><rect x="8.8" y="9" width="6.4" height="5.6" rx="1.5"/><rect x="6.6" y="9.6" width="1.7" height="4.6" rx=".8"/><rect x="15.7" y="9.6" width="1.7" height="4.6" rx=".8"/><rect x="9" y="14.6" width="2.3" height="3.8" rx=".8"/><rect x="12.7" y="14.6" width="2.3" height="3.8" rx=".8"/></svg>';
    }
    if (kind === 'thin') {
      return '<svg ' + common + '><circle cx="12" cy="4.8" r="2.1"/><rect x="10.2" y="7.4" width="3.6" height="8.2" rx="1.2"/><rect x="8.4" y="8" width="1.2" height="6.2" rx=".6"/><rect x="14.4" y="8" width="1.2" height="6.2" rx=".6"/><rect x="10.3" y="15.4" width="1.4" height="4.8" rx=".6"/><rect x="12.3" y="15.4" width="1.4" height="4.8" rx=".6"/></svg>';
    }
    return '<svg ' + common + '><circle cx="12" cy="4.6" r="2.2"/><rect x="9.4" y="7.4" width="5.2" height="8.2" rx="1.5"/><rect x="7.3" y="8" width="1.5" height="6.4" rx=".7"/><rect x="15.2" y="8" width="1.5" height="6.4" rx=".7"/><rect x="9.7" y="15.4" width="1.9" height="4.8" rx=".7"/><rect x="12.4" y="15.4" width="1.9" height="4.8" rx=".7"/></svg>';
  }

  function entryLabel(id) {
    const pair = ENTRY_LABELS[id];
    return pair ? pair[lang === 'en' ? 1 : 0] : id;
  }

  function groupLabel(id) {
    const pair = GROUP_LABELS[id];
    return pair ? pair[lang === 'en' ? 1 : 0] : id;
  }

  function typeLabel(type, typeId) {
    const name = type || TYPE_BY_ID[Number(typeId)] || '';
    const pair = TYPE_LABELS[name];
    if (pair) return pair[lang === 'en' ? 1 : 0];
    return name || t('unknown');
  }

  function bundleTypeLabel(item) {
    const type = item && item.bundleType ? String(item.bundleType) : (BUNDLE_TYPE_NAME_BY_ID[bundleTypeId(item)] || '');
    const pair = BUNDLE_TYPE_LABELS[type];
    if (pair) return pair[lang === 'en' ? 1 : 0];
    return '';
  }

  function normalizeHexColor(raw, fallback) {
    const text = String(raw == null ? '' : raw).trim();
    if (/^#[0-9a-f]{6}$/i.test(text)) return text.toUpperCase();
    if (/^[0-9a-f]{6}$/i.test(text)) return '#' + text.toUpperCase();
    return fallback || '#A3A2A5';
  }

  function normalizeBodyColors(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const out = {};
    for (const key of SKIN_COLOR_KEYS) {
      const alt = source[key] != null ? source[key] : source[key.replace('Color', 'Color3')];
      out[key] = normalizeHexColor(alt, DEFAULT_BODY_COLORS[key]);
    }
    return out;
  }

  function cloneBodyColors(raw) {
    return Object.assign({}, raw || DEFAULT_BODY_COLORS);
  }

  function sameBodyColors(a, b) {
    const left = normalizeBodyColors(a);
    const right = normalizeBodyColors(b);
    return SKIN_COLOR_KEYS.every((key) => left[key] === right[key]);
  }

  function normalizeScales(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const out = {};
    for (const key of Object.keys(DEFAULT_SCALES)) {
      const value = Number(source[key]);
      out[key] = Number.isFinite(value) ? value : DEFAULT_SCALES[key];
    }
    return out;
  }

  function cloneScales(raw) {
    return normalizeScales(raw);
  }

  function sameScales(a, b) {
    const left = normalizeScales(a);
    const right = normalizeScales(b);
    return Object.keys(DEFAULT_SCALES).every((key) => Math.abs(left[key] - right[key]) < 0.0001);
  }

  function scaleBounds(key) {
    const rules = avatarRules && avatarRules.scales && avatarRules.scales[key];
    if (rules && Number.isFinite(Number(rules.min)) && Number.isFinite(Number(rules.max))) {
      const min = Number(rules.min);
      const max = Number(rules.max);
      const step = Number(rules.increment);
      return {
        min,
        max,
        increment: Number.isFinite(step) && step > 0 ? step : DEFAULT_SCALE_LIMITS[key].increment
      };
    }
    return DEFAULT_SCALE_LIMITS[key] || { min: 0, max: 1, increment: 0.01 };
  }

  function snapScale(key, value) {
    const bounds = scaleBounds(key);
    const min = Number(bounds.min);
    const max = Number(bounds.max);
    const step = Number(bounds.increment) > 0 ? Number(bounds.increment) : 0.01;
    const clamped = Math.min(max, Math.max(min, Number(value)));
    const snapped = min + Math.round((clamped - min) / step) * step;
    return Number(Math.min(max, Math.max(min, snapped)).toFixed(4));
  }

  function currentSpecial() {
    if (view.mode !== 'category') return '';
    const found = findEntry(view.entryId);
    return found && found.entry.special ? found.entry.special : '';
  }

  function currentAnimCategory() {
    return ANIMATION_CATEGORIES.find((cat) => cat.id === animCategory) || ANIMATION_CATEGORIES[0];
  }

  const DEFAULT_ANIM_BUNDLE_ID = 356;

  function hasAnyAnimationAsset() {
    return avatar.assets.some((item) => isAnimationAsset(item.type, item.typeId));
  }

  function defaultAnimationCard() {
    return {
      id: DEFAULT_ANIM_BUNDLE_ID,
      kind: 'bundle',
      itemType: 'Bundle',
      name: t('defaultAnimPack'),
      assetTypeId: 0,
      assetType: '',
      bundleType: 'Animations',
      price: 0,
      priceStatus: 'Free',
      creatorName: 'Roblox',
      favoriteCount: 0,
      description: '',
      owned: true,
      created: '',
      assets: []
    };
  }

  function allEntries() {
    const out = [];
    for (const group of GROUPS) {
      for (const entry of group.entries) out.push({ group, entry });
    }
    return out;
  }

  function findEntry(id) {
    return allEntries().find((item) => item.entry.id === id) || null;
  }

  function isAllowedAsset(type, typeId) {
    return ALLOWED_TYPES.has(type || '') || ALLOWED_TYPE_IDS.has(Number(typeId) || 0);
  }

  function isBodyPartAsset(type, typeId) {
    return BODY_TYPES.has(type || '') || BODY_IDS.has(Number(typeId) || 0);
  }

  function isClassicAsset(type, typeId) {
    return CLASSIC_TYPES.has(type || '') || CLASSIC_IDS.has(Number(typeId) || 0);
  }

  function isBackgroundAsset(type, typeId) {
    return BACKGROUND_TYPES.has(type || '') || BACKGROUND_IDS.has(Number(typeId) || 0);
  }

  function isAnimationAsset(type, typeId) {
    return ANIMATION_TYPES.has(type || '') || ANIMATION_IDS.has(Number(typeId) || 0);
  }

  function isEmoteAsset(type, typeId) {
    return EMOTE_TYPES.has(type || '') || EMOTE_IDS.has(Number(typeId) || 0);
  }

  function isSupportedAsset(type, typeId) {
    return isAllowedAsset(type, typeId) || isBodyPartAsset(type, typeId) || isClassicAsset(type, typeId)
      || isBackgroundAsset(type, typeId) || isAnimationAsset(type, typeId) || isEmoteAsset(type, typeId);
  }

  function slotKeyFor(type, typeId) {
    const num = Number(typeId) || 0;
    if (num && SLOT_KEY_BY_ID[num]) return SLOT_KEY_BY_ID[num];
    return SLOT_KEY_BY_TYPE[type || ''] || '';
  }

  function makeupKindOf(type, typeId) {
    const name = type || '';
    const num = Number(typeId) || 0;
    if (name === 'EyebrowAccessory' || num === 76) return 'eyebrow';
    if (name === 'EyelashAccessory' || num === 77) return 'eyelash';
    if (['FaceMakeup', 'LipMakeup', 'EyeMakeup'].includes(name) || [88, 89, 90].includes(num)) return 'other';
    return '';
  }

  function isLayeredAsset(item) {
    if (!item) return false;
    return LAYERED_TYPES.has(item.type || '') || LAYERED_IDS.has(Number(item.typeId) || 0);
  }

  function isBundleCard(item) {
    return Boolean(item && (item.kind === 'bundle' || item.kind === 'assets' || /^bundle$/i.test(item.itemType || '')));
  }

  function bundleTypeId(item) {
    if (!item) return 0;
    const raw = item.bundleType;
    if (typeof raw === 'number') return raw;
    const name = String(raw || '');
    if (BUNDLE_TYPE_ID_BY_NAME[name]) return BUNDLE_TYPE_ID_BY_NAME[name];
    const num = Number(raw);
    return Number.isFinite(num) ? num : 0;
  }

  function normalizeCard(item, entry) {
    if (!item) return null;
    const card = Object.assign({}, item);
    const isBundle = isBundleCard(card);
    if (entry && isBundle && !card.bundleType) {
      if (entry.fullBody) card.bundleType = 'BodyParts';
      else if (entry.shoes) card.bundleType = 'Shoes';
      else if (entry.animationPacks) card.bundleType = 'Animations';
    }
    if (isBundle && typeof card.bundleType === 'number') {
      card.bundleType = BUNDLE_TYPE_NAME_BY_ID[card.bundleType] || String(card.bundleType);
    }
    return card;
  }

  function isAllowedBundle(card) {
    if (!isBundleCard(card)) return false;
    const type = String(card.bundleType || '').toLowerCase();
    const id = bundleTypeId(card);
    return type === 'shoes' || type === 'bodyparts' || type === 'dynamichead' || type === 'animations'
      || id === 1 || id === 2 || id === 3 || id === 4;
  }

  function isAllowedCard(item) {
    if (!item) return false;
    if (isBundleCard(item)) return isAllowedBundle(item);
    return isSupportedAsset(item.assetType, item.assetTypeId);
  }

  function cardThumbKey(item) {
    return item.kind === 'asset' ? 'a' + item.id : 'b' + item.id;
  }

  function isAlphaThumb(item) {
    if (!item) return false;
    const type = item.assetType || item.type || '';
    const typeId = Number(item.assetTypeId != null ? item.assetTypeId : item.typeId) || 0;
    return type === 'Face' || typeId === 18
      || ['FaceMakeup', 'LipMakeup', 'EyeMakeup', 'EyelashAccessory', 'EyebrowAccessory'].includes(type)
      || [76, 77, 88, 89, 90].includes(typeId);
  }

  function cardTypeIcon(item) {
    if (!item || isBundleCard(item)) return 'layers';
    const type = item.assetType || '';
    const typeId = Number(item.assetTypeId) || 0;
    if (isBodyPartAsset(type, typeId)) return 'user';
    if (isBackgroundAsset(type, typeId)) return 'image';
    if (isEmoteAsset(type, typeId)) return 'smile';
    if (isAnimationAsset(type, typeId)) return 'motion';
    if (isAllowedAsset(type, typeId)) {
      return ACCESSORY_TYPES.has(type) || ACCESSORY_IDS.has(typeId) ? 'hat' : 'shirt';
    }
    return isClassicAsset(type, typeId) ? 'shirt' : 'layers';
  }

  function priceLabel(item) {
    if (item && item.owned) return t('ownedTag');
    const status = String(item.priceStatus || '');
    if (/off.?sale|noresellers/i.test(status)) return t('offSale');
    if (/free/i.test(status)) return t('free');
    if (Number(item.price) > 0) return 'R$ ' + Number(item.price).toLocaleString();
    return '';
  }

  function computePools(list) {
    const source = Array.isArray(list) ? list : avatar.assets;
    let accessory = 0;
    let clothing = 0;
    for (const item of source) {
      if (!isAllowedAsset(item.type, item.typeId)) continue;
      if (makeupKindOf(item.type, item.typeId)) continue;
      const isHair = item.type === 'Hair' || item.type === 'HairAccessory' || Number(item.typeId) === 41;
      if (isHair) {
        accessory += 1;
        clothing += 1;
        continue;
      }
      if (ACCESSORY_TYPES.has(item.type || '') || ACCESSORY_IDS.has(Number(item.typeId) || 0)) {
        accessory += 1;
      } else if (CLOTHING_TYPES.has(item.type || '') || CLOTHING_IDS.has(Number(item.typeId) || 0)) {
        clothing += 1;
      }
    }
    return { accessory, clothing };
  }

  function stackableWorn() {
    return avatar.assets.filter((item) => isAllowedAsset(item.type, item.typeId));
  }

  function assetIndex(id) {
    return avatar.assets.findIndex((item) => Number(item.id) === Number(id));
  }

  function layerOrderOf(item) {
    const order = item && item.meta && Number(item.meta.order);
    return Number.isFinite(order) ? order : 0;
  }

  function clothingWorn() {
    return stackableWorn()
      .filter((item) => isLayeredAsset(item))
      .sort((a, b) => (layerOrderOf(b) - layerOrderOf(a)) || (assetIndex(b.id) - assetIndex(a.id)));
  }

  function accessoryWorn() {
    return stackableWorn()
      .filter((item) => !isLayeredAsset(item))
      .sort((a, b) => assetIndex(b.id) - assetIndex(a.id));
  }

  function classicWorn() {
    return avatar.assets
      .filter((item) => isClassicAsset(item.type, item.typeId))
      .sort((a, b) => assetIndex(a.id) - assetIndex(b.id));
  }

  function bodyWorn() {
    const order = ['head', 'face', 'torso', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg'];
    return avatar.assets
      .filter((item) => isBodyPartAsset(item.type, item.typeId))
      .sort((a, b) => {
        const ka = order.indexOf(slotKeyFor(a.type, a.typeId));
        const kb = order.indexOf(slotKeyFor(b.type, b.typeId));
        return (ka < 0 ? 99 : ka) - (kb < 0 ? 99 : kb);
      });
  }

  function backgroundWorn() {
    return avatar.assets.filter((item) => isBackgroundAsset(item.type, item.typeId));
  }

  function animationWorn() {
    return avatar.assets.filter((item) => isAnimationAsset(item.type, item.typeId));
  }

  function cardAssetsOf(item) {
    if (!item) return [];
    if (item.kind === 'asset') {
      return [{
        id: Number(item.id),
        name: item.name || '',
        type: item.assetType || item.type || '',
        typeId: Number(item.assetTypeId != null ? item.assetTypeId : item.typeId) || 0,
        meta: null
      }];
    }
    if (Array.isArray(item.assets) && item.assets.length) {
      return item.assets.map((asset) => ({
        id: Number(asset.id),
        name: asset.name || '',
        type: asset.type || asset.assetType || '',
        typeId: Number(asset.typeId) || 0,
        meta: asset.meta || null
      }));
    }
    const cached = bundleAssetCache.get(Number(item.id));
    return cached ? cached.map((asset) => Object.assign({}, asset, { meta: asset.meta || null })) : [];
  }

  function isCardWorn(item) {
    if (!item) return false;
    if (item.kind === 'asset') {
      if (isEmoteAsset(item.assetType || item.type || '', item.assetTypeId != null ? item.assetTypeId : item.typeId)) {
        return avatar.emotes.some((entry) => Number(entry.assetId) === Number(item.id));
      }
      return avatar.ids.has(Number(item.id));
    }
    const assets = cardAssetsOf(item);
    if (assets.length) return assets.every((asset) => avatar.ids.has(Number(asset.id)));
    return false;
  }

  function cloneAssets(list) {
    return (list || []).map((item) => ({
      id: Number(item.id),
      name: item.name || '',
      type: item.type || '',
      typeId: Number(item.typeId) || 0,
      meta: item.meta ? JSON.parse(JSON.stringify(item.meta)) : null
    }));
  }

  function syncAvatarIds() {
    avatar.ids = new Set(avatar.assets.map((item) => Number(item.id)).filter(Boolean));
  }

  function assetMetaForSignature(item) {
    if (!item || !item.meta) return null;
    const meta = Object.assign({}, item.meta);
    delete meta.order;
    const keys = Object.keys(meta).sort();
    if (!keys.length) return null;
    const out = {};
    for (const key of keys) out[key] = meta[key];
    return out;
  }

  function assetCoreSignature(item) {
    return JSON.stringify({
      id: Number(item.id),
      meta: assetMetaForSignature(item)
    });
  }

  function semanticSignature(list) {
    const items = Array.isArray(list) ? list : [];
    const nonStack = items
      .filter((item) => !isAllowedAsset(item.type, item.typeId))
      .map(assetCoreSignature)
      .sort();
    const accessories = items
      .filter((item) => isAllowedAsset(item.type, item.typeId) && !isLayeredAsset(item))
      .sort((a, b) => items.indexOf(b) - items.indexOf(a))
      .map(assetCoreSignature);
    const clothing = items
      .filter((item) => isAllowedAsset(item.type, item.typeId) && isLayeredAsset(item))
      .sort((a, b) => (layerOrderOf(b) - layerOrderOf(a)) || (items.indexOf(b) - items.indexOf(a)))
      .map((item, index) => JSON.stringify({
        id: Number(item.id),
        rank: index,
        meta: assetMetaForSignature(item)
      }));
    return JSON.stringify({ nonStack, accessories, clothing });
  }

  function normalizeAvatarType(raw) {
    if (typeof raw === 'number') return raw === 1 ? 'R6' : 'R15';
    const value = String(raw == null ? '' : raw).trim().toUpperCase();
    return value === 'R6' || value === '1' ? 'R6' : 'R15';
  }

  function cloneEmotes(list) {
    const source = Array.isArray(list) ? list : [];
    const used = new Set();
    const seenIds = new Set();
    const out = [];
    for (const entry of source) {
      const assetId = Number(entry && (entry.assetId != null ? entry.assetId : entry.id));
      if (!(assetId > 0) || seenIds.has(assetId)) continue;
      const rawPos = Number(entry && entry.position);
      const position = Number.isFinite(rawPos) ? Math.trunc(rawPos) : out.length;
      if (position < 0 || position >= MAX_EMOTES || used.has(position)) continue;
      used.add(position);
      seenIds.add(assetId);
      out.push({
        assetId,
        assetName: String((entry && (entry.assetName || entry.name)) || ''),
        position
      });
    }
    return out.sort((a, b) => a.position - b.position);
  }

  function sameEmotes(a, b) {
    const left = cloneEmotes(a);
    const right = cloneEmotes(b);
    if (left.length !== right.length) return false;
    return left.every((entry, index) => entry.assetId === right[index].assetId && entry.position === right[index].position);
  }

  function emoteSlots(list) {
    const slots = new Array(MAX_EMOTES).fill(null);
    for (const entry of cloneEmotes(list)) slots[entry.position] = entry;
    return slots;
  }

  function emotesFromSlots(slots) {
    const out = [];
    slots.forEach((entry, position) => {
      if (entry && entry.assetId > 0) out.push({ assetId: entry.assetId, assetName: entry.assetName || '', position });
    });
    return out;
  }

  function removeEmoteAt(position) {
    const slot = Number(position);
    if (emoteSlot === slot) emoteSlot = null;
    const next = cloneEmotes(avatar.emotes).filter((entry) => entry.position !== slot);
    mutateDraft((list) => list, { emotes: next });
  }

  function hasDraftChanges() {
    return semanticSignature(avatar.assets) !== semanticSignature(avatar.savedAssets)
      || avatar.avatarType !== avatar.savedAvatarType
      || !sameBodyColors(avatar.bodyColors, avatar.savedBodyColors)
      || !sameScales(avatar.scales, avatar.savedScales)
      || !sameEmotes(avatar.emotes, avatar.savedEmotes);
  }

  function trimHistory(stack) {
    while (stack.length > 40) stack.shift();
  }

  function currentSnapshot() {
    return {
      assets: cloneAssets(avatar.assets),
      avatarType: avatar.avatarType,
      bodyColors: cloneBodyColors(avatar.bodyColors),
      scales: cloneScales(avatar.scales),
      emotes: cloneEmotes(avatar.emotes)
    };
  }

  function cloneSnapshot(snapshot) {
    const source = snapshot && typeof snapshot === 'object' && !Array.isArray(snapshot)
      ? snapshot
      : { assets: snapshot, avatarType: avatar.avatarType };
    return {
      assets: cloneAssets(source.assets || []),
      avatarType: normalizeAvatarType(source.avatarType),
      bodyColors: cloneBodyColors(source.bodyColors || avatar.bodyColors),
      scales: cloneScales(source.scales || avatar.scales),
      emotes: cloneEmotes(source.emotes || avatar.emotes)
    };
  }

  function pushUndoSnapshot(snapshot) {
    avatar.undoStack.push(cloneSnapshot(snapshot || currentSnapshot()));
    trimHistory(avatar.undoStack);
    avatar.redoStack = [];
  }

  function restoreDraft(snapshot) {
    const next = cloneSnapshot(snapshot);
    avatar.assets = next.assets;
    avatar.avatarType = next.avatarType;
    avatar.bodyColors = next.bodyColors;
    avatar.scales = next.scales;
    avatar.emotes = next.emotes;
    scaleDragSnapshot = null;
    syncAvatarIds();
    renderAvatarDependent();
    updateTypeToggle();
    updateEditBar();
    schedulePreviewRender();
  }

  function updateTypeToggle() {
    if (!app) return;
    for (const btn of app.querySelectorAll('[data-avatar-type]')) {
      const active = btn.dataset.avatarType === avatar.avatarType;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function updateEditBar() {
    if (!els.editBar) return;
    const dirty = hasDraftChanges();
    const locked = busy || avatar.saving;
    if (els.undoBtn) els.undoBtn.disabled = locked || !avatar.undoStack.length;
    if (els.redoBtn) els.redoBtn.disabled = locked || !avatar.redoStack.length;
    if (els.resetBtn) els.resetBtn.disabled = locked || !dirty;
    if (els.saveBtn) els.saveBtn.disabled = locked || !dirty;
    els.editBar.classList.toggle('is-dirty', dirty);
    els.editBar.classList.toggle('is-saving', Boolean(avatar.saving));
    if (els.previewSub) {
      els.previewSub.textContent = dirty ? t('previewDraftSub') : t('previewSub');
    }
  }

  function undoDraft() {
    if (busy || avatar.saving || !avatar.undoStack.length) return;
    avatar.redoStack.push(currentSnapshot());
    trimHistory(avatar.redoStack);
    const prev = avatar.undoStack.pop();
    restoreDraft(prev);
    showToast('info', t('statusUndone'));
  }

  function redoDraft() {
    if (busy || avatar.saving || !avatar.redoStack.length) return;
    avatar.undoStack.push(currentSnapshot());
    trimHistory(avatar.undoStack);
    const next = avatar.redoStack.pop();
    restoreDraft(next);
    showToast('info', t('statusRedone'));
  }

  function resetDraft() {
    if (busy || avatar.saving || !hasDraftChanges()) return;
    pushUndoSnapshot();
    restoreDraft({
      assets: avatar.savedAssets,
      avatarType: avatar.savedAvatarType,
      bodyColors: avatar.savedBodyColors,
      scales: avatar.savedScales,
      emotes: avatar.savedEmotes
    });
    showToast('info', t('statusReset'));
  }

  function mutateDraft(mutator, options) {
    const patch = typeof options === 'string' ? { avatarType: options } : (options || {});
    const before = currentSnapshot();
    const working = cloneAssets(avatar.assets);
    const next = mutator ? mutator(working) : working;
    if (!Array.isArray(next)) return false;
    const targetType = patch.avatarType != null ? normalizeAvatarType(patch.avatarType) : avatar.avatarType;
    const targetColors = patch.bodyColors != null ? normalizeBodyColors(patch.bodyColors) : normalizeBodyColors(avatar.bodyColors);
    const targetScales = patch.scales != null ? normalizeScales(patch.scales) : normalizeScales(avatar.scales);
    const targetEmotes = patch.emotes != null ? cloneEmotes(patch.emotes) : cloneEmotes(avatar.emotes);
    const unchanged = semanticSignature(next) === semanticSignature(avatar.assets)
      && targetType === avatar.avatarType
      && sameBodyColors(targetColors, avatar.bodyColors)
      && sameScales(targetScales, avatar.scales)
      && sameEmotes(targetEmotes, avatar.emotes);
    if (unchanged) return false;
    avatar.undoStack.push(before);
    trimHistory(avatar.undoStack);
    avatar.redoStack = [];
    avatar.assets = cloneAssets(next);
    avatar.avatarType = targetType;
    avatar.bodyColors = targetColors;
    avatar.scales = targetScales;
    avatar.emotes = targetEmotes;
    scaleDragSnapshot = null;
    syncAvatarIds();
    renderAvatarDependent();
    updateTypeToggle();
    updateEditBar();
    schedulePreviewRender();
    return true;
  }

  function setDraftAvatarType(value) {
    if (busy || avatar.saving) return;
    mutateDraft((list) => list, normalizeAvatarType(value));
  }

  function setDraftSkinColor(hex) {
    if (busy || avatar.saving) return;
    const color = normalizeHexColor(hex, '');
    if (!color) return;
    const next = cloneBodyColors(avatar.bodyColors);
    const part = SKIN_PARTS.find((item) => item.id === skinPart) || SKIN_PARTS[0];
    if (part.key) next[part.key] = color;
    else for (const key of SKIN_COLOR_KEYS) next[key] = color;
    mutateDraft((list) => list, { bodyColors: next });
  }

  function setDraftScalesLive(next) {
    if (busy || avatar.saving) return;
    const normalized = normalizeScales(next);
    if (sameScales(normalized, avatar.scales)) return;
    if (!scaleDragSnapshot) {
      scaleDragSnapshot = currentSnapshot();
      avatar.undoStack.push(cloneSnapshot(scaleDragSnapshot));
      trimHistory(avatar.undoStack);
      avatar.redoStack = [];
    }
    avatar.scales = normalized;
    updateEditBar();
    schedulePreviewRender();
  }

  function buildSavePayload() {
    const nonStack = avatar.assets.filter((item) => !isAllowedAsset(item.type, item.typeId));
    const top = [...accessoryWorn(), ...clothingWorn()];
    const layeredTop = top.filter(isLayeredAsset);
    const layerTotal = layeredTop.length;
    layeredTop.forEach((item, index) => {
      item.meta = Object.assign({}, item.meta || {}, { order: layerTotal - index });
    });
    for (const item of top) {
      if (isLayeredAsset(item)) continue;
      if (item.meta && Object.prototype.hasOwnProperty.call(item.meta, 'order')) {
        delete item.meta.order;
        if (!Object.keys(item.meta).length) item.meta = null;
      }
    }
    return nonStack.concat(top.slice().reverse()).map((item) => {
      const entry = {
        id: Number(item.id),
        name: item.name || '',
        type: item.type || '',
        typeId: Number(item.typeId) || 0
      };
      if (item.meta) entry.meta = JSON.parse(JSON.stringify(item.meta));
      return entry;
    });
  }

  function ensureThumbs(items) {
    const assetIds = [];
    const bundleIds = [];
    const keys = new Set();
    for (const item of items || []) {
      if (!item || !item.id) continue;
      const key = cardThumbKey(item);
      if (thumbCache.has(key) || pendingThumbKeys.has(key) || keys.has(key)) continue;
      keys.add(key);
      pendingThumbKeys.add(key);
      if (key.startsWith('a')) assetIds.push(Number(item.id));
      else bundleIds.push(Number(item.id));
    }
    if (!assetIds.length && !bundleIds.length) return thumbBatch;
    thumbBatch = send({ type: 'thumbnails', assetIds, bundleIds }).then((res) => {
      for (const key of keys) pendingThumbKeys.delete(key);
      if (res && res.ok && res.thumbs) {
        for (const key of Object.keys(res.thumbs)) {
          if (res.thumbs[key]) thumbCache.set(key, res.thumbs[key]);
        }
      }
      applyThumbsToDom();
    });
    return thumbBatch;
  }

  function applyThumbsToDom() {
    if (!app) return;
    app.querySelectorAll('img[data-acsh-thumb]').forEach((img) => {
      const key = img.getAttribute('data-acsh-thumb');
      if (!key) return;
      if (!img.getAttribute('src') && thumbCache.has(key)) {
        img.setAttribute('src', thumbCache.get(key));
      }
    });
  }

  function applyImageState(img) {
    if (!img) return;
    img.classList.add('is-loaded');
    const parent = img.closest('.acsh-thumb');
    if (parent) parent.classList.add('has-image');
  }

  function ensureOutfitThumbs(items) {
    const ids = [];
    const keys = new Set();
    for (const item of items || []) {
      const id = Number(item && item.id);
      if (!id) continue;
      if (outfitThumbCache.has(id) || pendingOutfitThumbs.has(id) || keys.has(id)) continue;
      keys.add(id);
      pendingOutfitThumbs.add(id);
      ids.push(id);
    }
    if (!ids.length) return;
    send({ type: 'outfitThumbs', ids }).then((res) => {
      for (const id of keys) pendingOutfitThumbs.delete(id);
      if (res && res.ok && res.thumbs) {
        for (const key of Object.keys(res.thumbs)) {
          const id = Number(key);
          if (id && res.thumbs[key]) outfitThumbCache.set(id, res.thumbs[key]);
        }
      }
      applyOutfitThumbsToDom();
    });
  }

  function applyOutfitThumbsToDom() {
    if (!app) return;
    app.querySelectorAll('img[data-outfit-thumb]').forEach((img) => {
      const id = Number(img.getAttribute('data-outfit-thumb'));
      if (outfitThumbCache.has(id) && !img.getAttribute('src')) {
        img.setAttribute('src', outfitThumbCache.get(id));
      }
    });
  }

  function buildShell() {
    app = document.createElement('div');
    app.id = APP_ID;
    app.className = 'acsh-app';
    app.innerHTML = `
      <header class="acsh-topbar">
        <div class="acsh-brand">
          <div class="acsh-brand-mark">${icon('logo')}</div>
        </div>
        <div class="acsh-pools" id="acsh-pools">
          <div class="acsh-pool" id="acsh-pool-acc">
            <div class="acsh-pool-top"><span class="acsh-pool-label"></span><strong class="acsh-pool-num"></strong></div>
            <div class="acsh-pool-bar"><i></i></div>
          </div>
          <div class="acsh-pool" id="acsh-pool-clo">
            <div class="acsh-pool-top"><span class="acsh-pool-label"></span><strong class="acsh-pool-num"></strong></div>
            <div class="acsh-pool-bar"><i></i></div>
          </div>
          <span class="acsh-pools-note" id="acsh-pools-note"></span>
        </div>
        <div class="acsh-top-actions">
          <button class="acsh-top-btn" id="acsh-batch-btn" type="button">${icon('layers')}<span id="acsh-batch-btn-text"></span></button>
          <div class="acsh-user" id="acsh-user">
            <span class="acsh-user-name" id="acsh-user-name"></span>
          </div>
          <a class="acsh-exit" href="https://www.roblox.com/home" id="acsh-exit">${icon('arrow')}<span id="acsh-exit-text"></span></a>
        </div>
      </header>
      <div class="acsh-shell">
        <aside class="acsh-sidebar">
          <button class="acsh-avatar-page-btn" id="acsh-avatar-page-btn" type="button">
            <span class="acsh-avatar-page-icon">${icon('user')}</span>
            <span class="acsh-avatar-page-text">
              <strong id="acsh-avatar-page-label"></strong>
              <em id="acsh-avatar-page-sub"></em>
            </span>
          </button>
          <div class="acsh-side-heading" id="acsh-side-heading"></div>
          <nav class="acsh-nav" id="acsh-nav"></nav>
        </aside>
        <main class="acsh-main">
          <div class="acsh-toolbar" id="acsh-toolbar">
            <div class="acsh-search">
              <span class="acsh-search-icon">${icon('search')}</span>
              <input id="acsh-search-input" type="text" autocomplete="off" spellcheck="false">
              <button class="acsh-search-clear" id="acsh-search-clear" type="button" hidden>${icon('x')}</button>
            </div>
            <div class="acsh-source" id="acsh-source">
              <button type="button" data-source="inventory" id="acsh-source-inv"></button>
              <button type="button" data-source="catalog" id="acsh-source-cat"></button>
            </div>
            <div class="acsh-sort-wrap" id="acsh-sort-wrap">
              <select id="acsh-sort" aria-label="Sort"></select>
              <span class="acsh-sort-caret">▾</span>
            </div>
          </div>
          <div class="acsh-search-hint" id="acsh-search-hint" hidden></div>
          <div class="acsh-chips" id="acsh-chips" hidden></div>
          <div class="acsh-result-head">
            <div class="acsh-result-title" id="acsh-result-title"></div>
            <div class="acsh-result-count" id="acsh-result-count"></div>
          </div>
          <div class="acsh-grid-scroll" id="acsh-grid-scroll">
            <div class="acsh-grid" id="acsh-grid"></div>
            <div class="acsh-grid-foot" id="acsh-grid-foot"></div>
          </div>
        </main>
        <aside class="acsh-right">
          <section class="acsh-panel acsh-preview-panel">
            <div class="acsh-panel-head">
              <div>
                <h2 id="acsh-preview-title"></h2>
                <p id="acsh-preview-sub"></p>
              </div>
              <div class="acsh-preview-tools">
                <div class="acsh-view-toggle" id="acsh-view-toggle">
                  <button type="button" data-view="3d" id="acsh-view-3d"></button>
                  <button type="button" data-view="2d" id="acsh-view-2d"></button>
                </div>
                <button class="acsh-icon-btn" id="acsh-refresh-btn" type="button">${icon('refresh')}</button>
              </div>
            </div>
            <div class="acsh-stage" id="acsh-stage">
              <div class="acsh-stage-empty" id="acsh-stage-empty">${icon('image')}</div>
              <img id="acsh-avatar-img" alt="" draggable="false">
              <canvas id="acsh-avatar-canvas"></canvas>
              <div class="acsh-stage-loading" id="acsh-stage-loading"><span class="acsh-spinner"></span></div>
            </div>
            <p class="acsh-preview-note" id="acsh-preview-note"></p>
            <div class="acsh-edit-bar" id="acsh-edit-bar">
              <button class="acsh-edit-btn" id="acsh-undo-btn" type="button">${icon('undo')}<span></span></button>
              <button class="acsh-edit-btn" id="acsh-redo-btn" type="button">${icon('redo')}<span></span></button>
              <button class="acsh-edit-btn" id="acsh-reset-btn" type="button">${icon('reset')}<span></span></button>
              <button class="acsh-edit-btn acsh-edit-save" id="acsh-save-btn" type="button">${icon('save')}<span></span></button>
            </div>
          </section>
          <section class="acsh-panel acsh-worn-panel">
            <div class="acsh-panel-head acsh-worn-head">
              <h2 id="acsh-worn-title"></h2>
              <span class="acsh-worn-count" id="acsh-worn-count">0</span>
            </div>
            <div class="acsh-worn-list" id="acsh-worn-list"></div>
          </section>
        </aside>
      </div>
      <div class="acsh-toast" id="acsh-toast"></div>
      <div class="acsh-outfit-pop" id="acsh-outfit-pop" hidden>
        <div class="acsh-outfit-pop-menu">
          <button class="acsh-outfit-pop-item" type="button" data-outfit-action="new">${icon('save')}<span></span></button>
          <button class="acsh-outfit-pop-item" type="button" data-outfit-action="update">${icon('refresh')}<span></span></button>
        </div>
        <div class="acsh-outfit-pop-form" hidden>
          <input id="acsh-outfit-pop-input" type="text" maxlength="50" autocomplete="off" spellcheck="false">
          <div class="acsh-outfit-pop-actions">
            <button class="acsh-btn acsh-btn-ghost" id="acsh-outfit-pop-cancel" type="button"></button>
            <button class="acsh-btn acsh-btn-primary" id="acsh-outfit-pop-save" type="button"></button>
          </div>
        </div>
      </div>
      <div class="acsh-modal" id="acsh-modal" hidden>
        <div class="acsh-modal-card" role="dialog" aria-modal="true">
          <div class="acsh-modal-head">
            <h2 id="acsh-modal-title"></h2>
            <button class="acsh-icon-btn" id="acsh-modal-close" type="button">${icon('x')}</button>
          </div>
          <p class="acsh-modal-desc" id="acsh-modal-desc"></p>
          <textarea id="acsh-modal-input" spellcheck="false"></textarea>
          <div class="acsh-modal-actions">
            <button class="acsh-btn acsh-btn-ghost" id="acsh-modal-cancel" type="button"></button>
            <button class="acsh-btn acsh-btn-primary" id="acsh-modal-wear" type="button"></button>
          </div>
        </div>
      </div>
      <div class="acsh-adjust-modal" id="acsh-adjust" hidden>
        <div class="acsh-adjust-card" role="dialog" aria-label="Adjust accessory">
          <div class="acsh-adjust-head">
            <h2 id="acsh-adjust-title"></h2>
            <button class="acsh-icon-btn" id="acsh-adjust-close" type="button">${icon('x')}</button>
          </div>
          <p class="acsh-adjust-sub" id="acsh-adjust-sub"></p>
          <div class="acsh-adjust-body" id="acsh-adjust-body"></div>
          <div class="acsh-adjust-actions acsh-modal-actions">
            <button class="acsh-btn acsh-btn-ghost" id="acsh-adjust-reset" type="button"></button>
            <button class="acsh-btn acsh-btn-ghost" id="acsh-adjust-cancel" type="button"></button>
            <button class="acsh-btn acsh-btn-primary" id="acsh-adjust-apply" type="button"></button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(app);
    document.documentElement.classList.add('acsh-page-active');
    enablePageZoom();

    els = {
      brand: app.querySelector('.acsh-brand'),
      poolsNote: app.querySelector('#acsh-pools-note'),
      poolAcc: app.querySelector('#acsh-pool-acc'),
      poolClo: app.querySelector('#acsh-pool-clo'),
      batchBtnText: app.querySelector('#acsh-batch-btn-text'),
      userName: app.querySelector('#acsh-user-name'),
      exitText: app.querySelector('#acsh-exit-text'),
      avatarPageBtn: app.querySelector('#acsh-avatar-page-btn'),
      avatarPageLabel: app.querySelector('#acsh-avatar-page-label'),
      avatarPageSub: app.querySelector('#acsh-avatar-page-sub'),
      sideHeading: app.querySelector('#acsh-side-heading'),
      nav: app.querySelector('#acsh-nav'),
      toolbar: app.querySelector('#acsh-toolbar'),
      searchInput: app.querySelector('#acsh-search-input'),
      searchClear: app.querySelector('#acsh-search-clear'),
      source: app.querySelector('#acsh-source'),
      sourceInv: app.querySelector('#acsh-source-inv'),
      sourceCat: app.querySelector('#acsh-source-cat'),
      sortWrap: app.querySelector('#acsh-sort-wrap'),
      sort: app.querySelector('#acsh-sort'),
      searchHint: app.querySelector('#acsh-search-hint'),
      chips: app.querySelector('#acsh-chips'),
      resultTitle: app.querySelector('#acsh-result-title'),
      resultCount: app.querySelector('#acsh-result-count'),
      gridScroll: app.querySelector('#acsh-grid-scroll'),
      grid: app.querySelector('#acsh-grid'),
      gridFoot: app.querySelector('#acsh-grid-foot'),
      previewTitle: app.querySelector('#acsh-preview-title'),
      previewSub: app.querySelector('#acsh-preview-sub'),
      previewTools: app.querySelector('.acsh-preview-tools'),
      viewToggle: app.querySelector('#acsh-view-toggle'),
      view3d: app.querySelector('#acsh-view-3d'),
      view2d: app.querySelector('#acsh-view-2d'),
      refreshBtn: app.querySelector('#acsh-refresh-btn'),
      stage: app.querySelector('#acsh-stage'),
      stageEmpty: app.querySelector('#acsh-stage-empty'),
      avatarImg: app.querySelector('#acsh-avatar-img'),
      avatarCanvas: app.querySelector('#acsh-avatar-canvas'),
      stageLoading: app.querySelector('#acsh-stage-loading'),
      previewNote: app.querySelector('#acsh-preview-note'),
      editBar: app.querySelector('#acsh-edit-bar'),
      undoBtn: app.querySelector('#acsh-undo-btn'),
      redoBtn: app.querySelector('#acsh-redo-btn'),
      resetBtn: app.querySelector('#acsh-reset-btn'),
      saveBtn: app.querySelector('#acsh-save-btn'),
      wornTitle: app.querySelector('#acsh-worn-title'),
      wornCount: app.querySelector('#acsh-worn-count'),
      wornList: app.querySelector('#acsh-worn-list'),
      toast: app.querySelector('#acsh-toast'),
      modal: app.querySelector('#acsh-modal'),
      modalTitle: app.querySelector('#acsh-modal-title'),
      modalDesc: app.querySelector('#acsh-modal-desc'),
      modalInput: app.querySelector('#acsh-modal-input'),
      modalClose: app.querySelector('#acsh-modal-close'),
      modalCancel: app.querySelector('#acsh-modal-cancel'),
      modalWear: app.querySelector('#acsh-modal-wear'),
      adjustModal: app.querySelector('#acsh-adjust'),
      adjustTitle: app.querySelector('#acsh-adjust-title'),
      adjustSub: app.querySelector('#acsh-adjust-sub'),
      adjustBody: app.querySelector('#acsh-adjust-body'),
      adjustClose: app.querySelector('#acsh-adjust-close'),
      adjustReset: app.querySelector('#acsh-adjust-reset'),
      adjustCancel: app.querySelector('#acsh-adjust-cancel'),
      adjustApply: app.querySelector('#acsh-adjust-apply'),
      outfitPop: app.querySelector('#acsh-outfit-pop'),
      outfitPopMenu: app.querySelector('.acsh-outfit-pop-menu'),
      outfitPopForm: app.querySelector('.acsh-outfit-pop-form'),
      outfitPopInput: app.querySelector('#acsh-outfit-pop-input'),
      outfitPopCancel: app.querySelector('#acsh-outfit-pop-cancel'),
      outfitPopSave: app.querySelector('#acsh-outfit-pop-save')
    };
  }

  function applyStaticTexts() {
    els.batchBtnText.textContent = t('batchBtn');
    els.exitText.textContent = t('exit');
    els.poolsNote.textContent = t('poolHairNote');
    els.avatarPageLabel.textContent = t('avatarPageTitle');
    els.avatarPageSub.textContent = t('avatarPageSub');
    els.sideHeading.textContent = t('categories');
    els.sourceInv.textContent = t('inventory');
    els.sourceCat.textContent = t('catalog');
    els.searchInput.placeholder = t('searchPlaceholder');
    els.previewTitle.textContent = t('previewTitle');
    els.previewSub.textContent = t('previewSub');
    els.view3d.textContent = t('preview3d');
    els.view2d.textContent = t('preview2d');
    els.undoBtn.querySelector('span').textContent = t('undo');
    els.redoBtn.querySelector('span').textContent = t('redo');
    els.resetBtn.querySelector('span').textContent = t('reset');
    els.saveBtn.querySelector('span').textContent = t('save');
    els.previewNote.textContent = t('previewNote');
    els.wornTitle.textContent = t('wornTitle');
    els.modalTitle.textContent = t('batchTitle');
    els.modalDesc.textContent = t('batchDesc');
    els.modalInput.placeholder = t('batchPlaceholder');
    els.modalCancel.textContent = t('cancel');
    els.modalWear.textContent = t('batchWear');
    els.adjustTitle.textContent = t('adjustTitle');
    els.adjustSub.textContent = t('adjustDesc');
    els.adjustReset.textContent = t('adjustReset');
    els.adjustCancel.textContent = t('adjustCancel');
    els.adjustApply.textContent = t('adjustApply');
    const popNew = els.outfitPopMenu && els.outfitPopMenu.querySelector('[data-outfit-action="new"] span');
    const popUpdate = els.outfitPopMenu && els.outfitPopMenu.querySelector('[data-outfit-action="update"] span');
    if (popNew) popNew.textContent = t('outfitSaveTitle');
    if (popUpdate) popUpdate.textContent = t('outfitUpdateOption');
    if (els.outfitPopInput) els.outfitPopInput.placeholder = t('outfitNamePlaceholder');
    if (els.outfitPopCancel) els.outfitPopCancel.textContent = t('cancel');
    if (els.outfitPopSave) els.outfitPopSave.textContent = t('outfitSaveBtn');
    els.userName.textContent = user ? (user.displayName || user.name) : t('userFallback');
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    updateViewToggle();
    updateTypeToggle();
    updateEditBar();
  }

  function renderSortOptions() {
    const options = [
      ['', t('sortDefault')],
      ['2', t('sortSales')],
      ['3', t('sortUpdated')],
      ['4', t('sortPriceAsc')],
      ['5', t('sortPriceDesc')]
    ];
    els.sort.innerHTML = '';
    for (const [value, label] of options) {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = label;
      els.sort.appendChild(opt);
    }
    els.sort.value = view.sort;
  }

  function renderNav() {
    els.nav.innerHTML = '';
    for (const group of GROUPS) {
      const entries = group.entries.filter((entry) => !(entry.inventoryOnly && view.source === 'catalog'));
      if (!entries.length) continue;
      if (group.direct) {
        const entry = entries[0];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'acsh-nav-item acsh-nav-direct';
        btn.dataset.entry = entry.id;
        if (view.mode === 'category' && view.entryId === entry.id) btn.classList.add('is-active');
        btn.innerHTML = `${icon(group.icon)}<span></span>`;
        btn.querySelector('span').textContent = entryLabel(entry.id);
        els.nav.appendChild(btn);
        continue;
      }
      const collapsed = collapsedGroups.has(group.id);
      const section = document.createElement('div');
      section.className = 'acsh-nav-group' + (collapsed ? ' is-collapsed' : '');
      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'acsh-nav-head';
      head.dataset.groupToggle = group.id;
      head.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      head.innerHTML = `${icon(group.icon)}<span></span><i class="acsh-nav-caret">${icon('chevronDown')}</i>`;
      head.querySelector('span').textContent = groupLabel(group.id);
      section.appendChild(head);
      const list = document.createElement('div');
      list.className = 'acsh-nav-entries';
      for (const entry of entries) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'acsh-nav-item' + (entry.special ? ' is-special' : '');
        btn.dataset.entry = entry.id;
        if (entry.special) btn.dataset.special = entry.special;
        if (view.mode === 'category' && view.entryId === entry.id) btn.classList.add('is-active');
        const dot = document.createElement('span');
        dot.className = 'acsh-nav-dot';
        const label = document.createElement('span');
        label.textContent = entryLabel(entry.id);
        btn.appendChild(dot);
        btn.appendChild(label);
        list.appendChild(btn);
      }
      section.appendChild(list);
      els.nav.appendChild(section);
    }
  }

  function updateSourceUI() {
    const isInv = view.source === 'inventory';
    if (els.sourceInv) els.sourceInv.classList.toggle('is-active', isInv);
    if (els.sourceCat) els.sourceCat.classList.toggle('is-active', !isInv);
    if (els.sortWrap) els.sortWrap.hidden = isInv;
  }

  function updatePageNav() {
    els.avatarPageBtn.classList.toggle('is-active', view.mode === 'outfits');
  }

  function renderPools() {
    const pools = computePools();
    const setPool = (root, labelKey, count) => {
      if (!root) return;
      const label = root.querySelector('.acsh-pool-label');
      const num = root.querySelector('.acsh-pool-num');
      const bar = root.querySelector('.acsh-pool-bar i');
      if (label) label.textContent = t(labelKey);
      if (num) num.textContent = count >= 10 ? t('poolFull') + ' ' + count + '/10' : count + '/10';
      if (bar) bar.style.width = Math.min(100, count * 10) + '%';
      root.classList.toggle('is-full', count >= 10);
    };
    setPool(els.poolAcc, 'poolAccessory', pools.accessory);
    setPool(els.poolClo, 'poolClothing', pools.clothing);
  }

  function updateUserChip() {
    if (!els.userName) return;
    els.userName.textContent = user ? (user.displayName || user.name) : t('userFallback');
  }

  function renderChips() {
    if (!els.chips) return;
    els.chips.innerHTML = '';
    if (view.mode !== 'category') {
      els.chips.hidden = true;
      return;
    }
    const found = findEntry(view.entryId);
    if (!found || found.entry.special) {
      els.chips.hidden = true;
      return;
    }
    if (view.entryId === 'animation-packs') {
      els.chips.hidden = false;
      els.chips.className = 'acsh-chips acsh-chips-tabs';
      ANIMATION_CATEGORIES.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'acsh-chip' + (cat.id === animCategory ? ' is-active' : '');
        btn.dataset.animCat = cat.id;
        btn.textContent = cat.label[lang === 'en' ? 1 : 0];
        btn.addEventListener('click', () => {
          if (animCategory === cat.id) return;
          animCategory = cat.id;
          emoteSlot = null;
          openEntry('animation-packs');
        });
        els.chips.appendChild(btn);
      });
      return;
    }
    if (view.entryId === 'emotes') {
      els.chips.hidden = false;
      els.chips.className = 'acsh-chips acsh-emote-slots';
      for (let i = 0; i < MAX_EMOTES; i += 1) {
        const entry = avatar.emotes.find((item) => item.position === i);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'acsh-emote-slot'
          + (entry ? ' is-filled' : '')
          + (emoteSlot === i ? ' is-active' : '');
        btn.dataset.emoteSlot = String(i);
        if (entry) {
          const key = 'a' + Number(entry.assetId);
          const fallback = document.createElement('span');
          fallback.className = 'acsh-emote-slot-icon';
          fallback.innerHTML = icon('smile');
          btn.appendChild(fallback);
          const img = document.createElement('img');
          img.alt = '';
          img.draggable = false;
          img.setAttribute('data-acsh-thumb', key);
          img.addEventListener('load', () => {
            img.classList.add('is-loaded');
            btn.classList.add('has-image');
          });
          if (thumbCache.has(key)) img.src = thumbCache.get(key);
          btn.appendChild(img);
          if (!thumbCache.has(key)) ensureThumbs([{ kind: 'asset', id: Number(entry.assetId) }]);
          btn.setAttribute('aria-label', entry.assetName || t('remove'));
          if (emoteSlot === i) {
            const clear = document.createElement('span');
            clear.className = 'acsh-emote-slot-x';
            clear.textContent = '×';
            clear.addEventListener('click', (event) => {
              event.stopPropagation();
              removeEmoteAt(i);
            });
            btn.appendChild(clear);
          }
        } else {
          const num = document.createElement('span');
          num.className = 'acsh-emote-slot-num';
          num.textContent = String(i + 1);
          btn.appendChild(num);
        }
        btn.addEventListener('click', () => {
          if (emoteSlot === i && entry) {
            emoteSlot = null;
            renderChips();
            return;
          }
          emoteSlot = emoteSlot === i ? null : i;
          renderChips();
        });
        els.chips.appendChild(btn);
      }
      return;
    }
    els.chips.hidden = true;
    els.chips.className = 'acsh-chips';
  }

  function renderResultHeader() {
    let title = '';
    let countText = '';
    if (view.mode === 'outfits') {
      title = t('outfitPageTitle');
      countText = outfitsState.loading && !outfitsState.items.length
        ? ''
        : t('outfitCount', { n: outfitsState.items.length });
    } else if (view.mode === 'category') {
      title = entryLabel(view.entryId);
      countText = currentSpecial() || (gridState.loading && !gridState.items.length)
        ? ''
        : t('resultCount', { n: gridState.items.length });
    } else if (view.mode === 'search') {
      title = t('resultSearch', { q: view.keyword });
      countText = gridState.loading && !gridState.items.length
        ? ''
        : t('resultCount', { n: gridState.items.length });
    }
    els.resultTitle.textContent = title;
    els.resultCount.textContent = countText;
  }

  function createSkeletonCard() {
    const div = document.createElement('div');
    div.className = 'acsh-skeleton-card';
    div.innerHTML = '<div class="acsh-skeleton-thumb"></div><div class="acsh-skeleton-line"></div><div class="acsh-skeleton-line acsh-short"></div>';
    return div;
  }

  function createCard(item, index) {
    const card = document.createElement('div');
    card.className = 'acsh-card';
    card.dataset.index = String(index);
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    if (!isAllowedCard(item)) card.classList.add('is-unsupported');

    const thumb = document.createElement('div');
    thumb.className = 'acsh-thumb';
    if (isAlphaThumb(item)) thumb.classList.add('is-alpha');
    const key = cardThumbKey(item);
    if (thumbCache.has(key)) thumb.classList.add('has-image');

    const fallback = document.createElement('div');
    fallback.className = 'acsh-thumb-fallback';
    fallback.innerHTML = icon(cardTypeIcon(item));

    const img = document.createElement('img');
    img.setAttribute('data-acsh-thumb', key);
    img.alt = '';
    img.loading = 'lazy';
    img.draggable = false;
    if (thumbCache.has(key)) img.setAttribute('src', thumbCache.get(key));
    img.addEventListener('load', () => applyImageState(img));
    img.addEventListener('error', () => {
      img.classList.add('is-failed');
      thumb.classList.remove('has-image');
    });

    const check = document.createElement('span');
    check.className = 'acsh-card-check';
    check.innerHTML = icon('check');

    thumb.appendChild(fallback);
    thumb.appendChild(img);
    thumb.appendChild(check);

    const name = document.createElement('div');
    name.className = 'acsh-card-name';
    name.textContent = item.name || ('#' + item.id);

    const meta = document.createElement('div');
    meta.className = 'acsh-card-meta';
    const left = document.createElement('span');
    left.className = 'acsh-card-creator';
    left.textContent = item.creatorName || (item.kind === 'asset' ? typeLabel(item.assetType, item.assetTypeId) : bundleTypeLabel(item));
    const right = document.createElement('span');
    right.className = 'acsh-card-price';
    const priceText = priceLabel(item);
    right.textContent = priceText;
    if (!priceText) right.classList.add('is-empty');
    if (item.owned) right.classList.add('is-owned');
    meta.appendChild(left);
    meta.appendChild(right);

    card.appendChild(thumb);
    card.appendChild(name);
    card.appendChild(meta);
    if (view.source === 'catalog' && !item.owned) {
      const buy = document.createElement('a');
      buy.className = 'acsh-card-buy';
      buy.setAttribute('data-buy-id', String(item.id));
      buy.href = item.kind === 'asset'
        ? 'https://www.roblox.com/catalog/' + item.id
        : 'https://www.roblox.com/bundles/' + item.id;
      buy.target = '_blank';
      buy.rel = 'noopener noreferrer';
      buy.textContent = t('buy');
      buy.addEventListener('click', (event) => event.stopPropagation());
      card.appendChild(buy);
    }
    if (isCardWorn(item)) card.classList.add('is-worn');
    return card;
  }

  function renderGrid() {
    if (!els.grid) return;
    els.grid.classList.remove('is-special');
    if (view.mode === 'outfits') {
      renderOutfitsGrid();
      return;
    }
    const special = currentSpecial();
    if (special) {
      renderSpecialGrid(special);
      return;
    }
    els.grid.innerHTML = '';
    els.gridFoot.innerHTML = '';

    if (gridState.loading && !gridState.items.length) {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < 12; i += 1) fragment.appendChild(createSkeletonCard());
      els.grid.appendChild(fragment);
      renderResultHeader();
      renderGridFoot();
      return;
    }

    if (gridState.error && !gridState.items.length) {
      const box = document.createElement('div');
      box.className = 'acsh-state acsh-state-error';
      box.innerHTML = `<div class="acsh-state-icon">${icon('error')}</div><h3></h3><p></p><button class="acsh-btn acsh-btn-primary" type="button">${icon('refresh')}<span></span></button>`;
      box.querySelector('h3').textContent = t('errorTitle');
      box.querySelector('p').textContent = gridState.error;
      const btn = box.querySelector('button');
      btn.querySelector('span').textContent = t('retry');
      btn.addEventListener('click', () => loadCurrent(true));
      els.grid.appendChild(box);
      renderResultHeader();
      renderGridFoot();
      return;
    }

    if (!gridState.items.length) {
      const inventoryEmpty = view.source === 'inventory' && (view.mode === 'category' || view.mode === 'search');
      const box = document.createElement('div');
      box.className = 'acsh-state';
      box.innerHTML = `<div class="acsh-state-icon">${icon('empty')}</div><h3></h3><p></p>`;
      box.querySelector('h3').textContent = inventoryEmpty
        ? t(view.mode === 'search' ? 'emptyInventorySearchTitle' : 'emptyInventoryTitle')
        : t('emptyTitle');
      box.querySelector('p').textContent = inventoryEmpty
        ? t(view.mode === 'search' ? 'emptyInventorySearchBody' : 'emptyInventoryBody')
        : t('emptyBody');
      els.grid.appendChild(box);
      renderResultHeader();
      renderGridFoot();
      return;
    }

    const fragment = document.createDocumentFragment();
    gridState.items.forEach((item, index) => fragment.appendChild(createCard(item, index)));
    els.grid.appendChild(fragment);
    ensureThumbs(gridState.items);
    renderResultHeader();
    renderGridFoot();
  }

  function renderSpecialGrid(kind) {
    els.grid.classList.add('is-special');
    els.grid.innerHTML = '';
    els.gridFoot.innerHTML = '';
    if (kind === 'skin') renderSkinPanel();
    else renderScalePanel();
    renderResultHeader();
  }

  function skinPalette() {
    const rules = avatarRules && Array.isArray(avatarRules.bodyColorsPalette) ? avatarRules.bodyColorsPalette : [];
    const seen = new Set();
    const out = [];
    for (const entry of rules) {
      if (!entry) continue;
      const hex = normalizeHexColor(entry.hexColor, '');
      if (!hex || seen.has(hex)) continue;
      seen.add(hex);
      out.push(hex);
    }
    if (!out.length) return FALLBACK_PALETTE.slice();
    return out;
  }

  function renderSkinPanel() {
    const colors = normalizeBodyColors(avatar.bodyColors);
    const part = SKIN_PARTS.find((item) => item.id === skinPart) || SKIN_PARTS[0];
    const activeColor = part.key ? colors[part.key] : colors.headColor;
    const panel = document.createElement('div');
    panel.className = 'acsh-special-panel acsh-skin-panel';
    panel.dataset.panel = 'skin';

    const hint = document.createElement('p');
    hint.className = 'acsh-special-hint';
    hint.textContent = t('skinToneHint');
    panel.appendChild(hint);

    const parts = document.createElement('div');
    parts.className = 'acsh-skin-parts';
    for (const item of SKIN_PARTS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'acsh-skin-part' + (item.id === part.id ? ' is-active' : '');
      btn.dataset.skinPart = item.id;
      btn.setAttribute('aria-pressed', item.id === part.id ? 'true' : 'false');
      const label = document.createElement('span');
      label.textContent = t(item.labelKey);
      if (item.id !== 'all') {
        const dot = document.createElement('i');
        dot.style.background = item.key ? colors[item.key] : colors.headColor;
        btn.appendChild(dot);
      }
      btn.appendChild(label);
      btn.addEventListener('click', () => {
        skinPart = item.id;
        renderSpecialGrid('skin');
      });
      parts.appendChild(btn);
    }
    panel.appendChild(parts);

    const swatches = document.createElement('div');
    swatches.className = 'acsh-swatches';
    for (const hex of skinPalette()) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'acsh-swatch' + (hex === activeColor ? ' is-selected' : '');
      btn.style.background = hex;
      btn.dataset.skinColor = hex;
      btn.setAttribute('aria-label', hex);
      btn.setAttribute('aria-pressed', hex === activeColor ? 'true' : 'false');
      if (hex === activeColor) btn.innerHTML = icon('check');
      btn.addEventListener('click', () => setDraftSkinColor(hex));
      swatches.appendChild(btn);
    }
    panel.appendChild(swatches);

    const custom = document.createElement('div');
    custom.className = 'acsh-skin-custom';
    const customLabel = document.createElement('span');
    customLabel.textContent = t('skinToneCustom');
    const picker = document.createElement('input');
    picker.type = 'color';
    picker.id = 'acsh-skin-custom';
    picker.value = activeColor;
    picker.setAttribute('aria-label', t('skinToneCustom'));
    const hexText = document.createElement('span');
    hexText.className = 'acsh-skin-hex';
    hexText.textContent = activeColor;
    picker.addEventListener('input', () => {
      hexText.textContent = normalizeHexColor(picker.value, activeColor);
    });
    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'acsh-btn acsh-btn-primary acsh-skin-apply';
    applyBtn.id = 'acsh-skin-apply';
    applyBtn.textContent = t('skinToneApply');
    applyBtn.addEventListener('click', () => setDraftSkinColor(picker.value));
    custom.appendChild(customLabel);
    custom.appendChild(picker);
    custom.appendChild(hexText);
    custom.appendChild(applyBtn);
    panel.appendChild(custom);

    els.grid.appendChild(panel);
  }

  function renderScalePanel() {
    const scales = normalizeScales(avatar.scales);
    const panel = document.createElement('div');
    panel.className = 'acsh-special-panel acsh-scale-panel';
    panel.dataset.panel = 'scale';

    const clamp01 = (value) => Math.min(1, Math.max(0, Number(value) || 0));
    const normScale = (key, value) => {
      const bounds = scaleBounds(key);
      const min = Number(bounds.min);
      const max = Number(bounds.max);
      return max === min ? 0 : clamp01((Number(value) - min) / (max - min));
    };
    const fromNorm = (key, norm) => {
      const bounds = scaleBounds(key);
      return snapScale(key, Number(bounds.min) + clamp01(norm) * (Number(bounds.max) - Number(bounds.min)));
    };
    const bindPad = (pad, apply) => {
      let dragging = false;
      let pointerId = null;
      const handleMove = (event) => {
        const rect = pad.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        apply(
          clamp01((event.clientX - rect.left) / rect.width),
          clamp01((event.clientY - rect.top) / rect.height)
        );
      };
      pad.addEventListener('pointerdown', (event) => {
        if (avatar.avatarType !== 'R15' || busy || avatar.saving) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        dragging = true;
        pointerId = event.pointerId;
        pad.classList.add('is-dragging');
        try {
          pad.setPointerCapture(pointerId);
        } catch (e) {
        }
        handleMove(event);
        event.preventDefault();
      });
      pad.addEventListener('pointermove', (event) => {
        if (dragging && event.pointerId === pointerId) handleMove(event);
      });
      const endDrag = (event) => {
        if (!dragging) return;
        if (event && event.pointerId !== undefined && event.pointerId !== pointerId) return;
        dragging = false;
        pad.classList.remove('is-dragging');
        scaleDragSnapshot = null;
        if (modelViewer) destroyModelViewer();
        if (previewMode === '3d') schedulePreviewRender(true);
        try {
          if (pointerId != null) pad.releasePointerCapture(pointerId);
        } catch (e) {
        }
        pointerId = null;
      };
      pad.addEventListener('pointerup', endDrag);
      pad.addEventListener('pointercancel', endDrag);
      pad.addEventListener('lostpointercapture', endDrag);
    };
    const makeSection = (titleKey, className) => {
      const section = document.createElement('section');
      section.className = 'acsh-scale-block' + (className ? ' ' + className : '');
      const title = document.createElement('h3');
      title.className = 'acsh-scale-title';
      title.textContent = t(titleKey);
      section.appendChild(title);
      return section;
    };

    if (avatar.avatarType === 'R15') {
      const bodyTypeBlock = makeSection('scaleBodyTypeSection');
      const bodyTypeWrap = document.createElement('div');
      bodyTypeWrap.className = 'acsh-bodytype-wrap';
      bodyTypeWrap.innerHTML = `
        <span class="acsh-pad-icon acsh-bodytype-tl">${bodyIcon('slim')}</span>
        <span class="acsh-pad-icon acsh-bodytype-tr">${bodyIcon('wide')}</span>
        <span class="acsh-pad-icon acsh-bodytype-b">${bodyIcon('blocky')}</span>
        <div class="acsh-bodytype-pad" data-scale-pad="bodytype" role="group" aria-label="${t('scaleBodyTypeSection')}">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="50,92 18,8 82,8"></polygon>
          </svg>
          <span class="acsh-pad-thumb"></span>
        </div>`;
      const bodyTypePad = bodyTypeWrap.querySelector('.acsh-bodytype-pad');
      const bodyTypeThumb = bodyTypeWrap.querySelector('.acsh-pad-thumb');
      const placeBodyTypeThumb = () => {
        const current = normalizeScales(avatar.scales);
        const bodyTypeNorm = normScale('bodyType', current.bodyType);
        const proportionNorm = normScale('proportion', current.proportion);
        const yNorm = 1 - bodyTypeNorm;
        const half = 0.32 * (1 - yNorm);
        const left = 0.5 - half;
        const right = 0.5 + half;
        const x = left + proportionNorm * (right - left);
        bodyTypeThumb.style.left = (x * 100) + '%';
        bodyTypeThumb.style.top = ((0.08 + yNorm * 0.84) * 100) + '%';
      };
      bindPad(bodyTypePad, (nx, ny) => {
        const yNorm = clamp01((ny - 0.08) / 0.84);
        const bodyTypeNorm = 1 - yNorm;
        const current = normalizeScales(avatar.scales);
        let proportionNorm = normScale('proportion', current.proportion);
        if (bodyTypeNorm > 0.015) {
          const half = 0.32 * (1 - yNorm);
          const left = 0.5 - half;
          const right = 0.5 + half;
          proportionNorm = clamp01((nx - left) / Math.max(0.0001, right - left));
        }
        const next = Object.assign({}, current, {
          bodyType: fromNorm('bodyType', bodyTypeNorm),
          proportion: fromNorm('proportion', proportionNorm)
        });
        setDraftScalesLive(next);
        placeBodyTypeThumb();
      });
      placeBodyTypeThumb();
      bodyTypeBlock.appendChild(bodyTypeWrap);
      panel.appendChild(bodyTypeBlock);

      const bodySizeBlock = makeSection('scaleBodySize');
      const bodySizeWrap = document.createElement('div');
      bodySizeWrap.className = 'acsh-bodysize-wrap';
      bodySizeWrap.innerHTML = `
        <span class="acsh-pad-icon acsh-bodysize-top">${bodyIcon('tall')}</span>
        <span class="acsh-pad-icon acsh-bodysize-bottom">${bodyIcon('short')}</span>
        <span class="acsh-pad-icon acsh-bodysize-left">${bodyIcon('thin')}</span>
        <span class="acsh-pad-icon acsh-bodysize-right">${bodyIcon('wide')}</span>
        <div class="acsh-bodysize-pad" data-scale-pad="bodysize" role="group" aria-label="${t('scaleBodySize')}">
          <span class="acsh-pad-thumb"></span>
        </div>`;
      const bodySizePad = bodySizeWrap.querySelector('.acsh-bodysize-pad');
      const bodySizeThumb = bodySizeWrap.querySelector('.acsh-pad-thumb');
      const placeBodySizeThumb = () => {
        const current = normalizeScales(avatar.scales);
        const widthNorm = normScale('width', current.width);
        const heightNorm = normScale('height', current.height);
        bodySizeThumb.style.left = (widthNorm * 100) + '%';
        bodySizeThumb.style.top = ((1 - heightNorm) * 100) + '%';
      };
      bindPad(bodySizePad, (nx, ny) => {
        const current = normalizeScales(avatar.scales);
        const next = Object.assign({}, current, {
          width: fromNorm('width', nx),
          height: fromNorm('height', 1 - ny)
        });
        setDraftScalesLive(next);
        placeBodySizeThumb();
      });
      placeBodySizeThumb();
      bodySizeBlock.appendChild(bodySizeWrap);
      panel.appendChild(bodySizeBlock);

      const headBlock = makeSection('scaleHeadSize');
      const headRange = document.createElement('input');
      headRange.type = 'range';
      headRange.className = 'acsh-head-range';
      headRange.dataset.scaleKey = 'head';
      const headBounds = scaleBounds('head');
      headRange.min = String(headBounds.min);
      headRange.max = String(headBounds.max);
      headRange.step = String(headBounds.increment);
      headRange.value = String(scales.head);
      headRange.setAttribute('aria-label', t('scaleHeadSize'));
      headRange.addEventListener('input', () => {
        const current = normalizeScales(avatar.scales);
        setDraftScalesLive(Object.assign({}, current, { head: snapScale('head', headRange.value) }));
      });
      headRange.addEventListener('change', () => {
        scaleDragSnapshot = null;
        if (modelViewer) destroyModelViewer();
        if (previewMode === '3d') schedulePreviewRender(true);
      });
      headBlock.appendChild(headRange);
      panel.appendChild(headBlock);
    } else {
      const note = document.createElement('p');
      note.className = 'acsh-scale-note';
      note.textContent = t('scaleR6Note');
      panel.appendChild(note);
    }

    const typeSection = document.createElement('div');
    typeSection.className = 'acsh-scale-type';
    const typeLabel = document.createElement('span');
    typeLabel.className = 'acsh-scale-title';
    typeLabel.textContent = t('scaleAvatarType');
    const typeButtons = document.createElement('div');
    typeButtons.className = 'acsh-r6r15-toggle';
    typeButtons.setAttribute('role', 'group');
    typeButtons.setAttribute('aria-label', t('scaleAvatarType'));
    for (const type of ['R6', 'R15']) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.avatarType = type;
      btn.textContent = t(type === 'R6' ? 'scaleTypeR6' : 'scaleTypeR15');
      btn.setAttribute('aria-pressed', avatar.avatarType === type ? 'true' : 'false');
      if (avatar.avatarType === type) btn.classList.add('is-active');
      btn.addEventListener('click', () => setDraftAvatarType(type));
      typeButtons.appendChild(btn);
    }
    typeSection.appendChild(typeLabel);
    typeSection.appendChild(typeButtons);
    panel.appendChild(typeSection);

    els.grid.appendChild(panel);
  }

  function renderOutfitsGrid() {
    if (!els.grid) return;
    els.grid.innerHTML = '';
    els.gridFoot.innerHTML = '';
    els.grid.classList.toggle('is-update-pick', outfitPickMode);
    if (outfitPickMode) {
      const banner = document.createElement('div');
      banner.className = 'acsh-outfit-pick-banner';
      const text = document.createElement('span');
      text.textContent = t('outfitUpdatePick');
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'acsh-btn acsh-btn-ghost';
      cancelBtn.textContent = t('cancel');
      cancelBtn.addEventListener('click', exitOutfitPickMode);
      banner.appendChild(text);
      banner.appendChild(cancelBtn);
      els.grid.appendChild(banner);
    }
    els.grid.appendChild(createAddOutfitCard());

    if (outfitsState.loading && !outfitsState.items.length) {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < 8; i += 1) fragment.appendChild(createSkeletonCard());
      els.grid.appendChild(fragment);
      renderResultHeader();
      return;
    }

    if (outfitsState.error && !outfitsState.items.length) {
      const box = document.createElement('div');
      box.className = 'acsh-state acsh-state-error acsh-grid-wide';
      box.innerHTML = `<div class="acsh-state-icon">${icon('error')}</div><h3></h3><p></p><button class="acsh-btn acsh-btn-primary" type="button">${icon('refresh')}<span></span></button>`;
      box.querySelector('h3').textContent = t('outfitErrorTitle');
      box.querySelector('p').textContent = outfitsState.error;
      const retryBtn = box.querySelector('button');
      retryBtn.querySelector('span').textContent = t('retry');
      retryBtn.addEventListener('click', () => loadOutfits(true));
      els.grid.appendChild(box);
      renderResultHeader();
      return;
    }

    if (!outfitsState.items.length) {
      const box = document.createElement('div');
      box.className = 'acsh-state acsh-grid-wide';
      box.innerHTML = `<div class="acsh-state-icon">${icon('user')}</div><h3></h3><p></p>`;
      box.querySelector('h3').textContent = t('outfitEmptyTitle');
      box.querySelector('p').textContent = t('outfitEmptyBody');
      els.grid.appendChild(box);
      renderResultHeader();
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const item of outfitsState.items) fragment.appendChild(createOutfitCard(item));
    els.grid.appendChild(fragment);
    ensureOutfitThumbs(outfitsState.items);
    applyOutfitThumbsToDom();
    renderResultHeader();
  }

  function createAddOutfitCard() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'acsh-outfit-add-card';
    btn.innerHTML = `<span class="acsh-outfit-add-thumb">+</span><span class="acsh-outfit-add-label"></span>`;
    btn.querySelector('.acsh-outfit-add-label').textContent = t('outfitAddEdit');
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      openOutfitActionMenu(btn);
    });
    return btn;
  }

  function positionOutfitPopover() {
    if (!els.outfitPop || !outfitPopAnchor) return;
    const rect = outfitPopAnchor.getBoundingClientRect();
    const pop = els.outfitPop;
    pop.style.visibility = 'hidden';
    pop.hidden = false;
    const width = pop.offsetWidth || 220;
    const height = pop.offsetHeight || 88;
    const pad = 8;
    let left = rect.left + (rect.width - width) / 2;
    if (left + width > window.innerWidth - pad) left = window.innerWidth - width - pad;
    if (left < pad) left = pad;
    let top = rect.top + rect.height * 0.58;
    if (top + height > window.innerHeight - pad) top = Math.max(pad, window.innerHeight - height - pad);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
    pop.style.visibility = '';
  }

  function closeOutfitPopover() {
    if (!outfitPopOpen) return;
    outfitPopOpen = false;
    outfitPopAnchor = null;
    if (els.outfitPop) {
      els.outfitPop.hidden = true;
      els.outfitPop.classList.remove('is-form');
    }
  }

  function openOutfitActionMenu(anchor) {
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    if (!els.outfitPop) return;
    if (outfitPickMode) {
      outfitPickMode = false;
      renderOutfitsGrid();
      anchor = els.grid.querySelector('.acsh-outfit-add-card') || anchor;
    }
    outfitPopAnchor = anchor;
    outfitPopOpen = true;
    els.outfitPop.classList.remove('is-form');
    els.outfitPopMenu.hidden = false;
    els.outfitPopForm.hidden = true;
    positionOutfitPopover();
  }

  function openOutfitNewForm() {
    if (!els.outfitPop) return;
    outfitPopOpen = true;
    els.outfitPop.classList.add('is-form');
    els.outfitPopMenu.hidden = true;
    els.outfitPopForm.hidden = false;
    els.outfitPopInput.value = '';
    positionOutfitPopover();
    setTimeout(() => els.outfitPopInput.focus(), 20);
  }

  function enterOutfitPickMode() {
    closeOutfitPopover();
    const items = (outfitsState.items || []).filter((item) => item && item.isEditable !== false);
    if (!items.length) {
      showToast('warn', t('outfitUpdateEmpty'));
      return;
    }
    outfitPickMode = true;
    renderOutfitsGrid();
    showToast('info', t('outfitUpdatePick'));
  }

  function exitOutfitPickMode() {
    if (!outfitPickMode) return;
    outfitPickMode = false;
    if (view.mode === 'outfits') renderOutfitsGrid();
  }

  function createOutfitCard(item) {
    const card = document.createElement('div');
    card.className = 'acsh-outfit-card';
    card.dataset.outfitId = String(item.id);

    const thumb = document.createElement('div');
    thumb.className = 'acsh-outfit-thumb';
    const fallback = document.createElement('div');
    fallback.className = 'acsh-outfit-thumb-fallback';
    fallback.innerHTML = icon('user');
    const img = document.createElement('img');
    img.setAttribute('data-outfit-thumb', String(item.id));
    img.alt = '';
    img.loading = 'lazy';
    img.draggable = false;
    if (outfitThumbCache.has(item.id)) img.setAttribute('src', outfitThumbCache.get(item.id));
    img.addEventListener('load', () => {
      img.classList.add('is-loaded');
      thumb.classList.add('has-image');
    });
    img.addEventListener('error', () => {
      img.classList.remove('is-loaded');
      thumb.classList.remove('has-image');
    });
    thumb.appendChild(fallback);
    thumb.appendChild(img);

    const nameRow = document.createElement('div');
    nameRow.className = 'acsh-outfit-name-row';
    const name = document.createElement('strong');
    name.className = 'acsh-outfit-name';
    name.textContent = item.name || ('#' + item.id);
    nameRow.appendChild(name);
    if (item.isEditable !== false) {
      const renameBtn = document.createElement('button');
      renameBtn.type = 'button';
      renameBtn.className = 'acsh-outfit-rename';
      renameBtn.setAttribute('aria-label', t('outfitRename'));
      renameBtn.innerHTML = icon('pencil');
      renameBtn.addEventListener('click', () => startOutfitRename(nameRow, item));
      nameRow.appendChild(renameBtn);
    }

    const actions = document.createElement('div');
    actions.className = 'acsh-outfit-actions';
    const wearBtn = document.createElement('button');
    wearBtn.type = 'button';
    wearBtn.className = 'acsh-btn acsh-btn-primary acsh-outfit-wear';
    wearBtn.textContent = t('outfitWear');
    wearBtn.addEventListener('click', () => handleWearOutfit(item));
    actions.appendChild(wearBtn);
    if (item.isEditable !== false) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'acsh-outfit-del';
      delBtn.setAttribute('aria-label', t('outfitDelete'));
      delBtn.innerHTML = icon('trash');
      delBtn.addEventListener('click', () => handleDeleteOutfit(item));
      actions.appendChild(delBtn);
    }

    card.addEventListener('click', (event) => {
      if (!outfitPickMode) return;
      if (event.target.closest('button, input')) return;
      event.preventDefault();
      exitOutfitPickMode();
      handleUpdateOutfit(item);
    });
    card.appendChild(thumb);
    card.appendChild(nameRow);
    card.appendChild(actions);
    return card;
  }

  function startOutfitRename(nameRow, item) {
    if (!nameRow || !item) return;
    const current = item.name || ('#' + item.id);
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'acsh-outfit-name-input';
    input.maxLength = 50;
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.value = current;
    input.placeholder = t('outfitNamePlaceholder');
    nameRow.replaceChildren(input);
    input.focus();
    input.select();
    let finished = false;
    const finish = async (save) => {
      if (finished) return;
      const next = input.value.trim();
      if (!save || next === current) {
        finished = true;
        renderGrid();
        return;
      }
      if (!next) {
        showToast('warn', t('errOutfitName'));
        input.focus();
        return;
      }
      if (next.length > 50) {
        showToast('warn', t('errOutfitNameLong'));
        input.focus();
        return;
      }
      finished = true;
      if (busy) {
        showToast('info', t('statusProcessing'));
        renderGrid();
        return;
      }
      setBusy(true);
      const res = await send({ type: 'renameOutfit', id: Number(item.id), name: next });
      setBusy(false);
      if (!res || !res.ok) {
        finished = false;
        toastError(res && res.error);
        input.focus();
        return;
      }
      item.name = next;
      showToast('success', t('statusOutfitRenamed'));
      renderGrid();
    };
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        finish(true);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        finish(false);
      }
    });
    input.addEventListener('blur', () => finish(true));
  }

  function renderGridFoot() {
    if (!els.gridFoot) return;
    els.gridFoot.innerHTML = '';
    if (view.mode === 'outfits') return;
    if (!gridState.items.length) return;
    if (gridState.loading) {
      const div = document.createElement('div');
      div.className = 'acsh-foot-loading';
      div.innerHTML = `<span class="acsh-spinner"></span><span>${t('loadingMore')}</span>`;
      els.gridFoot.appendChild(div);
      return;
    }
    if (gridState.error) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'acsh-foot-btn';
      btn.textContent = t('retry');
      btn.addEventListener('click', () => loadMore());
      els.gridFoot.appendChild(btn);
      return;
    }
    if (gridState.hasMore) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'acsh-foot-btn';
      btn.textContent = t('loadMore');
      btn.addEventListener('click', () => loadMore());
      els.gridFoot.appendChild(btn);
      return;
    }
    const div = document.createElement('div');
    div.className = 'acsh-foot-end';
    div.textContent = t('endOfList');
    els.gridFoot.appendChild(div);
  }

  function updateGridWorn() {
    if (!els.grid) return;
    els.grid.querySelectorAll('.acsh-card').forEach((card) => {
      const item = gridState.items[Number(card.dataset.index)];
      if (!item) return;
      card.classList.toggle('is-worn', isCardWorn(item));
    });
  }

  function wornNameFor(item) {
    if (!item) return '';
    const meta = wornMeta.get(Number(item.id));
    if (meta && meta.name) return meta.name;
    if (item.name) return item.name;
    const type = item.type || TYPE_BY_ID[Number(item.typeId)] || '';
    if (/shoe/i.test(type)) return typeLabel(type, item.typeId);
    return '#' + item.id;
  }

  function enrichWorn() {
    const missing = [];
    for (const item of avatar.assets) {
      if (!isSupportedAsset(item.type, item.typeId)) continue;
      const id = Number(item.id);
      if (wornMeta.has(id) || wornRequested.has(id)) continue;
      wornRequested.add(id);
      missing.push(id);
    }
    if (!missing.length) return;
    send({ type: 'catalogDetails', ids: missing }).then((res) => {
      const got = new Set();
      if (res && res.ok && Array.isArray(res.items)) {
        for (const entry of res.items) {
          const id = Number(entry.id);
          if (!id) continue;
          wornMeta.set(id, entry);
          got.add(id);
        }
      }
      for (const id of missing) {
        if (!got.has(id)) wornMeta.set(id, { id, name: '' });
      }
      renderWornList();
    });
  }

  function vec3Of(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const x = Number(raw.X != null ? raw.X : raw.x);
    const y = Number(raw.Y != null ? raw.Y : raw.y);
    const z = Number(raw.Z != null ? raw.Z : raw.z);
    if (![x, y, z].every(Number.isFinite)) return null;
    return { X: x, Y: y, Z: z };
  }

  function adjustValuesFromMeta(meta) {
    const source = meta && typeof meta === 'object' ? meta : {};
    return {
      position: vec3Of(source.position) || { X: 0, Y: 0, Z: 0 },
      rotation: vec3Of(source.rotation) || { X: 0, Y: 0, Z: 0 },
      scale: vec3Of(source.scale) || { X: 1, Y: 1, Z: 1 }
    };
  }

  function hasAdjustment(asset) {
    const values = adjustValuesFromMeta(asset && asset.meta);
    const defs = [
      ['position', 0],
      ['rotation', 0],
      ['scale', 1]
    ];
    for (const [group, neutral] of defs) {
      for (const axis of ['X', 'Y', 'Z']) {
        if (Math.abs(Number(values[group][axis]) - neutral) > 0.0001) return true;
      }
    }
    return false;
  }

  function refinementTypeIdFor(asset) {
    if (!asset) return 0;
    const direct = Number(asset.typeId);
    if (direct) return direct;
    const type = asset.type || '';
    const found = Object.keys(TYPE_BY_ID).find((id) => TYPE_BY_ID[id] === type);
    return found ? Number(found) : 0;
  }

  function canAdjustAsset(asset) {
    if (!asset) return false;
    const id = refinementTypeIdFor(asset);
    const allowed = avatarRules && Array.isArray(avatarRules.accessoryRefinementTypes) && avatarRules.accessoryRefinementTypes.length
      ? avatarRules.accessoryRefinementTypes
      : Array.from(DEFAULT_REFINEMENT_IDS);
    return allowed.includes(id);
  }

  function adjustBoundsFor(asset) {
    const type = asset.type || TYPE_BY_ID[Number(asset.typeId)] || '';
    const lower = (avatarRules && avatarRules.accessoryRefinementLowerBounds && avatarRules.accessoryRefinementLowerBounds[type]) || {};
    const upper = (avatarRules && avatarRules.accessoryRefinementUpperBounds && avatarRules.accessoryRefinementUpperBounds[type]) || {};
    const suffixes = { position: 'Position', rotation: 'Rotation', scale: 'Scale' };
    const bounds = {};
    for (const group of ['position', 'rotation', 'scale']) {
      const base = ADJUST_DEFAULTS[group];
      const lowerGroup = lower[group] || {};
      const upperGroup = upper[group] || {};
      bounds[group] = {};
      for (const axis of ['X', 'Y', 'Z']) {
        const key = axis.toLowerCase() + suffixes[group];
        const min = Number(lowerGroup[key]);
        const max = Number(upperGroup[key]);
        bounds[group][axis] = {
          min: Number.isFinite(min) ? min : base.min,
          max: Number.isFinite(max) ? max : base.max
        };
      }
    }
    return bounds;
  }

  function createWornRow(asset, group, index, total) {
    const id = Number(asset.id);
    const row = document.createElement('div');
    row.className = 'acsh-worn-item';
    row.dataset.id = String(id);

    const thumb = document.createElement('div');
    thumb.className = 'acsh-thumb acsh-worn-thumb';
    if (isAlphaThumb(asset)) thumb.classList.add('is-alpha');
    const key = 'a' + id;
    if (thumbCache.has(key)) thumb.classList.add('has-image');
    const fallback = document.createElement('div');
    fallback.className = 'acsh-thumb-fallback';
    const fallbackIcon = group === 'clothing' || group === 'classic'
      ? 'shirt'
      : (group === 'body'
        ? 'user'
        : (group === 'background'
          ? 'image'
          : (group === 'animation'
            ? 'motion'
            : (group === 'makeup' ? 'makeup' : 'hat'))));
    fallback.innerHTML = icon(fallbackIcon);
    const img = document.createElement('img');
    img.setAttribute('data-acsh-thumb', key);
    img.alt = '';
    if (thumbCache.has(key)) img.setAttribute('src', thumbCache.get(key));
    img.addEventListener('load', () => applyImageState(img));
    img.addEventListener('error', () => {
      img.classList.add('is-failed');
      thumb.classList.remove('has-image');
    });
    thumb.appendChild(fallback);
    thumb.appendChild(img);

    const info = document.createElement('div');
    info.className = 'acsh-worn-info';
    const name = document.createElement('strong');
    name.textContent = wornNameFor(asset);
    const type = document.createElement('span');
    type.textContent = typeLabel(asset.type, asset.typeId);
    info.appendChild(name);
    info.appendChild(type);

    const actions = document.createElement('div');
    actions.className = 'acsh-worn-actions';

    const reorderable = group === 'clothing' || group === 'accessory';
    if (reorderable) {
      const moveWrap = document.createElement('div');
      moveWrap.className = 'acsh-worn-move';
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.dataset.moveId = String(id);
      upBtn.dataset.move = 'up';
      upBtn.setAttribute('aria-label', t('moveUp'));
      upBtn.disabled = index <= 0;
      upBtn.innerHTML = icon('chevronUp');
      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.dataset.moveId = String(id);
      downBtn.dataset.move = 'down';
      downBtn.setAttribute('aria-label', t('moveDown'));
      downBtn.disabled = index >= total - 1;
      downBtn.innerHTML = icon('chevronDown');
      moveWrap.appendChild(upBtn);
      moveWrap.appendChild(downBtn);
      actions.appendChild(moveWrap);
    }

    if (canAdjustAsset(asset)) {
      const adjustBtn = document.createElement('button');
      adjustBtn.type = 'button';
      adjustBtn.className = 'acsh-worn-act' + (hasAdjustment(asset) ? ' is-adjusted' : '');
      adjustBtn.dataset.adjustId = String(id);
      adjustBtn.setAttribute('aria-label', t('adjust'));
      adjustBtn.innerHTML = icon('sliders');
      actions.appendChild(adjustBtn);
    }

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'acsh-worn-remove';
    remove.dataset.removeId = String(id);
    remove.setAttribute('aria-label', t('remove'));
    remove.innerHTML = icon('x');
    actions.appendChild(remove);

    row.appendChild(thumb);
    row.appendChild(info);
    row.appendChild(actions);
    return row;
  }

  function renderWornList() {
    if (!els.wornList) return;
    const clothing = clothingWorn();
    const allAccessories = accessoryWorn();
    const makeup = allAccessories.filter((item) => makeupKindOf(item.type, item.typeId));
    const accessories = allAccessories.filter((item) => !makeupKindOf(item.type, item.typeId));
    const classic = classicWorn();
    const body = bodyWorn();
    const backgrounds = backgroundWorn();
    const animations = animationWorn();
    const totalCount = clothing.length + accessories.length + makeup.length + classic.length + body.length + backgrounds.length + animations.length;
    els.wornCount.textContent = String(totalCount);
    els.wornList.innerHTML = '';
    if (!totalCount) {
      const empty = document.createElement('div');
      empty.className = 'acsh-worn-empty';
      empty.innerHTML = `<div class="acsh-worn-empty-icon">${icon('layers')}</div><strong></strong><p></p>`;
      empty.querySelector('strong').textContent = t('wornEmptyTitle');
      empty.querySelector('p').textContent = t('wornEmptyBody');
      els.wornList.appendChild(empty);
      return;
    }
    enrichWorn();
    const fragment = document.createDocumentFragment();
    const thumbItems = [];

    const appendGroup = (groupKey, labelKey, items) => {
      if (!items.length) return;
      const group = document.createElement('div');
      group.className = 'acsh-worn-group';
      const head = document.createElement('div');
      head.className = 'acsh-worn-group-head';
      const title = document.createElement('span');
      title.textContent = t(labelKey);
      const count = document.createElement('span');
      count.className = 'acsh-worn-group-count';
      count.textContent = String(items.length);
      head.appendChild(title);
      head.appendChild(count);
      group.appendChild(head);
      items.forEach((asset, index) => {
        group.appendChild(createWornRow(asset, groupKey, index, items.length));
        thumbItems.push({ id: Number(asset.id), kind: 'asset' });
      });
      fragment.appendChild(group);
    };

    appendGroup('clothing', 'wornGroupClothing', clothing);
    appendGroup('classic', 'wornGroupClassic', classic);
    appendGroup('accessory', 'wornGroupAccessory', accessories);
    appendGroup('makeup', 'wornGroupMakeup', makeup);
    appendGroup('body', 'wornGroupBody', body);
    appendGroup('background', 'wornGroupBackground', backgrounds);
    appendGroup('animation', 'wornGroupAnimation', animations);
    els.wornList.appendChild(fragment);
    ensureThumbs(thumbItems);
  }

  function renderAvatarDependent() {
    renderPools();
    renderWornList();
    renderChips();
    updateGridWorn();
    const special = currentSpecial();
    if (special) renderSpecialGrid(special);
  }

  let previewBgReq = 0;
  let mountedPreviewKey = '';
  let mountedAvatarType = '';
  let mountedScaleSig = '';
  let mountedBodySig = '';

  function updateViewToggle() {
    if (!els.viewToggle) return;
    if (els.view3d) els.view3d.classList.toggle('is-active', previewMode === '3d');
    if (els.view2d) els.view2d.classList.toggle('is-active', previewMode === '2d');
  }

  function setPreviewLoading(value) {
    previewLoading = value;
    if (!els.stage) return;
    els.stage.classList.toggle('is-loading', Boolean(value));
  }

  function setPreviewMode(mode) {
    const next = mode === '2d' ? '2d' : '3d';
    if (previewMode === next) return;
    previewMode = next;
    updateViewToggle();
    renderDraftPreview(false);
  }

  function applyPreviewUrl(url, bustCache) {
    if (!url) {
      setPreviewLoading(false);
      return;
    }
    const clean = String(url).split('?')[0];
    if (!bustCache && clean === previewBase && previewUrl) {
      setPreviewLoading(false);
      return;
    }
    const displayUrl = bustCache && /^https?:\/\//i.test(url)
      ? url + (url.includes('?') ? '&' : '?') + 'cb=' + Date.now()
      : url;
    const req = ++previewReq;
    const loader = new Image();
    loader.onload = () => {
      if (req !== previewReq) return;
      previewBase = clean;
      previewUrl = displayUrl;
      els.avatarImg.src = displayUrl;
      els.stage.classList.remove('is-3d-ready');
      els.stage.classList.add('has-image');
      setPreviewLoading(false);
    };
    loader.onerror = () => {
      if (req !== previewReq) return;
      setPreviewLoading(false);
    };
    loader.src = displayUrl;
  }

  function updateStageBackground(bgAsset, reqToken) {
    if (!els.stage) return;
    if (!bgAsset) {
      els.stage.style.backgroundImage = '';
      return;
    }
    const key = 'a' + Number(bgAsset.id);
    const apply = () => {
      if (reqToken !== previewBgReq) return;
      if (thumbCache.has(key)) {
        els.stage.style.backgroundImage = 'url("' + String(thumbCache.get(key)).replace(/"/g, '%22') + '")';
      }
    };
    if (thumbCache.has(key)) {
      apply();
      return;
    }
    ensureThumbs([{ kind: 'asset', id: bgAsset.id, name: bgAsset.name, assetType: 'AvatarBackground', assetTypeId: 92 }]).then(apply);
  }

  function renderAssetPayload() {
    const nonStack = avatar.assets.filter((item) => !isAllowedAsset(item.type, item.typeId));
    const top = [...accessoryWorn(), ...clothingWorn()];
    const layeredTop = top.filter(isLayeredAsset);
    const layerTotal = layeredTop.length;
    const payloadTop = top.map((item, index) => {
      const copy = {
        id: Number(item.id),
        name: item.name || '',
        type: item.type || '',
        typeId: Number(item.typeId) || 0,
        meta: item.meta ? JSON.parse(JSON.stringify(item.meta)) : null
      };
      if (isLayeredAsset(copy)) {
        const rank = layeredTop.indexOf(item);
        copy.meta = Object.assign({}, copy.meta || {}, { order: layerTotal - rank });
      }
      return copy;
    });
    return nonStack.concat(payloadTop.slice().reverse()).map((item) => Object.assign({}, item));
  }

  function rememberRenderCache(key, result) {
    renderCache.set(key, result);
    renderCacheKeys.push(key);
    while (renderCacheKeys.length > 20) {
      const old = renderCacheKeys.shift();
      if (old && old !== key) renderCache.delete(old);
    }
  }

  function previewAssets(includeExtras) {
    return avatar.assets.filter((item) => includeExtras || (!isBackgroundAsset(item.type, item.typeId)
      && !isAnimationAsset(item.type, item.typeId)
      && !isEmoteAsset(item.type, item.typeId)));
  }

  function buildLocalAppearance() {
    const colors = normalizeBodyColors(avatar.bodyColors);
    const bodyColor3s = {};
    for (const key of SKIN_COLOR_KEYS) bodyColor3s[key + '3'] = colors[key];
    const assets = [];
    for (const item of previewAssets(false)) {
      const id = Number(item.id) || 0;
      const typeId = typeIdForAsset(item.type, item.typeId);
      if (!id || !typeId) continue;
      const asset = {
        id,
        name: item.name || '',
        assetType: { id: typeId, name: item.type || '' }
      };
      if (item.meta) asset.meta = JSON.parse(JSON.stringify(item.meta));
      assets.push(asset);
    }
    const emotes = cloneEmotes(avatar.emotes).map((emote) => ({
      assetId: Number(emote.assetId) || 0,
      assetName: emote.assetName || '',
      position: Number(emote.position) || 0
    }));
    return {
      userId: user && user.id ? user.id : 0,
      playerAvatarType: avatar.avatarType === 'R6' ? 'R6' : 'R15',
      bodyColor3s,
      scales: normalizeScales(avatar.scales),
      assets,
      emotes
    };
  }

  function localBodySig(appearance) {
    const lib = globalThis.RobloxLocalRenderer;
    if (!lib) return '';
    return appearance.assets
      .filter((asset) => {
        const id = Number(asset.assetType.id);
        return lib.BodyPartTypes.has(id) || lib.MakeupTypes.has(id) || [17, 18, 27, 28, 29, 30, 31, 79].includes(id);
      })
      .map((asset) => asset.id + ':' + asset.assetType.id)
      .sort()
      .join(',');
  }

  function destroyModelViewer() {
    if (modelViewer) {
      try {
        modelViewer.destroy();
      } catch (e) {
      }
      modelViewer = null;
    }
    mountedPreviewKey = '';
    mountedAvatarType = '';
    mountedScaleSig = '';
    mountedBodySig = '';
    if (els.stage) {
      els.stage.classList.remove('is-3d-ready');
      els.stage.classList.remove('is-dragging');
    }
  }

  function schedulePreviewRender(immediate) {
    clearTimeout(previewTimer);
    if (!avatar.loaded || !user) return;
    previewTimer = setTimeout(() => {
      renderDraftPreview(false);
    }, immediate ? 20 : 90);
  }

  async function renderDraftPreview(force) {
    if (!user || !els.stage) return false;
    const req = ++previewReq;
    const bgReq = ++previewBgReq;
    updateStageBackground(backgroundWorn()[0], bgReq);
    if (previewMode === '3d') {
      const appearance = buildLocalAppearance();
      const scaleSig = Object.keys(DEFAULT_SCALES).map((k) => normalizeScales(avatar.scales)[k]).join(',');
      const bodySig = localBodySig(appearance);
      const key = appearance.playerAvatarType + '|'
        + appearance.assets.map((a) => a.id + ':' + a.assetType.id + (a.meta ? JSON.stringify(a.meta) : '')).sort().join(',')
        + '|' + SKIN_COLOR_KEYS.map((k) => normalizeBodyColors(avatar.bodyColors)[k]).join(',')
        + '|' + scaleSig;
      if (!force && modelViewer && modelViewer.hasModel() && mountedPreviewKey === key) {
        els.stage.classList.add('is-3d-ready');
        setPreviewLoading(false);
        return true;
      }
      if (mountedAvatarType && mountedAvatarType !== avatar.avatarType) {
        destroyModelViewer();
      } else if (modelViewer && modelViewer.hasModel() && mountedBodySig && mountedBodySig !== bodySig) {
        destroyModelViewer();
      } else if (modelViewer && modelViewer.hasModel() && mountedScaleSig && mountedScaleSig !== scaleSig && !scaleDragSnapshot) {
        destroyModelViewer();
      }
      const hadModel = Boolean(modelViewer && modelViewer.hasModel());
      if (!hadModel) setPreviewLoading(true);
      try {
        if (!modelViewer) modelViewer = createModelViewer(els.avatarCanvas);
        const ok = await modelViewer.setAppearance(appearance);
        if (req !== previewReq) return false;
        if (!ok) throw new Error('本地装配失败');
        mountedPreviewKey = key;
        mountedAvatarType = avatar.avatarType;
        mountedScaleSig = scaleSig;
        mountedBodySig = bodySig;
        els.stage.classList.add('has-image');
        els.stage.classList.add('is-3d-ready');
        setPreviewLoading(false);
        return true;
      } catch (e) {
        if (req !== previewReq) return false;
        if (hadModel) {
          destroyModelViewer();
          try {
            modelViewer = createModelViewer(els.avatarCanvas);
            const retried = await modelViewer.setAppearance(appearance);
            if (req !== previewReq) return false;
            if (retried) {
              mountedPreviewKey = key;
              mountedAvatarType = avatar.avatarType;
              mountedScaleSig = scaleSig;
              mountedBodySig = bodySig;
              els.stage.classList.add('has-image');
              els.stage.classList.add('is-3d-ready');
              setPreviewLoading(false);
              return true;
            }
          } catch (e2) {
            if (req !== previewReq) return false;
            destroyModelViewer();
          }
        }
        const reason = e && e.message ? '：' + e.message : '';
        destroyModelViewer();
        previewMode = '2d';
        updateViewToggle();
        showToast('warn', t('preview3dFallback') + reason);
        renderDraftPreview(true);
        return false;
      }
    }
    const key = '2d|' + avatar.avatarType + '|' + semanticSignature(avatar.assets)
      + '|' + SKIN_COLOR_KEYS.map((k) => normalizeBodyColors(avatar.bodyColors)[k]).join(',')
      + '|' + Object.keys(DEFAULT_SCALES).map((k) => normalizeScales(avatar.scales)[k]).join(',');
    const cached = force ? null : renderCache.get(key);
    if (cached) {
      if (req !== previewReq) return false;
      destroyModelViewer();
      applyPreviewUrl(cached.url, false);
      return true;
    }
    setPreviewLoading(true);
    const res = await send({
      type: 'renderAvatar',
      assets: renderAssetPayload(),
      mode: '2d',
      playerAvatarType: avatar.avatarType,
      bodyColors: normalizeBodyColors(avatar.bodyColors),
      scales: normalizeScales(avatar.scales)
    });
    if (req !== previewReq) return false;
    if (!res || !res.ok) {
      setPreviewLoading(false);
      toastError(res && res.error);
      return false;
    }
    rememberRenderCache(key, { url: res.url });
    destroyModelViewer();
    applyPreviewUrl(res.url, Boolean(force));
    return true;
  }

  async function refreshPreviewManual() {
    if (previewLoading) return;
    if (previewMode === '3d') {
      destroyModelViewer();
      const ok = await renderDraftPreview(true);
      if (ok) showToast('success', t('statusPreviewUpdated'));
      return;
    }
    if (hasDraftChanges()) {
      const ok = await renderDraftPreview(true);
      if (ok) showToast('success', t('statusPreviewUpdated'));
      return;
    }
    send({ type: 'redraw' });
    const ok = await renderDraftPreview(true);
    if (ok) showToast('success', t('statusPreviewUpdated'));
  }

  function createModelViewer(canvas) {
    const lib = globalThis.RobloxLocalRenderer;
    if (!lib || !lib.THREE || !lib.AvatarRenderer) throw new Error('本地 3D 渲染模块未加载');
    const T = lib.THREE;
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (e) {
      throw new Error('WebGL 不可用');
    }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    if ('outputColorSpace' in renderer && T.SRGBColorSpace) renderer.outputColorSpace = T.SRGBColorSpace;
    if (T.ACESFilmicToneMapping) renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(32, 1, 0.05, 500);
    scene.add(new T.HemisphereLight(0xffffff, 0x6f7488, 1.5));
    const keyLight = new T.DirectionalLight(0xffffff, 1.7);
    keyLight.position.set(1.8, 3, 2.6);
    scene.add(keyLight);
    const fillLight = new T.DirectionalLight(0xffffff, 0.8);
    fillLight.position.set(-2, 1.5, -1.8);
    scene.add(fillLight);
    const rimLight = new T.DirectionalLight(0xffffff, 0.5);
    rimLight.position.set(0, 2.2, -3);
    scene.add(rimLight);

    const avatar = new lib.AvatarRenderer({ enableAnimation: false, layeredClothingAtOnce: false });
    scene.add(avatar.getObject3D());
    const target = new T.Vector3(0, 1, 0);
    let yaw = Math.PI;
    let pitch = 1.36;
    let distance = 6;
    let minDistance = 1.5;
    let maxDistance = 16;
    let fitted = false;
    let destroyed = false;
    let raf = 0;
    let loadSeq = 0;
    let loadChain = Promise.resolve();
    let lastWidth = 0;
    let lastHeight = 0;
    let observer = null;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const applyCamera = () => {
      const sp = Math.sin(pitch);
      camera.position.set(
        target.x + distance * sp * Math.sin(yaw),
        target.y + distance * Math.cos(pitch),
        target.z + distance * sp * Math.cos(yaw)
      );
      camera.lookAt(target);
    };

    const resize = () => {
      const width = Math.max(1, Math.floor(canvas.clientWidth || 360));
      const height = Math.max(1, Math.floor(canvas.clientHeight || 360));
      if (width === lastWidth && height === lastHeight) return;
      lastWidth = width;
      lastHeight = height;
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const fitCamera = () => {
      avatar.root.updateMatrixWorld(true);
      const box = new T.Box3().setFromObject(avatar.root);
      if (box.isEmpty()) return;
      const size = box.getSize(new T.Vector3());
      const center = box.getCenter(new T.Vector3());
      const height = Math.max(0.5, size.y || 2);
      target.copy(center);
      const halfFov = (camera.fov * Math.PI) / 360;
      distance = (height / (2 * Math.tan(halfFov))) * 1.55;
      minDistance = distance * 0.35;
      maxDistance = distance * 2.8;
      fitted = true;
      applyCamera();
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (destroyed) return;
      resize();
      if (avatar.initialized) avatar.update(camera);
      renderer.render(scene, camera);
    };

    const activePointers = new Set();
    let primaryPointerId = null;
    const onPointerDown = (event) => {
      if (event.pointerType === 'touch') {
        activePointers.add(event.pointerId);
        if (activePointers.size > 1) {
          dragging = false;
          if (els.stage) els.stage.classList.remove('is-dragging');
          if (primaryPointerId !== null) {
            try {
              canvas.releasePointerCapture(primaryPointerId);
            } catch (e) {
            }
          }
          return;
        }
        primaryPointerId = event.pointerId;
      }
      if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return;
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch (e) {
      }
      if (els.stage) els.stage.classList.add('is-dragging');
    };
    const onPointerMove = (event) => {
      if (event.pointerType === 'touch' && activePointers.size > 1) return;
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      yaw -= dx * 0.008;
      pitch = Math.max(0.12, Math.min(2.95, pitch - dy * 0.008));
      applyCamera();
    };
    const endDrag = (event) => {
      if (event.pointerType === 'touch') {
        activePointers.delete(event.pointerId);
        if (primaryPointerId === event.pointerId) primaryPointerId = null;
      }
      if (!dragging) return;
      dragging = false;
      try {
        canvas.releasePointerCapture(event.pointerId);
      } catch (e) {
      }
      if (els.stage) els.stage.classList.remove('is-dragging');
    };
    const onWheel = (event) => {
      event.preventDefault();
      const factor = Math.exp(Math.max(-1, Math.min(1, event.deltaY * 0.0012)));
      distance = Math.max(minDistance, Math.min(maxDistance, distance * factor));
      applyCamera();
    };
    const preventMenu = (event) => event.preventDefault();
    const invalidate = () => {
      lastWidth = 0;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('contextmenu', preventMenu);
    window.addEventListener('resize', invalidate);
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(invalidate);
      observer.observe(canvas);
    }
    applyCamera();
    resize();
    raf = requestAnimationFrame(tick);

    let currentAppearance = null;

    const assetKey = (asset) => String(asset.id) + ':' + asset.assetType.id
      + (asset.meta ? ':' + JSON.stringify(asset.meta) : '');

    const appearanceSignature = (appearance, predicate) => appearance.assets
      .filter(predicate)
      .map(assetKey)
      .sort()
      .join('|');

    const applyAccessoryRefinement = (asset) => {
      const meta = asset && asset.meta;
      if (!meta) return;
      const c = meta.position;
      const d = meta.rotation;
      const p = meta.scale;
      const isNum = (v) => v && Number.isFinite(v.X) && Number.isFinite(v.Y) && Number.isFinite(v.Z);
      if (isNum(c) && isNum(d) && isNum(p)) avatar.setAccessoryRefinement(asset.id, c, d, p);
    };

    const syncAppearanceDiff = async (next) => {
      const prev = currentAppearance;
      const isBodyPart = (asset) => lib.BodyPartTypes.has(asset.assetType.id)
        || lib.MakeupTypes.has(asset.assetType.id)
        || [17, 18, 27, 28, 29, 30, 31, 79].includes(Number(asset.assetType.id));
      const isClothing = (asset) => lib.ClothingTypes.has(asset.assetType.id);
      const isAccessory = (asset) => lib.AccessoryTypes.has(asset.assetType.id)
        && !lib.MakeupTypes.has(asset.assetType.id);
      const prevAcc = new Map(prev.assets.filter(isAccessory).map((asset) => [asset.id, assetKey(asset)]));
      const nextAcc = new Map(next.assets.filter(isAccessory).map((asset) => [asset.id, assetKey(asset)]));
      for (const id of prevAcc.keys()) {
        if (!nextAcc.has(id) || nextAcc.get(id) !== prevAcc.get(id)) await avatar.removeAccessory(id);
      }
      const bodyChanged = appearanceSignature(prev, isBodyPart) !== appearanceSignature(next, isBodyPart);
      const clothingChanged = appearanceSignature(prev, isClothing) !== appearanceSignature(next, isClothing);
      if (bodyChanged) {
        const ok = await avatar.rebuildBodyParts(next.assets);
        if (!ok) throw new Error('身体部件装配失败');
      }
      if (bodyChanged || clothingChanged) {
        const ok = await avatar.reloadClothing(next.assets);
        if (!ok) throw new Error('服装装配失败');
      }
      if (JSON.stringify(prev.bodyColor3s) !== JSON.stringify(next.bodyColor3s)) {
        await avatar.updateBodyColors(next.bodyColor3s);
      }
      if (JSON.stringify(prev.scales) !== JSON.stringify(next.scales)) {
        avatar.updateScales(next.scales);
      }
      avatar.syncAppearance(next);
      for (const id of nextAcc.keys()) {
        if (prevAcc.has(id) && prevAcc.get(id) === nextAcc.get(id)) continue;
        const asset = next.assets.find((item) => item.id === id);
        if (!asset) continue;
        const added = await avatar.addAccessory(asset.id, asset.assetType.id);
        if (added) applyAccessoryRefinement(asset);
      }
      currentAppearance = next;
    };

    const setAppearance = (appearance) => {
      const mine = ++loadSeq;
      const job = loadChain.then(async () => {
        if (destroyed || mine !== loadSeq) return false;
        if (!avatar.initialized || !currentAppearance) {
          const ok = await avatar.loadFromAppearance(appearance);
          if (destroyed) return false;
          if (!ok) throw new Error('3D 模型装配失败');
          currentAppearance = appearance;
        } else {
          if (appearance.playerAvatarType !== currentAppearance.playerAvatarType) {
            throw new Error('体型已切换');
          }
          await syncAppearanceDiff(appearance);
        }
        if (destroyed) return false;
        if (mine !== loadSeq) return false;
        avatar.root.position.set(0, -avatar.getHipHeight(), 0);
        avatar.update(camera);
        if (!fitted) fitCamera();
        return true;
      });
      loadChain = job.catch(() => {});
      return job;
    };

    return {
      setAppearance,
      setRefinement(id, meta) {
        if (!avatar.initialized || destroyed) return false;
        const isVec = (v) => v && Number.isFinite(v.X) && Number.isFinite(v.Y) && Number.isFinite(v.Z);
        const position = (meta && meta.position && isVec(meta.position)) ? meta.position : { X: 0, Y: 0, Z: 0 };
        const rotation = (meta && meta.rotation && isVec(meta.rotation)) ? meta.rotation : { X: 0, Y: 0, Z: 0 };
        const scale = (meta && meta.scale && isVec(meta.scale)) ? meta.scale : { X: 1, Y: 1, Z: 1 };
        const ok = avatar.setAccessoryRefinement(Number(id), position, rotation, scale);
        if (ok && currentAppearance) {
          const asset = currentAppearance.assets.find((item) => Number(item.id) === Number(id));
          if (asset) asset.meta = meta ? JSON.parse(JSON.stringify(meta)) : null;
        }
        return ok;
      },
      hasModel() {
        return Boolean(avatar.initialized && !destroyed);
      },
      destroy() {
        destroyed = true;
        loadSeq += 1;
        if (raf) cancelAnimationFrame(raf);
        if (observer) observer.disconnect();
        window.removeEventListener('resize', invalidate);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', endDrag);
        canvas.removeEventListener('pointercancel', endDrag);
        canvas.removeEventListener('wheel', onWheel);
        canvas.removeEventListener('contextmenu', preventMenu);
        try {
          avatar.dispose();
        } catch (e) {
        }
        renderer.dispose();
      }
    };
  }
  function buildParams(entry, cursor) {
    const params = { limit: 30 };
    if (entry) {
      if (Array.isArray(entry.bundleTypeIds) && entry.bundleTypeIds.length) {
        params.bundleTypeIds = entry.bundleTypeIds.slice();
      }
      if (Array.isArray(entry.assetTypeIds) && entry.assetTypeIds.length) {
        params.assetTypeIds = entry.assetTypeIds.slice();
      }
    }
    if (view.sort !== '') params.sortType = Number(view.sort);
    if (cursor) params.cursor = cursor;
    return params;
  }

  function filterCards(items, entry) {
    const bundleAssetIds = new Set();
    for (const raw of items || []) {
      const card = normalizeCard(raw, entry);
      if (!card || !isBundleCard(card) || !Array.isArray(card.assetIds)) continue;
      for (const id of card.assetIds) {
        const num = Number(id);
        if (num > 0) bundleAssetIds.add(num);
      }
    }
    const out = [];
    const seen = new Set();
    for (const raw of items || []) {
      const item = normalizeCard(raw, entry);
      if (!item || !isAllowedCard(item)) continue;
      if (!isBundleCard(item) && bundleAssetIds.has(Number(item.id))) continue;
      const key = item.kind + ':' + item.id;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
    return out;
  }

  function cacheKeyForCurrent() {
    if (view.mode === 'category') {
      const animKey = view.entryId === 'animation-packs' ? '|' + animCategory : '';
      return 'cat|' + view.source + '|' + view.entryId + animKey + '|' + view.sort;
    }
    if (view.mode === 'search') return 'search|' + view.source + '|' + view.keyword.toLowerCase() + '|' + view.sort;
    return '';
  }

  function storeCache() {
    const key = cacheKeyForCurrent();
    if (!key) return;
    viewCache.set(key, {
      items: gridState.items.slice(),
      cursor: gridState.cursor,
      hasMore: gridState.hasMore
    });
  }

  function resetGridState() {
    gridState.items = [];
    gridState.cursor = '';
    gridState.hasMore = false;
    gridState.error = '';
  }

  function setBusy(value) {
    busy = value;
    if (app) app.classList.toggle('is-busy', value);
  }

  async function loadCurrent(reset) {
    const reqId = ++gridState.reqId;
    if (reset) resetGridState();
    gridState.loading = true;
    gridState.error = '';
    if (reset) renderGrid();
    else renderGridFoot();
    renderResultHeader();

    if (view.mode === 'category') {
      const found = findEntry(view.entryId) || findEntry(DEFAULT_ENTRY);
      const entry = found.entry;
      const animCat = entry.id === 'animation-packs' ? currentAnimCategory() : null;
      if (view.source === 'inventory') {
        const res = await send({
          type: 'inventory',
          userId: user && user.id,
          assetTypeIds: animCat ? (animCat.typeId ? [animCat.typeId] : []) : (entry.assetTypeIds || []),
          bundleTypeIds: animCat ? (animCat.typeId ? [] : [2]) : (entry.bundleTypeIds || [])
        });
        if (reqId !== gridState.reqId) return;
        gridState.loading = false;
        if (!res || !res.ok) {
          const key = errorKey(res && res.error);
          gridState.error = key ? t(key) : ((res && res.error) || t('errFailed'));
          renderGrid();
          return;
        }
        let items = filterCards(res.items, entry);
        if (animCat) {
          if (animCat.typeId) {
            items = items.filter((item) => item.kind === 'asset' && Number(item.assetTypeId) === animCat.typeId);
          } else {
            items = items.filter((item) => isBundleCard(item));
            if (!items.some((item) => Number(item.id) === DEFAULT_ANIM_BUNDLE_ID)) {
              items.unshift(defaultAnimationCard());
            }
          }
        }
        gridState.items = items;
        gridState.cursor = '';
        gridState.hasMore = false;
        gridState.error = '';
        storeCache();
        renderGrid();
        return;
      }
      let params;
      if (animCat && animCat.typeId) {
        params = { limit: 30, assetTypeIds: [animCat.typeId] };
        if (view.sort !== '') params.sortType = Number(view.sort);
        if (!reset && gridState.cursor) params.cursor = gridState.cursor;
      } else {
        params = buildParams(entry, reset ? '' : gridState.cursor);
      }
      const res = await send({ type: 'catalog', params });
      if (reqId !== gridState.reqId) return;
      gridState.loading = false;
      if (!res || !res.ok) {
        const key = errorKey(res && res.error);
        gridState.error = key ? t(key) : ((res && res.error) || t('errFailed'));
        renderGrid();
        return;
      }
      let items = filterCards(res.items, entry);
      if (animCat && animCat.typeId) {
        items = items.filter((item) => item.kind === 'asset' && Number(item.assetTypeId) === animCat.typeId);
      } else if (animCat) {
        items = items.filter((item) => isBundleCard(item));
      }
      gridState.items = reset ? items : gridState.items.concat(items);
      gridState.cursor = res.nextCursor || '';
      gridState.hasMore = Boolean(gridState.cursor);
      gridState.error = '';
      storeCache();
      renderGrid();
      return;
    }

    if (view.mode === 'search') {
      if (view.source === 'inventory') {
        const res = await send({
          type: 'inventory',
          userId: user && user.id,
          assetTypeIds: ALL_INVENTORY_TYPE_IDS,
          bundleTypeIds: ALL_INVENTORY_BUNDLE_TYPES,
          keyword: view.keyword
        });
        if (reqId !== gridState.reqId) return;
        gridState.loading = false;
        if (!res || !res.ok) {
          const key = errorKey(res && res.error);
          gridState.error = key ? t(key) : ((res && res.error) || t('errFailed'));
          renderGrid();
          return;
        }
        const kw = view.keyword.toLowerCase();
        const items = filterCards(res.items, null).filter((item) => String(item.name || '').toLowerCase().includes(kw));
        gridState.items = items;
        gridState.cursor = '';
        gridState.hasMore = false;
        gridState.error = '';
        storeCache();
        renderGrid();
        return;
      }
      const params = {
        keyword: view.keyword,
        sortType: view.sort !== '' ? Number(view.sort) : 0,
        limit: 30
      };
      if (!reset && gridState.cursor) params.cursor = gridState.cursor;
      const res = await send({ type: 'catalog', params });
      if (reqId !== gridState.reqId) return;
      gridState.loading = false;
      if (!res || !res.ok) {
        const key = errorKey(res && res.error);
        gridState.error = key ? t(key) : ((res && res.error) || t('errFailed'));
        renderGrid();
        return;
      }
      const items = filterCards(res.items, null);
      gridState.items = reset ? items : gridState.items.concat(items);
      gridState.cursor = res.nextCursor || '';
      gridState.hasMore = Boolean(gridState.cursor);
      gridState.error = '';
      storeCache();
      renderGrid();
    }
  }

  function loadMore() {
    if (view.source === 'inventory') return;
    if (gridState.loading || !gridState.hasMore) return;
    if (view.mode !== 'category' && view.mode !== 'search') return;
    loadCurrent(false);
  }

  function restoreScroll(key) {
    const top = scrollPositions.get(key) || 0;
    requestAnimationFrame(() => {
      if (els.gridScroll) els.gridScroll.scrollTop = top;
    });
  }

  function openEntry(entryId) {
    const found = findEntry(entryId) || findEntry(DEFAULT_ENTRY);
    if (!found) return;
    view.mode = 'category';
    view.entryId = found.entry.id;
    view.keyword = '';
    els.searchInput.value = '';
    els.searchClear.hidden = true;
    hideSearchHint();
    renderChips();
    if (found.entry.special) {
      gridState.reqId += 1;
      els.toolbar.hidden = true;
      resetGridState();
      gridState.loading = false;
      scaleDragSnapshot = null;
      renderNav();
      updatePageNav();
      renderGrid();
      if (els.gridScroll) els.gridScroll.scrollTop = 0;
      return;
    }
    els.toolbar.hidden = false;
    renderNav();
    updatePageNav();
    const key = cacheKeyForCurrent();
    const cached = viewCache.get(key);
    if (cached) {
      gridState.reqId += 1;
      gridState.items = cached.items.slice();
      gridState.cursor = cached.cursor;
      gridState.hasMore = cached.hasMore;
      gridState.loading = false;
      gridState.error = '';
      renderGrid();
      restoreScroll(key);
      return;
    }
    resetGridState();
    gridState.loading = true;
    renderGrid();
    if (els.gridScroll) els.gridScroll.scrollTop = 0;
    loadCurrent(true);
  }

  function setSource(source) {
    const next = source === 'catalog' ? 'catalog' : 'inventory';
    if (view.source === next) return;
    view.source = next;
    view.sort = '';
    if (els.sort) els.sort.value = '';
    updateSourceUI();
    const found = findEntry(view.entryId);
    if (next === 'catalog' && found && found.entry.inventoryOnly) {
      view.entryId = DEFAULT_ENTRY;
    }
    if (view.mode === 'outfits') return;
    const keyword = els.searchInput ? els.searchInput.value.trim() : '';
    renderNav();
    updatePageNav();
    if (keyword) {
      runSearch(keyword);
    } else {
      openEntry(view.entryId);
    }
  }

  function openOutfitsPage() {
    view.mode = 'outfits';
    view.keyword = '';
    els.toolbar.hidden = true;
    hideSearchHint();
    renderNav();
    renderChips();
    updatePageNav();
    if (els.gridScroll) els.gridScroll.scrollTop = 0;
    renderGrid();
    if (!outfitsState.loaded && !outfitsState.loading) loadOutfits(false);
    else if (outfitsState.loaded) ensureOutfitThumbs(outfitsState.items);
  }

  async function loadOutfits(force) {
    const reqId = ++outfitsState.reqId;
    if (force) {
      outfitsState.items = [];
      outfitsState.loaded = false;
    }
    outfitsState.loading = true;
    outfitsState.error = '';
    if (view.mode === 'outfits') renderGrid();
    const res = await send({ type: 'outfits' });
    if (reqId !== outfitsState.reqId) return;
    outfitsState.loading = false;
    outfitsState.loaded = true;
    if (!res || !res.ok) {
      const key = errorKey(res && res.error);
      outfitsState.error = key ? t(key) : ((res && res.error) || t('errOutfitRead'));
      if (view.mode === 'outfits') renderGrid();
      return;
    }
    outfitsState.items = Array.isArray(res.items) ? res.items : [];
    if (view.mode === 'outfits') renderGrid();
    ensureOutfitThumbs(outfitsState.items);
  }

  async function handleSaveOutfit(input) {
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    const name = String((input && input.value) || '').trim();
    if (!name) {
      showToast('warn', t('errOutfitName'));
      if (input) input.focus();
      return;
    }
    if (name.length > 50) {
      showToast('warn', t('errOutfitNameLong'));
      return;
    }
    setBusy(true);
    showToast('info', t('statusOutfitSaving'));
    const res = await send({ type: 'saveOutfit', name, assets: buildSavePayload(), playerAvatarType: avatar.avatarType });
    setBusy(false);
    if (!res || !res.ok) {
      toastError(res && res.error);
      return;
    }
    showToast('success', t('statusOutfitSaved'));
    closeOutfitPopover();
    if (view.mode === 'outfits') loadOutfits(true);
  }

  async function handleUpdateOutfit(item) {
    if (!item) return;
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    setBusy(true);
    showToast('info', t('statusOutfitUpdating'));
    const res = await send({
      type: 'updateOutfit',
      id: Number(item.id),
      name: item.name || ('#' + item.id),
      assets: buildSavePayload(),
      playerAvatarType: avatar.avatarType
    });
    setBusy(false);
    if (!res || !res.ok) {
      toastError(res && res.error);
      return;
    }
    showToast('success', t('statusOutfitUpdated'));
    if (view.mode === 'outfits') loadOutfits(true);
  }

  async function handleWearOutfit(item) {
    if (!item) return;
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    setBusy(true);
    showToast('info', t('statusOutfitWearing'));
    const res = await send({ type: 'outfitDetails', id: Number(item.id) });
    setBusy(false);
    if (!res || !res.ok) {
      toastError(res && res.error);
      return;
    }
    const assets = Array.isArray(res.assets) ? res.assets.filter((asset) => isSupportedAsset(asset.type, asset.typeId)) : [];
    if (!assets.length) {
      showToast('warn', t('errUnsupported'));
      return;
    }
    const nextOptions = {
      avatarType: res.playerAvatarType ? normalizeAvatarType(res.playerAvatarType) : avatar.avatarType
    };
    if (res.bodyColors) nextOptions.bodyColors = res.bodyColors;
    if (res.scales) nextOptions.scales = res.scales;
    const changed = mutateDraft(() => cloneAssets(assets), nextOptions);
    if (changed) showToast('success', t('statusOutfitWorn'));
  }

  async function handleDeleteOutfit(item) {
    if (!item) return;
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    const label = item.name || ('#' + item.id);
    if (!window.confirm(t('outfitDeleteConfirm', { name: label }))) return;
    setBusy(true);
    const res = await send({ type: 'deleteOutfit', id: Number(item.id) });
    setBusy(false);
    if (!res || !res.ok) {
      toastError(res && res.error);
      return;
    }
    showToast('success', t('statusOutfitDeleted'));
    outfitsState.items = outfitsState.items.filter((entry) => Number(entry.id) !== Number(item.id));
    renderGrid();
  }

  function parseIdInput(text) {
    const raw = String(text || '').trim();
    if (!raw) return { ids: [], isIdList: false };
    const cleaned = raw.replace(/^[\s,;|，；、]+|[\s,;|，；、]+$/g, '');
    if (!/^\d+(?:[\s,;|，；、]+\d+)*$/.test(cleaned)) {
      return { ids: [], isIdList: false };
    }
    const ids = Array.from(new Set(
      cleaned.split(/[^\d]+/).map(Number).filter((id) => Number.isFinite(id) && id > 0)
    ));
    return { ids, isIdList: ids.length > 0 };
  }

  function hideSearchHint() {
    if (!els.searchHint) return;
    els.searchHint.hidden = true;
    els.searchHint.innerHTML = '';
    els.searchHint.classList.remove('is-action');
  }

  function showSearchHint(text, actionLabel, onAction) {
    els.searchHint.hidden = false;
    els.searchHint.innerHTML = '';
    els.searchHint.classList.toggle('is-action', Boolean(actionLabel));
    const span = document.createElement('span');
    span.textContent = text;
    els.searchHint.appendChild(span);
    if (actionLabel && onAction) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'acsh-hint-btn';
      btn.textContent = actionLabel;
      btn.addEventListener('click', onAction);
      els.searchHint.appendChild(btn);
    }
  }

  function runSearch(rawText) {
    clearTimeout(searchTimer);
    const text = String(rawText || '').trim();
    if (!text) {
      openEntry(view.entryId);
      return;
    }
    hideSearchHint();
    view.mode = 'search';
    view.keyword = text;
    renderNav();
    renderChips();
    updatePageNav();
    const key = cacheKeyForCurrent();
    const cached = viewCache.get(key);
    if (cached) {
      gridState.reqId += 1;
      gridState.items = cached.items.slice();
      gridState.cursor = cached.cursor;
      gridState.hasMore = cached.hasMore;
      gridState.loading = false;
      gridState.error = '';
      renderGrid();
      restoreScroll(key);
      return;
    }
    resetGridState();
    gridState.loading = true;
    renderGrid();
    if (els.gridScroll) els.gridScroll.scrollTop = 0;
    loadCurrent(true);
  }

  function updateSearchClear() {
    els.searchClear.hidden = !els.searchInput.value;
  }

  function updateSearchHintLive() {
    const text = els.searchInput.value.trim();
    if (!text) {
      hideSearchHint();
      return;
    }
    showSearchHint(t('searchHintKeyword'));
  }

  async function loadAvatar(showError) {
    const res = await send({ type: 'avatar' });
    if (!res || !res.ok) {
      avatar.loaded = true;
      if (showError) toastError(res && res.error);
      renderAvatarDependent();
      updateEditBar();
      return false;
    }
    const serverAssets = Array.isArray(res.assets) ? res.assets : [];
    const serverType = normalizeAvatarType(res.playerAvatarType);
    const serverColors = normalizeBodyColors(res.bodyColors);
    const serverScales = normalizeScales(res.scales);
    const serverEmotes = cloneEmotes(res.emotes);
    avatar.savedAssets = cloneAssets(serverAssets);
    avatar.savedAvatarType = serverType;
    avatar.savedBodyColors = cloneBodyColors(serverColors);
    avatar.savedScales = cloneScales(serverScales);
    avatar.savedEmotes = cloneEmotes(serverEmotes);
    if (!avatar.loaded) {
      avatar.assets = cloneAssets(serverAssets);
      avatar.avatarType = serverType;
      avatar.bodyColors = cloneBodyColors(serverColors);
      avatar.scales = cloneScales(serverScales);
      avatar.emotes = cloneEmotes(serverEmotes);
      avatar.undoStack = [];
      avatar.redoStack = [];
    } else {
      if (!avatar.bodyColors) avatar.bodyColors = cloneBodyColors(serverColors);
      if (!avatar.scales) avatar.scales = cloneScales(serverScales);
      if (!avatar.emotes.length) avatar.emotes = cloneEmotes(serverEmotes);
    }
    syncAvatarIds();
    avatar.loaded = true;
    renderAvatarDependent();
    updateTypeToggle();
    updateEditBar();
    schedulePreviewRender(true);
    return true;
  }

  function typeIdForAsset(type, typeId) {
    if (Number(typeId)) return Number(typeId);
    const found = Object.keys(TYPE_BY_ID).find((id) => TYPE_BY_ID[id] === type);
    return found ? Number(found) : 0;
  }

  function normalizeAssetEntry(asset) {
    const typeIdRaw = Number(asset.typeId != null ? asset.typeId : asset.assetTypeId) || 0;
    let type = asset.type || asset.assetType || '';
    let typeId = typeIdForAsset(type, typeIdRaw);
    if (!type && TYPE_BY_ID[typeId]) type = TYPE_BY_ID[typeId];
    typeId = typeIdForAsset(type, typeId);
    return {
      id: Number(asset.id),
      name: asset.name || '',
      type,
      typeId,
      meta: asset.meta ? JSON.parse(JSON.stringify(asset.meta)) : null
    };
  }

  function maxLayerOrder(list) {
    let max = 0;
    for (const item of list) {
      if (!isLayeredAsset(item)) continue;
      max = Math.max(max, layerOrderOf(item));
    }
    return max;
  }

  async function resolveCardAssets(item) {
    if (isBundleCard(item) && !cardAssetsOf(item).length) {
      const res = await send({ type: 'lookupItem', id: Number(item.id), kind: 'bundle' });
      if (res && res.ok && res.item) {
        const assets = cardAssetsOf(res.item).map(normalizeAssetEntry).filter((asset) => isSupportedAsset(asset.type, asset.typeId));
        if (assets.length) {
          bundleAssetCache.set(Number(item.id), assets);
          return assets;
        }
      }
      return [];
    }
    return cardAssetsOf(item).map(normalizeAssetEntry).filter((asset) => isSupportedAsset(asset.type, asset.typeId));
  }

  function applyAssetsToDraft(baseList, incomingAssets) {
    let working = cloneAssets(baseList);
    let added = 0;
    for (const raw of incomingAssets || []) {
      const asset = normalizeAssetEntry(raw);
      if (!asset.id || !isSupportedAsset(asset.type, asset.typeId)) continue;
      if (working.some((item) => Number(item.id) === asset.id)) continue;
      const slot = slotKeyFor(asset.type, asset.typeId);
      if (slot) {
        working = working.filter((item) => slotKeyFor(item.type, item.typeId) !== slot);
      }
      if (isLayeredAsset(asset)) {
        asset.meta = Object.assign({}, asset.meta || {}, { order: maxLayerOrder(working) + 1 });
      }
      working.push(asset);
      added += 1;
    }
    if (!added) return { list: baseList, added: 0, errorKey: 'errUnsupported' };
    const makeupCounts = { eyebrow: 0, eyelash: 0, other: 0 };
    for (const item of working) {
      const kind = makeupKindOf(item.type, item.typeId);
      if (kind) makeupCounts[kind] += 1;
    }
    const pools = computePools(working);
    let errorKey = '';
    if (makeupCounts.eyebrow > 1) errorKey = 'errEyebrowLimit';
    else if (makeupCounts.eyelash > 1) errorKey = 'errEyelashLimit';
    else if (makeupCounts.other > MAX_MAKEUP_OTHER) errorKey = 'errMakeupLimit';
    else if (pools.accessory > STACK_POOL_LIMIT && pools.clothing > STACK_POOL_LIMIT) errorKey = 'errBothLimits';
    else if (pools.clothing > STACK_POOL_LIMIT) errorKey = 'errClothingLimit';
    else if (pools.accessory > STACK_POOL_LIMIT) errorKey = 'errAccessoryLimit';
    if (errorKey) return { list: baseList, added: 0, errorKey };
    return { list: working, added, errorKey: '' };
  }

  function toggleEmote(item) {
    const id = Number(item && item.id);
    if (!id) return;
    const current = cloneEmotes(avatar.emotes);
    const existing = current.find((entry) => entry.assetId === id);
    const targetSlot = emoteSlot !== null && emoteSlot >= 0 && emoteSlot < MAX_EMOTES ? emoteSlot : null;
    if (targetSlot !== null) {
      if (existing && existing.position === targetSlot) {
        removeEmoteAt(targetSlot);
        return;
      }
      const slots = emoteSlots(current);
      if (existing) slots[existing.position] = null;
      slots[targetSlot] = { assetId: id, assetName: item.name || '', position: targetSlot };
      const next = emotesFromSlots(slots);
      if (sameEmotes(next, avatar.emotes)) return;
      mutateDraft((list) => list, { emotes: next });
      return;
    }
    if (existing) {
      removeEmoteAt(existing.position);
      return;
    }
    const slots = emoteSlots(current);
    const free = slots.findIndex((entry) => !entry);
    if (free < 0) {
      showToast('warn', t('emoteFull'));
      return;
    }
    slots[free] = { assetId: id, assetName: item.name || '', position: free };
    mutateDraft((list) => list, { emotes: emotesFromSlots(slots) });
  }

  async function handleToggle(item) {
    if (!item) return;
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    if (!isAllowedCard(item)) {
      showToast('warn', t('errUnsupported'));
      return;
    }
    if (item.kind === 'asset' && isEmoteAsset(item.assetType || item.type || '', item.assetTypeId != null ? item.assetTypeId : item.typeId)) {
      toggleEmote(item);
      return;
    }
    setBusy(true);
    let assets = cardAssetsOf(item).map(normalizeAssetEntry).filter((asset) => isSupportedAsset(asset.type, asset.typeId));
    if (isBundleCard(item) && !assets.length) {
      assets = await resolveCardAssets(item);
    } else if (isBundleCard(item) && assets.length && !bundleAssetCache.has(Number(item.id))) {
      bundleAssetCache.set(Number(item.id), assets);
    }
    setBusy(false);
    if (!assets.length) {
      showToast('warn', t('errUnsupported'));
      return;
    }
    const allWorn = assets.every((asset) => avatar.ids.has(Number(asset.id)));
    if (allWorn) {
      const ids = new Set(assets.map((asset) => Number(asset.id)));
      mutateDraft((list) => list.filter((asset) => !ids.has(Number(asset.id))));
      return;
    }
    let outcome = null;
    const changed = mutateDraft((list) => {
      outcome = applyAssetsToDraft(list, assets);
      if (outcome.errorKey) return null;
      return outcome.list;
    });
    if (outcome && outcome.errorKey) {
      showToast('warn', t(outcome.errorKey));
      return;
    }

  }

  async function handleRemoveWorn(asset) {
    if (!asset) return;
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    const id = Number(asset.id);
    const changed = mutateDraft((list) => list.filter((item) => Number(item.id) !== id));
    if (changed) {
      toastSuccess('statusRemoved', { total: avatar.assets.length });

    }
  }

  async function saveDraft() {
    if (busy || avatar.saving) return;
    if (!hasDraftChanges()) {
      showToast('info', t('statusNoChanges'));
      return;
    }
    avatar.saving = true;
    updateEditBar();
    showToast('info', t('statusSaving'));
    const payload = buildSavePayload();
    const res = await send({
      type: 'saveAvatarDraft',
      assets: payload,
      playerAvatarType: avatar.avatarType,
      bodyColors: normalizeBodyColors(avatar.bodyColors),
      scales: normalizeScales(avatar.scales),
      emotes: cloneEmotes(avatar.emotes)
    });
    avatar.saving = false;
    if (!res || !res.ok) {
      updateEditBar();
      if (res && Array.isArray(res.items) && res.items.length) {
        showToast('error', t('errSaveItems', { items: res.items.join('；') }));
      } else {
        toastError(res && res.error);
      }
      return;
    }
    avatar.savedAssets = cloneAssets(avatar.assets);
    avatar.savedAvatarType = normalizeAvatarType(res.playerAvatarType || avatar.avatarType);
    avatar.avatarType = avatar.savedAvatarType;
    avatar.savedBodyColors = normalizeBodyColors(res.bodyColors || avatar.bodyColors);
    avatar.savedScales = normalizeScales(res.scales || avatar.scales);
    avatar.savedEmotes = cloneEmotes(res.emotes != null ? res.emotes : avatar.emotes);
    avatar.bodyColors = cloneBodyColors(avatar.savedBodyColors);
    avatar.scales = cloneScales(avatar.savedScales);
    avatar.emotes = cloneEmotes(avatar.savedEmotes);
    avatar.undoStack = [];
    avatar.redoStack = [];
    scaleDragSnapshot = null;
    updateTypeToggle();
    updateEditBar();
    renderAvatarDependent();

    showToast('success', t('statusSaved'));
    send({ type: 'redraw' });
    schedulePreviewRender(true);
  }

  async function wearBatch(ids) {
    const list = Array.from(new Set((ids || []).map(Number).filter((id) => id > 0)));
    if (!list.length) {
      showToast('warn', t('errNoIds'));
      return;
    }
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    setBusy(true);
    showToast('info', t('statusWearing'));
    const resolved = await Promise.all(list.map(async (id) => {
      const assetRes = await send({ type: 'lookupItem', id, kind: 'asset' });
      if (assetRes && assetRes.ok && assetRes.item) {
        return { id, isBundle: false, assets: cardAssetsOf(assetRes.item).map(normalizeAssetEntry) };
      }
      const bundleRes = await send({ type: 'lookupItem', id, kind: 'bundle' });
      if (bundleRes && bundleRes.ok && bundleRes.item) {
        return { id, isBundle: true, assets: cardAssetsOf(bundleRes.item).map(normalizeAssetEntry) };
      }
      return { id, isBundle: false, assets: [] };
    }));
    setBusy(false);
    const incoming = [];
    const invalid = [];
    for (const item of resolved) {
      const valid = item.assets.filter((asset) => isSupportedAsset(asset.type, asset.typeId));
      if (!valid.length) {
        invalid.push(item.id);
        continue;
      }
      if (item.isBundle) bundleAssetCache.set(Number(item.id), valid);
      incoming.push(...valid);
    }
    if (!incoming.length) {
      showToast('warn', t('statusInvalid', { ids: invalid.join('; ') }));
      return;
    }
    let outcome = null;
    const changed = mutateDraft((current) => {
      outcome = applyAssetsToDraft(current, incoming);
      if (outcome.errorKey) return null;
      return outcome.list;
    });
    if (outcome && outcome.errorKey) {
      showToast('warn', t(outcome.errorKey));
      return;
    }
    closeModal();
    if (changed) {

      showToast('success', t('statusBatch', { n: Math.max(0, outcome.added) }));
    }
    if (invalid.length) {
      showToast('warn', t('statusInvalid', { ids: invalid.join('; ') }));
    }
  }

  function moveWorn(id, dir) {
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    const target = avatar.assets.find((item) => Number(item.id) === Number(id));
    if (!target) return;
    const changed = mutateDraft((list) => {
      if (isLayeredAsset(target)) {
        const entries = list
          .map((item, index) => ({ item, index }))
          .filter((entry) => isLayeredAsset(entry.item))
          .sort((a, b) => (layerOrderOf(b.item) - layerOrderOf(a.item)) || (b.index - a.index));
        const pos = entries.findIndex((entry) => Number(entry.item.id) === Number(id));
        const swap = dir === 'up' ? pos - 1 : pos + 1;
        if (pos < 0 || swap < 0 || swap >= entries.length) return null;
        const temp = entries[pos];
        entries[pos] = entries[swap];
        entries[swap] = temp;
        const total = entries.length;
        entries.forEach((entry, index) => {
          entry.item.meta = Object.assign({}, entry.item.meta || {}, { order: total - index });
        });
        return list;
      }
      const entries = list
        .map((item, index) => ({ item, index }))
        .filter((entry) => isAllowedAsset(entry.item.type, entry.item.typeId) && !isLayeredAsset(entry.item))
        .sort((a, b) => b.index - a.index);
      const pos = entries.findIndex((entry) => Number(entry.item.id) === Number(id));
      const swap = dir === 'up' ? pos - 1 : pos + 1;
      if (pos < 0 || swap < 0 || swap >= entries.length) return null;
      const idxA = entries[pos].index;
      const idxB = entries[swap].index;
      const temp = list[idxA];
      list[idxA] = list[idxB];
      list[idxB] = temp;
      return list;
    });
    if (changed) showToast('info', t('statusOrderSaved'));
  }

  function formatAdjustValue(value, digits) {
    const num = Number(value);
    if (!Number.isFinite(num)) return digits > 0 ? '0.00' : '0';
    return digits > 0 ? num.toFixed(digits) : String(Math.round(num));
  }

  function clampAdjustValue(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function buildAdjustBody(bounds, values) {
    els.adjustBody.innerHTML = '';
    for (const group of ['position', 'rotation', 'scale']) {
      const base = ADJUST_DEFAULTS[group];
      const groupEl = document.createElement('div');
      groupEl.className = 'acsh-adjust-group';
      const head = document.createElement('div');
      head.className = 'acsh-adjust-group-head';
      head.textContent = t(group === 'position' ? 'adjustPosition' : (group === 'rotation' ? 'adjustRotation' : 'adjustScale'));
      groupEl.appendChild(head);
      for (const axis of ['X', 'Y', 'Z']) {
        const limit = bounds[group][axis];
        const value = clampAdjustValue(Number(values[group][axis]), limit.min, limit.max);
        const row = document.createElement('div');
        row.className = 'acsh-adjust-row';
        const axisLabel = document.createElement('span');
        axisLabel.className = 'acsh-adjust-axis';
        axisLabel.textContent = axis;
        const range = document.createElement('input');
        range.type = 'range';
        range.className = 'acsh-adjust-range';
        range.min = String(limit.min);
        range.max = String(limit.max);
        range.step = String(base.step);
        range.value = String(value);
        range.dataset.adjustKey = group + '.' + axis;
        const number = document.createElement('input');
        number.type = 'number';
        number.className = 'acsh-adjust-num';
        number.min = String(limit.min);
        number.max = String(limit.max);
        number.step = String(base.step);
        number.value = formatAdjustValue(value, base.digits);
        number.dataset.adjustKey = group + '.' + axis;
        range.addEventListener('input', () => {
          number.value = formatAdjustValue(Number(range.value), base.digits);
          previewAdjustLive();
        });
        number.addEventListener('input', () => {
          const parsed = Number(number.value);
          if (Number.isFinite(parsed)) {
            range.value = String(clampAdjustValue(parsed, limit.min, limit.max));
            previewAdjustLive();
          }
        });
        number.addEventListener('change', () => {
          let parsed = Number(number.value);
          if (!Number.isFinite(parsed)) parsed = base.neutral;
          parsed = clampAdjustValue(parsed, limit.min, limit.max);
          range.value = String(parsed);
          number.value = formatAdjustValue(parsed, base.digits);
          previewAdjustLive();
        });
        row.appendChild(axisLabel);
        row.appendChild(range);
        row.appendChild(number);
        groupEl.appendChild(row);
      }
      els.adjustBody.appendChild(groupEl);
    }
  }

  function collectAdjustValues() {
    const values = {
      position: { X: 0, Y: 0, Z: 0 },
      rotation: { X: 0, Y: 0, Z: 0 },
      scale: { X: 1, Y: 1, Z: 1 }
    };
    if (!els.adjustBody) return values;
    els.adjustBody.querySelectorAll('input[type="range"][data-adjust-key]').forEach((range) => {
      const parts = String(range.getAttribute('data-adjust-key') || '').split('.');
      const group = parts[0];
      const axis = parts[1];
      if (!values[group] || !axis) return;
      const base = ADJUST_DEFAULTS[group];
      const limit = adjustBounds && adjustBounds[group] && adjustBounds[group][axis];
      let value = Number(range.value);
      if (!Number.isFinite(value)) value = base.neutral;
      if (limit) value = clampAdjustValue(value, limit.min, limit.max);
      value = base.digits > 0 ? Number(value.toFixed(base.digits)) : Math.round(value);
      values[group][axis] = value;
    });
    return values;
  }

  function previewAdjustLive() {
    if (!adjustAssetId || previewMode !== '3d' || !modelViewer || !modelViewer.setRefinement) return;
    const values = collectAdjustValues();
    modelViewer.setRefinement(adjustAssetId, {
      position: values.position,
      rotation: values.rotation,
      scale: values.scale
    });
  }

  function positionAdjustPopover() {
    if (!adjustOpen || !els.adjustModal || !els.stage) return;
    const card = els.adjustModal.querySelector('.acsh-adjust-card') || els.adjustModal;
    const stageRect = els.stage.getBoundingClientRect();
    const width = card.offsetWidth || 300;
    const height = card.offsetHeight || 420;
    let left = stageRect.left - width - 12;
    if (left < 8) left = Math.max(8, Math.min(window.innerWidth - width - 8, stageRect.left + 12));
    let top = stageRect.top;
    if (window.innerHeight - height - 8 < top) top = window.innerHeight - height - 8;
    top = Math.max(8, top);
    els.adjustModal.style.left = Math.round(left) + 'px';
    els.adjustModal.style.top = Math.round(top) + 'px';
    els.adjustModal.style.right = 'auto';
    els.adjustModal.style.bottom = 'auto';
  }

  function resetAdjustInputs() {
    if (!els.adjustBody || !adjustBounds) return;
    for (const group of ['position', 'rotation', 'scale']) {
      const base = ADJUST_DEFAULTS[group];
      for (const axis of ['X', 'Y', 'Z']) {
        const key = group + '.' + axis;
        const limit = adjustBounds[group][axis];
        const value = clampAdjustValue(base.neutral, limit.min, limit.max);
        const range = els.adjustBody.querySelector(`input[type="range"][data-adjust-key="${key}"]`);
        const number = els.adjustBody.querySelector(`input[type="number"][data-adjust-key="${key}"]`);
        if (range) range.value = String(value);
        if (number) number.value = formatAdjustValue(value, base.digits);
      }
    }
    previewAdjustLive();
  }

  function openAdjustModal(asset) {
    if (!asset || !canAdjustAsset(asset)) return;
    if (busy) {
      showToast('info', t('statusProcessing'));
      return;
    }
    if (adjustOpen) closeAdjustModal(true);
    adjustAssetId = Number(asset.id);
    adjustBounds = adjustBoundsFor(asset);
    adjustOriginalMeta = asset.meta ? JSON.parse(JSON.stringify(asset.meta)) : null;
    els.adjustSub.textContent = wornNameFor(asset) + ' · ' + typeLabel(asset.type, asset.typeId);
    buildAdjustBody(adjustBounds, adjustValuesFromMeta(asset.meta));
    adjustOpen = true;
    els.adjustModal.hidden = false;
    requestAnimationFrame(positionAdjustPopover);
  }

  function closeAdjustModal(revert) {
    if (!adjustOpen) return;
    if (revert && adjustAssetId && previewMode === '3d' && modelViewer && modelViewer.setRefinement) {
      modelViewer.setRefinement(adjustAssetId, adjustOriginalMeta);
    }
    adjustOpen = false;
    adjustAssetId = 0;
    adjustBounds = null;
    adjustOriginalMeta = null;
    if (els.adjustModal) els.adjustModal.hidden = true;
    if (app && !modalOpen) app.classList.remove('has-modal');
  }

  async function applyAdjustModal() {
    if (!adjustAssetId) return;
    const id = Number(adjustAssetId);
    const values = collectAdjustValues();
    let found = false;
    const changed = mutateDraft((list) => {
      const target = list.find((item) => Number(item.id) === id);
      if (!target) return null;
      target.meta = Object.assign({}, target.meta || {}, {
        position: values.position,
        rotation: values.rotation,
        scale: values.scale
      });
      found = true;
      return list;
    });
    closeAdjustModal(false);
    if (!found) return;
    if (changed) showToast('info', t('statusAdjusted'));
  }

  function openModal(prefill) {
    modalOpen = true;
    els.modal.hidden = false;
    app.classList.add('has-modal');
    els.modalInput.value = prefill || '';
    setTimeout(() => els.modalInput.focus(), 30);
  }

  function closeModal() {
    if (!modalOpen) return;
    modalOpen = false;
    els.modal.hidden = true;
    if (app && !adjustOpen) app.classList.remove('has-modal');
  }

  function bindEvents() {
    els.gridScroll.addEventListener('scroll', () => {
      const key = cacheKeyForCurrent();
      if (key) scrollPositions.set(key, els.gridScroll.scrollTop);
    }, { passive: true });

    els.nav.addEventListener('click', (event) => {
      const toggle = event.target.closest('[data-group-toggle]');
      if (toggle) {
        const id = toggle.getAttribute('data-group-toggle');
        if (collapsedGroups.has(id)) collapsedGroups.delete(id);
        else collapsedGroups.add(id);
        renderNav();
        return;
      }
      const btn = event.target.closest('[data-entry]');
      if (btn) openEntry(btn.getAttribute('data-entry'));
    });

    els.avatarPageBtn.addEventListener('click', openOutfitsPage);

    els.source.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-source]');
      if (btn) setSource(btn.getAttribute('data-source'));
    });

    els.searchInput.addEventListener('input', () => {
      updateSearchClear();
      updateSearchHintLive();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        const value = els.searchInput.value.trim();
        if (!value) {
          if (view.mode !== 'category') openEntry(view.entryId);
          return;
        }
        runSearch(value);
      }, 380);
    });

    els.searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        clearTimeout(searchTimer);
        runSearch(els.searchInput.value);
      } else if (event.key === 'Escape') {
        els.searchInput.value = '';
        updateSearchClear();
        hideSearchHint();
        openEntry(view.entryId);
      }
    });

    els.searchClear.addEventListener('click', () => {
      els.searchInput.value = '';
      updateSearchClear();
      hideSearchHint();
      openEntry(view.entryId);
      els.searchInput.focus();
    });

    els.sort.addEventListener('change', () => {
      view.sort = els.sort.value;
      if (view.mode !== 'category' && view.mode !== 'search') return;
      resetGridState();
      gridState.loading = true;
      renderGrid();
      loadCurrent(true);
    });

    els.grid.addEventListener('click', (event) => {
      if (event.target.closest('.acsh-card-buy')) return;
      const card = event.target.closest('.acsh-card');
      if (!card) return;
      const item = gridState.items[Number(card.dataset.index)];
      if (item) handleToggle(item);
    });

    els.grid.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (event.target.closest('.acsh-card-buy')) return;
      const card = event.target.closest('.acsh-card');
      if (!card) return;
      event.preventDefault();
      const item = gridState.items[Number(card.dataset.index)];
      if (item) handleToggle(item);
    });

    els.gridScroll.addEventListener('scroll', () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        if (!gridState.hasMore || gridState.loading) return;
        const el = els.gridScroll;
        if (el.scrollHeight - el.scrollTop - el.clientHeight < 260) loadMore();
      });
    });

    els.wornList.addEventListener('click', (event) => {
      const removeBtn = event.target.closest('[data-remove-id]');
      if (removeBtn) {
        const id = Number(removeBtn.getAttribute('data-remove-id'));
        const asset = avatar.assets.find((item) => Number(item.id) === id);
        if (asset) handleRemoveWorn(asset);
        return;
      }
      const adjustBtn = event.target.closest('[data-adjust-id]');
      if (adjustBtn) {
        const id = Number(adjustBtn.getAttribute('data-adjust-id'));
        const asset = avatar.assets.find((item) => Number(item.id) === id);
        if (asset) openAdjustModal(asset);
        return;
      }
      const moveBtn = event.target.closest('[data-move-id]');
      if (moveBtn) {
        const id = Number(moveBtn.getAttribute('data-move-id'));
        const dir = moveBtn.getAttribute('data-move');
        moveWorn(id, dir);
      }
    });

    els.refreshBtn.addEventListener('click', refreshPreviewManual);
    els.viewToggle.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-view]');
      if (btn) setPreviewMode(btn.getAttribute('data-view'));
    });
    els.undoBtn.addEventListener('click', undoDraft);
    els.redoBtn.addEventListener('click', redoDraft);
    els.resetBtn.addEventListener('click', resetDraft);
    els.saveBtn.addEventListener('click', saveDraft);

    app.querySelector('#acsh-batch-btn').addEventListener('click', () => {
      openModal('');
    });

    els.modalClose.addEventListener('click', closeModal);
    els.modalCancel.addEventListener('click', closeModal);
    els.modal.addEventListener('click', (event) => {
      if (event.target === els.modal) closeModal();
    });
    els.modalWear.addEventListener('click', () => {
      const parsed = parseIdInput(els.modalInput.value);
      if (!parsed.ids.length) {
        showToast('warn', t('errNoIds'));
        els.modalInput.focus();
        return;
      }
      wearBatch(parsed.ids);
    });

    els.adjustClose.addEventListener('click', () => closeAdjustModal(true));
    els.adjustCancel.addEventListener('click', () => closeAdjustModal(true));
    els.adjustReset.addEventListener('click', resetAdjustInputs);
    els.adjustApply.addEventListener('click', applyAdjustModal);
    window.addEventListener('resize', () => {
      if (adjustOpen) positionAdjustPopover();
    });
    if (els.outfitPopMenu) {
      els.outfitPopMenu.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-outfit-action]');
        if (!btn) return;
        if (btn.getAttribute('data-outfit-action') === 'new') openOutfitNewForm();
        else enterOutfitPickMode();
      });
      els.outfitPopCancel.addEventListener('click', closeOutfitPopover);
      els.outfitPopSave.addEventListener('click', () => handleSaveOutfit(els.outfitPopInput));
      els.outfitPopInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleSaveOutfit(els.outfitPopInput);
        }
      });
      document.addEventListener('pointerdown', (event) => {
        if (!outfitPopOpen) return;
        if (event.target.closest('#acsh-outfit-pop') || event.target.closest('.acsh-outfit-add-card')) return;
        closeOutfitPopover();
      });
      window.addEventListener('resize', closeOutfitPopover);
    }
  }

  async function loadAvatarRules() {
    const res = await send({ type: 'avatarRules' });
    if (!res || !res.ok) return;
    avatarRules = {
      accessoryRefinementTypes: Array.isArray(res.accessoryRefinementTypes)
        ? res.accessoryRefinementTypes.map(Number).filter((id) => id > 0)
        : [],
      accessoryRefinementLowerBounds: res.accessoryRefinementLowerBounds || {},
      accessoryRefinementUpperBounds: res.accessoryRefinementUpperBounds || {},
      scales: res.scales && typeof res.scales === 'object' ? res.scales : null,
      bodyColorsPalette: Array.isArray(res.bodyColorsPalette) ? res.bodyColorsPalette : []
    };
    renderWornList();
    if (currentSpecial()) renderSpecialGrid(currentSpecial());
  }

  async function init() {
    buildShell();
    bindEvents();
    applyStaticTexts();
    renderSortOptions();
    renderNav();
    updatePageNav();
    updateSourceUI();
    renderPools();
    renderWornList();
    renderResultHeader();
    renderGrid();
    updateSearchClear();

    loadAvatarRules();
    const statusPromise = send({ type: 'status' });
    const catalogPromise = loadCurrent(true);

    const status = await statusPromise;
    if (status && status.ok && status.user) {
      user = status.user;
      updateUserChip();
      applyStaticTexts();
            loadAvatar(false);
    } else {
      user = null;
      updateUserChip();
      applyStaticTexts();
      toastError(status && status.error);
    }

    await catalogPromise;
    ensureThumbs(gridState.items);
  }

  let mounted = false;

  function isAvatarPage() {
    return /^\/my\/avatar(?:\/|$)/i.test(location.pathname);
  }

  function mount() {
    if (mounted || !isAvatarPage() || !document.body) return;
    mounted = true;
    init();
  }

  function unmount() {
    if (!mounted) return;
    mounted = false;
    const existing = document.getElementById(APP_ID);
    if (existing) existing.remove();
    document.documentElement.classList.remove('acsh-page-active');
    restorePageZoom();
    clearTimeout(toastTimer);
    clearTimeout(searchTimer);
    clearTimeout(previewTimer);
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    destroyModelViewer();
    modalOpen = false;
    adjustOpen = false;
    adjustAssetId = 0;
    adjustBounds = null;
    busy = false;
    avatar.saving = false;
    previewReq += 1;
    previewBgReq += 1;
    previewBase = '';
    previewUrl = '';
    previewLoading = false;
    previewMode = '3d';
    renderCache.clear();
    renderCacheKeys.length = 0;
    app = null;
    els = {};
    gridState.reqId += 1;
    gridState.items = [];
    gridState.cursor = '';
    gridState.hasMore = false;
    gridState.loading = false;
    gridState.error = '';
    outfitsState.reqId += 1;
    outfitsState.items = [];
    outfitsState.loading = false;
    outfitsState.loaded = false;
    outfitsState.error = '';
    view.mode = 'category';
    view.source = 'inventory';
    view.entryId = DEFAULT_ENTRY;
    view.keyword = '';
    view.sort = '';
    avatar.ids.clear();
    avatar.assets = [];
    avatar.savedAssets = [];
    avatar.avatarType = 'R15';
    avatar.savedAvatarType = 'R15';
    avatar.undoStack = [];
    avatar.redoStack = [];
    avatar.loaded = false;
    avatar.bodyColors = null;
    avatar.savedBodyColors = null;
    avatar.scales = null;
    avatar.savedScales = null;
    avatar.emotes = [];
    avatar.savedEmotes = [];
    scaleDragSnapshot = null;
    skinPart = 'all';
    animCategory = 'full';
    emoteSlot = null;
    avatarRules = null;
    wornMeta.clear();
    wornRequested.clear();
    bundleAssetCache.clear();
    collapsedGroups.clear();
    pendingThumbKeys.clear();
    outfitThumbCache.clear();
    pendingOutfitThumbs.clear();
    viewCache.clear();
    scrollPositions.clear();
  }

  function routeCheck() {
    if (isAvatarPage()) {
      if (!mounted) mount();
      else if (app) enablePageZoom();
    } else if (mounted) {
      unmount();
    }
  }

  document.addEventListener('keydown', (event) => {
    if (!mounted || !app) return;
    if (event.key === 'Escape') {
      if (adjustOpen && els.adjustModal) closeAdjustModal(true);
      else if (modalOpen && els.modal) closeModal();
      else if (outfitPopOpen) closeOutfitPopover();
      else if (outfitPickMode) exitOutfitPickMode();
      return;
    }
    const target = event.target;
    const editable = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
    if (editable) return;
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    const key = String(event.key || '').toLowerCase();
    if (key === 'z') {
      event.preventDefault();
      if (event.shiftKey) redoDraft();
      else undoDraft();
    } else if (key === 'y') {
      event.preventDefault();
      redoDraft();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', routeCheck, { once: true });
  } else {
    routeCheck();
  }
  window.addEventListener('popstate', routeCheck);
  setInterval(routeCheck, 600);
})();
