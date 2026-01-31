import axios from "axios";

const API_BASE_URL = "http://192.168.0.2:5000/api";

export interface LoginCredentials {
	email: string;
	password: string;
}

export interface SignupData {
	name: string;
	email: string;
	password: string;
	phone?: string;
}

export interface AuthResponse {
	user: {
		id: string;
		name: string;
		email: string;
		phone?: string;
	};
	token: string;
	refreshToken: string;
}

// Create axios instance
const apiClient = axios.create({
	baseURL: API_BASE_URL,
	timeout: 10000,
});

// Add token to requests
apiClient.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem("token");
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => Promise.reject(error),
);

export const signup = async (data: SignupData): Promise<AuthResponse> => {
	const response = await apiClient.post("/auth/signup", data);
	return response.data.data;
};

export const login = async (
	credentials: LoginCredentials,
): Promise<AuthResponse> => {
	const response = await apiClient.post("/auth/login", credentials);
	return response.data.data;
};

export const getCurrentUser = async () => {
	const response = await apiClient.get("/auth/me");
	return response.data.data;
};

export const updateProfile = async (data: any) => {
	const response = await apiClient.put("/auth/profile", data);
	return response.data.data;
};

export const refreshToken = async (refreshToken: string) => {
	const response = await apiClient.post("/auth/refresh", { refreshToken });
	return response.data.data;
};
