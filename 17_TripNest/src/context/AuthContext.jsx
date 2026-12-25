import React, { children, createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/Firebase";

export const authContext = createContext({
  user: null,
  Loading: true,
});

const AuthContextProvider = ({ children }) => {
  const [user, Setuser] = useState(null);

  const [loading, Setloding] = useState(true);

  useEffect(() => {
    const unsubcribe = onAuthStateChanged(auth, (currentUser) => {

console.log("auth user", user);

      Setuser(currentUser);
      Setloding(false);
    });

    return () => unsubcribe();
  }, []);

  const value = {
    user,
    loading,
  };


  return <authContext.Provider value={value}>{children}</authContext.Provider>;
};

export default AuthContextProvider;

