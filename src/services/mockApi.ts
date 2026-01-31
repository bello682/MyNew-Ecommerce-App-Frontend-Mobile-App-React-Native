// Mock API for development when backend is not available
import { MOCK_PRODUCTS } from "./productService";

const mockUsers = [
	{
		id: "1",
		name: "John Doe",
		email: "john@example.com",
		password: "password123",
		phone: "1234567890",
	},
	{
		id: "2",
		name: "Jane Smith",
		email: "jane@example.com",
		password: "password123",
		phone: "0987654321",
	},
];

export const mockLogin = (email: string, password: string) => {
	const user = mockUsers.find(
		(u) => u.email === email && u.password === password,
	);
	if (!user) {
		throw new Error("Invalid email or password");
	}
	return {
		user: {
			id: user.id,
			name: user.name,
			email: user.email,
			phone: user.phone,
		},
		token: "mock-jwt-token-" + Date.now(),
		refreshToken: "mock-refresh-token-" + Date.now(),
	};
};

export const mockSignup = (
	name: string,
	email: string,
	password: string,
	phone: string,
) => {
	const exists = mockUsers.find((u) => u.email === email);
	if (exists) {
		throw new Error("User already exists");
	}

	const newUser = {
		id: String(mockUsers.length + 1),
		name,
		email,
		password,
		phone: phone || "",
	};

	mockUsers.push(newUser);

	return {
		user: {
			id: newUser.id,
			name: newUser.name,
			email: newUser.email,
			phone: newUser.phone,
		},
		token: "mock-jwt-token-" + Date.now(),
		refreshToken: "mock-refresh-token-" + Date.now(),
	};
};

export const mockGetProducts = (
	category?: string,
	sortBy?: string,
	page: number = 1,
	limit: number = 10,
) => {
	let products = MOCK_PRODUCTS;

	if (category && category !== "all") {
		products = products.filter((p) => p.category === category);
	}

	if (sortBy === "price-low") {
		products = products.sort((a, b) => a.price - b.price);
	} else if (sortBy === "price-high") {
		products = products.sort((a, b) => b.price - a.price);
	} else if (sortBy === "rating") {
		products = products.sort((a, b) => b.rating - a.rating);
	}

	const start = (page - 1) * limit;
	const paginatedProducts = products.slice(start, start + limit);

	return {
		products: paginatedProducts,
		total: products.length,
		page,
		pages: Math.ceil(products.length / limit),
	};
};

export const mockSearchProducts = (
	query: string,
	category?: string,
	minPrice?: number,
	maxPrice?: number,
) => {
	let results = MOCK_PRODUCTS;

	if (query) {
		results = results.filter(
			(p) =>
				p.name.toLowerCase().includes(query.toLowerCase()) ||
				p.description.toLowerCase().includes(query.toLowerCase()),
		);
	}

	if (category && category !== "all") {
		results = results.filter((p) => p.category === category);
	}

	if (minPrice !== undefined) {
		results = results.filter((p) => p.price >= minPrice);
	}

	if (maxPrice !== undefined) {
		results = results.filter((p) => p.price <= maxPrice);
	}

	return results;
};
