export interface Product {
	id: string;
	name: string;
	price: number;
	originalPrice: number;
	image: string;
	rating: number;
	reviews: number;
	description: string;
	category: string;
	inStock: boolean;
	quantity?: number;
}

export interface CartItem extends Product {
	cartQuantity: number;
}

export interface Order {
	id: string;
	items: CartItem[];
	totalPrice: number;
	status: "pending" | "confirmed" | "shipped" | "delivered";
	createdAt: string;
	deliveryDate?: string;
}

export interface User {
	id: string;
	name: string;
	email: string;
	phone: string;
	address: string;
	city: string;
	zipCode: string;
}

export interface Address {
	id: string;
	name: string;
	phone: string;
	street: string;
	city: string;
	state: string;
	zipCode: string;
	isDefault: boolean;
}
