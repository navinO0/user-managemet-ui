"use client";

import { useState } from "react";
import Cookies from "js-cookie";

export const useAuth = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    const login = async (username, password, device_info, apiUrl) => {
        setLoading(true);
        setError(null);
        
        try {
            const response = await fetch(`${apiUrl}/user/public/login`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password, device_info }),
            });
            
            const resp = await response.json();
            
            if (response.ok) {
                const token = resp?.data?.token;
                if (token && token !== "undefined") {
                    Cookies.set('jwt_token', token, { expires: 1 });
                    return { success: true, token };
                }
            }
            
            setError(resp.message || 'Login failed');
            return { success: false, message: resp.message };
        } catch (err) {
            setError(err.message);
            return { success: false, message: err.message };
        } finally {
            setLoading(false);
        }
    };
    
    const logout = () => {
        Cookies.remove('jwt_token');
    };
    
    const getToken = () => {
        return Cookies.get('jwt_token');
    };
    
    const isAuthenticated = () => {
        const token = getToken();
        return token && token !== "undefined" && token !== "null";
    };
    
    return { login, logout, getToken, isAuthenticated, loading, error };
};

export default useAuth;
