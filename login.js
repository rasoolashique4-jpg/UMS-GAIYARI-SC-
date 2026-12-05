import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js';
import { getAuth, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js';

// अपनी Firebase सेटिंग्स यहाँ डालें
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Firebase इनिशियलाइज़ करें
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// उदाहरण: साइन-इन फंक्शन (इसे आप अपनी ज़रूरत अनुसार बदल सकते हैं)
function handleLogin(email, password) {
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // साइन-इन सफल रहा
      const user = userCredential.user;
      console.log("लॉग इन सफल:", user.email);
      alert("लॉग इन सफल रहा!");
    })
    .catch((error) => {
      // त्रुटि होने पर
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error("लॉग इन में त्रुटि:", errorCode, errorMessage);
      alert("त्रुटि: " + errorMessage);
    });
}
