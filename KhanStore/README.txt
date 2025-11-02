# Khan Store (Firebase + LocalStorage)

This is a static eCommerce website built with HTML, CSS, and JavaScript.
It supports product listing, cart system (localStorage), checkout, and Firebase integration.

---

## 🔧 1. Setup Firebase
1. Go to https://console.firebase.google.com/
2. Create a new project named "khanstore-app"
3. In the Firebase Console → Build → Firestore Database → Create Database
4. Add collections like:
   - products
   - categories
   - orders
5. In the project settings → "Your apps" → select Web → copy your Firebase config
6. Paste your Firebase config in `/js/common.js` where shown:
   ```js
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "khanstore-app.firebaseapp.com",
     projectId: "khanstore-app",
     storageBucket: "khanstore-app.appspot.com",
     messagingSenderId: "XXXXXXX",
     appId: "XXXXXXX"
   };
   ```

---

## 💾 2. Local Testing
1. Extract the ZIP file
2. Open `index.html` in your browser (or use a simple static server)
3. Your Khan Store will run locally
4. Cart items will persist using browser localStorage

---

## ☁️ 3. Host on GitHub Pages
1. Create a new GitHub repository named `khanstore`
2. Upload all files from this folder (including subfolders)
3. Go to **Settings → Pages → Source → main branch / root**
4. Visit: `https://yourusername.github.io/khanstore/` after a minute

---

## 🔐 4. Optional Admin Setup
You can later connect Firebase Admin SDK or Firestore CRUD logic in `js/admin.js` to add/edit/delete products from Firebase.

© 2025 Khan Store
