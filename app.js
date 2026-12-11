// --- 定数・マスタデータ（すべてローカル内蔵・APIキー不要） ---
const STORAGE_KEYS = {
  INVENTORY: 'sfm_local_inventory_v1',
  SHOPPING: 'sfm_local_shopping_v1',
  RECIPES: 'sfm_local_recipes_v1',
  SETTINGS: 'sfm_local_settings_v1',
  BARCODE_CACHE: 'sfm_local_barcode_cache_v1',
  CUSTOM_MASTER: 'sfm_local_custom_master_v1'
};

const CHARACTERS = {
  elder: {
    name: '長老モード',
    avatar: '🧙‍♂️',
    greet: 'ようこそ！スマホでもPCでもサクサク管理するんじゃぞ。',
    phrases: {
      added: (name) => `${name}を冷蔵庫に収めたぞ。大切に使うんじゃ。`,
      opened: (name, newExp) => `${name}を開封したか！期限を${newExp}に早めておいたぞ。`,
      depleted: (name) => `おお、${name}を使い切ったか！買い物リストに追加しておいたぞ。`,
      scanned: (n) => `レシートから${n}品の食材を読み取ったぞ。確認するんじゃ。`,
      barcodeFound: (name) => `ほっほっほ、バーコードから「${name}」が見つかったぞ！`,
      dateOcr: (date) => `パッケージの日付「${date}」を読み取ったぞ！`,
      recipeProposed: (title, matched) => matched.length > 0
        ? `ほっほっほ！在庫の「${matched.join('・')}」を活かせる「${title}」はどうじゃ？`
        : `常備食材で作れる「${title}」をおすすめするぞ！`,
      recipeSaved: (title) => `「${title}」をレシピ帳に書き留めておいたぞ！`
    }
  },
  prof: {
    name: '博士モード',
    avatar: '🔬',
    greet: 'ふむ、マルチデバイス対応エンジンで在庫を最適化するである。',
    phrases: {
      added: (name) => `${name}のデータベース登録が完了したである。`,
      opened: (name, newExp) => `${name}の開封を検知。酸化を考慮し期限を${newExp}へ再計算したである。`,
      depleted: (name) => `${name}の残量がゼロに到達。自動的に買い物リストへ転送したである。`,
      scanned: (n) => `ローカルOCR解析により${n}件の食材を抽出したである。`,
      barcodeFound: (name) => `JANコードの照合に成功。「${name}」のデータを取得したである。`,
      dateOcr: (date) => `光学文字認識により期限「${date}」を抽出したである。`,
      recipeProposed: (title, matched) => matched.length > 0
        ? `在庫の「${matched.join('・')}」との適合率が最も高い「${title}」を算出したである。`
        : `標準レシピデータより「${title}」を選定したである。`,
      recipeSaved: (title) => `「${title}」の調理プロトコルをアーカイブに保存したである。`
    }
  },
  merchant: {
    name: '商人モード',
    avatar: '💰',
    greet: 'いらっしゃいませ！スマホ片手に二重買い防止しましょうですよ！',
    phrases: {
      added: (name) => `毎度あり！${name}をバッチリ在庫に入れましたですよ！`,
      opened: (name, newExp) => `${name}を開封ですね！新鮮なうちに使い切れるよう期限を${newExp}にしましたですよ！`,
      depleted: (name) => `${name}が完売ですね！忘れないよう買い物リストに入れておきましたですよ！`,
      scanned: (n) => `お見事！レシートから${n}品見つかりましたですよ！確認してくださいね！`,
      barcodeFound: (name) => `ピッとお買い上げ！「${name}」が見つかりましたですよ！`,
      dateOcr: (date) => `バッチリ！日付「${date}」を読み取りましたですよ！`,
      recipeProposed: (title, matched) => matched.length > 0
        ? `お得情報！在庫の「${matched.join('・')}」を使い切れる「${title}」がおすすめですよ！`
        : `手軽に作れる「${title}」はいかがですかですよ！`,
      recipeSaved: (title) => `「${title}」をお気に入り帳にメモしましたですよ！`
    }
  }
};

const DEFAULT_MASTER_FOODS = [
  { name: '卵', keywords: ['卵', 'たまご', 'タマゴ', '玉子'], category: '卵・乳製品', storage: '冷蔵', unit: '個', qty: 10, days: 14, expiryType: 'best_before' },
  { name: '牛乳', keywords: ['牛乳', 'ミルク', 'おいしい牛乳'], category: '卵・乳製品', storage: '冷蔵', unit: 'ml', qty: 1000, days: 7, expiryType: 'best_before' },
  { name: 'ヨーグルト', keywords: ['ヨーグルト', 'ビヒダス', 'ブルガリア'], category: '卵・乳製品', storage: '冷蔵', unit: '個', qty: 1, days: 10, expiryType: 'best_before' },
  { name: 'スライスチーズ', keywords: ['チーズ', 'スライスチーズ', 'とろける'], category: '卵・乳製品', storage: '冷蔵', unit: '枚', qty: 7, days: 30, expiryType: 'best_before' },
  { name: 'バター', keywords: ['バター'], category: '卵・乳製品', storage: '冷蔵', unit: 'g', qty: 200, days: 60, expiryType: 'best_before' },
  { name: '納豆', keywords: ['納豆', 'なっとう', 'おかめ'], category: '卵・乳製品', storage: '冷蔵', unit: 'パック', qty: 3, days: 7, expiryType: 'best_before' },
  { name: '木綿豆腐', keywords: ['豆腐', 'とうふ', '木綿', '絹ごし'], category: '卵・乳製品', storage: '冷蔵', unit: 'パック', qty: 1, days: 4, expiryType: 'use_by' },
  { name: '鶏もも肉', keywords: ['鶏もも', 'とりもも', '若鶏もも', '鶏肉'], category: '肉・魚', storage: '冷蔵', unit: 'g', qty: 300, days: 3, expiryType: 'use_by' },
  { name: '鶏むね肉', keywords: ['鶏むね', 'とりむね', '若鶏むね'], category: '肉・魚', storage: '冷蔵', unit: 'g', qty: 300, days: 3, expiryType: 'use_by' },
  { name: '豚バラ薄切り肉', keywords: ['豚バラ', 'ぶたばら', '豚肉'], category: '肉・魚', storage: '冷蔵', unit: 'g', qty: 250, days: 3, expiryType: 'use_by' },
  { name: '豚こま切れ肉', keywords: ['豚こま', '豚小間', 'こま切れ'], category: '肉・魚', storage: '冷蔵', unit: 'g', qty: 300, days: 3, expiryType: 'use_by' },
  { name: '合い挽き肉', keywords: ['挽き肉', 'ひき肉', 'ミンチ', '合挽'], category: '肉・魚', storage: '冷蔵', unit: 'g', qty: 250, days: 2, expiryType: 'use_by' },
  { name: '鮭切り身', keywords: ['鮭', 'さけ', 'サーモン', '塩鮭'], category: '肉・魚', storage: '冷蔵', unit: '枚', qty: 2, days: 3, expiryType: 'use_by' },
  { name: 'ウインナー', keywords: ['ウインナー', 'ソーセージ', 'シャウエッセン', 'アルトバイエルン'], category: '肉・魚', storage: '冷蔵', unit: '袋', qty: 1, days: 14, expiryType: 'best_before' },
  { name: 'ベーコン', keywords: ['ベーコン'], category: '肉・魚', storage: '冷蔵', unit: 'パック', qty: 1, days: 10, expiryType: 'best_before' },
  { name: 'ツナ缶', keywords: ['ツナ', 'シーチキン'], category: '肉・魚', storage: '常温', unit: '缶', qty: 3, days: 365, expiryType: 'best_before' },
  { name: 'キャベツ', keywords: ['キャベツ', 'きゃべつ'], category: '野菜・果物', storage: '野菜室', unit: '個', qty: 1, days: 7, expiryType: 'best_before' },
  { name: 'レタス', keywords: ['レタス', 'れたす'], category: '野菜・果物', storage: '野菜室', unit: '個', qty: 1, days: 5, expiryType: 'best_before' },
  { name: '玉ねぎ', keywords: ['玉ねぎ', 'たまねぎ', 'タマネギ'], category: '野菜・果物', storage: '野菜室', unit: '個', qty: 3, days: 14, expiryType: 'best_before' },
  { name: 'にんじん', keywords: ['にんじん', '人参', 'ニンジン'], category: '野菜・果物', storage: '野菜室', unit: '本', qty: 3, days: 10, expiryType: 'best_before' },
  { name: 'じゃがいも', keywords: ['じゃがいも', 'ジャガイモ', '馬鈴薯'], category: '野菜・果物', storage: '常温', unit: '個', qty: 4, days: 21, expiryType: 'best_before' },
  { name: 'トマト', keywords: ['トマト', 'とまと', 'ミニトマト'], category: '野菜・果物', storage: '野菜室', unit: '個', qty: 2, days: 5, expiryType: 'best_before' },
  { name: 'きゅうり', keywords: ['きゅうり', 'キュウリ', '胡瓜'], category: '野菜・果物', storage: '野菜室', unit: '本', qty: 3, days: 5, expiryType: 'best_before' },
  { name: '長ねぎ', keywords: ['ねぎ', 'ネギ', '長ねぎ', '白ねぎ'], category: '野菜・果物', storage: '野菜室', unit: '本', qty: 2, days: 7, expiryType: 'best_before' },
  { name: 'もやし', keywords: ['もやし', 'モヤシ'], category: '野菜・果物', storage: '冷蔵', unit: '袋', qty: 1, days: 3, expiryType: 'use_by' },
  { name: 'ほうれん草', keywords: ['ほうれん草', 'ホウレンソウ'], category: '野菜・果物', storage: '野菜室', unit: '束', qty: 1, days: 4, expiryType: 'best_before' },
  { name: 'しめじ', keywords: ['しめじ', 'シメジ', 'ぶなしめじ'], category: '野菜・果物', storage: '野菜室', unit: 'パック', qty: 1, days: 5, expiryType: 'best_before' },
  { name: 'お米（白米）', keywords: ['米', '白米', 'コシヒカリ', 'あきたこまち'], category: '穀物・パン', storage: '常温', unit: 'kg', qty: 5, days: 90, expiryType: 'best_before' },
  { name: '食パン（6枚切）', keywords: ['食パン', 'パン', '超熟', 'ロイヤルブレッド'], category: '穀物・パン', storage: '常温', unit: '枚', qty: 6, days: 4, expiryType: 'use_by' },
  { name: '冷凍うどん', keywords: ['うどん', '冷凍うどん'], category: '穀物・パン', storage: '冷凍', unit: '個', qty: 5, days: 60, expiryType: 'best_before' },
  { name: '濃口醤油', keywords: ['醤油', 'しょうゆ', 'ショウユ'], category: '調味料・油', storage: '常温', unit: 'ml', qty: 1000, days: 180, expiryType: 'best_before' },
  { name: '料理酒', keywords: ['料理酒', '清酒'], category: '調味料・油', storage: '常温', unit: 'ml', qty: 500, days: 180, expiryType: 'best_before' },
  { name: 'みりん', keywords: ['みりん', '本みりん'], category: '調味料・油', storage: '常温', unit: 'ml', qty: 500, days: 180, expiryType: 'best_before' },
  { name: 'オリーブオイル', keywords: ['オリーブオイル', 'サラダ油', 'ごま油'], category: '調味料・油', storage: '常温', unit: 'ml', qty: 400, days: 180, expiryType: 'best_before' },
  { name: 'マヨネーズ', keywords: ['マヨネーズ', 'キューピー'], category: '調味料・油', storage: '冷蔵', unit: 'g', qty: 400, days: 90, expiryType: 'best_before' },
  { name: 'ケチャップ', keywords: ['ケチャップ'], category: '調味料・油', storage: '冷蔵', unit: 'g', qty: 500, days: 90, expiryType: 'best_before' }
];

