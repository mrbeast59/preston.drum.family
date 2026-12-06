import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = resolve(ROOT, '..');
const SKINS_PATH = resolve(ROOT, 'data/skins.json');
const CASES_PATH = resolve(ROOT, 'data/cases.json');
const SUMMARY_PATH = process.env.REFRESH_SUMMARY_PATH ?? '';
const REQUIRE_BASE = process.env.REFRESH_REQUIRE_BASE === '1';

const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const MAIN_CASE_TIERS = ['Classified', 'Covert', 'Mil-Spec Grade', 'Restricted'];
const KNOWN_RARITIES = new Set([
  'Consumer Grade',
  'Industrial Grade',
  'Mil-Spec Grade',
  'Restricted',
  'Classified',
  'Covert',
  'Contraband',
  'Extraordinary',
]);
const MAX_SUMMARY_FAILURES = 50;

const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

// Format/normalisation check only; avoid thousands of CI HEAD requests.
function isHttpsUrl(value) {
  if (typeof value !== 'string' || !/^https:\/\/\S+$/.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && Boolean(url.hostname);
  } catch {
    return false;
  }
}

async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

function readBase(relativePath) {
  try {
    const text = execFileSync(
      'git',
      ['show', `HEAD:skin-index/${relativePath}`],
      {
        cwd: REPO_ROOT,
        encoding: 'utf8',
        maxBuffer: 32 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    );
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function skinStats(rows) {
  if (!Array.isArray(rows)) return null;
  return {
    skins: rows.length,
    weapons: new Set(rows.map((skin) => skin?.weapon).filter(Boolean)).size,
    collections: new Set(
      rows.flatMap((skin) =>
        Array.isArray(skin?.collections) ? skin.collections : [],
      ),
    ).size,
  };
}

function caseStats(rows) {
  if (!Array.isArray(rows)) return null;
  return {
    cases: rows.length,
    items: rows.reduce(
      (sum, entry) =>
        sum + (Array.isArray(entry?.items) ? entry.items.length : 0),
      0,
    ),
    rare: rows.reduce(
      (sum, entry) =>
        sum + (Array.isArray(entry?.rare) ? entry.rare.length : 0),
      0,
    ),
    empty: rows.filter(
      (entry) => !Array.isArray(entry?.items) || entry.items.length === 0,
    ).length,
  };
}

function formatNumber(value) {
  return typeof value === 'number' ? value.toLocaleString('en-US') : '—';
}

function formatDelta(after, before) {
  if (typeof after !== 'number' || typeof before !== 'number') return '—';
  const difference = after - before;
  if (difference === 0) return '0';
  return `${difference > 0 ? '+' : ''}${difference.toLocaleString('en-US')}`;
}

function buildSummary({
  baseSkinStats,
  currentSkinStats,
  baseCaseStats,
  currentCaseStats,
  skinRows,
  skinImages,
  caseRows,
  caseImageCount,
  emptyCases,
}) {
  const lines = [];
  const status =
    failures.length === 0
      ? 'Skin Index data refresh'
      : 'Skin Index data refresh — validation failed';

  lines.push(`## ${status}`, '');
  lines.push('Automated refresh from the ByMykel CSGO-API datasets.', '');
  lines.push('| Dataset | Before | After | Change |');
  lines.push('| --- | ---: | ---: | ---: |');
  lines.push(
    `| Skins | ${formatNumber(baseSkinStats?.skins)} | ${formatNumber(
      currentSkinStats?.skins,
    )} | ${formatDelta(currentSkinStats?.skins, baseSkinStats?.skins)} |`,
  );
  lines.push(
    `| Weapons | ${formatNumber(baseSkinStats?.weapons)} | ${formatNumber(
      currentSkinStats?.weapons,
    )} | ${formatDelta(currentSkinStats?.weapons, baseSkinStats?.weapons)} |`,
  );
  lines.push(
    `| Collections | ${formatNumber(
      baseSkinStats?.collections,
    )} | ${formatNumber(currentSkinStats?.collections)} | ${formatDelta(
      currentSkinStats?.collections,
      baseSkinStats?.collections,
    )} |`,
  );
  lines.push(
    `| Cases | ${formatNumber(baseCaseStats?.cases)} | ${formatNumber(
      currentCaseStats?.cases,
    )} | ${formatDelta(currentCaseStats?.cases, baseCaseStats?.cases)} |`,
  );
  lines.push(
    `| Case contents | ${formatNumber(baseCaseStats?.items)} | ${formatNumber(
      currentCaseStats?.items,
    )} | ${formatDelta(currentCaseStats?.items, baseCaseStats?.items)} |`,
  );
  lines.push(
    `| Rare entries | ${formatNumber(baseCaseStats?.rare)} | ${formatNumber(
      currentCaseStats?.rare,
    )} | ${formatDelta(currentCaseStats?.rare, baseCaseStats?.rare)} |`,
  );
  lines.push('', '### Validation', '');

  if (failures.length === 0) {
    lines.push(
      `- ${formatNumber(skinRows.length)} unique skin IDs`,
      `- ${formatNumber(skinImages)} skin image URLs are HTTPS`,
      `- ${formatNumber(caseRows.length)} cases; ${formatNumber(
        emptyCases,
      )} empty`,
      `- ${formatNumber(
        caseImageCount,
      )} case, item, and rare image URLs are HTTPS`,
      `- Main case tiers present: ${MAIN_CASE_TIERS.join(', ')}`,
      '- Rare pool includes Covert and Extraordinary',
      '- No count-drop failures',
    );
  } else {
    lines.push(`- ${failures.length} validation failure(s):`);
    for (const failure of failures.slice(0, MAX_SUMMARY_FAILURES)) {
      lines.push(`  - ${failure}`);
    }
    if (failures.length > MAX_SUMMARY_FAILURES) {
      lines.push(`  - …and ${failures.length - MAX_SUMMARY_FAILURES} more`);
    }
  }

  if (failures.length === 0) {
    lines.push(
      '',
      '### Review notes',
      '',
      '- Check the diff for removed or renamed finishes and cases.',
      '- If the new totals are accepted, update the expected totals in `scripts/build-data.mjs`, `scripts/build-cases.mjs`, and `scripts/validate-skins.ts`.',
      '- This workflow opens the PR but does not merge or publish it.',
    );
  } else {
    lines.push('', 'Fix the failures above before opening a refresh PR.');
  }

  return `${lines.join('\n')}\n`;
}

async function main() {
  let skins;
  let cases;
  try {
    skins = await readJson(SKINS_PATH);
    cases = await readJson(CASES_PATH);
  } catch (error) {
    failures.push(
      `Could not read refreshed data: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }

  const skinRows = Array.isArray(skins) ? skins : [];
  const caseRows = Array.isArray(cases) ? cases : [];
  check(
    Array.isArray(skins) && skins.length > 0,
    'skins.json is not a non-empty array',
  );
  check(
    Array.isArray(cases) && cases.length > 0,
    'cases.json is not a non-empty array',
  );

  const skinIds = new Set();
  const skinRarities = new Set();
  let skinImages = 0;

  for (const [index, skin] of skinRows.entries()) {
    const label = `skin[${index}]`;
    if (!skin || typeof skin !== 'object') {
      failures.push(`${label} is not an object`);
      continue;
    }
    check(
      typeof skin.id === 'string' && skin.id.length > 0,
      `${label} is missing id`,
    );
    if (typeof skin.id === 'string') {
      check(!skinIds.has(skin.id), `duplicate skin id: ${skin.id}`);
      skinIds.add(skin.id);
    }
    check(
      typeof skin.name === 'string' && skin.name.length > 0,
      `${label} is missing name`,
    );
    check(
      typeof skin.weapon === 'string' && skin.weapon.length > 0,
      `${label} is missing weapon`,
    );
    check(
      typeof skin.category === 'string' && skin.category.length > 0,
      `${label} is missing category`,
    );
    check(
      typeof skin.finish === 'string' && skin.finish.length > 0,
      `${label} is missing finish`,
    );
    check(
      typeof skin.rarity === 'string' && skin.rarity.length > 0,
      `${label} is missing rarity`,
    );
    if (typeof skin.rarity === 'string') skinRarities.add(skin.rarity);
    check(
      HEX_COLOR.test(skin.rarityColor ?? ''),
      `${label} has an invalid rarity color`,
    );
    if (isHttpsUrl(skin.image)) skinImages += 1;
    else failures.push(`${label} image is not HTTPS`);
    check(Array.isArray(skin.wears), `${label} wears is not an array`);
    check(
      Array.isArray(skin.collections),
      `${label} collections is not an array`,
    );
    for (const key of ['minFloat', 'maxFloat']) {
      const value = skin[key];
      check(
        value === null || (typeof value === 'number' && Number.isFinite(value)),
        `${label} ${key} is invalid`,
      );
    }
    if (
      typeof skin.minFloat === 'number' &&
      typeof skin.maxFloat === 'number'
    ) {
      check(
        skin.minFloat <= skin.maxFloat,
        `${label} has an inverted float range`,
      );
    }
  }

  for (const rarity of skinRarities) {
    check(KNOWN_RARITIES.has(rarity), `unexpected skin rarity: ${rarity}`);
  }

  const caseIds = new Set();
  const mainTiers = new Set();
  const rareTiers = new Set();
  let caseImageCount = 0;
  let caseItems = 0;
  let caseRare = 0;
  let emptyCases = 0;

  for (const [index, entry] of caseRows.entries()) {
    const label = `case[${index}]`;
    if (!entry || typeof entry !== 'object') {
      failures.push(`${label} is not an object`);
      continue;
    }
    check(
      typeof entry.id === 'string' && entry.id.length > 0,
      `${label} is missing id`,
    );
    if (typeof entry.id === 'string') {
      check(!caseIds.has(entry.id), `duplicate case id: ${entry.id}`);
      caseIds.add(entry.id);
    }
    check(
      typeof entry.name === 'string' && entry.name.length > 0,
      `${label} is missing name`,
    );
    check(ISO_DATE.test(entry.date ?? ''), `${label} has an invalid date`);
    if (isHttpsUrl(entry.img)) caseImageCount += 1;
    else failures.push(`${label} image is not HTTPS`);

    const items = Array.isArray(entry.items) ? entry.items : [];
    const rare = Array.isArray(entry.rare) ? entry.rare : [];
    check(
      Array.isArray(entry.items) && items.length > 0,
      `${label} has no items`,
    );
    check(
      Array.isArray(entry.rare) && rare.length > 0,
      `${label} has no rare items`,
    );
    if (items.length === 0) emptyCases += 1;
    caseItems += items.length;
    caseRare += rare.length;

    const itemNames = new Set();
    for (const [itemIndex, item] of items.entries()) {
      const itemLabel = `${label}.items[${itemIndex}]`;
      if (!item || typeof item !== 'object') {
        failures.push(`${itemLabel} is not an object`);
        continue;
      }
      check(
        typeof item.n === 'string' && item.n.length > 0,
        `${itemLabel} is missing name`,
      );
      if (typeof item.n === 'string') {
        check(
          !itemNames.has(item.n),
          `${label} has duplicate item: ${item.n}`,
        );
        itemNames.add(item.n);
      }
      check(HEX_COLOR.test(item.c ?? ''), `${itemLabel} has an invalid color`);
      if (isHttpsUrl(item.img)) caseImageCount += 1;
      else failures.push(`${itemLabel} image is not HTTPS`);
      if (typeof item.r === 'string') {
        mainTiers.add(item.r);
        check(
          KNOWN_RARITIES.has(item.r),
          `${itemLabel} has unknown rarity: ${item.r}`,
        );
      } else {
        failures.push(`${itemLabel} is missing rarity`);
      }
    }

    const rareNames = new Set();
    for (const [itemIndex, item] of rare.entries()) {
      const itemLabel = `${label}.rare[${itemIndex}]`;
      if (!item || typeof item !== 'object') {
        failures.push(`${itemLabel} is not an object`);
        continue;
      }
      check(
        typeof item.n === 'string' && item.n.length > 0,
        `${itemLabel} is missing name`,
      );
      if (typeof item.n === 'string') {
        check(
          !rareNames.has(item.n),
          `${label} has duplicate rare item: ${item.n}`,
        );
        rareNames.add(item.n);
      }
      check(HEX_COLOR.test(item.c ?? ''), `${itemLabel} has an invalid color`);
      if (isHttpsUrl(item.img)) caseImageCount += 1;
      else failures.push(`${itemLabel} image is not HTTPS`);
      if (typeof item.r === 'string') {
        rareTiers.add(item.r);
        check(
          KNOWN_RARITIES.has(item.r),
          `${itemLabel} has unknown rarity: ${item.r}`,
        );
      } else {
        failures.push(`${itemLabel} is missing rarity`);
      }
    }
  }

  for (const tier of MAIN_CASE_TIERS) {
    check(mainTiers.has(tier), `missing main case tier: ${tier}`);
  }
  for (const tier of mainTiers) {
    check(
      MAIN_CASE_TIERS.includes(tier),
      `unexpected main case tier: ${tier}`,
    );
  }
  check(rareTiers.has('Covert'), 'rare pool is missing Covert');
  check(
    rareTiers.has('Extraordinary'),
    'rare pool is missing Extraordinary',
  );
  for (const tier of rareTiers) {
    check(KNOWN_RARITIES.has(tier), `unexpected rare case tier: ${tier}`);
  }

  const dates = caseRows
    .map((entry) => entry?.date)
    .filter((date) => ISO_DATE.test(date ?? ''));
  for (let index = 1; index < dates.length; index += 1) {
    check(
      dates[index - 1] >= dates[index],
      `case dates are not newest-first at index ${index}`,
    );
  }

  const currentSkinStats = skinStats(skinRows);
  const currentCaseStats = caseStats(caseRows);
  const baseSkins = readBase('data/skins.json');
  const baseCases = readBase('data/cases.json');
  const baseSkinStats = skinStats(baseSkins);
  const baseCaseStats = caseStats(baseCases);

  if (REQUIRE_BASE && !baseSkinStats) {
    failures.push('Could not read base skins data from HEAD');
  }
  if (REQUIRE_BASE && !baseCaseStats) {
    failures.push('Could not read base cases data from HEAD');
  }

  if (baseSkinStats && currentSkinStats) {
    check(
      currentSkinStats.skins >= Math.floor(baseSkinStats.skins * 0.9),
      `skin count dropped by more than 10% (${baseSkinStats.skins} -> ${currentSkinStats.skins})`,
    );
  }
  if (baseCaseStats && currentCaseStats) {
    check(
      currentCaseStats.cases >= baseCaseStats.cases,
      `case count dropped (${baseCaseStats.cases} -> ${currentCaseStats.cases})`,
    );
    check(
      currentCaseStats.items >= Math.floor(baseCaseStats.items * 0.9),
      `case item count dropped by more than 10% (${baseCaseStats.items} -> ${currentCaseStats.items})`,
    );
    check(
      currentCaseStats.rare >= Math.floor(baseCaseStats.rare * 0.9),
      `rare entry count dropped by more than 10% (${baseCaseStats.rare} -> ${currentCaseStats.rare})`,
    );
  }

  const summary = buildSummary({
    baseSkinStats,
    currentSkinStats,
    baseCaseStats,
    currentCaseStats,
    skinRows,
    skinImages,
    caseRows,
    caseImageCount,
    emptyCases,
  });

  if (SUMMARY_PATH) await writeFile(SUMMARY_PATH, summary, 'utf8');
  console.log(summary);

  if (failures.length > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(
    'REFRESH VALIDATION FAILED TO RUN:',
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
});
