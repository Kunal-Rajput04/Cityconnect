import { createContext, useContext, useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstance";

const ProviderAuthContext = createContext();

export const ProviderAuthProvider = ({ children }) => {
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🧭 Fetch current provider on mount
  useEffect(() => {
    axiosInstance
      .get("/provider/auth/me", { withCredentials: true })
      .then((res) => setProvider(res.data.provider))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const signup = async (formData) => {
    const res = await axiosInstance.post("/provider/auth/signup", formData, {
      withCredentials: true,
    });
    if (res.data.provider) setProvider(res.data.provider);
    return res.data;
  };

  const login = async (formData) => {
    const res = await axiosInstance.post("/provider/auth/login", formData, {
      withCredentials: true,
    });
    if (res.data.provider) setProvider(res.data.provider);
    return res.data;
  };

  const logout = async () => {
    await axiosInstance.post("/provider/auth/logout", {}, { withCredentials: true });
    setProvider(null);
  };

  return (
    <ProviderAuthContext.Provider
      value={{ provider, loading, signup, login, logout }}
    >
      {children}
    </ProviderAuthContext.Provider>
  );
};

export const useProviderAuth = () => useContext(ProviderAuthContext);
