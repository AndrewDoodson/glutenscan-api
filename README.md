# GlutenScan API

A Node.js backend API that powers the GlutenScan mobile app. It accepts a product barcode, looks up the product on the Open Food Facts database, and returns whether the product contains gluten.

## What it does

1. Receives a barcode number from the mobile app
2. Looks up the product on the Open Food Facts API
3. Scans the ingredient list for gluten-related ingredients
4. Returns a result — contains gluten, no gluten detected, or unknown product

## Endpoints

### GET /scan/:barcode
The main scan endpoint. Pass a valid EAN-8, EAN-13, or UPC barcode number.

**Example request:**
```
GET /scan/9300605115474
```

**Example response:**
```json
{
  "status": "contains_gluten",
  "productName": "Vogel's Soy & Linseed Bread",
  "brand": "Vogel's",
  "ingredients": "Wholegrain wheat flour, water...",
  "allergens": "Contains wheat, soy",
  "detectedGlutenIngredients": ["wheat"],
  "confidence": "high",
  "scannedAt": "2025-03-14T09:00:00Z"
}
```

**Status values:**
- `contains_gluten` — one or more gluten ingredients were found
- `no_gluten_detected` — no gluten ingredients were found in the ingredient list
- `unknown_product` — the barcode was not found in the Open Food Facts database

### GET /health
Returns `{"ok":true}` if the server is running.

## Gluten ingredients detected

The API checks for the following gluten-related ingredients:
- Wheat, wheat flour, wheat starch, wheat bran, wheat germ
- Barley, barley malt
- Rye
- Triticale
- Malt, malt extract, malt flavour
- Brewer's yeast
- Semolina
- Spelt
- Farro
- Kamut, einkorn, emmer
- Durum, bulgur, couscous
- Seitan
- Gluten (catch-all)

## Tech stack

- **Runtime:** Node.js
- **Framework:** Express
- **Product data:** Open Food Facts API (openfoodfacts.org)

## Third party services

- **Open Food Facts** — free, open source, community-maintained food product database
- **Railway** — cloud hosting platform where this API is deployed

## Running locally

Make sure you have Node.js installed, then:
```bash
git clone https://github.com/AndrewDoodson/glutenscan-api.git
cd glutenscan-api
npm install
node server.js
```

The server will start on `http://localhost:3000`.

Test it is running:
```
http://localhost:3000/health
```

## Deployment

This API is deployed on Railway. Any push to the `master` branch on GitHub will trigger an automatic redeployment.

## Important notes

- This API is for informational purposes only
- Results depend on the accuracy of data in the Open Food Facts database
- Always verify ingredients on the physical product label
- Cross contamination warnings ("may contain wheat") are not currently detected
