# 🔧 Troubleshooting Guide

## Common Issues & Fixes

### 1. "Cannot find module 'expo'"

**Problem**: Dependencies not installed
**Fix**:
```bash
rm -rf node_modules
npm install
```

---

### 2. "Camera permission required"

**Problem**: App needs camera access
**Fix**:
1. Go to iPhone Settings
2. Find "Expo Go"
3. Enable Camera permission
4. Restart the app

---

### 3. Can't scan the QR code

**Problem**: Phone and computer on different networks
**Fix Option 1** (Best):
```bash
npx expo start --tunnel
```

**Fix Option 2**:
Make sure both devices are on the same WiFi

---

### 4. "Product not found in database"

**Problem**: Not all products are in OpenFoodFacts
**Fix**: This is normal! Try these products that usually work:
- Coca-Cola
- Lay's Chips
- Oreos
- Most major brands

Or contribute the product to OpenFoodFacts!

---

### 5. Barcode scanner not detecting

**Problem**: Camera might be too far/close or lighting is bad
**Fix**:
- Hold phone 6-8 inches from barcode
- Make sure lighting is good
- Keep phone steady
- Try a different barcode

---

### 6. App crashes on Expo Go

**Problem**: Expo Go SDK version mismatch
**Fix**:
1. Update Expo Go app from App Store
2. In terminal: `npm install expo@latest`
3. Restart: `npx expo start -c`

---

### 7. "Network request failed"

**Problem**: No internet connection
**Fix**:
- Check your WiFi connection
- Try cellular data
- Check if OpenFoodFacts website is up

---

### 8. Black screen after QR scan

**Problem**: App is loading slowly
**Fix**:
- Wait 10-15 seconds
- Shake phone to reload
- Close and reopen Expo Go

---

### 9. Changes not showing up

**Problem**: App needs to reload
**Fix**:
- Shake your phone
- Tap "Reload" in the dev menu
- Or restart Expo server

---

### 10. Syntax error on line X

**Problem**: There's a typo in the code
**Fix**:
- Read the error message carefully
- Check the line number mentioned
- Look for:
  - Missing commas
  - Unclosed brackets {}
  - Missing semicolons

---

## Getting Help

### Where to look:
1. **Expo Docs**: https://docs.expo.dev
2. **React Native Docs**: https://reactnative.dev
3. **Stack Overflow**: Search your error message
4. **Expo Discord**: https://chat.expo.dev

### How to ask for help:
1. Describe what you're trying to do
2. Share the error message (full text)
3. Share what you've tried already
4. Share relevant code (not everything!)

### Good question format:
```
"I'm trying to scan barcodes in React Native with Expo SDK 54.
I get this error: [paste error]
I've tried: [what you tried]
Here's my code: [relevant snippet]"
```

---

## Prevention Tips

### Before you code:
1. Make sure you're in the right directory
2. Make sure dependencies are installed
3. Save your files before running

### While coding:
1. Test frequently (don't write 100 lines then test)
2. Read error messages carefully
3. Use console.log() to debug
4. Take breaks when stuck

### Good habits:
1. Commit working code to git
2. Don't change too many things at once
3. Comment tricky parts
4. Ask questions early

---

## Still Stuck?

**Remember**: Everyone gets stuck. Even experienced developers Google errors constantly.

The key is:
1. Don't panic
2. Read the error message
3. Google it
4. Try one fix at a time
5. Ask for help if still stuck after 30 minutes

**You've got this!** 💪