const LOCAL_RECIPE_BOOK = [
  {
    title: '鶏もも肉とキャベツのさっぱり蒸し',
    mood: 'ヘルシー',
    keywords: ['鶏', 'キャベツ', 'にんじん', 'しめじ', 'もやし'],
    ingredientsText: '鶏もも肉 200g、キャベツ 1/4個、しめじ 1/2パック、料理酒 大さじ2、醤油 大さじ1',
    steps: '1. キャベツはざく切り、鶏もも肉は一口大に切る。\n2. フライパンにキャベツとしめじを敷き、上に鶏肉を並べて料理酒を回しかける。\n3. 蓋をして中火で8分ほど蒸し焼きにし、醤油やポン酢をかけて完成。'
  },
  {
    title: '豆腐とわかめ・卵のふんわり中華スープ',
    mood: 'ヘルシー',
    keywords: ['豆腐', '卵', 'ねぎ', 'しめじ', 'もやし'],
    ingredientsText: '木綿豆腐 1/2丁、卵 1個、長ねぎ 1/3本、鶏ガラスープの素 小さじ2、醤油 小さじ1',
    steps: '1. 鍋に水400mlと鶏ガラスープの素を入れて沸かし、食べやすく切った豆腐を加える。\n2. 醤油で味を調え、溶き卵を細く回し入れてふんわり固める。\n3. 小口切りにした長ねぎを散らして完成。'
  },
  {
    title: '豚バラとキャベツのスタミナ味噌炒め（回鍋肉風）',
    mood: 'ガッツリ',
    keywords: ['豚', 'キャベツ', 'にんじん', 'ねぎ', '玉ねぎ'],
    ingredientsText: '豚バラ薄切り肉 200g、キャベツ 1/4個、味噌 大さじ1.5、みりん 大さじ1、醤油 大さじ1',
    steps: '1. 豚肉とキャベツを一口大に切り、合わせ調味料（味噌・みりん・醤油）を混ぜておく。\n2. フライパンで豚肉をカリッと炒め、キャベツを加えて強火でサッと炒め合わせる。\n3. 合わせ調味料を絡めて照りが出たら完成。'
  },
  {
    title: '鶏もも肉の照り焼きチキン丼',
    mood: 'ガッツリ',
    keywords: ['鶏', '米', '卵', 'ねぎ'],
    ingredientsText: '鶏もも肉 1枚（250g）、温かいご飯 2膳分、醤油 大さじ2、みりん 大さじ2、料理酒 大さじ1',
    steps: '1. 鶏もも肉は余分な脂を取り、皮目から中火でこんがり焼く。\n2. 裏返して蓋をし3分蒸し焼きにしたら、余分な油を拭き取り調味料を加えて煮詰める。\n3. 食べやすく切ってご飯にのせ、タレをたっぷりかけて完成。'
  },
  {
    title: '豚肉と玉ねぎの甘辛しょうが焼き',
    mood: 'ガッツリ',
    keywords: ['豚', '玉ねぎ', 'キャベツ'],
    ingredientsText: '豚こま切れ肉 250g、玉ねぎ 1/2個、醤油 大さじ2、みりん 大さじ2、料理酒 大さじ1',
    steps: '1. 玉ねぎは薄切りにする。\n2. フライパンで豚肉と玉ねぎを炒め、火が通ったら調味料を加えて強火で一気に絡める。\n3. 千切りキャベツを添えて盛り付ける。'
  },
  {
    title: '5分で完成！冷凍うどんの釜玉バター醤油',
    mood: '時短',
    keywords: ['うどん', '卵', 'バター', '醤油', 'ねぎ'],
    ingredientsText: '冷凍うどん 1玉、卵 1個、バター 10g、濃口醤油 大さじ1、長ねぎ 適量',
    steps: '1. 冷凍うどんを耐熱皿にのせ、ラップをして電子レンジ（600W）で約3分半加熱する。\n2. 熱々のうちに器に移し、バターと生卵をのせてよく混ぜる。\n3. 濃口醤油を回しかけ、刻みねぎをのせて完成。'
  },
  {
    title: 'ツナとキャベツのレンジ無限サラダ',
    mood: '時短',
    keywords: ['ツナ', 'キャベツ', 'にんじん', 'マヨネーズ'],
    ingredientsText: 'キャベツ 1/4個、ツナ缶 1缶、マヨネーズ 大さじ1.5、醤油 小さじ1',
    steps: '1. キャベツをざく切りにして耐熱ボウルに入れ、ふんわりラップをして600Wで2分加熱する。\n2. 水気を軽く絞り、油を切ったツナ缶・マヨネーズ・醤油を加えて和えるだけ。'
  },
  {
    title: 'ベーコンと卵のスピード炒飯',
    mood: '時短',
    keywords: ['米', '卵', 'ベーコン', 'ウインナー', 'ねぎ', '玉ねぎ'],
    ingredientsText: '温かいご飯 1膳分、卵 1個、ベーコン 2枚、醤油 小さじ2、塩こしょう 少々',
    steps: '1. 熱したフライパンに油をひき、溶き卵とご飯を入れて強火でほぐしながら炒める。\n2. 刻んだベーコンを加えてさらに炒め、鍋肌から醤油を回しかけて香ばしく仕上げる。'
  }
];

// --- アプリ状態 ---
let state = {
  inventory: [],
  shopping: [],
  recipes: [],
  barcodeCache: {},
  customMaster: [],
  settings: {
    character: 'elder',
    ttsEnabled: true,
    tutorialDone: false
  },
  ui: {
    activeTab: 'inventory',
    storageFilter: 'ALL',
    favOnly: false,
    useByOnly: false,
    invSearchQuery: '',
    masterCatFilter: 'ALL',
    viewMode: 'list',
    extractedItems: [],
    lastGeneratedRecipe: null,
    lastRecipeIndex: -1,
    tutorialStep: 0,
    html5QrInstance: null,
    isScanningCam: false
  }
};

