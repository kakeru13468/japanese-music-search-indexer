// 常用日文歌手的別名/羅馬拼音與中文翻譯對照表
const defaultArtistAliases = {
  'ずっと真夜中でいいのに': ['zutomayo', 'zuttomayo', 'zutto mayonaka de ii noni', '一直深夜該有多好', '暗黑系', 'zuzu'],
  'ずっと真夜中でいいのに。': ['zutomayo', 'zuttomayo', 'zutto mayonaka de ii noni', '一直深夜該有多好', '暗黑系', 'zuzu'],
  '米津玄師': ['kenshi yonezu', 'yonezu kenshi', 'hachi', '八爺', 'hachi_08'],
  'ヨルシカ': ['yorushika', 'yorusika', '夜鹿'],
  'yoasobi': ['yoasobi', 'ayase', 'ikura', '夜遊', '夜游'],
  'tuyu': ['tuyu', 'ツユ', '雨宮天'],
  'ツユ': ['tuyu', 'tuyu', '雨宮天'],
  '美波': ['minami', 'minami美波'],
  'minami': ['minami', '美波'],
  'official髭男dism': ['official hige dandism', 'higedan', '鬍子男', 'hige dandism'],
  'ado': ['ado', '阿朵', '狂言'],
  'eve': ['eve', '歌い手'],
  'radwimps': ['radwimps', '野田洋次郎', '拉德溫普斯'],
  'king gnu': ['king gnu', '王者之牛'],
  'lisa': ['lisa', '織部里沙'],
  'aimyon': ['aimyon', '愛繆', 'あいみょん'],
  'あいみょん': ['aimyon', '愛繆']
};

// 簡單的常見簡繁體轉換對照表（搜尋輔助用）
const charMap = {
  '該': '该',
  '優': '优', '麗': '丽', '靈': '灵',
  '樂': '乐', '歌': '歌', '愛': '爱', '視': '视', '聽': '听', '體': '体', '國': '国', '時': '时',
  '葉': '叶', '萬': '万', '雙': '双', '晝': '昼', '夜': '夜', '熱': '热', '聲': '声', '腦': '脑',
  '傷': '伤', '歡': '欢', '邊': '边', '轉': '转', '輕': '轻', '響': '响', '類': '类', '終': '终',
  '風': '风', '飛': '飞', '寫': '写', '讓': '让', '對': '对', '進': '进', '階': '阶', '尋': '寻',
  '漢': '汉', '字': '字', '譯': '译', '僅': '仅', '會': '会', '員': '员', '審': '审', '核': '核',
  '與': '与', '條': '条', '來': '来', '個': '个', '這': '这', '為': '为', '樣': '样', '說': '说',
  '話': '话', '語': '语', '動': '动', '過': '过', '後': '后', '開': '开', '頭': '头', '單': '单',
  '獨': '独', '發': '发', '現': '现', '電': '电', '郵': '邮', '件': '件', '信': '信', '箱': '箱',
  '認': '认', '證': '证', '狀': '状', '態': '态', '管': '管', '理': '理', '操': '操', '作': '作',
  '註': '注', '銷': '销', '用': '用', '戶': '户', '審': '审', '退': '退', '回': '回', '原': '原',
  '因': '因', '說': '说', '明': '明', '類': '类', '型': '型', '選': '选', '填': '填', '將': '将',
  '隨': '随', '通': '通', '知': '知', '信': '信', '寄': '寄', '出': '出', '請': '请', '輸': '输',
  '入': '入', '欲': '欲', '如': '如', '第': '第', '句': '句', '平': '平', '假': '假', '名': '名',
  '有': '有', '誤': '误', '缺': '缺', '少': '少', '時': '时', '間': '间', '同': '同', '步': '步',
  '等': '等', '取': '取', '消': '关', '閉': '闭', '儲': '储', '存': '存', '所': '所',
  '修': '修', '改': '改', '確': '确', '定': '定', '要': '要', '永': '永', '久': '久', '此': '此',
  '歌': '歌', '曲': '曲', '嗎': '吗', '這': '这', '將': '将', '無': '无', '法': '法', '復': '复',
  '原': '原', '是': '是', '否': '否', '已': '已', '存': '存', '在': '在', '全': '全', '站': '站',
  '新': '新', '增': '增', '草': '草', '稿': '稿', '特': '特', '定': '定', '資': '资', '料': '料',
  '創': '创', '作': '作', '者': '者', '本': '本', '人': '人', '或': '或', '加': '加', '密': '密',
  '後': '后', '的': '的', '分': '分', '享': '享', '連': '连', '結': '结', '不': '不', '在': '在',
  '此': '此', '限': '限', '制': '制', '附': '附', '帶': '带', '獲': '获', '用': '用', '戶': '户',
  '列': '列', '表': '表', '失': '失', '敗': '败', '刪': '删', '除': '除', '申': '申', '請': '请',
  '投': '投', '稿': '稿', '版': '版', '權': '权', '中': '中', '繼': '继', '待': '待', '審': '审',
  '核': '核', '歷': '历', '程': '程', '複': '复', '製': '制', '寫': '写', '同': '同', '步': '步',
  '影': '影', '片': '片', '同': '同', '步': '步', '字': '字', '幕': '幕', '解': '解', '析': '析',
  '發': '发', '布': '布', '順': '顺', '利': '利', '秒': '秒', '針': '针', '咬': '咬', '碎': '碎'
};

