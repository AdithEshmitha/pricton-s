import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axios.get(`${BACKEND_URL}/user/api/me`, {
                    withCredentials: true,
                });
                setUser(response.data.user);
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        setLoading(true);
        try {
            const response = await axios.post(
                `${BACKEND_URL}/user/api/login`,
                { email, password },
                { withCredentials: true }
            );
            setUser(response.data.user);
            return response.data;
        } catch (error) {
            console.error("Login failed:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        setLoading(true);
        try {
            const response = await axios.post(
                `${BACKEND_URL}/user/api/register`,

                userData,
                { withCredentials: true }
            );
            setUser(response.data.user);
            return response.data;
        } catch (error) {
            console.error("Register failed:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await axios.post(
                `${BACKEND_URL}/user/api/logout`,
                {},
                { withCredentials: true }
            );
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}