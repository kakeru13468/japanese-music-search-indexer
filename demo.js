const { generateSearchKeywords, toSimplified, toTraditional } = require('./src/index');

console.log('=== japanese-music-search-indexer Demo ===');
console.log('');

// Test Case 1: Standard built-in artist & song
console.log('Test Case 1: Built-in Artist & Song');
console.log('Song: 雲と幽霊, Artist: ヨルシカ');
const keywords1 = generateSearchKeywords('雲と幽靈', 'ヨルシカ');
console.log('Result (Array):');
console.log(keywords1);
console.log('');

// Test Case 2: Standard built-in artist with options.asString = true
console.log('Test Case 2: Output as space-separated String');
console.log('Song: 秒針を噛む, Artist: ずっと真夜中でいいのに。');
const keywords2 = generateSearchKeywords('秒針を網む', 'ずっと真夜中でいいのに。', { asString: true });
console.log('Result (String):');
console.log(keywords2);
console.log('');

// Test Case 3: Custom Artist Aliases
console.log('Test Case 3: Custom Artist Aliases');
console.log('Song: 跑馬燈, Artist: PEOPLE 1');
const keywords3 = generateSearchKeywords('跑馬燈', 'PEOPLE 1', {
  customAliases: {
    'PEOPLE 1': ['people1', 'p1', 'ピープルワン']
  }
});
console.log('Result (Array with custom aliases):');
console.log(keywords3);
console.log('');

// Test Case 4: Chinese Simplified / Traditional conversion utilities
console.log('Test Case 4: Conversion utilities');
const original = '一直深夜該有多好';
const simplified = toSimplified(original);
const traditional = toTraditional(simplified);
console.log(`Original:    ${original}`);
console.log(`Simplified:  ${simplified}`);
console.log(`Traditional: ${traditional}`);
console.log('');
console.log('=== End of Demo ===');
