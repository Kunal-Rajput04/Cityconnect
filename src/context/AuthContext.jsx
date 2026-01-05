import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance"; // ✅ import axios instance

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔹 Load user from session (or localStorage fallback)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      
    } else {
      // Optionally, check backend session (if still logged in)
      axiosInstance
        .get("/auth/me")
        .then((res) => setUser(res.data))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    }
    setLoading(false);
  }, []);

  // 🔹 Real login using Spring Boot API
  const login = async (email, password) => {
    try {
      const res = await axiosInstance.post("/auth/login", { email, password });
      const loggedUser = res.data.user || res.data;
      setUser(loggedUser);
      localStorage.setItem("user", JSON.stringify(loggedUser));
      navigate("/dashboard");
    } catch (error) {
      console.error("❌ Login failed:", error.response?.data || error.message);
      alert("Invalid email or password");
    }
  };

  // 🔹 Real signup using Spring Boot API
  const signup = async (email, password, name) => {
    try {
      const res = await axiosInstance.post("/auth/signup", {
        email,
        password,
        name,
      });
      const newUser = res.data.user || res.data;
      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
      navigate("/dashboard");
    } catch (error) {
      console.error("❌ Signup failed:", error.response?.data || error.message);
      alert("Signup failed — please try again.");
    }
  };

  // 🔹 Logout user and clear Spring session
  const logout = async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch (error) {
      console.warn("Logout request failed (ignoring):", error.message);
    }
    setUser(null);
    localStorage.removeItem("user");
    navigate("/");
  };

  // 🔹 Update user's location (calls backend)
  const updateLocation = async (address, latitude, longitude) => {
    if (!user) return;

    try {
      await axiosInstance.post("/user/location", {
        address,
        latitude,
        longitude,
      });

      const updatedUser = {
        ...user,
        location: { address, latitude, longitude },
      };

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (error) {
      console.error("❌ Failed to update location:", error.response?.data || error.message);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        updateLocation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// 🔹 Custom hook for easy context access
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
