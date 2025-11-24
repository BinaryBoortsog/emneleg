import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB511TEFaa0E9ZrgUnWRSjg5DEz7xV4OfU",
  authDomain: "emneleg-86eca.firebaseapp.com",
  projectId: "emneleg-86eca",
  storageBucket: "emneleg-86eca.appspot.com",
  messagingSenderId: "412007406332",
  appId: "1:412007406332:web:87e52b77c1f4c3ce4a9579",
  measurementId: "G-43VZEV3WKH"
};

const app = initializeApp(firebaseConfig);

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
});
