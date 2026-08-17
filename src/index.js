// IBAN validation: mod 97 and per-country length.
const LENGTHS = { AD: 24, AE: 23, AL: 28, AT: 20, AZ: 28, BA: 20, BE: 16, BG: 22, BH: 22, BR: 29,
  CH: 21, CY: 28, CZ: 24, DE: 22, DK: 18, DO: 28, EE: 20, ES: 24, FI: 18, FO: 18,
  FR: 27, GB: 22, GE: 22, GI: 23, GL: 18, GR: 27, HR: 21, HU: 28, IE: 22, IL: 23,
  IS: 26, IT: 27, JO: 30, KW: 30, KZ: 20, LB: 28, LI: 21, LT: 20, LU: 20, LV: 21,
  MC: 27, MD: 24, ME: 22, MK: 19, MT: 31, NL: 18, NO: 15, PL: 28, PT: 25, QA: 29,
  RO: 24, RS: 22, SA: 24, SE: 24, SI: 19, SK: 24, SM: 27, TR: 26, UA: 29, VA: 22,
  XK: 20 };

function mod97(text) {
  let rem = 0;
  for (const ch of text) {
    const chunk = /[A-Z]/.test(ch) ? String(ch.charCodeAt(0) - 55) : ch;
    for (const d of chunk) rem = (rem * 10 + Number(d)) % 97;
  }
  return rem;
}

export function validateIban(value) {
  const s = value.replace(/\s/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(s)) return { valid: false, reason: "expected a country code, two check digits and 11-30 more characters" };
  const country = s.slice(0, 2);
  const expectedLen = LENGTHS[country];
  const lengthOk = expectedLen === undefined ? null : s.length === expectedLen;
  if (lengthOk === false) return { valid: false, country, length_ok: false, reason: `${country} IBANs are ${expectedLen} characters long` };
  if (mod97(s.slice(4) + s.slice(0, 4)) !== 1) return { valid: false, country, length_ok: lengthOk, reason: "mod 97 check failed" };
  return { valid: true, country, length_ok: lengthOk, reason: null, formatted: s.match(/.{1,4}/g).join(" ") };
}
