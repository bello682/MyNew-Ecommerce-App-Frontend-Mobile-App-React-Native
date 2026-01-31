import { Product } from "../types";

export const MOCK_PRODUCTS: Product[] = [
	{
		id: "1",
		name: "Premium Wireless Headphones",
		price: 89.99,
		originalPrice: 129.99,
		image:
			"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
		rating: 4.5,
		reviews: 128,
		description:
			"High-quality wireless headphones with noise cancellation and 30-hour battery life.",
		category: "Electronics",
		inStock: true,
	},
	{
		id: "2",
		name: "Elegant Smartwatch",
		price: 199.99,
		originalPrice: 299.99,
		image:
			"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
		rating: 4.3,
		reviews: 95,
		description:
			"Feature-rich smartwatch with heart rate monitor and fitness tracking.",
		category: "Electronics",
		inStock: true,
	},
	{
		id: "3",
		name: "Comfortable Cotton T-Shirt",
		price: 24.99,
		originalPrice: 39.99,
		image:
			"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
		rating: 4.7,
		reviews: 234,
		description:
			"100% organic cotton t-shirt available in multiple colors and sizes.",
		category: "Clothing",
		inStock: true,
	},
	{
		id: "4",
		name: "Professional Camera",
		price: 599.99,
		originalPrice: 799.99,
		image:
			"https://images.unsplash.com/photo-1617638924702-92f37fcb0f6d?w=500&h=500&fit=crop",
		rating: 4.8,
		reviews: 87,
		description:
			"Professional DSLR camera with 4K video capability and advanced autofocus.",
		category: "Electronics",
		inStock: true,
	},
	{
		id: "5",
		name: "Ultra-Soft Pillow",
		price: 34.99,
		originalPrice: 49.99,
		image:
			"https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=500&h=500&fit=crop",
		rating: 4.6,
		reviews: 167,
		description:
			"Memory foam pillow designed for ultimate comfort and proper neck support.",
		category: "Home & Garden",
		inStock: true,
	},
	{
		id: "6",
		name: "Stylish Running Shoes",
		price: 79.99,
		originalPrice: 119.99,
		image:
			"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
		rating: 4.4,
		reviews: 312,
		description:
			"Lightweight running shoes with cushioned sole for maximum comfort.",
		category: "Sports",
		inStock: true,
	},
	{
		id: "7",
		name: "Portable Power Bank",
		price: 39.99,
		originalPrice: 59.99,
		image:
			"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
		rating: 4.5,
		reviews: 198,
		description: "20000mAh portable power bank with dual USB ports.",
		category: "Electronics",
		inStock: true,
	},
	{
		id: "8",
		name: "Modern Desk Lamp",
		price: 44.99,
		originalPrice: 69.99,
		image:
			"https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500&h=500&fit=crop",
		rating: 4.3,
		reviews: 76,
		description:
			"LED desk lamp with adjustable brightness and color temperature.",
		category: "Home & Garden",
		inStock: true,
	},
];

export const fetchProducts = async (): Promise<Product[]> => {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(MOCK_PRODUCTS);
		}, 800);
	});
};

export const fetchProductById = async (id: string): Promise<Product | null> => {
	return new Promise((resolve) => {
		setTimeout(() => {
			const product = MOCK_PRODUCTS.find((p) => p.id === id);
			resolve(product || null);
		}, 500);
	});
};

export const getProductsByCategory = async (
	category: string,
): Promise<Product[]> => {
	return new Promise((resolve) => {
		setTimeout(() => {
			if (category === "all") {
				resolve(MOCK_PRODUCTS);
			} else {
				resolve(MOCK_PRODUCTS.filter((p) => p.category === category));
			}
		}, 600);
	});
};

export const searchProducts = async (query: string): Promise<Product[]> => {
	return new Promise((resolve) => {
		setTimeout(() => {
			const lowerQuery = query.toLowerCase();
			resolve(
				MOCK_PRODUCTS.filter(
					(p) =>
						p.name.toLowerCase().includes(lowerQuery) ||
						p.description.toLowerCase().includes(lowerQuery),
				),
			);
		}, 500);
	});
};

export const CATEGORIES = [
	"all",
	"Electronics",
	"Clothing",
	"Home & Garden",
	"Sports",
];
