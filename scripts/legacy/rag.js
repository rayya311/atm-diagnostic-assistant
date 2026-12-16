import { knowledgeBase } from './knowledge_base.js';


/* =========================================================
   NORMALIZATION
========================================================= */

function normalize(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/\r/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}


function normalizeModuleName(text = '') {
  return normalize(text)
    .replace(/[-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}


function tokenize(text = '') {
  return normalize(text)
    .replace(/[^a-z0-9.-]+/g, ' ')
    .split(' ')
    .filter(Boolean);
}


function extractKeywords(text = '') {

  const stopwords = new Set([
    'the',
    'and',
    'or',
    'is',
    'of',
    'to',
    'in',
    'a',
    'an',
    'for',
    'with',
    'from',
    'on',
    'by',

    'yang',
    'dan',
    'atau',
    'di',
    'ke',
    'dari',
    'pada',
    'untuk',
    'dengan',
    'ini',
    'itu',
    'ada',
    'karena',
    'dalam',
    'sebuah',
    'adalah'
  ]);

  return tokenize(text).filter(word => {
    return (
      word.length > 1 &&
      !stopwords.has(word)
    );
  });
}


/* =========================================================
   EXTRACT INFORMATION FROM ERROR LOG
========================================================= */


/**
 * Mengambil nilai M-STATUS dari error log.
 *
 * Contoh:
 *
 * M-STATUS 05
 * M-STATUS: 05
 * M STATUS 05
 *
 * Return:
 * "05"
 */
function extractMStatus(query = '') {

  const text = String(query);

  const match = text.match(
    /\bm[-\s]?status\s*[:=]?\s*(\d{1,3})\b/i
  );

  return match
    ? match[1]
    : null;
}


/**
 * Mengambil NAME dari error log.
 *
 * Contoh:
 *
 * NAME: CURRENCY-DISPENSER
 *
 * menjadi:
 *
 * currency dispenser
 */
function extractModuleFromQuery(query = '') {

  const text = String(query);

  const match = text.match(
    /\bNAME\s*:\s*([^\r\n]+)/i
  );

  if (!match) {
    return null;
  }

  return normalizeModuleName(
    match[1]
  );
}


/* =========================================================
   SECTION DETECTION
========================================================= */


/**
 * Menentukan apakah knowledge base merupakan
 * bagian M-STATUS.
 *
 * Penting:
 * M-DATA yang mempunyai tulisan
 * "FOR M-STATUS 29"
 * tidak dianggap sebagai M-STATUS.
 */
function isMStatusSection(item) {

  const section = normalize(
    item.section
  );

  return (
    section === 'm-status' ||
    section === 'm status'
  );
}


/**
 * Menentukan apakah knowledge base merupakan
 * bagian M-DATA.
 */
function isMDataSection(item) {

  const section = normalize(
    item.section
  );

  return (
    section.includes('m-data') ||
    section.includes('m data')
  );
}


/* =========================================================
   M-STATUS MATCHING
========================================================= */


/**
 * Memastikan kode yang dicari benar-benar merupakan
 * kode M-STATUS pada knowledge base.
 *
 * Contoh DB-011:
 *
 * M-STATUS
 * 00 No error.
 * 01 ...
 * 02 ...
 * 03 ...
 * 04 ...
 * 05 Sensor failure or currency jam in main transport.
 *
 * hasMStatus(DB-011, "05") = true
 */
function hasMStatus(item, status) {

  if (!status) {
    return false;
  }

  /*
   * Hanya section M-STATUS yang boleh
   * dianggap sebagai sumber M-STATUS.
   */
  if (!isMStatusSection(item)) {
    return false;
  }

  const content = String(
    item.content || ''
  );

  const escapedStatus =
    String(status).replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&'
    );

  /*
   * Cari baris yang dimulai dengan nomor status.
   *
   * Contoh valid:
   *
   * 05 Sensor failure...
   * 05. Sensor failure...
   * 05 - Sensor failure...
   */
  const pattern = new RegExp(
    `(^|\\n)\\s*0*${escapedStatus}\\s*(?:[.)-])?\\s+\\S`,
    'im'
  );

  return pattern.test(
    content
  );
}


/**
 * Mengambil deskripsi dari M-STATUS tertentu.
 *
 * Contoh:
 *
 * status = 05
 *
 * menghasilkan:
 *
 * Sensor failure or currency jam in main transport.
 */
function extractMStatusDescription(
  item,
  status
) {

  if (!status) {
    return null;
  }

  if (!isMStatusSection(item)) {
    return null;
  }

  const content = String(
    item.content || ''
  );

  const escapedStatus =
    String(status).replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&'
    );

  const lines = content.split(
    /\r?\n/
  );

  for (const line of lines) {

    const pattern = new RegExp(
      `^\\s*0*${escapedStatus}\\s*(?:[.)-])?\\s+(.+)$`,
      'i'
    );

    const match =
      line.match(pattern);

    if (match) {

      return match[1]
        .trim();
    }
  }

  return null;
}


