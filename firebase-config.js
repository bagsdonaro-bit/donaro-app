// Configuração pública do app (essas chaves não são segredo; a proteção está nas regras do Firestore).
export const firebaseConfig = {
  apiKey: "AIzaSyAd65VQyHZ6L__kI-KerJ6h05QJFhrJp8U",
  authDomain: "donaro-app.firebaseapp.com",
  projectId: "donaro-app",
  storageBucket: "donaro-app.firebasestorage.app",
  messagingSenderId: "597537108818",
  appId: "1:597537108818:web:a303c5e93f62ebda3cc08b"
};

// Fotos: Cloudinary (upload sem assinatura, não usa nenhum segredo)
export const CLOUD_NAME = "nvbyjhyp";
export const UPLOAD_PRESET = "donaro_fotos";

// Só esta conta Google entra no app
export const ALLOWED_EMAILS = ["bags.donaro@gmail.com"];
