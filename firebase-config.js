// Konfigurasi Firebase untuk proyek TERPISAH khusus Gimeku (paket Spark gratis).
// Cara mendapatkan nilai ini:
// 1. Buka https://console.firebase.google.com -> Buat Proyek baru bernama "gimeku-app"
// 2. Tambahkan Web App (ikon </>) -> salin objek firebaseConfig ke bawah ini.
// 3. Aktifkan Authentication (Google) & Cloud Firestore (mode produksi, aturan dari firestore.rules).

window.GIMEKU_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