/* =========================================================
   MODULE MATCHING
========================================================= */


/**
 * Membandingkan module dari error log
 * dengan module knowledge base.
 *
 * Contoh:
 *
 * currency-dispenser
 * CURRENCY DISPENSER
 *
 * dianggap sama.
 */
function moduleMatches(
  queryModule,
  itemModule
) {

  if (!queryModule) {
    return false;
  }

  if (!itemModule) {
    return false;
  }

  const qModule =
    normalizeModuleName(
      queryModule
    );

  const iModule =
    normalizeModuleName(
      itemModule
    );

  if (!qModule || !iModule) {
    return false;
  }

  /*
   * Exact match.
   */
  if (qModule === iModule) {
    return true;
  }

  /*
   * Partial match hanya digunakan jika
   * salah satunya merupakan bagian dari
   * yang lain.
   */
  return (
    iModule.includes(qModule) ||
    qModule.includes(iModule)
  );
}


/* =========================================================
   TECHNICAL PHRASES
========================================================= */

const technicalPhrases = [

  'currency dispenser',

  'cash dispenser',

  'coin dispenser',

  'card reader',

  'cardholder',

  'printer',

  'passbook printer',

  'journal printer',

  'statement printer',

  'communication',

  'communications',

  'sensor',

  'jam',

  'motor',

  'cassette',

  'transport',

  'shutter',

  'purge bin',

  'presenter',

  'pick failure',

  'timing disk',

  'firmware'
];


/* =========================================================
   SCORE CALCULATION
========================================================= */