// --- ユーティリティ ---
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

const addDaysStr = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + Number(days));
  return d.toISOString().split('T')[0];
};

const getDaysDiff = (expiryStr) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiryStr);
  exp.setHours(0, 0, 0, 0);
  return Math.round((exp - today) / (1000 * 60 * 60 * 24));
};

const roundQty = (num) => Math.round(num * 1000) / 1000;

function saveAll() {
  localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(state.inventory));
  localStorage.setItem(STORAGE_KEYS.SHOPPING, JSON.stringify(state.shopping));
  localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(state.recipes));
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
  localStorage.setItem(STORAGE_KEYS.BARCODE_CACHE, JSON.stringify(state.barcodeCache));
  localStorage.setItem(STORAGE_KEYS.CUSTOM_MASTER, JSON.stringify(state.customMaster));
}

function loadAll() {
  try {
    const inv = JSON.parse(localStorage.getItem(STORAGE_KEYS.INVENTORY));
    const shop = JSON.parse(localStorage.getItem(STORAGE_KEYS.SHOPPING));
    const rec = JSON.parse(localStorage.getItem(STORAGE_KEYS.RECIPES));
    const set = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS));
    const bc = JSON.parse(localStorage.getItem(STORAGE_KEYS.BARCODE_CACHE));
    const cm = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_MASTER));

    if (set) state.settings = { ...state.settings, ...set };
    if (bc && typeof bc === 'object') state.barcodeCache = bc;
    if (Array.isArray(cm)) state.customMaster = cm;
    if (Array.isArray(inv)) {
      state.inventory = inv;
    } else {
      seedDemoData();
    }
    if (Array.isArray(shop)) state.shopping = shop;
    if (Array.isArray(rec)) state.recipes = rec;
  } catch (e) {
    seedDemoData();
  }
}

function seedDemoData() {
  state.inventory = [
    { id: uid(), name: '鶏もも肉', category: '肉・魚', storage: '冷蔵', qty: 300, unit: 'g', expiry: addDaysStr(1), expiryType: 'use_by', opened: false, fav: true },
    { id: uid(), name: '牛乳', category: '卵・乳製品', storage: '冷蔵', qty: 600, unit: 'ml', expiry: addDaysStr(-1), expiryType: 'best_before', opened: true, fav: true },
    { id: uid(), name: '卵', category: '卵・乳製品', storage: '冷蔵', qty: 6, unit: '個', expiry: addDaysStr(5), expiryType: 'best_before', opened: false, fav: true },
    { id: uid(), name: 'お米（コシヒカリ）', category: '穀物・パン', storage: '常温', qty: 3.0, unit: 'kg', expiry: addDaysStr(45), expiryType: 'best_before', opened: true, fav: true },
    { id: uid(), name: '濃口醤油', category: '調味料・油', storage: '常温', qty: 450, unit: 'ml', expiry: addDaysStr(120), expiryType: 'best_before', opened: true, fav: false },
    { id: uid(), name: 'キャベツ', category: '野菜・果物', storage: '野菜室', qty: 0.5, unit: '個', expiry: addDaysStr(2), expiryType: 'best_before', opened: true, fav: false },
    { id: uid(), name: '冷凍うどん', category: '穀物・パン', storage: '冷凍', qty: 3, unit: '個', expiry: addDaysStr(30), expiryType: 'best_before', opened: false, fav: false }
  ];
  state.shopping = [
    { id: uid(), name: '玉ねぎ', qty: 3, unit: '個', storage: '野菜室', reason: '手動追加' }
  ];
  saveAll();
}

function resetDemoData() {
  if (!confirm('初期のサンプルデータに戻しますか？')) return;
  seedDemoData();
  renderAll();
  closeSettingsModal();
  showToast('サンプルデータを復元しました');
}

// --- 音声読み上げ（TTS）＆キャラクター発話 ---
function speak(text) {
  document.getElementById('char-speech').textContent = text;
  if (!state.settings.ttsEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const uttr = new SpeechSynthesisUtterance(text);
  uttr.lang = 'ja-JP';
  uttr.rate = state.settings.character === 'elder' ? 0.92 : 1.05;
  uttr.pitch = state.settings.character === 'elder' ? 0.85 : 1.05;
  window.speechSynthesis.speak(uttr);
}

function playScanBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch (_) {}
}

function showToast(msg) {
  const el = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 3200);
}

// --- ローカル日付パーサー ---
function extractDateFromText(text) {
  const normalized = text
    .replace(/[０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0))
    .replace(/\s+/g, '');

  let m = normalized.match(/(20\d{2})[年\.\/\-](\d{1,2})[月\.\/\-](\d{1,2})/);
  if (m) {
    return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  }
  m = normalized.match(/(?:^|[^\d])([2-3]\d)[\.\/\-](\d{1,2})[\.\/\-](\d{1,2})/);
  if (m) {
    return `20${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  }
  m = normalized.match(/(20\d{2})[年\.\/\-](\d{1,2})/);
  if (m) {
    const lastDay = new Date(Number(m[1]), Number(m[2]), 0).getDate();
    return `${m[1]}-${m[2].padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
  }
  return null;
}

// --- ローカルOCR（Tesseract.js：外部API不要） ---
async function scanExpiryDateLocalOCR(event, targetInputId) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (typeof Tesseract === 'undefined') {
    alert('OCRエンジンの読み込み中です。数秒後にもう一度お試しください。');
    return;
  }

  showToast('端末内でパッケージの日付を読み取り中...');
  try {
    const result = await Tesseract.recognize(file, 'eng+jpn');
    const extracted = extractDateFromText(result.data.text);
    if (extracted) {
      document.getElementById(targetInputId).value = extracted;
      const char = CHARACTERS[state.settings.character];
      speak(char.phrases.dateOcr(extracted));
      showToast(`期限日「${extracted}」を自動入力しました`);
    } else {
      alert('日付の数字を読み取れませんでした。文字に近づけて撮影するか、カレンダーから選択してください。');
    }
  } catch (err) {
    alert('OCRエラー: ' + err.message);
  } finally {
    event.target.value = '';
  }
}

// --- レンダリング群 ---
function renderHeader() {
  const char = CHARACTERS[state.settings.character] || CHARACTERS.elder;
  document.getElementById('char-avatar').textContent = char.avatar;
  document.getElementById('char-badge').textContent = char.name;
  document.getElementById('char-select').value = state.settings.character;

  const ttsBtn = document.getElementById('tts-toggle-btn');
  ttsBtn.innerHTML = state.settings.ttsEnabled
    ? '<i data-lucide="volume-2" class="w-4 h-4"></i>'
    : '<i data-lucide="volume-x" class="w-4 h-4 text-slate-400"></i>';

  document.querySelectorAll('.badge-inv-count').forEach(el => el.textContent = state.inventory.length);
  document.querySelectorAll('.badge-shop-count').forEach(el => el.textContent = state.shopping.length);
}

