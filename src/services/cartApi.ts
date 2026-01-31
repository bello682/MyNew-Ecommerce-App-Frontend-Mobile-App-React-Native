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

// Get cart
export const getCart = async () => {
	try {
		const response = await apiClient.get("/cart");
		return response.data.data;
	} catch (error) {
		console.error("Error fetching cart:", error);
		throw error;
	}
};

// Add to cart
export const addToCart = async (productId: string, quantity: number = 1) => {
	try {
		const response = await apiClient.post("/cart/add", { productId, quantity });
		return response.data.data;
	} catch (error) {
		console.error("Error adding to cart:", error);
		throw error;
	}
};

// Update cart item
export const updateCartItem = async (productId: string, quantity: number) => {
	try {
		const response = await apiClient.put("/cart/update", {
			productId,
			quantity,
		});
		return response.data.data;
	} catch (error) {
		console.error("Error updating cart:", error);
		throw error;
	}
};

// Remove from cart
export const removeFromCart = async (productId: string) => {
	try {
		const response = await apiClient.delete("/cart/remove", {
			data: { productId },
		});
		return response.data.data;
	} catch (error) {
		console.error("Error removing from cart:", error);
		throw error;
	}
};

// Clear cart
export const clearCart = async () => {
	try {
		const response = await apiClient.delete("/cart/clear");
		return response.data.data;
	} catch (error) {
		console.error("Error clearing cart:", error);
		throw error;
	}
};
