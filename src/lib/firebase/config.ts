import {initializeApp, getApps, getApp} from 'firebase/app';

const firebaseConfig = {
  projectId: 'studio-4204666127-48570',
  appId: '1:164569677333:web:19e43c2ba557dd8518d81c',
  apiKey: 'AIzaSyA_aL8RbKiYv31nfcNhp1lH6WNLJTtkc-Y',
  authDomain: 'studio-4204666127-48570.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '164569677333',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export {app};
