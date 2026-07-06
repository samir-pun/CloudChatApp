import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyCAcreiDHpM1KHc62OC7JBE--bd7UO6QYo",
  authDomain: "cloudchatapp-53f4d.firebaseapp.com",
  projectId: "cloudchatapp-53f4d",
  storageBucket: "cloudchatapp-53f4d.appspot.com",
  messagingSenderId: "257297571062",
  appId: "1:257297571062:android:f4359a09c46c01fa34a0d7"
};


const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);




export const auth = getAuth(app);