# NourishScan - Simple Start 🥗

**Goal for Today**: Scan a barcode at Spark and see product info!

## What This App Does (Right Now)

1. Opens your camera
2. Scans a barcode
3. Looks up the product in OpenFoodFacts database
4. Shows you: name, brand, ingredients, nutrition

That's it! Simple. We'll add more features day by day.

## Setup (5 minutes)

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the App

```bash
npx expo start
```

### 3. Scan the QR Code

- Open **Expo Go** app on your iPhone
- Scan the QR code from your terminal
- The app will load on your phone!

## How to Use

1. Tap "Scan Barcode"
2. Point camera at any product barcode
3. Wait for it to beep/flash
4. See the product info!

## Troubleshooting

**"Camera permission required"**
→ Allow camera access when prompted

**"Product not found"**
→ Try a different product. OpenFoodFacts doesn't have everything yet.

**App won't load on Expo Go**
→ Make sure your phone and computer are on the same WiFi

## What's Next (Day by Day)

- **Day 2**: Add a simple health score (good/bad)
- **Day 3**: Save your favorite products
- **Day 4**: Add your allergies and get warnings
- **Day 5**: Add taste preferences

One feature at a time. No rush! 🚀

## Learning Points

- **React Native** works differently from web React
- **Expo Go** lets you test without building native apps
- **Expo Camera** gives us barcode scanning for free
- **OpenFoodFacts** is a free database of food products
- We're using **JavaScript** (not TypeScript) to keep it simple

## File Structure

```
nourishscan-mvp/
├── App.js          ← All the code (for now!)
├── app.json        ← Expo configuration
├── package.json    ← Dependencies
└── assets/         ← Icon & splash (we'll add later)
```

Keep it simple. Build day by day. You got this! 💪
