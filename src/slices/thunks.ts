import { createAsyncThunk } from "@reduxjs/toolkit";
import * as addressService from "../services/addressApi";
import * as productService from "../services/api";
import * as authService from "../services/authService";
import * as cartService from "../services/cartApi";
import * as orderService from "../services/orderApi";
import * as wishlistService from "../services/wishlistApi";

// =====================
// AUTH THUNKS
// =====================

export const loginUser = createAsyncThunk(
	"user/loginUser",
	async (
		{ email, password }: { email: string; password: string },
		{ rejectWithValue },
	) => {
		try {
			const response = await authService.login({ email, password });
			return response;
		} catch (error: any) {
			return rejectWithValue(error.response?.data?.message || "Login failed");
		}
	},
);

export const signupUser = createAsyncThunk(
	"user/signupUser",
	async (
		{
			email,
			password,
			name,
		}: { email: string; password: string; name: string },
		{ rejectWithValue },
	) => {
		try {
			const response = await authService.signup({ email, password, name });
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
			const response = await authService.getCurrentUser();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch user",
			);
		}
	},
);

export const updateUserProfile = createAsyncThunk(
	"user/updateUserProfile",
	async (userData: any, { rejectWithValue }) => {
		try {
			const response = await authService.updateProfile(userData);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to update profile",
			);
		}
	},
);

// =====================
// PRODUCT THUNKS
// =====================

export const fetchProducts = createAsyncThunk(
	"products/fetchProducts",
	async (_, { rejectWithValue }) => {
		try {
			const response = await productService.getProducts();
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
			const response = await productService.getProductById(productId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch product",
			);
		}
	},
);

export const searchProducts = createAsyncThunk(
	"products/searchProducts",
	async (query: string, { rejectWithValue }) => {
		try {
			const response = await productService.searchProducts(query);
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
			const response = await productService.getCategories();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch categories",
			);
		}
	},
);

// =====================
// CART THUNKS
// =====================

export const fetchCart = createAsyncThunk(
	"cart/fetchCart",
	async (_, { rejectWithValue }) => {
		try {
			const response = await cartService.getCart();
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
		{ productId, quantity }: { productId: string; quantity: number },
		{ rejectWithValue },
	) => {
		try {
			const response = await cartService.addToCart(productId, quantity);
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
		{ productId, quantity }: { productId: string; quantity: number },
		{ rejectWithValue },
	) => {
		try {
			const response = await cartService.updateCartItem(productId, quantity);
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
			const response = await cartService.removeFromCart(productId);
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
			const response = await cartService.clearCart();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to clear cart",
			);
		}
	},
);

// =====================
// ORDER THUNKS
// =====================

export const createOrderThunk = createAsyncThunk(
	"order/createOrder",
	async (
		{ items, shippingAddress, paymentMethod = "card" }: any,
		{ rejectWithValue },
	) => {
		try {
			const response = await orderService.createOrder(
				items,
				shippingAddress,
				paymentMethod,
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
	"order/fetchUserOrders",
	async (_, { rejectWithValue }) => {
		try {
			const response = await orderService.getOrders();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch orders",
			);
		}
	},
);

export const getOrderDetail = createAsyncThunk(
	"order/getOrderDetail",
	async (orderId: string, { rejectWithValue }) => {
		try {
			const response = await orderService.getOrderById(orderId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch order",
			);
		}
	},
);

export const cancelOrderThunk = createAsyncThunk(
	"order/cancelOrder",
	async (orderId: string, { rejectWithValue }) => {
		try {
			const response = await orderService.cancelOrder(orderId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to cancel order",
			);
		}
	},
);

// =====================
// WISHLIST THUNKS
// =====================

export const fetchWishlist = createAsyncThunk(
	"wishlist/fetchWishlist",
	async (_, { rejectWithValue }) => {
		try {
			const response = await wishlistService.getWishlist();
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
			const response = await wishlistService.addToWishlist(productId);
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
			const response = await wishlistService.removeFromWishlist(productId);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to remove from wishlist",
			);
		}
	},
);

// =====================
// ADDRESS THUNKS
// =====================

export const fetchAddresses = createAsyncThunk(
	"user/fetchAddresses",
	async (_, { rejectWithValue }) => {
		try {
			const response = await addressService.getAddresses();
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch addresses",
			);
		}
	},
);

export const addAddressThunk = createAsyncThunk(
	"user/addAddress",
	async (addressData: any, { rejectWithValue }) => {
		try {
			const response = await addressService.addAddress(addressData);
			return response;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to add address",
			);
		}
	},
);

export const updateAddressThunk = createAsyncThunk(
	"user/updateAddress",
	async (
		{ addressId, addressData }: { addressId: string; addressData: any },
		{ rejectWithValue },
	) => {
		try {
			const response = await addressService.updateAddress(
				addressId,
				addressData,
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
	"user/deleteAddress",
	async (addressId: string, { rejectWithValue }) => {
		try {
			await addressService.deleteAddress(addressId);
			return addressId;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to delete address",
			);
		}
	},
);
