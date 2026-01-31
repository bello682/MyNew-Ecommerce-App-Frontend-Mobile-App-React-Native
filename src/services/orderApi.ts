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

// Create order
export const createOrder = async (
	items: any[],
	shippingAddress: any,
	paymentMethod = "card",
) => {
	try {
		const response = await apiClient.post("/orders/create", {
			items,
			shippingAddress,
			paymentMethod,
		});
		return response.data.data;
	} catch (error) {
		console.error("Error creating order:", error);
		throw error;
	}
};

// Get user orders
export const getOrders = async () => {
	try {
		const response = await apiClient.get("/orders");
		return response.data.data;
	} catch (error) {
		console.error("Error fetching orders:", error);
		throw error;
	}
};

// Get order by ID
export const getOrderById = async (id: string) => {
	try {
		const response = await apiClient.get(`/orders/${id}`);
		return response.data.data;
	} catch (error) {
		console.error("Error fetching order:", error);
		throw error;
	}
};

// Update order status
export const updateOrderStatus = async (id: string, status: string) => {
	try {
		const response = await apiClient.put(`/orders/${id}/status`, { status });
		return response.data.data;
	} catch (error) {
		console.error("Error updating order:", error);
		throw error;
	}
};

// Cancel order
export const cancelOrder = async (id: string) => {
	try {
		const response = await apiClient.put(`/orders/${id}/cancel`);
		return response.data.data;
	} catch (error) {
		console.error("Error canceling order:", error);
		throw error;
	}
};
