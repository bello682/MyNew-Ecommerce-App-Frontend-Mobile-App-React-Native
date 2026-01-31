import { createAsyncThunk } from "@reduxjs/toolkit";
import * as addressApi from "../services/addressApi";
import * as api from "../services/api";
import * as authApi from "../services/authService";
import * as cartApi from "../services/cartApi";
import * as orderApi from "../services/orderApi";
import * as wishlistApi from "../services/wishlistApi";

// Auth Thunks
export const loginUser = createAsyncThunk(
	"user/login",
	async (
		credentials: { email: string; password: string },
		{ rejectWithValue },
	) => {
		try {
			const response = await authApi.login(credentials);
			return response;
		} catch (error: any) {
			return rejectWithValue(error.response?.data?.message || "Login failed");
		}
	},
);

export const signupUser = createAsyncThunk(
	"user/signup",
	async (
		data: { name: string; email: string; password: string; phone?: string },
		{ rejectWithValue },
	) => {
		try {
			const response = await authApi.signup(data);
			return response;
		} catch (error: any) {
			return rejectWithValue(error.response?.data?.message || "Signup failed");
		}
	},
);

export const getCurrentUser = createAsyncThunk(
	"user/getCurrentUser",
	async (_, { rejectWithValue }) => {
		try {
			const response = await authApi.getCurrentUser();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch user",
			);
		}
	},
);

export const updateUserProfile = createAsyncThunk(
	"user/updateProfile",
	async (data: any, { rejectWithValue }) => {
		try {
			const response = await authApi.updateProfile(data);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to update profile",
			);
		}
	},
);

// Product Thunks
export const fetchProducts = createAsyncThunk(
	"products/fetchProducts",
	async (
		params: {
			category?: string;
			sortBy?: string;
			page?: number;
			limit?: number;
		} = {},
		{ rejectWithValue },
	) => {
		try {
			const response = await api.getProducts(
				params.category,
				params.sortBy,
				params.page,
				params.limit,
			);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch products",
			);
		}
	},
);

export const getProductDetail = createAsyncThunk(
	"products/getProductDetail",
	async (productId: string, { rejectWithValue }) => {
		try {
			const response = await api.getProductById(productId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch product",
			);
		}
	},
);

export const searchProducts = createAsyncThunk(
	"products/search",
	async (
		params: {
			query: string;
			category?: string;
			minPrice?: number;
			maxPrice?: number;
		},
		{ rejectWithValue },
	) => {
		try {
			const response = await api.searchProducts(
				params.query,
				params.category,
				params.minPrice,
				params.maxPrice,
			);
			return response;
		} catch (error: any) {
			return rejectWithValue(error.response?.data?.message || "Search failed");
		}
	},
);

export const fetchCategories = createAsyncThunk(
	"products/fetchCategories",
	async (_, { rejectWithValue }) => {
		try {
			const response = await api.getCategories();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch categories",
			);
		}
	},
);

// Cart Thunks
export const fetchCart = createAsyncThunk(
	"cart/fetchCart",
	async (_, { rejectWithValue }) => {
		try {
			const response = await cartApi.getCart();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch cart",
			);
		}
	},
);

export const addToCartThunk = createAsyncThunk(
	"cart/addToCart",
	async (
		params: { productId: string; quantity: number },
		{ rejectWithValue },
	) => {
		try {
			const response = await cartApi.addToCart(
				params.productId,
				params.quantity,
			);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to add to cart",
			);
		}
	},
);

export const updateCartItemThunk = createAsyncThunk(
	"cart/updateCartItem",
	async (
		params: { productId: string; quantity: number },
		{ rejectWithValue },
	) => {
		try {
			const response = await cartApi.updateCartItem(
				params.productId,
				params.quantity,
			);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to update cart",
			);
		}
	},
);

export const removeFromCartThunk = createAsyncThunk(
	"cart/removeFromCart",
	async (productId: string, { rejectWithValue }) => {
		try {
			const response = await cartApi.removeFromCart(productId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to remove from cart",
			);
		}
	},
);

export const clearCartThunk = createAsyncThunk(
	"cart/clearCart",
	async (_, { rejectWithValue }) => {
		try {
			const response = await cartApi.clearCart();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to clear cart",
			);
		}
	},
);

// Order Thunks
export const createOrderThunk = createAsyncThunk(
	"orders/createOrder",
	async (
		params: { items: any[]; shippingAddress: any; paymentMethod?: string },
		{ rejectWithValue },
	) => {
		try {
			const response = await orderApi.createOrder(
				params.items,
				params.shippingAddress,
				params.paymentMethod,
			);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create order",
			);
		}
	},
);

export const fetchUserOrders = createAsyncThunk(
	"orders/fetchUserOrders",
	async (_, { rejectWithValue }) => {
		try {
			const response = await orderApi.getOrders();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch orders",
			);
		}
	},
);

export const getOrderDetail = createAsyncThunk(
	"orders/getOrderDetail",
	async (orderId: string, { rejectWithValue }) => {
		try {
			const response = await orderApi.getOrderById(orderId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch order",
			);
		}
	},
);

export const cancelOrderThunk = createAsyncThunk(
	"orders/cancelOrder",
	async (orderId: string, { rejectWithValue }) => {
		try {
			const response = await orderApi.cancelOrder(orderId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to cancel order",
			);
		}
	},
);

// Wishlist Thunks
export const fetchWishlist = createAsyncThunk(
	"wishlist/fetchWishlist",
	async (_, { rejectWithValue }) => {
		try {
			const response = await wishlistApi.getWishlist();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch wishlist",
			);
		}
	},
);

export const addToWishlistThunk = createAsyncThunk(
	"wishlist/addToWishlist",
	async (productId: string, { rejectWithValue }) => {
		try {
			const response = await wishlistApi.addToWishlist(productId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to add to wishlist",
			);
		}
	},
);

export const removeFromWishlistThunk = createAsyncThunk(
	"wishlist/removeFromWishlist",
	async (productId: string, { rejectWithValue }) => {
		try {
			const response = await wishlistApi.removeFromWishlist(productId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to remove from wishlist",
			);
		}
	},
);

// Address Thunks
export const fetchAddresses = createAsyncThunk(
	"addresses/fetchAddresses",
	async (_, { rejectWithValue }) => {
		try {
			const response = await addressApi.getAddresses();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch addresses",
			);
		}
	},
);

export const addAddressThunk = createAsyncThunk(
	"addresses/addAddress",
	async (address: any, { rejectWithValue }) => {
		try {
			const response = await addressApi.addAddress(address);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to add address",
			);
		}
	},
);

export const updateAddressThunk = createAsyncThunk(
	"addresses/updateAddress",
	async (params: { id: string; address: any }, { rejectWithValue }) => {
		try {
			const response = await addressApi.updateAddress(
				params.id,
				params.address,
			);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to update address",
			);
		}
	},
);

export const deleteAddressThunk = createAsyncThunk(
	"addresses/deleteAddress",
	async (addressId: string, { rejectWithValue }) => {
		try {
			const response = await addressApi.deleteAddress(addressId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to delete address",
			);
		}
	},
);
