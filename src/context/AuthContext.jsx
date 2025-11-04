import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";
import auth from "../firebaase/firebase.init";

export const UserAuthContext = createContext("");
const googleProvider = new GoogleAuthProvider();

const AuthContext = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadding, setLoadding] = useState(true);

  const createUser = (email, password) => {
    setLoadding(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signInUser = (email, password) => {
    setLoadding(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  useEffect(() => {
    const unsubcribe = onAuthStateChanged(auth, (curerentUser) => {
      setUser(curerentUser);
      setLoadding(false);
    });

    return () => {
      unsubcribe();
    };
  }, []);

  const googleSignIn = () => {
    setLoadding(true);
    return signInWithPopup(auth, googleProvider);
  };

  // const updateUserProfile = (name, photo) => {
  //   return updateProfile(auth.currentUser, {
  //     displayName: name,
  //     photoURL: photo,
  //   });
  // };

  const logoutUser = () => {
    return signOut(auth);
  };

  return (
    <UserAuthContext.Provider
      value={{
        createUser,
        signInUser,
        user,
        setUser,
        loadding,
        setLoadding,
        googleSignIn,
        logoutUser,
        // updateUserProfile,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
};

export default AuthContext;
