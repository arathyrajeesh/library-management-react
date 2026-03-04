import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {

    apiKey: "AIzaSyDbpvh14CG0yBbBrPhhC6C0o_iPD_IBjx0",

    authDomain: "library-system-413bc.firebaseapp.com",

    projectId: "library-system-413bc",

    storageBucket: "library-system-413bc.firebasestorage.app",

    messagingSenderId: "850897726300",

    appId: "1:850897726300:web:34c5919063f1eb28912f99",

    measurementId: "G-WMX6THTX4Y"

};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);