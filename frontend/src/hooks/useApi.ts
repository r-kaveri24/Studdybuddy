// src/hooks/useApi.ts
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";

export const useApi = () => {
    const { getToken } = useAuth();

    const api = axios.create({
        baseURL: "http://127.0.0.1:8000", // update for prod
    });

    api.interceptors.request.use(async (config) => {
        const token = await getToken();
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    return api;
};
