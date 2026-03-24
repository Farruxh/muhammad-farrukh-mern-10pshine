import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext()

export default function AuthProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch("/api/v1/users/current-user", {
                    method: "GET",
                    credentials: "include",
                });

                if (res.ok) {
                    setIsLoggedIn(true);
                } else {
                    setIsLoggedIn(false);
                }
            } catch (err) {
                setIsLoggedIn(false);
            }
        };
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);