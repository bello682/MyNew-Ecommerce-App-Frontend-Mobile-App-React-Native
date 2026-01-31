import axios from "axios";
import { tokenStorage } from "./storage";

const API_BASE_URL = "http://192.168.0.2:5000/api";

const apiClient = axios.create({
	baseURL: API_BASE_URL,
	timeout: 10000,
});

apiClient.interceptors.request.use(
	async (config) => {
		const token = await tokenStorage.getToken();
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => Promise.reject(error),
);

// Get wishlist
export const getWishlist = async () => {
	try {
		const response = await apiClient.get("/wishlist");
		return response.data.data;
	} catch (error) {
		console.error("Error fetching wishlist:", error);
		throw error;
	}
};

// Add to wishlist
export const addToWishlist = async (productId: string) => {
	try {
		const response = await apiClient.post("/wishlist/add", { productId });
		return response.data.data;
	} catch (error) {
		console.error("Error adding to wishlist:", error);
		throw error;
	}
};

// Remove from wishlist
export const removeFromWishlist = async (productId: string) => {
	try {
		const response = await apiClient.delete("/wishlist/remove", {
			data: { productId },
		});
		return response.data.data;
	} catch (error) {
		console.error("Error removing from wishlist:", error);
		throw error;
	}
};

// Clear wishlist
export const clearWishlist = async () => {
	try {
		const response = await apiClient.delete("/wishlist/clear");
		return response.data.data;
	} catch (error) {
		console.error("Error clearing wishlist:", error);
		throw error;
	}
};
