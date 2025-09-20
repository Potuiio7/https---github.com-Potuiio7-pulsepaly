import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  FacebookAuthProvider,
  OAuthProvider,
} from 'firebase/auth';
import {app} from './config';

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const appleProvider = new OAuthProvider('apple.com');
const facebookProvider = new FacebookAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    return {user, error: null};
  } catch (error: any) {
    return {user: null, error: error.message};
  }
};

export const signInWithApple = async () => {
  try {
    const result = await signInWithPopup(auth, appleProvider);
    const user = result.user;
    return {user, error: null};
  } catch (error: any) {
    return {user: null, error: error.message};
  }
};

export const signInWithFacebook = async () => {
  try {
    const result = await signInWithPopup(auth, facebookProvider);
    const user = result.user;
    return {user, error: null};
  } catch (error: any) {
    return {user: null, error: error.message};
  }
};

export const signUpWithEmail = async (email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    return {user, error: null};
  } catch (error: any) {
    return {user: null, error: error.message};
  }
};

export const signInWithEmail = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;
    return {user, error: null};
  } catch (error: any) {
    return {user: null, error: error.message};
  }
};

export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
    return {error: null};
  } catch (error: any) {
    return {error: error.message};
  }
};

export const useAuth = () => {
  return auth;
};
