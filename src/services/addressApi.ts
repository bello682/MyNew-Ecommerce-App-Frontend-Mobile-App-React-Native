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

// Get addresses
export const getAddresses = async () => {
	try {
		const response = await apiClient.get("/addresses");
		return response.data.data;
	} catch (error) {
		console.error("Error fetching addresses:", error);
		throw error;
	}
};

// Add address
export const addAddress = async (address: any) => {
	try {
		const response = await apiClient.post("/addresses/add", address);
		return response.data.data;
	} catch (error) {
		console.error("Error adding address:", error);
		throw error;
	}
};

// Update address
export const updateAddress = async (id: string, address: any) => {
	try {
		const response = await apiClient.put(`/addresses/${id}`, address);
		return response.data.data;
	} catch (error) {
		console.error("Error updating address:", error);
		throw error;
	}
};

// Delete address
export const deleteAddress = async (id: string) => {
	try {
		const response = await apiClient.delete(`/addresses/${id}`);
		return response.data.data;
	} catch (error) {
		console.error("Error deleting address:", error);
		throw error;
	}
};

// Get default address
export const getDefaultAddress = async () => {
	try {
		const response = await apiClient.get("/addresses/default");
		return response.data.data;
	} catch (error) {
		console.error("Error fetching default address:", error);
		throw error;
	}
};
