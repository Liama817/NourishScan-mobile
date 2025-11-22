# 🎯 QUICK REFERENCE CARD

Print this out or keep it open while coding!

---

## Getting Started
```bash
# 1. Install
npm install

# 2. Start
npx expo start

# 3. Scan QR with Expo Go app
```

---

## Most Used Commands

### Running the app:
```bash
npx expo start          # Normal mode
npx expo start --tunnel # If QR doesn't work
npx expo start -c       # Clear cache
```

### If things break:
```bash
rm -rf node_modules     # Delete everything
npm install             # Reinstall
npx expo start -c       # Start fresh
```

---

## Code Snippets You'll Use Often

### Adding a button:
```javascript
<TouchableOpacity onPress={() => doSomething()}>
  <Text>Click Me</Text>
</TouchableOpacity>
```

### Showing/hiding based on condition:
```javascript
{isVisible && <Text>I'm visible!</Text>}
```

### Creating state:
```javascript
const [value, setValue] = useState(initialValue);
```

### Fetching data:
```javascript
const response = await axios.get(url);
const data = response.data;
```

### Logging for debug:
```javascript
console.log('Debug:', variable);
```

---

## Styling Cheat Sheet

### Basic container:
```javascript
<View style={styles.container}>
```

### Text:
```javascript
<Text style={styles.text}>Hello</Text>
```

### Common styles:
```javascript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
  },
});
```

---

## Common Errors & Quick Fixes

| Error | Quick Fix |
|-------|-----------|
| "Cannot find module" | `npm install` |
| "Permission denied" | Check phone settings |
| White screen | Shake phone, tap Reload |
| Changes not showing | Save file, shake phone |
| "Network error" | Check WiFi/internet |

---

## File Structure

```
nourishscan-mvp/
├── App.js              ← Your main code (start here!)
├── app.json            ← App config (don't touch often)
├── package.json        ← Dependencies list
├── README.md           ← Full documentation
├── QUICKSTART.md       ← 3-minute setup
├── ROADMAP.md          ← 10-day plan
├── LEARNING.md         ← Concepts explained
└── TROUBLESHOOTING.md  ← When things break
```

---

## Testing Checklist

Before testing on phone:
- [ ] Saved all files
- [ ] No red errors in terminal
- [ ] Expo server is running

When testing:
- [ ] Camera opens when you tap button
- [ ] Barcode scanner detects code
- [ ] Product info displays
- [ ] You can go back to home

---

## Today's Success Criteria

✅ App loads on your phone
✅ You can tap "Scan Barcode"
✅ Camera opens
✅ You can scan a barcode at Spark
✅ Product information appears

**That's it!** Don't worry about fancy features yet.

---

## Learning Resources (Bookmarks)

- Expo Docs: https://docs.expo.dev
- React Native Docs: https://reactnative.dev
- OpenFoodFacts API: https://world.openfoodfacts.org/data
- JavaScript Basics: https://javascript.info

---

## Daily Workflow

1. **Morning**: Decide on ONE feature for today
2. **Code**: Build that feature (1-2 hours max)
3. **Test**: Try it on your phone
4. **Fix**: Debug if needed
5. **Evening**: Commit to git, document what you learned

**Rule**: If it takes more than 2 hours, the feature is too big. Break it down.

---

## Questions to Ask Yourself

- [ ] What am I trying to achieve TODAY?
- [ ] What's the smallest version of this feature?
- [ ] Can I test this in under 5 minutes?
- [ ] If this breaks, can I fix it quickly?

---

## Motivation Mantras

- "Shipping is better than perfect"
- "One feature at a time"
- "Errors are teachers, not enemies"
- "Progress > Perfection"
- "If I can scan one barcode today, I win"

---

## Need Help?

1. Check TROUBLESHOOTING.md
2. Google the error message
3. Ask in Expo Discord
4. Take a break and try again

**Remember**: Every expert was once a beginner who didn't give up. 💪

---

## Version

App Version: 1.0 (Day 1)
Last Updated: Today
Next Feature: Health scoring (Day 2)

Keep this reference handy. You'll need it! 🚀
