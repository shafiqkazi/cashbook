// CASHBOOK - FIREBASE CONFIG
// 1. Go to console.firebase.google.com > Create Project > Add Web App
// 2. Copy your firebaseConfig here and save. Then upload this file to GitHub with index.html
// 3. In Firebase Console enable: Authentication > Email/Password, Firestore Database

window.FIREBASE_CONFIG = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "YOUR-PROJECT.firebaseapp.com",
  projectId: "YOUR-PROJECT-ID",
  storageBucket: "YOUR-PROJECT.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// Firestore Rules to paste in Firebase Console > Firestore > Rules:
/*
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
*/
