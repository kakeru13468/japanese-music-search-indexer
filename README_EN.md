# japanese-music-search-indexer

A lightweight JavaScript utility library designed for optimizing Japanese music search. It automatically converts Japanese song titles and artist names, handles Simplified/Traditional Chinese translation, strips spaces to generate compacted spellings, and matches against built-in or custom Romaji and translation alias mappings.

## Features

- Artist Alias Mapping: Built-in mappings for popular Japanese artists (e.g., ZUTOMAYO, Yorushika, Kenshi Yonezu, etc.) to automatically include their Romaji, English translation, or alternative spellings (e.g. zutomayo, yorushika, hachi).
- Chinese Simplified/Traditional Translation: Bidirectional Chinese conversion to optimize search coverage for users from different regions.
- Space Stripping: Generates consolidated spacing alternatives for search terms containing spaces (e.g., "Official HIGE DANDISM" -> "officialhigedandism").
- Flexible Alias Extension: Add your own artist and alias mappings dynamically via `customAliases` options.
- Dependency-Free: Pure JavaScript implementation with zero external runtime dependencies.

## Installation

```bash
npm install japanese-music-search-indexer
```

## Quick Start and Examples

Here is a basic example showing how to use the library.

```javascript
const { generateSearchKeywords } = require('japanese-music-search-indexer');

// Example 1: Generate search keyword array for a built-in artist
const keywords = generateSearchKeywords('雲と幽霊', 'ヨルシカ');
console.log(keywords);
/*
Example output:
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

// Example 2: Generate a space-separated string for databases (like SQL text fields)
const keywordString = generateSearchKeywords('秒針を噛む', 'ずっと真夜中でいいのに。', { asString: true });
console.log(keywordString);
// Output: "秒針を噛む 秒針を噛む 秒針を噛む ずっと真夜中でいいのに。 ずっと真夜中でいいのに。 zutomayo zuttomayo zuttomayondeiioni 一直深夜該有多好 暗黑系 zuzu"

// Example 3: Provide custom artist aliases
const customKeywords = generateSearchKeywords('跑馬燈', 'PEOPLE 1', {
  customAliases: {
    'PEOPLE 1': ['people1', 'p1', 'ピープルワン']
  }
});
console.log(customKeywords);
// Output: ['跑馬燈', '跑马灯', '跑馬燈', 'people 1', 'people1', 'p1', 'ピープルワン']
```

## API Reference

### generateSearchKeywords(title, artist, options)

Main function to generate search keywords.

#### Parameters

- `title` (string): Song title.
- `artist` (string): Artist name.
- `options` (Object): Configuration options.
  - `options.asString` (boolean): If `true`, returns a single space-separated string. Defaults to `false` (returns array).
  - `options.customAliases` (Object): Dictionary of custom artist aliases. Format: `{ 'ArtistName': ['Alias1', 'Alias2'] }`.

#### Return Value

- Returns an `Array<string>` by default. If `options.asString` is `true`, returns a `string`.

### toSimplified(str)

Chinese Simplified conversion utility.

- Parameter: `str` (string)
- Returns: `string` (Simplified Chinese)

### toTraditional(str)

Chinese Traditional conversion utility.

- Parameter: `str` (string)
- Returns: `string` (Traditional Chinese)

## License

MIT License