function calculateScore(
  query,
  item
) {

  const q =
    normalize(query);

  const content =
    normalize(
      item.content
    );

  const module =
    normalizeModuleName(
      item.module
    );

  const section =
    normalize(
      item.section
    );

  const source =
    normalize(
      item.source
    );

  const mStatus =
    extractMStatus(
      query
    );

  const queryModule =
    extractModuleFromQuery(
      query
    );

  const keywords =
    extractKeywords(
      query
    );

  let score = 0;


  /* -------------------------------------------------------
     1. EXACT M-STATUS + MODULE
  ------------------------------------------------------- */

  const exactStatus =
    mStatus &&
    hasMStatus(
      item,
      mStatus
    );

  const exactModule =
    queryModule &&
    moduleMatches(
      queryModule,
      module
    );


  /*
   * Ini adalah kondisi paling penting.
   *
   * Contoh:
   *
   * NAME = CURRENCY DISPENSER
   * M-STATUS = 05
   *
   * DB-011:
   * CURRENCY DISPENSER
   * M-STATUS
   * 05 ...
   *
   * mendapat score terbesar.
   */
  if (
    exactStatus &&
    exactModule
  ) {

    score += 10000;
  }


  /* -------------------------------------------------------
     2. EXACT M-STATUS
  ------------------------------------------------------- */

  if (exactStatus) {

    score += 1000;
  }


  /* -------------------------------------------------------
     3. EXACT MODULE
  ------------------------------------------------------- */

  if (exactModule) {

    score += 500;
  }


  /* -------------------------------------------------------
     4. M-DATA
  ------------------------------------------------------- */

  /*
   * M-DATA hanya menjadi informasi pendukung.
   *
   * Tidak boleh mengalahkan exact
   * M-STATUS + module.
   */
  if (
    mStatus &&
    isMDataSection(item)
  ) {

    score += 20;
  }


  /* -------------------------------------------------------
     5. SECTION WORD MATCH
  ------------------------------------------------------- */

  const sectionWords =
    extractKeywords(
      section
    );

  for (
    const word of sectionWords
  ) {

    if (
      q.includes(word)
    ) {

      score += 5;
    }
  }


  /* -------------------------------------------------------
     6. MODULE WORD MATCH
  ------------------------------------------------------- */

  const moduleWords =
    extractKeywords(
      module
    );

  for (
    const word of moduleWords
  ) {

    if (
      q.includes(word)
    ) {

      score += 10;
    }
  }


  /* -------------------------------------------------------
     7. CONTENT KEYWORD MATCH
  ------------------------------------------------------- */

  for (
    const keyword of keywords
  ) {

    if (
      content.includes(keyword)
    ) {

      score += 1;
    }
  }


  /* -------------------------------------------------------
     8. TECHNICAL PHRASE MATCH
  ------------------------------------------------------- */

  for (
    const phrase of technicalPhrases
  ) {

    if (
      q.includes(phrase) &&
      content.includes(phrase)
    ) {

      score += 5;
    }
  }


  /* -------------------------------------------------------
     9. SOURCE
  ------------------------------------------------------- */

  if (
    source.includes(
      'diag book'
    )
  ) {

    score += 1;
  }


  return score;
}


/* =========================================================
   SEARCH
========================================================= */

export function search(
  query,
  topK = 5
) {

  if (
    !query ||
    !String(query).trim()
  ) {

    return [];
  }

  const mStatus =
    extractMStatus(
      query
    );

  const queryModule =
    extractModuleFromQuery(
      query
    );


  /*
   * Buat hasil dengan informasi
   * exact match.
   */
  const results =
    knowledgeBase
      .map(item => {

        const exactStatus =
          mStatus &&
          hasMStatus(
            item,
            mStatus
          );

        const exactModule =
          queryModule &&
          moduleMatches(
            queryModule,
            item.module
          );

        const exactStatusAndModule =
          exactStatus &&
          exactModule;

        return {

          ...item,

          score:
            calculateScore(
              query,
              item
            ),

          exactStatus:
            Boolean(
              exactStatus
            ),

          exactModule:
            Boolean(
              exactModule
            ),

          exactStatusAndModule:
            Boolean(
              exactStatusAndModule
            )
        };
      });


  /* =======================================================
     FILTER
  ======================================================= */

  let filteredResults;


  /*
   * Jika ERROR LOG mempunyai:
   *
   * NAME + M-STATUS
   *
   * maka hanya prioritaskan module yang cocok.
   */
  if (
    mStatus &&
    queryModule
  ) {

    filteredResults =
      results.filter(item => {

        return (
          item.exactStatusAndModule
        );
      });


    /*
     * Jika tidak ada exact
     * M-STATUS + MODULE,
     * jangan langsung memberikan hasil
     * dari module lain.
     *
     * Cari module yang cocok sebagai
     * fallback.
     */
    if (
      filteredResults.length === 0
    ) {

      filteredResults =
        results.filter(item => {

          return (
            item.exactModule
          );
        });
    }
  }


  /*
   * Jika hanya ada M-STATUS.
   */
  else if (mStatus) {

    filteredResults =
      results.filter(item => {

        return (
          item.exactStatus
        );
      });
  }


  /*
   * Jika hanya ada module.
   */
  else if (queryModule) {

    filteredResults =
      results.filter(item => {

        return (
          item.exactModule
        );
      });
  }


  /*
   * Jika tidak ada informasi
   * khusus, gunakan score biasa.
   */
  else {

    filteredResults =
      results.filter(item => {

        return (
          item.score > 0
        );
      });
  }


  /* =======================================================
     SORT
  ======================================================= */

  filteredResults.sort(
    (a, b) => {

      /*
       * PRIORITAS 1
       *
       * M-STATUS + MODULE
       */
      if (
        a.exactStatusAndModule &&
        !b.exactStatusAndModule
      ) {

        return -1;
      }

      if (
        !a.exactStatusAndModule &&
        b.exactStatusAndModule
      ) {

        return 1;
      }


      /*
       * PRIORITAS 2
       *
       * MODULE
       */
      if (
        a.exactModule &&
        !b.exactModule
      ) {

        return -1;
      }

      if (
        !a.exactModule &&
        b.exactModule
      ) {

        return 1;
      }


      /*
       * PRIORITAS 3
       *
       * M-STATUS
       */
      if (
        a.exactStatus &&
        !b.exactStatus
      ) {

        return -1;
      }

      if (
        !a.exactStatus &&
        b.exactStatus
      ) {

        return 1;
      }


      /*
       * PRIORITAS 4
       *
       * Score
       */
      return (
        b.score -
        a.score
      );
    }
  );


  /* =======================================================
     RETURN TOP K
  ======================================================= */

  return filteredResults.slice(
    0,
    topK
  );
}


