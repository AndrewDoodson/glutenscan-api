const GLUTEN_INGREDIENTS = [
  'wheat', 'barley', 'rye', 'triticale', 'malt',
  "brewer's yeast", 'brewers yeast', 'semolina',
  'spelt', 'farro', 'kamut', 'einkorn', 'emmer',
  'durum', 'bulgur', 'couscous', 'seitan',
  'wheat starch', 'wheat flour', 'wheat bran', 'wheat germ',
  'barley malt', 'malt extract', 'malt flavour',
  'gluten',  // catch-all
];

const ALLERGEN_TAGS = ['en:gluten', 'en:wheat', 'en:barley', 'en:rye', 'en:spelt'];

export function detectGluten(ingredientsText = '', allergensText = '') {
  const normalised = (ingredientsText + ' ' + allergensText).toLowerCase();
  const detected = [];

  for (const ingredient of GLUTEN_INGREDIENTS) {
    // Word-boundary aware matching — avoids 'rye' matching 'dryer'
    const pattern = new RegExp(`\\b${ingredient.replace(/'/g, "'")}\\b`, 'i');
    if (pattern.test(normalised)) {
      detected.push(ingredient);
    }
  }

  return {
    hasGluten: detected.length > 0,
    detected: [...new Set(detected)],  // deduplicate
  };
}