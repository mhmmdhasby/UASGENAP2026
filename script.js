// Import Firebase
import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  getDocs
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// CONFIG FIREBASE
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB3hT5g2H_wXVB2bFDuOOpMXl02KFAmmgk",
  authDomain: "uassgenap2026.firebaseapp.com",
  projectId: "uassgenap2026",
  storageBucket: "uassgenap2026.firebasestorage.app",
  messagingSenderId: "336844202734",
  appId: "1:336844202734:web:6251add5f2b83a8463c9ff",
  measurementId: "G-TX71Q7GZKP"
};


// AMBIL DATA COLLECTION
// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi Firestore
const db = getFirestore(app);

// Ambil data collection
async function tampilData() {

  const querySnapshot = await getDocs(
    collection(db, "NilaiSiswa")
  );

  querySnapshot.forEach((doc) => {
    console.log(doc.data());
  });

}

tampilData();