// Pure deterministic JavaScript engines for the interactive Playground demonstrations.

/**
 * Normalize and split a raw search string into lowercase alphanumeric tokens.
 */
export function tokenizeSearchText(text) {
  return String(text || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

/**
 * Build a HashMap-based inverted index (Map<string, Set<number>>) from product records.
 * Each unique term maps to a Set of product IDs containing that term in name, category, or keywords.
 */
export function buildInvertedIndex(products) {
  const indexMap = new Map();
  let totalPostings = 0;

  for (const product of products) {
    const terms = new Set([
      ...tokenizeSearchText(product.name),
      ...tokenizeSearchText(product.category),
      ...(product.keywords || []).flatMap((kw) => tokenizeSearchText(kw)),
    ]);

    for (const term of terms) {
      let bucket = indexMap.get(term);
      if (!bucket) {
        bucket = new Set();
        indexMap.set(term, bucket);
      }
      if (!bucket.has(product.id)) {
        bucket.add(product.id);
        totalPostings += 1;
      }
    }
  }

  return {
    indexMap,
    totalProducts: products.length,
    vocabularySize: indexMap.size,
    totalPostings,
  };
}

/**
 * Execute an inverted-index search using ES6 Map lookup and Set intersection (AND) or union (OR).
 * Returns step-by-step execution metadata alongside hydrated product results.
 */
export function executeInvertedIndexSearch(indexMap, products, rawQuery, mode = 'AND') {
  const rawTokens = tokenizeSearchText(rawQuery);
  const queryTokens = Array.from(new Set(rawTokens));
  const duplicateQueryTokensRemoved = rawTokens.length - queryTokens.length;

  const productById = new Map(products.map((p) => [p.id, p]));

  if (queryTokens.length === 0) {
    return {
      rawTokens,
      queryTokens,
      duplicateQueryTokensRemoved: 0,
      mode,
      lookups: [],
      rawMatchOccurrences: 0,
      duplicatesRemovedInCombine: 0,
      matchedIds: [],
      matchedProducts: [],
      indexLookupsCount: 0,
      linearScanComparisons: 0,
    };
  }

  // Step 2: Direct O(1) average HashMap lookup per unique query token
  const lookups = queryTokens.map((term) => {
    const postingSet = indexMap.get(term);
    const ids = postingSet ? Array.from(postingSet) : [];
    return {
      term,
      found: Boolean(postingSet && postingSet.size > 0),
      postingSet: postingSet || new Set(),
      docIds: ids,
    };
  });

  const rawMatchOccurrences = lookups.reduce((sum, entry) => sum + entry.docIds.length, 0);

  // Step 3: Set intersection (AND) or Set union (OR), automatically deduplicated by Set
  let resultSet = new Set();
  if (mode === 'AND') {
    if (lookups.every((entry) => entry.postingSet.size > 0)) {
      // Iterate over the smallest posting Set first to minimize membership checks
      const sorted = [...lookups].sort((a, b) => a.postingSet.size - b.postingSet.size);
      const [smallest, ...rest] = sorted;
      for (const id of smallest.postingSet) {
        if (rest.every((entry) => entry.postingSet.has(id))) {
          resultSet.add(id);
        }
      }
    }
  } else {
    for (const entry of lookups) {
      for (const id of entry.postingSet) {
        resultSet.add(id);
      }
    }
  }

  const matchedIds = Array.from(resultSet);
  const duplicatesRemovedInCombine =
    mode === 'OR' ? Math.max(0, rawMatchOccurrences - matchedIds.length) : Math.max(0, rawMatchOccurrences - matchedIds.length);

  const matchedProducts = matchedIds.map((id) => productById.get(id)).filter(Boolean);

  return {
    rawTokens,
    queryTokens,
    duplicateQueryTokensRemoved,
    mode,
    lookups,
    rawMatchOccurrences,
    duplicatesRemovedInCombine,
    matchedIds,
    matchedProducts,
    indexLookupsCount: queryTokens.length,
    linearScanComparisons: products.length * queryTokens.length,
  };
}

function toTitleCase(value) {
  return String(value || '')
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

function parseNumericScore(rawVal) {
  if (typeof rawVal === 'number' && Number.isFinite(rawVal)) {
    return { value: rawVal, coerced: false, missing: false };
  }
  const str = String(rawVal ?? '').trim();
  if (!str || /^n\/?a$/i.test(str) || str === '-') {
    return { value: null, coerced: false, missing: true };
  }
  const parsed = Number(str);
  if (!Number.isFinite(parsed)) {
    return { value: null, coerced: false, missing: true };
  }
  return { value: parsed, coerced: true, missing: false };
}

function escapeCsvCell(val) {
  let str = String(val ?? '');
  if (/^[=+\-@]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Deterministic client-side tabular data-processing workflow inspired by Pandas operations
 * in Personalised Study Plan and Performance Analysis.
 */
export function runTabularPipeline(rawRows, subjectColumns, missingStrategy = 'impute_mean') {
  const seenRegNos = new Set();
  const auditStats = {
    rawCount: rawRows.length,
    duplicatesDropped: 0,
    incompleteDropped: 0,
    stringsNormalized: 0,
    numericsCoerced: 0,
    missingDetected: 0,
    missingImputed: 0,
  };

  // Stage 1: Annotate raw rows
  const rawAnnotated = rawRows.map((row) => {
    const normalizedReg = String(row.regNo || '').trim().toUpperCase();
    const isDup = seenRegNos.has(normalizedReg);
    seenRegNos.add(normalizedReg);

    const issues = [];
    if (isDup) issues.push('duplicate regNo');
    if (String(row.regNo) !== normalizedReg || String(row.name).trim() !== String(row.name)) {
      issues.push('whitespace/casing');
    }
    subjectColumns.forEach((col) => {
      const check = parseNumericScore(row[col]);
      if (check.missing) issues.push(`missing ${col}`);
      else if (check.coerced) issues.push(`string ${col}`);
    });

    return { ...row, issues };
  });

  // Stage 2: Clean, deduplicate, convert numeric types, and handle missing values
  const dedupSeen = new Set();
  const intermediate = [];

  for (const row of rawRows) {
    const cleanReg = String(row.regNo || '').trim().toUpperCase();
    if (dedupSeen.has(cleanReg)) {
      auditStats.duplicatesDropped += 1;
      continue;
    }
    dedupSeen.add(cleanReg);

    const cleanName = toTitleCase(row.name);
    if (String(row.regNo) !== cleanReg || String(row.name) !== cleanName) {
      auditStats.stringsNormalized += 1;
    }

    const parsedScores = {};
    let hasMissing = false;
    const rowNotes = [];

    for (const col of subjectColumns) {
      const res = parseNumericScore(row[col]);
      if (res.missing) {
        hasMissing = true;
        auditStats.missingDetected += 1;
        parsedScores[col] = null;
      } else {
        if (res.coerced) auditStats.numericsCoerced += 1;
        parsedScores[col] = res.value;
      }
    }

    intermediate.push({
      regNo: cleanReg,
      name: cleanName,
      scores: parsedScores,
      hasMissing,
      rowNotes,
    });
  }

  // Compute subject means from valid numeric cells for optional imputation
  const subjectMeans = {};
  for (const col of subjectColumns) {
    const vals = intermediate.map((r) => r.scores[col]).filter((v) => v !== null);
    subjectMeans[col] = vals.length > 0 ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
  }

  const cleanedRows = [];
  for (const entry of intermediate) {
    if (entry.hasMissing && missingStrategy === 'drop_row') {
      auditStats.incompleteDropped += 1;
      continue;
    }
    const finalScores = { ...entry.scores };
    const imputedCols = [];
    for (const col of subjectColumns) {
      if (finalScores[col] === null) {
        finalScores[col] = subjectMeans[col];
        auditStats.missingImputed += 1;
        imputedCols.push(col);
      }
    }
    cleanedRows.push({
      regNo: entry.regNo,
      name: entry.name,
      ...finalScores,
      imputedCols,
    });
  }

  // Stage 3: Derived metrics (average, strongest subject, weakest subject, performance band)
  const enrichedRows = cleanedRows.map((row) => {
    const entries = subjectColumns.map((col) => ({ subject: col, score: row[col] }));
    const total = entries.reduce((sum, e) => sum + e.score, 0);
    const average = Number((total / entries.length).toFixed(1));
    const sorted = [...entries].sort((a, b) => b.score - a.score);
    const strongest = sorted[0];
    const weakest = sorted[sorted.length - 1];
    const band =
      average >= 80
        ? 'High Performing (80+)'
        : average >= 65
          ? 'Steady Progress (65-79)'
          : 'Needs Focus (<65)';

    return {
      ...row,
      average,
      strongestSubject: `${strongest.subject} (${strongest.score})`,
      weakestSubject: `${weakest.subject} (${weakest.score})`,
      band,
    };
  });

  // Stage 4: Grouping and aggregation (by performance band + by subject cohort summary)
  const bandOrder = ['High Performing (80+)', 'Steady Progress (65-79)', 'Needs Focus (<65)'];
  const bandMap = new Map(bandOrder.map((b) => [b, []]));
  for (const row of enrichedRows) {
    if (!bandMap.has(row.band)) bandMap.set(row.band, []);
    bandMap.get(row.band).push(row);
  }

  const byBand = Array.from(bandMap.entries())
    .filter(([, rows]) => rows.length > 0)
    .map(([band, rows]) => {
      const avgOfBand = Number(
        (rows.reduce((sum, r) => sum + r.average, 0) / rows.length).toFixed(1)
      );
      return {
        band,
        studentCount: rows.length,
        meanAverage: avgOfBand,
        students: rows.map((r) => r.name),
      };
    });

  const bySubject = subjectColumns.map((col) => {
    const vals = enrichedRows.map((r) => r[col]);
    const mean = vals.length > 0 ? Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)) : 0;
    const min = vals.length > 0 ? Math.min(...vals) : 0;
    const max = vals.length > 0 ? Math.max(...vals) : 0;
    return { subject: col, mean, min, max };
  });

  // Export previews (JSON and CSV)
  const exportRecords = enrichedRows.map(({ imputedCols: _ignore, ...rest }) => rest);
  const jsonPreview = JSON.stringify(exportRecords, null, 2);

  const csvHeaders = ['regNo', 'name', ...subjectColumns, 'average', 'strongestSubject', 'weakestSubject', 'band'];
  const csvLines = [
    csvHeaders.join(','),
    ...exportRecords.map((rec) => csvHeaders.map((h) => escapeCsvCell(rec[h])).join(',')),
  ];
  const csvPreview = csvLines.join('\n');

  return {
    auditStats,
    subjectMeans,
    rawAnnotated,
    cleanedRows,
    enrichedRows,
    byBand,
    bySubject,
    exports: {
      json: jsonPreview,
      csv: csvPreview,
    },
  };
}

/**
 * Deterministic client-side keyword + amount-bracket transaction categorization explainer.
 * Purely illustrative: NOT a trained TF-IDF matrix or Random Forest model.
 */
export function classifyTransactionIllustrative(description, rawAmount, categoryRules) {
  const tokens = Array.from(new Set(tokenizeSearchText(description)));
  const numericAmount = Math.max(0, Number(rawAmount) || 0);

  const amountBucket =
    numericAmount <= 0
      ? 'Not provided'
      : numericAmount < 500
        ? 'Low (< ₹500)'
        : numericAmount <= 1800
          ? 'Medium (₹500 – ₹1,800)'
          : 'High (> ₹1,800)';

  const recognizedTokenSet = new Set();

  const rawScores = categoryRules.map((rule) => {
    const matchedTokens = [];
    let tokenScore = 0;

    for (const tok of tokens) {
      if (Object.prototype.hasOwnProperty.call(rule.keywords, tok)) {
        const w = rule.keywords[tok];
        tokenScore += w;
        matchedTokens.push({ token: tok, weight: w });
        recognizedTokenSet.add(tok);
      }
    }

    const [minRange, maxRange] = rule.typicalRange;
    const inAmountRange =
      numericAmount > 0 && numericAmount >= minRange && numericAmount <= maxRange;
    const amountSignal = tokenScore > 0 && inAmountRange ? 0.5 : numericAmount > 0 && inAmountRange ? 0.2 : 0;

    const totalScore = Number((tokenScore + amountSignal).toFixed(2));
    return {
      category: rule.category,
      tokenScore: Number(tokenScore.toFixed(2)),
      amountSignal,
      totalScore,
      matchedTokens,
    };
  });

  const sumScores = rawScores.reduce((sum, item) => sum + item.totalScore, 0);
  const sorted = [...rawScores].sort((a, b) => b.totalScore - a.totalScore);

  const categoryBreakdown = sorted.map((item) => ({
    ...item,
    sharePct: sumScores > 0 ? Math.round((item.totalScore / sumScores) * 100) : 0,
  }));

  const hasLexicalMatch = recognizedTokenSet.size > 0;
  const top = categoryBreakdown[0];

  return {
    tokens: tokens.map((tok) => ({
      token: tok,
      recognized: recognizedTokenSet.has(tok),
    })),
    amountBucket,
    numericAmount,
    hasLexicalMatch,
    predictedCategory: hasLexicalMatch ? top.category : 'General / Unmatched Keywords',
    topSharePct: hasLexicalMatch ? top.sharePct : 0,
    categoryBreakdown,
  };
}


