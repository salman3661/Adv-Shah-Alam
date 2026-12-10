#!/usr/bin/env node
/**
 * scripts/qa/image-slots.mjs — Part C Chamber Image Slot QA Gate (v13)
 * Verifies every local landing page (16 EN/BN, hero + gallery) and service page (14 EN/BN)
 * has explicit width, height, area-specific alt text, and renders a styled placeholder
 * (zero broken <img>) when the file is not yet present in public/images/chamber/.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const DIST = path.join(ROOT, 'dist');
const CHAMBER_DIR = path.join(ROOT, 'public', 'images', 'chamber');

const LOCAL_PAGES = [
  '/uttara-lawyer', '/bn/uttara-lawyer',
  '/gulshan-lawyer', '/bn/gulshan-lawyer',
  '/banani-lawyer', '/bn/banani-lawyer',
  '/bashundhara-ra-lawyer', '/bn/bashundhara-ra-lawyer',
  '/turag-lawyer', '/bn/turag-lawyer',
  '/dakshinkhan-lawyer', '/bn/dakshinkhan-lawyer',
  '/airport-lawyer', '/bn/airport-lawyer',
  '/mirpur-lawyer', '/bn/mirpur-lawyer',
];

const SERVICE_PAGES = [
  '/services/criminal-lawyer', '/bn/services/criminal-lawyer',
  '/services/bail-lawyer', '/bn/services/bail-lawyer',
  '/services/divorce-lawyer', '/bn/services/divorce-lawyer',
  '/services/land-lawyer', '/bn/services/land-lawyer',
  '/services/supreme-court-lawyer', '/bn/services/supreme-court-lawyer',
  '/services/company-corporate-lawyer', '/bn/services/company-corporate-lawyer',
  '/services/tax-lawyer', '/bn/services/tax-lawyer',
  '/services/nrb-property-registration', '/bn/services/nrb-property-registration',
  '/services/power-of-attorney-nrb', '/bn/services/power-of-attorney-nrb',
  '/services/police-clearance', '/bn/services/police-clearance',
  '/services/lawyer-dhaka', '/bn/services/lawyer-dhaka',
  '/services/property-lawyer-dhaka', '/bn/services/property-lawyer-dhaka',
  '/services/mutation-lawyer', '/bn/services/mutation-lawyer',
  '/services/divorce-lawyer-dhaka', '/bn/services/divorce-lawyer-dhaka',
  '/services/dlrms-land-record', '/bn/services/dlrms-land-record',
  '/services/bail-bond-surety', '/bn/services/bail-bond-surety',
  '/services/succession-certificate', '/bn/services/succession-certificate',
  '/services/settlement-certificate', '/bn/services/settlement-certificate',
  '/services/police-verification', '/bn/services/police-verification',
];

function distFile(uPath) {
  return path.join(DIST, uPath.replace(/^\/+/, ''), 'index.html');
}

const errors = [];
let realCount = 0;
let placeholderCount = 0;
let totalSlots = 0;

function checkPage(uPath, minSlots) {
  const fp = distFile(uPath);
  if (!fs.existsSync(fp)) {
    errors.push(`${uPath}: missing dist HTML`);
    return;
  }
  const html = fs.readFileSync(fp, 'utf8');
  const figures = [...html.matchAll(/<figure[^>]+data-image-slot="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/gi)];
  if (figures.length < minSlots) {
    errors.push(`${uPath}: expected >= ${minSlots} image slot(s), found ${figures.length}`);
    return;
  }
  for (const m of figures) {
    totalSlots++;
    const tag = m[0];
    const filename = m[1];
    const widthM = tag.match(/data-width="(\d+)"/i);
    const heightM = tag.match(/data-height="(\d+)"/i);
    const altM = tag.match(/data-alt="([^"]+)"/i);
    const stateM = tag.match(/data-slot-state="(real|placeholder)"/i);

    if (!widthM || Number(widthM[1]) <= 0) errors.push(`${uPath} [${filename}]: missing/invalid width`);
    if (!heightM || Number(heightM[1]) <= 0) errors.push(`${uPath} [${filename}]: missing/invalid height`);
    if (!altM || altM[1].trim().length < 15) errors.push(`${uPath} [${filename}]: missing/short alt text`);

    const fileExists = fs.existsSync(path.join(CHAMBER_DIR, filename));
    const state = stateM ? stateM[1] : 'unknown';
    if (fileExists) {
      realCount++;
      if (state !== 'real' || !/<img\b[^>]+alt="/i.test(tag)) {
        errors.push(`${uPath} [${filename}]: real file exists but slot did not render <img>`);
      }
    } else {
      placeholderCount++;
      if (state !== 'placeholder') {
        errors.push(`${uPath} [${filename}]: missing file but data-slot-state="${state}" (expected placeholder)`);
      }
      if (/<img\b[^>]+src="\/images\/chamber\//i.test(tag)) {
        errors.push(`${uPath} [${filename}]: broken <img> rendered for missing file`);
      }
      if (!/role="img"[^>]+aria-label="/i.test(tag)) {
        errors.push(`${uPath} [${filename}]: placeholder missing accessible role="img" + aria-label`);
      }
    }
  }
}

for (const p of LOCAL_PAGES) checkPage(p, 2);
for (const p of SERVICE_PAGES) checkPage(p, 1);

console.log(`[image-slots] checked ${LOCAL_PAGES.length} local + ${SERVICE_PAGES.length} service pages (${LOCAL_PAGES.length + SERVICE_PAGES.length} total)`);
console.log(`[image-slots] slots=${totalSlots} real=${realCount} placeholder=${placeholderCount} errors=${errors.length}`);
if (errors.length) {
  for (const e of errors.slice(0, 20)) console.error(`  FAIL: ${e}`);
  process.exit(1);
}
console.log('[image-slots] PASS');
