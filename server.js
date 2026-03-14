import express from 'express';
import cors from 'cors';
import { detectGluten } from './glutenDetector.js';

const app = express();
app.use(cors());
app.use(express.json());

const OFF_BASE = 'https://world.openfoodfacts.org/api/v2/product';

app.get('/scan/:barcode', async (req, res) => {
  const { barcode } = req.params;

  // Validate EAN-8, EAN-13, UPC-A
  if (!/^\d{8,14}$/.test(barcode)) {
    return res.status(400).json({ error: 'Invalid barcode format' });
  }

  try {
    const offRes = await fetch(
      `${OFF_BASE}/${barcode}.json?fields=product_name,brands,ingredients_text,allergens,allergens_tags`,
      { headers: { 'User-Agent': 'GlutenScan/1.0 (glutenscan.app)' } }
    );

    const data = await offRes.json();

    if (data.status === 0 || !data.product) {
      return res.json({
        status: 'unknown_product',
        productName: null,
        ingredients: null,
        allergens: null,
        detectedGlutenIngredients: [],
        scannedAt: new Date().toISOString(),
      });
    }

    const product = data.product;
    const ingredients = product.ingredients_text || '';
    const allergens = product.allergens || '';

    const { hasGluten, detected } = detectGluten(ingredients, allergens);

    return res.json({
      status: hasGluten ? 'contains_gluten' : 'no_gluten_detected',
      productName: product.product_name || 'Unknown Product',
      brand: product.brands || null,
      ingredients,
      allergens,
      detectedGlutenIngredients: detected,
      confidence: ingredients ? 'high' : 'low',
      scannedAt: new Date().toISOString(),
    });

  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'Failed to reach Open Food Facts API' });
  }
});

app.get('/health', (_, res) => res.json({ ok: true }));

app.listen(3000, () => console.log('GlutenScan API running on :3000'));