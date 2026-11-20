import knowledgeBase from './knowledge_base.js';
import { search, formatContext } from './rag.js';

import { searchDebug, getQueryInfo } from './rag.js';

const errorLog = `
NAME: CURRENCY-DISPENSER
SEVERITY 01
M-STATUS 05
M-DATA 00 00 00
`;

console.log('\n=== QUERY INFO ===');
console.log(getQueryInfo(errorLog));

console.log('\n=== SEARCH DEBUG ===');
console.log(
  JSON.stringify(
    searchDebug(errorLog, 10),
    null,
    2
  )
);

console.log('\n=== CEK KNOWLEDGE BASE ===');

console.log('Jumlah data:', knowledgeBase.length);

console.log('\nEntry pertama:');
console.log(knowledgeBase[0]);

console.log('\n=== CARI M-STATUS 05 LANGSUNG ===');

const ditemukan = knowledgeBase.filter(item =>
  String(item.content || '')
    .toLowerCase()
    .includes('m-status 05')
);

console.log('Jumlah ditemukan:', ditemukan.length);

console.log(
  ditemukan.slice(0, 5).map(item => ({
    id: item.id,
    module: item.module,
    page: item.page,
    section: item.section
  }))
);

console.log('\n=== TEST RAG ===');

const query = `
NAME: CURRENCY-DISPENSER
SEVERITY 01
M-STATUS 05
M-DATA 00 00 00
`;

const results = search(query, 5);

console.log(results);

console.log('\n=== CONTEXT ===');

console.log(formatContext(results));