import axios from "axios";
import { tokenStorage } from "./storage";

const API_BASE_URL = "http://192.168.0.2:5000/api";

// Create axios instance
const apiClient = axios.create({
	baseURL: API_BASE_URL,
	timeout: 10000,
});

// Add token to requests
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

// Get all products
export const getProducts = async (
	category?: string,
	sortBy?: string,
	page = 1,
	limit = 10,
) => {
	try {
		const params: any = { page, limit };
		if (category && category !== "all") params.category = category;
		if (sortBy) params.sortBy = sortBy;

		const response = await apiClient.get("/products", { params });
		return response.data.data;
	} catch (error) {
		console.error("Error fetching products:", error);
		throw error;
	}
};

// Get single product
export const getProductById = async (id: string) => {
	try {
		const response = await apiClient.get(`/products/${id}`);
		return response.data.data;
	} catch (error) {
		console.error("Error fetching product:", error);
		throw error;
	}
};

// Search products
export const searchProducts = async (
	query: string,
	category?: string,
	minPrice?: number,
	maxPrice?: number,
) => {
	try {
		const params: any = { query };
		if (category && category !== "all") params.category = category;
		if (minPrice) params.minPrice = minPrice;
		if (maxPrice) params.maxPrice = maxPrice;

		const response = await apiClient.get("/products/search", { params });
		return response.data.data;
	} catch (error) {
		console.error("Error searching products:", error);
		throw error;
	}
};

// Get categories
export const getCategories = async () => {
	try {
		const response = await apiClient.get("/products/categories");
		return response.data.data;
	} catch (error) {
		console.error("Error fetching categories:", error);
		throw error;
	}
};