/* =========================================================
   FORMAT CONTEXT
========================================================= */

export function formatContext(
  results = []
) {

  if (
    !results.length
  ) {

    return `
Tidak ada informasi yang relevan ditemukan
pada knowledge base.
`.trim();
  }


  return results
    .map(
      (item, index) => {

        let type =
          'OTHER';


        if (
          isMStatusSection(
            item
          )
        ) {

          type =
            'M-STATUS';
        }

        else if (
          isMDataSection(
            item
          )
        ) {

          type =
            'M-DATA';
        }


        return `
[SOURCE ${index + 1}]
ID: ${item.id}
TYPE: ${type}
MODULE: ${item.module}
PAGE: ${item.page}
SECTION: ${item.section}
RELEVANCE SCORE: ${item.score}

CONTENT:
${item.content}
`.trim();
      }
    )
    .join(
      '\n\n-----------------------------\n\n'
    );
}


/* =========================================================
   SEARCH DEBUG
========================================================= */

export function searchDebug(
  query,
  topK = 10
) {

  const results =
    search(
      query,
      topK
    );

  const mStatus =
    extractMStatus(
      query
    );

  const queryModule =
    extractModuleFromQuery(
      query
    );


  return results.map(
    item => ({

      id:
        item.id,

      module:
        item.module,

      page:
        item.page,

      section:
        item.section,

      score:
        item.score,

      type:
        isMStatusSection(
          item
        )
          ? 'M-STATUS'
          : isMDataSection(
              item
            )
            ? 'M-DATA'
            : 'OTHER',

      exactMStatus:
        mStatus
          ? hasMStatus(
              item,
              mStatus
            )
          : false,

      moduleMatch:
        queryModule
          ? moduleMatches(
              queryModule,
              item.module
            )
          : false,

      exactStatusAndModule:
        Boolean(
          mStatus &&
          queryModule &&
          hasMStatus(
            item,
            mStatus
          ) &&
          moduleMatches(
            queryModule,
            item.module
          )
        ),

      statusDescription:
        mStatus
          ? extractMStatusDescription(
              item,
              mStatus
            )
          : null
    })
  );
}


/* =========================================================
   QUERY INFORMATION
========================================================= */

export function getQueryInfo(
  query
) {

  return {

    mStatus:
      extractMStatus(
        query
      ),

    module:
      extractModuleFromQuery(
        query
      ),

    keywords:
      extractKeywords(
        query
      )
  };
}