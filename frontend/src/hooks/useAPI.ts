import { create } from "zustand";
import axios from "axios";
import Cookies from "js-cookie";

const useApi = create(() => {
    const client = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL ?? (() => { throw new Error("VITE_API_BASE_URL is not defined") })(),
        withCredentials: true,
        headers: {
            "Content-Type": "application/json",
        }
    });

    client.interceptors.request.use((config) => {
        const token = Cookies.get('daily-words');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    return {
        client,

        GET: async (endpoint: string, params = {}) => {
            const response = await client.get(endpoint, { params });
            return response.data;
        },

        POST: async (endpoint: string, data = {}) => {
            const response = await client.post(endpoint, data);
            return response.data;
        },

        PUT: async (endpoint: string, data = {}) => {
            const response = await client.put(endpoint, data);
            return response.data;
        },

        DELETE: async (endpoint: string, data = {}) => {
            const response = await client.delete(endpoint, { data });
            return response.data;
        },
    };
});

export { useApi };