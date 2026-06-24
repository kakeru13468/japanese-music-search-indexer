# japanese-music-search-indexer

一個專門為日文音樂搜尋優化所設計的輕量級 JavaScript 工具庫。它可以自動將日文歌名、日文歌手名稱，進行簡繁體對照轉換、去除空格拼寫，並比對內建與自訂的歌手羅馬拼音別名對照表，自動生成完整的搜尋關鍵字索引陣列或字串。

## 功能特性

- 歌手別名對照：內建常用日文歌手別名資料庫（例如 ずっと真夜中でいいのに。、ヨルシカ、米津玄師等），自動擴增其羅馬拼音別名（如 zutomayo, yorushika, hachi 等）。
- 中文簡繁轉換：自動將漢字轉換為簡體中文與繁體中文，優化兩岸使用者的搜尋體驗。
- 去除空格拼寫：針對輸入含空格的歌名或歌手，自動生成合併空格後的拼寫（如 Official髭男dism -> officialhigedandism）。
- 彈性別名擴充：支援在使用時動態傳入 customAliases，自訂您的歌手與別名映射表。
- 無依賴庫：純 JavaScript 實作，無任何額外依賴套件。

## 安裝

```bash
npm install japanese-music-search-indexer
```

## 快速開始與使用範例

以下為基本使用範例。

```javascript
const { generateSearchKeywords } = require('japanese-music-search-indexer');

// 範例一：生成預設日文歌手的關鍵字陣列
const keywords = generateSearchKeywords('雲と幽霊', 'ヨルシカ');
console.log(keywords);
/*
輸出結果範例：
[
  '雲と幽霊',
  '云と幽灵',
  '雲と幽靈',
  '雲と幽霊',
  'ヨルシカ',
  '夜鹿',
  'yorushika',
  'yorusika'
]
*/

// 範例二：直接生成以空格分隔的字串，方便直接存入 SQL 資料庫的搜尋欄位中
const keywordString = generateSearchKeywords('秒針を噛む', 'ずっと真夜中でいいのに。', { asString: true });
console.log(keywordString);
// 輸出："秒針を噛む 秒針を噛む 秒針を噛む ずっと真夜中でいいのに。 ずっと真夜中でいいのに。 zutomayo zuttomayo zuttomayondeiioni 一直深夜該有多好 暗黑系 zuzu"

// 範例三：傳入自訂的歌手別名
const customKeywords = generateSearchKeywords('跑馬燈', 'PEOPLE 1', {
  customAliases: {
    'PEOPLE 1': ['people1', 'p1', 'ピープルワン']
  }
});
console.log(customKeywords);
// 輸出：['跑馬燈', '跑马灯', '跑馬燈', 'people 1', 'people1', 'p1', 'ピープルワン']
```

## API 說明

### generateSearchKeywords(title, artist, options)

主函數，生成搜尋關鍵字。

#### 參數

- `title` (string): 歌名。
- `artist` (string): 歌手名稱。
- `options` (Object): 選項配置。
  - `options.asString` (boolean): 是否將產出轉為以空格分隔的單一字串。預設為 `false`（回傳陣列）。
  - `options.customAliases` (Object): 自訂歌手別名對照表，格式為 `{ '歌手名': ['別名1', '別名2'] }`。

#### 回傳值

- 預設回傳包含所有關鍵字的 `Array<string>`。若 `options.asString` 為 `true`，則回傳 `string`。

### toSimplified(str)

中文簡體化工具函數。

- 參數：`str` (string)
- 回傳：`string`（簡體中文）

### toTraditional(str)

中文繁體化工具函數。

- 參數：`str` (string)
- 回傳：`string`（繁體中文）

## 授權

MIT License
# japanese-music-search-indexer