function renderInventory() {
  const container = document.getElementById('inventory-container');
  let items = [...state.inventory];

  if (state.ui.invSearchQuery) {
    const q = state.ui.invSearchQuery.toLowerCase();
    items = items.filter(i => i.name.toLowerCase().includes(q) || (i.category && i.category.includes(q)));
  }
  if (state.ui.storageFilter !== 'ALL') {
    items = items.filter(i => i.storage === state.ui.storageFilter);
  }
  if (state.ui.favOnly) {
    items = items.filter(i => i.fav);
  }
  if (state.ui.useByOnly) {
    items = items.filter(i => i.expiryType === 'use_by');
  }

  items.sort((a, b) => new Date(a.expiry) - new Date(b.expiry));

  if (state.ui.viewMode === 'grid') {
    container.className = 'grid grid-cols-2 sm:grid-cols-3 gap-2.5';
  } else {
    container.className = 'space-y-2.5';
  }

  if (items.length === 0) {
    container.className = 'bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-400';
    container.innerHTML = '該当する在庫食材がありません。「登録」から追加してください。';
    return;
  }

  container.innerHTML = items.map(item => {
    const diff = getDaysDiff(item.expiry);
    let cardColor = 'bg-white border-slate-200';
    let badgeHtml = `<span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700">あと${diff}日</span>`;

    if (diff < 0) {
      cardColor = 'bg-rose-50 border-rose-400 ring-1 ring-rose-300';
      badgeHtml = `<span class="text-[11px] font-black px-2 py-0.5 rounded-md bg-rose-600 text-white">期限切れ (${Math.abs(diff)}日超過)</span>`;
    } else if (diff <= 2) {
      cardColor = 'bg-amber-50 border-amber-400 ring-1 ring-amber-300';
      badgeHtml = `<span class="text-[11px] font-black px-2 py-0.5 rounded-md bg-amber-500 text-white">${diff === 0 ? '今日まで！' : `あと${diff}日`}</span>`;
    }

    const storageIcon = { '冷蔵': '❄️', '冷凍': '🧊', '野菜室': '🥬', '常温': '📦' }[item.storage] || '📦';
    const isRice = item.name.includes('米') && item.unit === 'kg';
    const riceSub = isRice ? `<span class="text-[11px] text-slate-500 ml-1">(約${roundQty(item.qty / 0.15)}合)</span>` : '';

    const typeBadge = item.expiryType === 'use_by'
      ? '<span class="text-[10px] font-black px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">消費</span>'
      : '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">賞味</span>';

    const openBadge = item.opened
      ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 border border-orange-200">🔓 開封済</span>'
      : `<button onclick="markAsOpened('${item.id}')" class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-50 hover:bg-orange-100 text-sky-700 hover:text-orange-700 border border-sky-200 transition">🔒 未開封</button>`;

    const isGrid = state.ui.viewMode === 'grid';

    return `
      <div class="${cardColor} border rounded-2xl p-3.5 shadow-sm transition flex ${isGrid ? 'flex-col justify-between gap-2.5' : 'flex-col sm:flex-row sm:items-center justify-between gap-3'}">
        <div class="space-y-1.5">
          <div class="flex items-center gap-1.5 flex-wrap">
            <button onclick="toggleFav('${item.id}')" class="text-base leading-none hover:scale-110 transition">
              ${item.fav ? '⭐' : '☆'}
            </button>
            <span class="font-bold text-slate-900 ${isGrid ? 'text-sm' : 'text-base'}">${item.name}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">${storageIcon} ${item.storage}</span>
            ${openBadge}
          </div>
          <div class="flex items-center gap-1.5 flex-wrap text-xs text-slate-600">
            <span class="font-black text-emerald-700 text-sm">${item.qty}${item.unit}</span>${riceSub}
            <span>・</span>
            ${typeBadge}
            <span>${item.expiry}</span>
            ${badgeHtml}
          </div>
        </div>

        <div class="flex items-center gap-1.5 ${isGrid ? 'justify-between pt-1 border-t border-slate-100' : 'self-end sm:self-center'}">
          <button onclick="quickConsumeOne('${item.id}')" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 text-xs font-bold transition">
            -1
          </button>
          <button onclick="openConsumeModal('${item.id}')" class="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-1">
            <i data-lucide="utensils" class="w-3.5 h-3.5"></i>
            <span>使う・計量</span>
          </button>
          <button onclick="deleteInventory('${item.id}')" class="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="削除">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function getAllMasterFoods() {
  const map = new Map();
  [...state.customMaster, ...DEFAULT_MASTER_FOODS].forEach(item => {
    if (!map.has(item.name)) map.set(item.name, item);
  });
  return Array.from(map.values());
}

function getFilteredMasterFoods() {
  const keyword = (document.getElementById('master-search-input')?.value || '').trim();
  return getAllMasterFoods().filter(f => {
    const matchCat = state.ui.masterCatFilter === 'ALL' || f.category === state.ui.masterCatFilter;
    const matchKw = !keyword || f.name.includes(keyword) || (f.keywords && f.keywords.some(k => k.includes(keyword)));
    return matchCat && matchKw;
  });
}

function renderMasterFoods() {
  const container = document.getElementById('master-results-list');
  const filtered = getFilteredMasterFoods();
  container.innerHTML = filtered.map((f, idx) => `
    <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-2">
      <div class="min-w-0">
        <div class="font-bold text-sm text-slate-800 flex items-center gap-1.5 truncate">
          <span class="truncate">${f.name}</span>
          ${f.isLearned ? '<span class="shrink-0 text-[10px] px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-700">履歴</span>' : ''}
        </div>
        <div class="text-[11px] text-slate-500">${f.storage} / ${f.qty}${f.unit} / 目安${f.days}日</div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button onclick="addFromMaster(${idx}, 'inv')" class="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">+ 在庫</button>
        <button onclick="addFromMaster(${idx}, 'shop')" class="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold">+ 買い物</button>
      </div>
    </div>
  `).join('');
}

function renderShopping() {
  const container = document.getElementById('shopping-list-container');
  if (state.shopping.length === 0) {
    container.innerHTML = '<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-400">買い物リストは空です。在庫を使い切ると自動でここに追加されます。</div>';
    return;
  }
  container.innerHTML = state.shopping.map(item => `
    <div class="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm flex items-center justify-between gap-3">
      <div class="min-w-0">
        <div class="font-bold text-sm text-slate-900 truncate">${item.name}</div>
        <div class="text-xs text-slate-500">目安: ${item.qty || 1}${item.unit || '個'} ・ <span class="text-amber-600 font-medium">${item.reason || 'リスト追加'}</span></div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button onclick="openMoveToInvModal('${item.id}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm flex items-center gap-1">
          <i data-lucide="package-plus" class="w-3.5 h-3.5"></i>
          <span>在庫へ</span>
        </button>
        <button onclick="deleteShopping('${item.id}')" class="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function renderSavedRecipes() {
  document.getElementById('saved-recipe-count').textContent = state.recipes.length;
  const container = document.getElementById('saved-recipes-container');
  if (state.recipes.length === 0) {
    container.innerHTML = '<div class="bg-white rounded-2xl border border-slate-200 p-6 text-center text-xs text-slate-400">まだ保存されたレシピはありません。</div>';
    return;
  }
  container.innerHTML = state.recipes.map(r => `
    <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">${r.mood}</span>
            <span class="text-[11px] text-slate-400">保存日: ${r.savedAt}</span>
          </div>
          <h4 class="font-bold text-base text-slate-900 mt-1">${r.title}</h4>
        </div>
        <button onclick="deleteSavedRecipe('${r.id}')" class="p-2 text-slate-400 hover:text-rose-600"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
      </div>
      <p class="text-xs text-slate-600"><strong>材料目安:</strong> ${r.usedIngredients}</p>
      <div class="text-xs text-slate-700 whitespace-pre-line bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">${r.steps}</div>
    </div>
  `).join('');
  lucide.createIcons();
}

function renderAll() {
  renderHeader();
  renderInventory();
  renderMasterFoods();
  renderShopping();
  renderSavedRecipes();
  lucide.createIcons();
}

// --- 在庫操作・開封管理・柔軟な消費＆計量ロジック ---
function toggleFav(id) {
  const item = state.inventory.find(i => i.id === id);
  if (!item) return;
  item.fav = !item.fav;
  saveAll();
  renderInventory();
}

function markAsOpened(id) {
  const item = state.inventory.find(i => i.id === id);
  if (!item || item.opened) return;

  item.opened = true;
  item.expiryType = 'use_by';

  const afterOpenDays = item.category === '調味料・油' ? 60 : (item.category === '卵・乳製品' ? 4 : 3);
  const currentDiff = getDaysDiff(item.expiry);
  if (currentDiff > afterOpenDays) {
    item.expiry = addDaysStr(afterOpenDays);
  }

  saveAll();
  renderInventory();
  const char = CHARACTERS[state.settings.character];
  speak(char.phrases.opened(item.name, item.expiry));
  showToast(`「${item.name}」を開封済みにしました（期限: ${item.expiry}）`);
}

function deleteInventory(id) {
  state.inventory = state.inventory.filter(i => i.id !== id);
  saveAll();
  renderAll();
}

function consumeAmount(id, amountToSubtract) {
  const idx = state.inventory.findIndex(i => i.id === id);
  if (idx === -1) return;
  const item = state.inventory[idx];
  const nextQty = roundQty(item.qty - amountToSubtract);
  const char = CHARACTERS[state.settings.character];

  if (nextQty <= 0) {
    state.inventory.splice(idx, 1);
    state.shopping.unshift({
      id: uid(),
      name: item.name,
      qty: 1,
      unit: item.unit,
      storage: item.storage,
      reason: '使い切り自動補充'
    });
    saveAll();
    renderAll();
    const msg = char.phrases.depleted(item.name);
    speak(msg);
    showToast(`「${item.name}」を使い切ったため買い物リストへ移動しました`);
  } else {
    item.qty = nextQty;
    saveAll();
    renderAll();
    showToast(`${item.name}を消費しました（残り ${nextQty}${item.unit}）`);
  }
}

function quickConsumeOne(id) {
  consumeAmount(id, 1);
}

function openConsumeModal(id) {
  const item = state.inventory.find(i => i.id === id);
  if (!item) return;
  document.getElementById('consume-modal-title').textContent = `「${item.name}」を使う（残: ${item.qty}${item.unit}）`;

  const isRice = item.name.includes('米') && (item.unit === 'kg' || item.unit === 'g');
  const isLiquid = item.unit === 'ml' || item.unit === 'L';
  const isWeightOrVol = ['g', 'kg', 'ml', 'L'].includes(item.unit);

  let html = '';

  if (isRice) {
    html += `
      <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
        <div class="text-xs font-bold text-amber-900">🍚 お米の「合」で計量（1合 ＝ 0.15kg 換算）</div>
        <div class="flex gap-2">
          <input type="number" id="rice-gou-input" step="0.5" min="0.5" value="2" class="flex-1 px-3 py-2.5 rounded-xl border border-amber-300 text-base sm:text-sm bg-white" />
          <button onclick="execRiceConsume('${item.id}')" class="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">
            合分を消費
          </button>
        </div>
      </div>
    `;
  }

  if (isLiquid) {
    html += `
      <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
        <div class="text-xs font-bold text-sky-900">🥄 ワンタップ計量スプーン</div>
        <div class="grid grid-cols-2 gap-2">
          <button onclick="execSpoonConsume('${item.id}', 15)" class="py-3 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm">
            大さじ1（15ml）
          </button>
          <button onclick="execSpoonConsume('${item.id}', 5)" class="py-3 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm">
            小さじ1（5ml）
          </button>
        </div>
      </div>
    `;
  }

  html += `
    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
      <div class="text-xs font-bold text-slate-700">${isWeightOrVol ? `数値指定で消費（${item.unit}単位）` : `数量を指定して消費（${item.unit}）`}</div>
      <div class="flex gap-2">
        <input type="number" id="custom-consume-val" step="0.01" min="0.01" max="${item.qty}" value="${isWeightOrVol ? Math.min(100, item.qty) : 1}" class="flex-1 px-3 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm bg-white" />
        <button onclick="execCustomConsume('${item.id}')" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold">
          消費する
        </button>
      </div>
    </div>
    <button onclick="consumeAmount('${item.id}', ${item.qty}); closeConsumeModal();" class="w-full py-3 rounded-xl border border-rose-300 text-rose-600 hover:bg-rose-50 text-xs font-bold">
      すべて使い切る（残り0にして買い物リストへ）
    </button>
  `;

  document.getElementById('consume-modal-body').innerHTML = html;
  document.getElementById('consume-modal').classList.remove('hidden');
}

function closeConsumeModal() {
  document.getElementById('consume-modal').classList.add('hidden');
}

function execRiceConsume(id) {
  const item = state.inventory.find(i => i.id === id);
  const gou = parseFloat(document.getElementById('rice-gou-input').value);
  if (!item || isNaN(gou) || gou <= 0) return;
  const amount = item.unit === 'kg' ? roundQty(gou * 0.15) : roundQty(gou * 150);
  consumeAmount(id, amount);
  closeConsumeModal();
}

function execSpoonConsume(id, ml) {
  const item = state.inventory.find(i => i.id === id);
  if (!item) return;
  const amount = item.unit === 'L' ? roundQty(ml / 1000) : ml;
  consumeAmount(id, amount);
  closeConsumeModal();
}

function execCustomConsume(id) {
  const val = parseFloat(document.getElementById('custom-consume-val').value);
  if (isNaN(val) || val <= 0) return;
  consumeAmount(id, val);
  closeConsumeModal();
}

// --- 食材登録共通＆マイ定番自動学習 ---
function learnToMaster(item) {
  const days = Math.max(1, getDaysDiff(item.expiry));
  const entry = {
    name: item.name,
    category: item.category || '飲料・その他',
    storage: item.storage || '冷蔵',
    unit: item.unit || '個',
    qty: Number(item.qty) || 1,
    days,
    expiryType: item.expiryType || 'best_before',
    isLearned: true
  };
  state.customMaster = [entry, ...state.customMaster.filter(m => m.name !== item.name)].slice(0, 50);
}

function addInventoryItem(newItem, shouldLearn = true) {
  const itemObj = {
    id: uid(),
    name: newItem.name,
    category: newItem.category || '飲料・その他',
    storage: newItem.storage || '冷蔵',
    qty: Number(newItem.qty) || 1,
    unit: newItem.unit || '個',
    expiry: newItem.expiry || addDaysStr(5),
    expiryType: newItem.expiryType || 'best_before',
    opened: Boolean(newItem.opened),
    fav: Boolean(newItem.fav)
  };
  state.inventory.push(itemObj);
  if (shouldLearn) learnToMaster(itemObj);
  saveAll();
  renderAll();
}

// --- ローカルルールベースの商品名自動分類 ---
function inferFoodMetaLocally(rawName, rawCategories = '', quantityStr = '') {
  const text = `${rawName} ${rawCategories}`.toLowerCase();

  for (const m of DEFAULT_MASTER_FOODS) {
    if (m.keywords && m.keywords.some(k => text.includes(k.toLowerCase()))) {
      return {
        name: rawName || m.name,
        storage: m.storage,
        category: m.category,
        unit: m.unit,
        qty: m.qty,
        days: m.days,
        expiryType: m.expiryType
      };
    }
  }

  let storage = '冷蔵';
  let category = '飲料・その他';
  let days = 14;
  let expiryType = 'best_before';
  let unit = '個';
  let qty = 1;

  if (/冷凍|アイス|フローズン|frozen/.test(text)) {
    storage = '冷凍'; days = 60;
  } else if (/肉|魚|刺身|精肉|鮮魚|鶏|豚|牛|鮭/.test(text)) {
    storage = '冷蔵'; category = '肉・魚'; days = 3; expiryType = 'use_by';
  } else if (/野菜|果物|フルーツ|りんご|バナナ|みかん/.test(text)) {
    storage = '野菜室'; category = '野菜・果物'; days = 7;
  } else if (/茶|水|ジュース|コーラ|コーヒー|飲料|beverage|drink/.test(text)) {
    storage = '常温'; category = '飲料・その他'; unit = '本'; days = 180;
  } else if (/菓子|スナック|チョコ|クッキー|ラーメン|パスタ|缶詰/.test(text)) {
    storage = '常温'; category = '穀物・パン'; days = 120;
  }

  const mlMatch = quantityStr.match(/(\d+)\s*ml/i);
  const lMatch = quantityStr.match(/(\d+(?:\.\d+)?)\s*l/i);
  const gMatch = quantityStr.match(/(\d+)\s*g/i);
  if (mlMatch) { unit = 'ml'; qty = Number(mlMatch[1]); }
  else if (lMatch) { unit = 'L'; qty = Number(lMatch[1]); }
  else if (gMatch) { unit = 'g'; qty = Number(gMatch[1]); }

  return { name: rawName, storage, category, unit, qty, days, expiryType };
}

// --- バーコードスキャン＆公開DB照会 ---
async function stopBarcodeCamera() {
  const camBox = document.getElementById('barcode-reader-box');
  const startBtn = document.getElementById('btn-start-barcode-cam');
  const stopBtn = document.getElementById('btn-stop-barcode-cam');

  if (state.ui.html5QrInstance && state.ui.isScanningCam) {
    try {
      await state.ui.html5QrInstance.stop();
      await state.ui.html5QrInstance.clear();
    } catch (_) {}
  }
  state.ui.isScanningCam = false;
  camBox.classList.add('hidden');
  startBtn.classList.remove('hidden');
  stopBtn.classList.add('hidden');
}

document.getElementById('btn-start-barcode-cam').addEventListener('click', async () => {
  if (typeof Html5Qrcode === 'undefined') {
    alert('バーコードスキャナーの読み込みに失敗しました。JANコード入力をご利用ください。');
    return;
  }
  const camBox = document.getElementById('barcode-reader-box');
  const startBtn = document.getElementById('btn-start-barcode-cam');
  const stopBtn = document.getElementById('btn-stop-barcode-cam');

  camBox.classList.remove('hidden');
  startBtn.classList.add('hidden');
  stopBtn.classList.remove('hidden');

  try {
    const html5Qr = new Html5Qrcode('barcode-reader');
    state.ui.html5QrInstance = html5Qr;
    state.ui.isScanningCam = true;

    await html5Qr.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: { width: 250, height: 130 } },
      async (decodedText) => {
        playScanBeep();
        await stopBarcodeCamera();
        document.getElementById('manual-jan-input').value = decodedText;
        lookupBarcodeProduct(decodedText);
      },
      () => {}
    );
  } catch (err) {
    await stopBarcodeCamera();
    alert('カメラを起動できませんでした（HTTPSまたはlocalhost環境で動作します）。\n「写真から読取」またはJANコード入力をご利用ください。');
  }
});

