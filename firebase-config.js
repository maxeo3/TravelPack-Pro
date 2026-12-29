// Configurazione del progetto Firebase usato per sincronizzare i telefoni di casa
// (lo stesso progetto di MenuCasa e del Ricettario).
// Questi valori non sono segreti (identificano solo il progetto): la protezione
// sta nelle regole di Firestore e nel codice famiglia, che resta solo sui telefoni.
// I viaggi stanno in families/<codice famiglia>/viaggi, già coperti dalle regole di MenuCasa.
// Se lo rimetti a null l'app funziona lo stesso, solo senza condivisione.
window.TP_FIREBASE = {
  apiKey: "AIzaSyCZ0tPYj_Plb_OZtBcSNR1x9WflAtqjOP4",
  authDomain: "menucasa-51ef5.firebaseapp.com",
  projectId: "menucasa-51ef5",
  storageBucket: "menucasa-51ef5.firebasestorage.app",
  messagingSenderId: "535272497716",
  appId: "1:535272497716:web:6613f2c3a191c5e7c4e061"
};
