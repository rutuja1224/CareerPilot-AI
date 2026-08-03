import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await api.get("/auth/me");

                setUser(response.data.data);
            } catch (error) {
                console.log("AUTH ERROR:", error.response?.data);
                console.log("STATUS:", error.response?.status);

                localStorage.removeItem("token");
                setUser(null);
            }
             finally {
            setLoading(false);
           }
    }

        loadUser();
}, []);

const login = (userData, token) => {
    localStorage.setItem("token", token);
    setUser(userData);
};

const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
};

return (
    <AuthContext.Provider
        value={{
            user,
            loading,
            login,
            logout,
        }}
    >
        {children}
    </AuthContext.Provider>
);
}

export const useAuth = () => useContext(AuthContext);