document.getElementById('btn-stop-barcode-cam').addEventListener('click', stopBarcodeCamera);

document.getElementById('barcode-image-input').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  try {
    if ('BarcodeDetector' in window) {
      const detector = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
      const bitmap = await createImageBitmap(file);
      const barcodes = await detector.detect(bitmap);
      if (barcodes.length > 0) {
        playScanBeep();
        const code = barcodes[0].rawValue;
        document.getElementById('manual-jan-input').value = code;
        lookupBarcodeProduct(code);
        return;
      }
    }
    if (typeof Html5Qrcode !== 'undefined') {
      const html5Qr = new Html5Qrcode('barcode-reader');
      const code = await html5Qr.scanFile(file, false);
      playScanBeep();
      document.getElementById('manual-jan-input').value = code;
      lookupBarcodeProduct(code);
    }
  } catch (err) {
    alert('画像からバーコードを検出できませんでした。JANコードを直接入力してください。');
  } finally {
    e.target.value = '';
  }
});

document.getElementById('btn-lookup-jan').addEventListener('click', () => {
  const code = document.getElementById('manual-jan-input').value.trim();
  if (!code) return;
  lookupBarcodeProduct(code);
});

async function lookupBarcodeProduct(janCode) {
  const statusEl = document.getElementById('barcode-lookup-status');
  const statusText = document.getElementById('barcode-lookup-status-text');
  const formEl = document.getElementById('barcode-result-form');

  statusEl.classList.remove('hidden');
  formEl.classList.add('hidden');
  statusText.textContent = `JANコード [${janCode}] を照会中...`;

  let productInfo = state.barcodeCache[janCode] || null;
  let sourceLabel = '学習履歴から取得';

  try {
    if (!productInfo) {
      try {
        const res = await fetch(`https://world.openfoodfacts.org/api/v0/product/${encodeURIComponent(janCode)}.json`);
        const json = await res.json();
        if (json.status === 1 && json.product) {
          const p = json.product;
          const rawName = p.product_name_ja || p.product_name || p.generic_name_ja || p.generic_name || '';
          const brand = p.brands ? `${p.brands} ` : '';
          if (rawName) {
            productInfo = inferFoodMetaLocally(`${brand}${rawName}`.trim(), p.categories || '', p.quantity || '');
            sourceLabel = '食品DB ＋ 自動判定';
          }
        }
      } catch (_) {}
    }

    if (!productInfo) {
      productInfo = {
        name: `バーコード商品 (${janCode})`,
        storage: '冷蔵',
        qty: 1,
        unit: '個',
        category: '飲料・その他',
        expiryType: 'best_before',
        days: 7
      };
      sourceLabel = '新規バーコード（商品名を入力）';
    }

    state.barcodeCache[janCode] = productInfo;
    saveAll();

    document.getElementById('bc-detected-code').textContent = `JAN: ${janCode}`;
    document.getElementById('bc-source-label').textContent = sourceLabel;
    document.getElementById('bc-name').value = productInfo.name;
    document.getElementById('bc-storage').value = productInfo.storage || '冷蔵';
    document.getElementById('bc-expiry-type').value = productInfo.expiryType || 'best_before';
    document.getElementById('bc-qty').value = productInfo.qty || 1;
    document.getElementById('bc-unit').value = productInfo.unit || '個';
    document.getElementById('bc-expiry').value = addDaysStr(productInfo.days || 7);

    formEl.classList.remove('hidden');
    const char = CHARACTERS[state.settings.character];
    speak(char.phrases.barcodeFound(productInfo.name));
  } finally {
    statusEl.classList.add('hidden');
  }
}

