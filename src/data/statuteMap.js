/**
 * src/data/statuteMap.js — Single source of truth mapping EN blog topic/slug families
 * to their verified Bangladesh governing statutes and official portals (v12 A1).
 *
 * Hard rule: Never display CrPC 496-499 or Form-42 Bail Bond on non-bail/non-criminal posts.
 * If a post has no confident match, return null fields so the row is hidden rather than wrong.
 */

export const STATUTE_MAP = {
  bail: {
    topic: 'bail',
    governingStatute: 'Code of Criminal Procedure 1898 (Sections 496, 497, 498, 499) & Penal Code 1860',
    bailRequirement: 'Execution of Form-42 Bail Bond (PR Bond / Jamindar Surety) upon court bail order',
    officialPortals: ['supremecourt.gov.bd', 'judiciary.gov.bd', 'pcc.police.gov.bd'],
  },
  land: {
    topic: 'land',
    governingStatute: 'Transfer of Property Act 1882 (Sections 52, 106) + Namjari Rules',
    bailRequirement: null,
    officialPortals: ['land.gov.bd', 'dlrms.land.gov.bd', 'eporcha.gov.bd'],
  },
  company: {
    topic: 'company',
    governingStatute: 'Companies Act 1994 (Section 42) + RJSC Rules',
    bailRequirement: null,
    officialPortals: ['app.roc.gov.bd', 'bida.gov.bd', 'supremecourt.gov.bd'],
  },
  family: {
    topic: 'family',
    governingStatute: 'Muslim Family Laws Ordinance 1961 + Family Courts Ordinance 1985',
    bailRequirement: null,
    officialPortals: ['judiciary.gov.bd', 'supremecourt.gov.bd'],
  },
  tax: {
    topic: 'tax',
    governingStatute: 'Income Tax Act 2023 + VAT Act 2012',
    bailRequirement: null,
    officialPortals: ['nbr.gov.bd', 'etaxnbr.gov.bd'],
  },
  cheque: {
    topic: 'cheque',
    governingStatute: 'Negotiable Instruments Act 1881 (Section 138) + ICT Act 2006',
    bailRequirement: null,
    officialPortals: ['supremecourt.gov.bd', 'judiciary.gov.bd'],
  },
  nrb: {
    topic: 'nrb',
    governingStatute: 'Evidence Act 1872 + Attestation/Apostille rules',
    bailRequirement: null,
    officialPortals: ['mofa.gov.bd', 'supremecourt.gov.bd', 'land.gov.bd'],
  },
};

// Strict bail/criminal slug matcher — matches the CI gate in statute-consistency.mjs
export const BAIL_SLUG_RE = /(?:bail|criminal|arrest|fir|497|498|496|420|gd-)/i;

/**
 * Resolve statute info for an EN blog post (accepts either a slug string or post object).
 * Priority:
 *   1. Explicit post.governingStatute / post.bailRequirement / post.officialPortals
 *   2. Confident slug/category match from STATUTE_MAP
 *   3. Null (hide row rather than render an inaccurate statute)
 */
export function resolveStatuteInfo(postOrSlug) {
  const isObj = postOrSlug && typeof postOrSlug === 'object';
  const slug = String(isObj ? (postOrSlug.slug || '') : (postOrSlug || '')).toLowerCase();
  const explicitStatute = isObj ? postOrSlug.governingStatute || null : null;
  const explicitBail = isObj ? postOrSlug.bailRequirement || null : null;
  const explicitPortals = isObj && Array.isArray(postOrSlug.officialPortals) ? postOrSlug.officialPortals : null;

  let mapped = null;
  if (BAIL_SLUG_RE.test(slug)) {
    mapped = STATUTE_MAP.bail;
  } else if (/cheque|138|ni-act|cyber|ict-act|blackmail|hack/.test(slug)) {
    mapped = STATUTE_MAP.cheque;
  } else if (/tax|vat|tin|nbr|tds|customs/.test(slug)) {
    mapped = STATUTE_MAP.tax;
  } else if (/divorce|talaq|khula|marriage|custody|maintenance|alimony|dower|denmohor|kabin|adoption|guardianship|dowry|family|inheritance|succession/.test(slug)) {
    mapped = STATUTE_MAP.family;
  } else if (/land|property|partition|mutation|namjari|khatian|porcha|flat|apartment|deed|heba|waqf|vested|adverse-possession|lease|eviction|tenant|rajuk|ancestral|boundary/.test(slug)) {
    mapped = STATUTE_MAP.land;
  } else if (/company|rjsc|fdi|partnership|business|bida|shareholder|director|winding-up|corporate|trade-license/.test(slug)) {
    mapped = STATUTE_MAP.company;
  } else if (/nrb|expat|overseas|abroad|embassy|mofa|apostille|attest|power-of-attorney|poa|citizenship|nvr|passport|birth-death|affidavit|notary/.test(slug)) {
    mapped = STATUTE_MAP.nrb;
  }

  return {
    topic: mapped ? mapped.topic : null,
    governingStatute: explicitStatute || (mapped ? mapped.governingStatute : null),
    bailRequirement: explicitBail || (mapped ? mapped.bailRequirement : null),
    officialPortals: explicitPortals || (mapped ? mapped.officialPortals : null),
  };
}