// 建立簡體 -> 繁體對照表
const tMap = {};
for (const [t, s] of Object.entries(charMap)) {
  tMap[s] = t;
}

// 轉為簡體中文
function toSimplified(str) {
  if (!str) return '';
  return str.split('').map(c => charMap[c] || c).join('');
}

// 轉為繁體中文
function toTraditional(str) {
  if (!str) return '';
  return str.split('').map(c => tMap[c] || c).join('');
}

/**
 * 根據歌名與歌手生成搜尋關鍵字陣列
 * @param {string} title 歌名
 * @param {string} artist 歌手
 * @param {Object} [options] 配置選項
 * @param {Object} [options.customAliases] 自訂歌手別名對照表
 * @param {boolean} [options.asString=false] 是否回傳以空白分隔的字串，預設為 false (回傳陣列)
 * @returns {Array|string} 關鍵字陣列或空格分隔的關鍵字字串
 */
function generateSearchKeywords(title, artist, options = {}) {
  const asString = options.asString || false;
  const customAliases = options.customAliases || {};
  const mergedAliases = { ...defaultArtistAliases, ...customAliases };
  
  const keywords = new Set();

  // 1. 處理歌名 (Title)
  if (title) {
    const cleanTitle = title.toLowerCase().trim();
    keywords.add(cleanTitle);
    keywords.add(toSimplified(cleanTitle));
    keywords.add(toTraditional(cleanTitle));
    keywords.add(cleanTitle.replace(/\s+/g, ''));
  }

  // 2. 處理歌手 (Artist)
  if (artist) {
    const cleanArtist = artist.toLowerCase().trim();
    keywords.add(cleanArtist);
    keywords.add(toSimplified(cleanArtist));
    keywords.add(toTraditional(cleanArtist));
    keywords.add(cleanArtist.replace(/\s+/g, ''));

    // 2.1 檢查歌手別名
    for (const [key, aliases] of Object.entries(mergedAliases)) {
      const lowerKey = key.toLowerCase();
      if (cleanArtist.includes(lowerKey) || lowerKey.includes(cleanArtist)) {
        aliases.forEach(alias => {
          const cleanAlias = alias.toLowerCase().trim();
          keywords.add(cleanAlias);
          keywords.add(cleanAlias.replace(/\s+/g, ''));
        });
      }
    }
  }

  // 過濾空字串
  const resultList = Array.from(keywords)
    .map(k => k.trim())
    .filter(k => k.length > 0);

  return asString ? resultList.join(' ') : resultList;
}

module.exports = {
  generateSearchKeywords,
  toSimplified,
  toTraditional,
  defaultArtistAliases
};