document.getElementById('barcode-result-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('bc-name').value.trim();
  const janCode = document.getElementById('manual-jan-input').value.trim();
  if (!name) return;

  const storage = document.getElementById('bc-storage').value;
  const expiryType = document.getElementById('bc-expiry-type').value;
  const qty = parseFloat(document.getElementById('bc-qty').value);
  const unit = document.getElementById('bc-unit').value;
  const expiry = document.getElementById('bc-expiry').value;

  if (janCode) {
    state.barcodeCache[janCode] = { name, storage, expiryType, qty, unit, days: Math.max(1, getDaysDiff(expiry)) };
  }

  addInventoryItem({ name, storage, expiryType, qty, unit, expiry, fav: false });
  const char = CHARACTERS[state.settings.character];
  speak(char.phrases.added(name));
  showToast(`バーコードから「${name}」を在庫に登録しました`);
  e.target.classList.add('hidden');
  document.getElementById('manual-jan-input').value = '';
  switchTab('inventory');
});

document.getElementById('btn-bc-to-shopping').addEventListener('click', () => {
  const name = document.getElementById('bc-name').value.trim();
  if (!name) return;
  state.shopping.unshift({
    id: uid(),
    name,
    qty: parseFloat(document.getElementById('bc-qty').value) || 1,
    unit: document.getElementById('bc-unit').value,
    storage: document.getElementById('bc-storage').value,
    reason: 'バーコードから追加'
  });
  saveAll();
  renderAll();
  document.getElementById('barcode-result-form').classList.add('hidden');
  showToast(`「${name}」を買い物リストに追加しました`);
});

// --- マスター検索から追加 ---
function addFromMaster(idx, target) {
  const filtered = getFilteredMasterFoods();
  const f = filtered[idx];
  if (!f) return;
  const char = CHARACTERS[state.settings.character];

  if (target === 'inv') {
    addInventoryItem({
      name: f.name, category: f.category, storage: f.storage,
      qty: f.qty, unit: f.unit, expiry: addDaysStr(f.days), expiryType: f.expiryType || 'best_before', fav: false
    }, false);
    speak(char.phrases.added(f.name));
    showToast(`「${f.name}」を在庫に追加しました`);
  } else {
    state.shopping.unshift({
      id: uid(), name: f.name, qty: f.qty, unit: f.unit, storage: f.storage, reason: 'マスター検索から追加'
    });
    saveAll();
    renderAll();
    showToast(`「${f.name}」を買い物リストに追加しました`);
  }
}

// --- ローカルOCRレシート解析 ---
document.getElementById('receipt-file-input').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (typeof Tesseract === 'undefined') {
    alert('ローカルOCRエンジンの読み込み中です。少し待ってからお試しください。');
    return;
  }

  const statusBox = document.getElementById('ocr-scan-status');
  const statusText = document.getElementById('ocr-scan-status-text');
  const progressBar = document.getElementById('ocr-progress-bar');
  const resultWrap = document.getElementById('ocr-extracted-wrapper');

  statusBox.classList.remove('hidden');
  resultWrap.classList.add('hidden');
  progressBar.style.width = '15%';
  statusText.textContent = '端末内OCRでレシート文字を解析中...';

  try {
    const res = await Tesseract.recognize(file, 'jpn', {
      logger: (m) => {
        if (m.status === 'recognizing text') {
          const pct = Math.max(20, Math.round(m.progress * 100));
          progressBar.style.width = `${pct}%`;
          statusText.textContent = `文字認識中... ${pct}%`;
        }
      }
    });

    const rawText = res.data.text || '';
    const lines = rawText.split(/\r?\n/).map(l => l.replace(/\s+/g, '')).filter(Boolean);
    const allMasters = getAllMasterFoods();
    const matchedItems = [];
    const seenNames = new Set();

    lines.forEach(line => {
      for (const food of allMasters) {
        const kws = food.keywords || [food.name];
        if (kws.some(k => line.includes(k)) && !seenNames.has(food.name)) {
          seenNames.add(food.name);
          matchedItems.push({
            name: food.name,
            qty: food.qty,
            unit: food.unit,
            storage: food.storage,
            expiry: addDaysStr(food.days),
            expiryType: food.expiryType || 'best_before',
            category: food.category
          });
        }
      }
    });

    if (matchedItems.length === 0) {
      matchedItems.push({
        name: '', qty: 1, unit: '個', storage: '冷蔵', expiry: addDaysStr(5), expiryType: 'best_before', category: '飲料・その他'
      });
      showToast('辞書と一致する食材が見つかりませんでした。手動で行を追加できます');
    } else {
      const char = CHARACTERS[state.settings.character];
      speak(char.phrases.scanned(matchedItems.length));
    }

    state.ui.extractedItems = matchedItems;
    renderExtractedItems();
    resultWrap.classList.remove('hidden');
  } catch (err) {
    alert('OCR解析エラー: ' + err.message);
  } finally {
    statusBox.classList.add('hidden');
    e.target.value = '';
  }
});

