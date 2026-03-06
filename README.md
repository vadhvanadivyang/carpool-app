# 🚗 Car Pool Manager

A simple, personal car pool expense management application that helps you track shared transportation costs among group members.

## Features

✅ **Member Management**
- Add and remove carpool members
- View all active members

✅ **Car Selection**
- Choose which member's car will be used for the month
- Easy car owner selection

✅ **Expense Tracking**
- Add expenses with member name, amount, and description
- View all expenses with dates
- Remove individual expenses

✅ **Automatic Calculations**
- Total expenses for the month
- Equal split per person
- Individual breakdown showing:
  - Amount paid by each member
  - Amount each member should pay
  - Balance (who owes money or gets money back)

✅ **Data Persistence**
- All data is saved in browser's local storage
- Data persists across browser sessions

✅ **Monthly Reset**
- Reset expenses at month end while keeping members

## How to Use

### 1. Open the Application
Simply open `index.html` in your web browser (Chrome, Firefox, Safari, Edge, etc.)

### 2. Add Members
- Enter member names in the "Members" section
- Click "Add Member" to add them to the carpool
- Remove members by clicking the "Remove" button next to their name

### 3. Select Car for the Month
- Choose which member's car will be used from the dropdown
- Click "Set Car" to confirm the selection

### 4. Add Expenses
- Select the member who paid the expense
- Enter the amount
- Optionally add a description (e.g., "Fuel", "Toll", "Parking")
- Click "Add Expense"

### 5. View Summary
The app automatically calculates:
- **Total Expenses**: Sum of all expenses for the month
- **Per Person**: Equal split amount each member should pay
- **Individual Breakdown**: Shows for each member:
  - How much they've paid
  - How much they should pay
  - Their balance (positive = will receive money, negative = needs to pay)

### 6. End of Month
- Review the summary to see who owes whom
- Settle payments among members
- Click "Reset Month" to clear expenses and start fresh
- Members and car selection are preserved

## Example Usage

**Scenario**: 4 friends carpooling to work

1. Add members: Alice, Bob, Charlie, Diana
2. Select Alice's car for January
3. Add expenses:
   - Alice pays ₹2000 for fuel
   - Bob pays ₹500 for parking
   - Charlie pays ₹300 for toll
4. View summary:
   - Total: ₹2800
   - Per person: ₹700
   - Alice: Paid ₹2000, should pay ₹700 → Will receive ₹1300
   - Bob: Paid ₹500, should pay ₹700 → Needs to pay ₹200
   - Charlie: Paid ₹300, should pay ₹700 → Needs to pay ₹400
   - Diana: Paid ₹0, should pay ₹700 → Needs to pay ₹700

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: Browser LocalStorage
- **No Backend Required**: Runs entirely in the browser
- **Responsive Design**: Works on desktop and mobile devices

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Data Privacy

All data is stored locally in your browser. No data is sent to any server. Your carpool information remains completely private.

## Tips

- Add descriptive expense descriptions to track spending categories
- Take screenshots of the monthly summary before resetting
- Regularly backup your data by exporting browser data if needed
- Use the app consistently throughout the month for accurate tracking

## Troubleshooting

**Data not saving?**
- Ensure browser allows localStorage
- Check if you're not in private/incognito mode

**App not loading?**
- Make sure all files (index.html, css/styles.css, js/app.js) are in the correct folders
- Check browser console for errors (F12)

## Future Enhancements (Optional)

- Export data to CSV/PDF
- Multiple carpool groups
- Expense categories and filtering
- Payment history tracking
- Dark mode

## 📱 Sharing with Members & Mobile Access

### Method 1: GitHub Pages (Recommended - Free & Easy)

1. **Create a GitHub account** (if you don't have one): https://github.com
2. **Create a new repository**:
   - Click "New repository"
   - Name it: `carpool-app` (or any name)
   - Make it Public
   - Don't initialize with README
3. **Upload your files**:
   - Click "uploading an existing file"
   - Drag and drop all your carpool-app files (index.html, css/, js/)
   - Commit the changes
4. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: main → / (root) → Save
5. **Share the link**: Your app will be live at:
   `https://yourusername.github.io/carpool-app/`
   
**Pros**: Free, easy, automatic HTTPS, no maintenance
**Cons**: Data is stored locally on each device (not synced)

### Method 2: Netlify Drop (Easiest - No Account Needed)

1. Go to: https://app.netlify.com/drop
2. Drag and drop your entire `carpool-app` folder
3. Get instant link like: `https://random-name-123.netlify.app`
4. Share this link with members

**Pros**: Instant deployment, no account needed
**Cons**: Link expires after 24 hours (free tier), data not synced

### Method 3: Google Drive (Simple Sharing)

1. Zip your carpool-app folder
2. Upload to Google Drive
3. Right-click → Share → Get link
4. Members download, unzip, and open index.html

**Pros**: Simple, familiar
**Cons**: Members need to download and open locally, not a web link

### Method 4: Local Network Sharing (Same WiFi)

1. Install Python (if not installed)
2. Open terminal in carpool-app folder
3. Run: `python -m http.server 8000`
4. Share your local IP: `http://192.168.x.x:8000`
5. Members on same WiFi can access

**Pros**: Quick testing, no internet needed
**Cons**: Only works on same network

### 📲 Making it Mobile-Friendly

Your app is already responsive! To make it feel like a native app:

#### For Android:
1. Open the app link in Chrome
2. Tap the menu (⋮) → "Add to Home screen"
3. Name it "Carpool Manager"
4. Tap "Add"
5. App icon appears on home screen!

#### For iPhone/iPad:
1. Open the app link in Safari
2. Tap the Share button (□↑)
3. Scroll and tap "Add to Home Screen"
4. Name it "Carpool Manager"
5. Tap "Add"
6. App icon appears on home screen!

### 🔄 Data Sync Considerations

**Important**: This app stores data locally in each browser. This means:
- ✅ Each member can track their own view
- ❌ Data is NOT automatically synced between members
- ❌ Clearing browser data will delete the app data

**Solutions**:
1. **Designate one person** as the "data manager" who maintains the master copy
2. **Take screenshots** of the monthly summary before resetting
3. **Manual sync**: One person enters all expenses and shares screenshots
4. **Future upgrade**: Consider adding a backend (Firebase, Supabase) for real-time sync

### 📤 Exporting/Backing Up Data

To backup your data:
1. Open browser Developer Tools (F12)
2. Go to Application/Storage → Local Storage
3. Find `carpoolData` key
4. Copy the value and save to a text file

To restore:
1. Open Developer Tools
2. Go to Local Storage
3. Paste the saved value back into `carpoolData`

### 🎯 Best Practices for Group Use

1. **Single Device Approach**: Use one person's phone/computer as the master
2. **Regular Updates**: Update expenses daily or weekly
3. **Screenshot Summaries**: Share monthly summary screenshots in group chat
4. **Backup Monthly**: Save data before resetting each month
5. **Clear Communication**: Announce when expenses are added

### 💡 Quick Start for Members

Share this with your carpool members:

```
🚗 Carpool App Access:
1. Open this link: [YOUR_APP_LINK]
2. Add to home screen for easy access
3. Bookmark it in your browser
4. Data saves automatically in your browser
```

---

Made with ❤️ for easy carpool management