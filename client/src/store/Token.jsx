/* eslint-disable no-unused-vars */
/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react/prop-types */
import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("Token"));
  const [user, setUser] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [service, setService] = useState([]);
  const authorizationToken = `Bearer ${token}`;

  const storeTokenInLS = (serverToken) => {
    setToken(serverToken);
    return localStorage.setItem("Token", serverToken);
  };

  const isLoggedIn = !!token;

  //logout functionality
  const LogoutUser = () => {
    setToken("");
    return localStorage.removeItem("Token");
  };

  //JWT AUTHENTICATION - to get the currently userData
  const userAuthentication = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("http://localhost:5000/auth/user", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      setUser(response);
      if (response.ok) {
        const data = await response.json();
        setUser(data.userData);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      console.log("Error fetching user Data");
    }
  };

  //  get services data
  const getServiceData = async () => {
    try {
      const response = await fetch("http://localhost:5000/service/service", {
        method: "GET",
      });

      if (response.ok) {
        const data = await response.json();
        setService(data.msg);
      }
    } catch (error) {
      console.log(`services frontend error: ${error}`);
    }
  };

  useEffect(() => {
    userAuthentication();
    getServiceData();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        storeTokenInLS,
        LogoutUser,
        user,
        isLoading,
        service,
        authorizationToken,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const AuthContextValue = useContext(AuthContext);
  if (!AuthContextValue) {
    throw new Error("useAuth used outside of the provider");
  }
  return AuthContextValue;
};