function renderExtractedItems() {
  const list = document.getElementById('ocr-extracted-list');
  list.innerHTML = state.ui.extractedItems.map((item, idx) => `
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-12 gap-2 items-center">
      <input type="text" placeholder="食材名" value="${item.name}" onchange="state.ui.extractedItems[${idx}].name=this.value" class="col-span-12 sm:col-span-4 px-2.5 py-2 rounded-lg border border-slate-300 text-sm font-bold bg-white" />
      <input type="number" step="0.01" value="${item.qty}" onchange="state.ui.extractedItems[${idx}].qty=Number(this.value)" class="col-span-3 sm:col-span-2 px-2 py-2 rounded-lg border border-slate-300 text-sm bg-white" />
      <input type="text" value="${item.unit}" onchange="state.ui.extractedItems[${idx}].unit=this.value" class="col-span-3 sm:col-span-1 px-2 py-2 rounded-lg border border-slate-300 text-sm bg-white" />
      <select onchange="state.ui.extractedItems[${idx}].storage=this.value" class="col-span-6 sm:col-span-2 px-2 py-2 rounded-lg border border-slate-300 text-sm bg-white">
        ${['冷蔵', '冷凍', '野菜室', '常温'].map(s => `<option value="${s}" ${item.storage === s ? 'selected' : ''}>${s}</option>`).join('')}
      </select>
      <input type="date" value="${item.expiry}" onchange="state.ui.extractedItems[${idx}].expiry=this.value" class="col-span-10 sm:col-span-2 px-2 py-2 rounded-lg border border-slate-300 text-sm bg-white" />
      <button onclick="state.ui.extractedItems.splice(${idx},1); renderExtractedItems();" class="col-span-2 sm:col-span-1 text-rose-500 hover:bg-rose-100 p-2 rounded-lg flex justify-center">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>
  `).join('');
  lucide.createIcons();
}

document.getElementById('btn-add-extracted-row').addEventListener('click', () => {
  state.ui.extractedItems.push({ name: '', qty: 1, unit: '個', storage: '冷蔵', expiry: addDaysStr(5), expiryType: 'best_before' });
  renderExtractedItems();
});

document.getElementById('btn-commit-extracted').addEventListener('click', () => {
  const items = state.ui.extractedItems.filter(i => i.name.trim());
  if (items.length === 0) {
    alert('食材名を1つ以上入力してください。');
    return;
  }
  items.forEach(i => addInventoryItem(i));
  state.ui.extractedItems = [];
  document.getElementById('ocr-extracted-wrapper').classList.add('hidden');
  const char = CHARACTERS[state.settings.character];
  speak(char.phrases.added(`${items.length}品の食材`));
  showToast(`${items.length}品の食材を一括登録しました！`);
  switchTab('inventory');
});

// --- 手動フォーム送信 ---
document.getElementById('reg-panel-manual').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('man-name').value.trim();
  if (!name) return;
  addInventoryItem({
    name,
    category: document.getElementById('man-category').value,
    storage: document.getElementById('man-storage').value,
    qty: parseFloat(document.getElementById('man-qty').value),
    unit: document.getElementById('man-unit').value,
    expiryType: document.getElementById('man-expiry-type').value,
    expiry: document.getElementById('man-expiry').value,
    fav: document.getElementById('man-fav').checked
  });
  const char = CHARACTERS[state.settings.character];
  speak(char.phrases.added(name));
  showToast(`「${name}」を在庫に登録しました`);
  e.target.reset();
  document.getElementById('man-expiry').value = addDaysStr(5);
  switchTab('inventory');
});

// --- 買い物リスト操作 ---
document.getElementById('shop-quick-add-btn').addEventListener('click', () => {
  const input = document.getElementById('shop-quick-name');
  const val = input.value.trim();
  if (!val) return;
  state.shopping.unshift({ id: uid(), name: val, qty: 1, unit: '個', storage: '冷蔵', reason: '手動追加' });
  input.value = '';
  saveAll();
  renderAll();
  showToast(`「${val}」を買い物リストに追加しました`);
});

function deleteShopping(id) {
  state.shopping = state.shopping.filter(s => s.id !== id);
  saveAll();
  renderAll();
}

function openMoveToInvModal(id) {
  const item = state.shopping.find(s => s.id === id);
  if (!item) return;
  document.getElementById('move-shop-id').value = item.id;
  document.getElementById('move-name').value = item.name;
  document.getElementById('move-qty').value = item.qty || 1;
  document.getElementById('move-unit').value = item.unit || '個';
  document.getElementById('move-storage').value = item.storage || '冷蔵';
  document.getElementById('move-expiry').value = addDaysStr(7);
  document.getElementById('move-to-inv-modal').classList.remove('hidden');
}

function closeMoveModal() {
  document.getElementById('move-to-inv-modal').classList.add('hidden');
}

document.getElementById('move-to-inv-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const shopId = document.getElementById('move-shop-id').value;
  const name = document.getElementById('move-name').value.trim();
  addInventoryItem({
    name,
    qty: parseFloat(document.getElementById('move-qty').value),
    unit: document.getElementById('move-unit').value,
    storage: document.getElementById('move-storage').value,
    expiry: document.getElementById('move-expiry').value
  });
  state.shopping = state.shopping.filter(s => s.id !== shopId);
  saveAll();
  renderAll();
  closeMoveModal();
  const char = CHARACTERS[state.settings.character];
  speak(char.phrases.added(name));
  showToast(`「${name}」を在庫へ移動しました`);
});

// --- ローカル在庫マッチング献立エンジン ---
function proposeLocalRecipe(mood) {
  const candidates = LOCAL_RECIPE_BOOK
    .map((r, idx) => ({ ...r, idx }))
    .filter(r => r.mood === mood);

  const scored = candidates.map(recipe => {
    let score = 0;
    const matchedFoods = [];

    state.inventory.forEach(inv => {
      const isMatch = recipe.keywords.some(kw => inv.name.includes(kw));
      if (isMatch) {
        const diff = getDaysDiff(inv.expiry);
        const urgencyBonus = diff <= 2 ? 15 : (diff <= 5 ? 8 : 3);
        const openedBonus = inv.opened ? 6 : 0;
        score += 10 + urgencyBonus + openedBonus;
        if (!matchedFoods.includes(inv.name)) matchedFoods.push(inv.name);
      }
    });

    if (recipe.idx === state.ui.lastRecipeIndex) score -= 5;
    return { ...recipe, score, matchedFoods };
  });

  scored.sort((a, b) => b.score - a.score);
  const chosen = scored[0] || candidates[0];
  state.ui.lastRecipeIndex = chosen.idx;

  const char = CHARACTERS[state.settings.character];
  const charComment = char.phrases.recipeProposed(chosen.title, chosen.matchedFoods);

  state.ui.lastGeneratedRecipe = {
    title: chosen.title,
    mood,
    usedIngredients: chosen.ingredientsText,
    steps: chosen.steps
  };

  const cardEl = document.getElementById('generated-recipe-card');
  const matchedBadge = chosen.matchedFoods.length > 0
    ? `<div class="text-xs text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded-lg inline-block font-bold">✨ 活用できる手持ち在庫: ${chosen.matchedFoods.join('、')}</div>`
    : `<div class="text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg inline-block">定番おすすめレシピ</div>`;

  cardEl.innerHTML = `
    <div class="flex items-start justify-between gap-2">
      <div>
        <span class="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-500 text-white">${mood}レシピ提案</span>
        <h3 class="font-black text-lg text-slate-900 mt-1">${chosen.title}</h3>
      </div>
      <button onclick="saveCurrentRecipe()" class="px-3.5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold shadow flex items-center gap-1 shrink-0">
        <i data-lucide="heart" class="w-3.5 h-3.5"></i>
        <span>保存</span>
      </button>
    </div>
    ${matchedBadge}
    <p class="text-xs font-bold text-emerald-900 bg-white/80 p-2.5 rounded-xl border border-amber-200">
      ${char.avatar} 「${charComment}」
    </p>
    <div class="text-xs text-slate-700"><strong>材料の目安:</strong> ${chosen.ingredientsText}</div>
    <div class="text-xs text-slate-800 whitespace-pre-line bg-white p-3.5 rounded-xl border border-amber-100 leading-relaxed">${chosen.steps}</div>
  `;
  cardEl.classList.remove('hidden');
  lucide.createIcons();
  speak(charComment);
}

document.querySelectorAll('.mood-btn').forEach(btn => {
  btn.addEventListener('click', () => proposeLocalRecipe(btn.dataset.mood));
});

function saveCurrentRecipe() {
  const r = state.ui.lastGeneratedRecipe;
  if (!r) return;
  const today = new Date().toLocaleDateString('ja-JP');
  state.recipes.unshift({
    id: uid(),
    title: r.title,
    mood: r.mood,
    usedIngredients: r.usedIngredients,
    steps: r.steps,
    savedAt: today
  });
  saveAll();
  renderSavedRecipes();
  const char = CHARACTERS[state.settings.character];
  speak(char.phrases.recipeSaved(r.title));
  showToast(`「${r.title}」をレシピブックに保存しました`);
}

function deleteSavedRecipe(id) {
  state.recipes = state.recipes.filter(r => r.id !== id);
  saveAll();
  renderSavedRecipes();
}

// --- バックアップ エクスポート / インポート ---
function exportBackupJson() {
  const backupData = {
    version: 3,
    exportedAt: new Date().toISOString(),
    inventory: state.inventory,
    shopping: state.shopping,
    recipes: state.recipes,
    barcodeCache: state.barcodeCache,
    customMaster: state.customMaster
  };
  const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `smart-fridge-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('バックアップファイルをダウンロードしました');
}

function importBackupJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.inventory)) throw new Error('無効なバックアップファイルです');
      state.inventory = data.inventory;
      state.shopping = Array.isArray(data.shopping) ? data.shopping : [];
      state.recipes = Array.isArray(data.recipes) ? data.recipes : [];
      if (data.barcodeCache) state.barcodeCache = data.barcodeCache;
      if (Array.isArray(data.customMaster)) state.customMaster = data.customMaster;
      saveAll();
      renderAll();
      closeSettingsModal();
      showToast('バックアップデータを復元しました！');
    } catch (err) {
      alert('読み込みエラー: ' + err.message);
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file);
}

function openSettingsModal() {
  document.getElementById('settings-modal').classList.remove('hidden');
  lucide.createIcons();
}

function closeSettingsModal() {
  document.getElementById('settings-modal').classList.add('hidden');
}

document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);

// --- 初回スポットライトチュートリアル（座標追従・iOS Safari完全対応） ---
const TUTORIAL_STEPS = [
  {
    targetId: 'storage-filters',
    title: '① APIキー不要！すぐに使える在庫管理',
    desc: '面倒なAPI設定は一切不要です。期限が近い順に自動整列し、「未開封」をタップすると開封済みになって期限も自動短縮されます。'
  },
  {
    targetId: 'char-select',
    title: '② お好みの案内キャラクターを選択',
    desc: '「長老」「博士」「商人」から選ぶと、画面のセリフ・音声読み上げ・献立提案の口調がリアルタイムに変化します。'
  },
  {
    targetId: 'btn-open-settings',
    title: '③ スマホとパソコンでデータ共有も可能',
    desc: 'データは端末に自動保存されます。スマホとPCでデータを移したいときは「データ管理」からいつでもバックアップ・復元できます！'
  }
];

function updateSpotlightPosition() {
  const overlay = document.getElementById('tutorial-overlay');
  const box = document.getElementById('tutorial-spotlight-box');
  if (!overlay || overlay.classList.contains('hidden') || !box) return;

  const step = TUTORIAL_STEPS[state.ui.tutorialStep];
  const target = step ? document.getElementById(step.targetId) : null;
  if (!target) return;

  const rect = target.getBoundingClientRect();
  const pad = 5;
  box.style.top = `${Math.max(4, rect.top - pad)}px`;
  box.style.left = `${Math.max(4, rect.left - pad)}px`;
  box.style.width = `${rect.width + pad * 2}px`;
  box.style.height = `${rect.height + pad * 2}px`;
}

function startTutorial() {
  closeSettingsModal();
  switchTab('inventory');
  state.ui.tutorialStep = 0;
  document.getElementById('tutorial-overlay').classList.remove('hidden');
  renderTutorialStep();
}

function renderTutorialStep() {
  const idx = state.ui.tutorialStep;
  const step = TUTORIAL_STEPS[idx];
  const target = document.getElementById(step.targetId);

  document.getElementById('tut-step-badge').textContent = `STEP ${idx + 1} / ${TUTORIAL_STEPS.length}`;
  document.getElementById('tut-title').textContent = step.title;
  document.getElementById('tut-desc').textContent = step.desc;
  document.getElementById('tut-prev-btn').style.visibility = idx === 0 ? 'hidden' : 'visible';
  document.getElementById('tut-next-btn').textContent = idx === TUTORIAL_STEPS.length - 1 ? '完了して始める' : '次へ進む';

  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    updateSpotlightPosition();
    setTimeout(updateSpotlightPosition, 250);
  }
}

function nextTutorialStep() {
  if (state.ui.tutorialStep < TUTORIAL_STEPS.length - 1) {
    state.ui.tutorialStep++;
    renderTutorialStep();
  } else {
    endTutorial();
  }
}

function prevTutorialStep() {
  if (state.ui.tutorialStep > 0) {
    state.ui.tutorialStep--;
    renderTutorialStep();
  }
}

function endTutorial() {
  document.getElementById('tutorial-overlay').classList.add('hidden');
  state.settings.tutorialDone = true;
  saveAll();
}

window.addEventListener('resize', updateSpotlightPosition);
window.addEventListener('scroll', updateSpotlightPosition, { passive: true });

// --- ナビゲーション（PC上部タブ＆スマホ下部ボトムバー連動） ---
function switchTab(tabName) {
  if (tabName !== 'register') {
    stopBarcodeCamera();
  }
  state.ui.activeTab = tabName;

  // PC上部タブ更新
  document.querySelectorAll('.nav-tab').forEach(btn => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('border-emerald-600', active);
    btn.classList.toggle('text-emerald-600', active);
    btn.classList.toggle('border-transparent', !active);
    btn.classList.toggle('text-slate-500', !active);
  });

  // スマホ下部ナビ更新
  document.querySelectorAll('.nav-tab-mobile').forEach(btn => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('text-emerald-600', active);
    btn.classList.toggle('text-slate-500', !active);
  });

  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-tab, .nav-tab-mobile').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('.reg-mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.reg;
    if (mode !== 'barcode') {
      stopBarcodeCamera();
    }
    document.querySelectorAll('.reg-mode-btn').forEach(b => {
      const isAct = b.dataset.reg === mode;
      b.classList.toggle('bg-emerald-600', isAct);
      b.classList.toggle('text-white', isAct);
      b.classList.toggle('shadow', isAct);
      b.classList.toggle('text-slate-600', !isAct);
    });
    ['master', 'barcode', 'ocr', 'manual'].forEach(m => {
      document.getElementById(`reg-panel-${m}`).classList.toggle('hidden', m !== mode);
    });
  });
});

document.querySelectorAll('.storage-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.ui.storageFilter = btn.dataset.storage;
    document.querySelectorAll('.storage-btn').forEach(b => {
      const isAct = b.dataset.storage === state.ui.storageFilter;
      b.className = isAct
        ? 'storage-btn active shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-white'
        : 'storage-btn shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200';
    });
    renderInventory();
  });
});

document.querySelectorAll('.mcat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.ui.masterCatFilter = btn.dataset.mcat;
    document.querySelectorAll('.mcat-btn').forEach(b => {
      const isAct = b.dataset.mcat === state.ui.masterCatFilter;
      b.className = isAct
        ? 'mcat-btn active shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white'
        : 'mcat-btn shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-600';
    });
    renderMasterFoods();
  });
});

document.getElementById('fav-filter-btn').addEventListener('click', (e) => {
  state.ui.favOnly = !state.ui.favOnly;
  e.currentTarget.classList.toggle('bg-amber-500', state.ui.favOnly);
  e.currentTarget.classList.toggle('text-white', state.ui.favOnly);
  renderInventory();
});

document.getElementById('useby-filter-btn').addEventListener('click', (e) => {
  state.ui.useByOnly = !state.ui.useByOnly;
  e.currentTarget.classList.toggle('bg-rose-600', state.ui.useByOnly);
  e.currentTarget.classList.toggle('text-white', state.ui.useByOnly);
  renderInventory();
});

document.getElementById('inv-search-input').addEventListener('input', (e) => {
  state.ui.invSearchQuery = e.target.value.trim();
  renderInventory();
});

document.getElementById('view-list-btn').addEventListener('click', () => {
  state.ui.viewMode = 'list';
  document.getElementById('view-list-btn').className = 'view-btn active flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-slate-800 shadow-sm';
  document.getElementById('view-grid-btn').className = 'view-btn flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800';
  renderInventory();
});

document.getElementById('view-grid-btn').addEventListener('click', () => {
  state.ui.viewMode = 'grid';
  document.getElementById('view-grid-btn').className = 'view-btn active flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-slate-800 shadow-sm';
  document.getElementById('view-list-btn').className = 'view-btn flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800';
  renderInventory();
});

document.getElementById('master-search-input').addEventListener('input', renderMasterFoods);

document.getElementById('char-select').addEventListener('change', (e) => {
  state.settings.character = e.target.value;
  saveAll();
  renderHeader();
  speak(CHARACTERS[state.settings.character].greet);
});

document.getElementById('tts-toggle-btn').addEventListener('click', () => {
  state.settings.ttsEnabled = !state.settings.ttsEnabled;
  saveAll();
  renderHeader();
  lucide.createIcons();
  showToast(state.settings.ttsEnabled ? '音声読み上げをONにしました' : '音声読み上げをOFFにしました');
});

// --- 初期化 ---
window.addEventListener('DOMContentLoaded', () => {
  loadAll();
  document.getElementById('man-expiry').value = addDaysStr(5);
  renderAll();

  const char = CHARACTERS[state.settings.character];
  document.getElementById('char-speech').textContent = char.greet;

  if (!state.settings.tutorialDone) {
    setTimeout(startTutorial, 400);
  }
});