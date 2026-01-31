import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, Product } from "../types";
import {
	addToCartThunk,
	clearCartThunk,
	fetchCart,
	removeFromCartThunk,
	updateCartItemThunk,
} from "./thunks";

interface CartState {
	items: CartItem[];
	totalPrice: number;
	totalItems: number;
	loading: boolean;
	error: string | null;
}

const initialState: CartState = {
	items: [],
	totalPrice: 0,
	totalItems: 0,
	loading: false,
	error: null,
};

const calculateTotals = (items: CartItem[]) => {
	const totalItems = items.reduce((sum, item) => sum + item.cartQuantity, 0);
	const totalPrice = items.reduce(
		(sum, item) => sum + item.price * item.cartQuantity,
		0,
	);
	return { totalItems, totalPrice };
};

const cartSlice = createSlice({
	name: "cart",
	initialState,
	reducers: {
		addToCart: (state, action: PayloadAction<Product>) => {
			const existingItem = state.items.find(
				(item) => item.id === action.payload.id,
			);

			if (existingItem) {
				existingItem.cartQuantity += 1;
			} else {
				const cartItem: CartItem = { ...action.payload, cartQuantity: 1 };
				state.items.push(cartItem);
			}

			const { totalItems, totalPrice } = calculateTotals(state.items);
			state.totalItems = totalItems;
			state.totalPrice = totalPrice;
		},
		removeFromCart: (state, action: PayloadAction<string>) => {
			state.items = state.items.filter((item) => item.id !== action.payload);
			const { totalItems, totalPrice } = calculateTotals(state.items);
			state.totalItems = totalItems;
			state.totalPrice = totalPrice;
		},
		updateQuantity: (
			state,
			action: PayloadAction<{ id: string; quantity: number }>,
		) => {
			const item = state.items.find((item) => item.id === action.payload.id);
			if (item) {
				item.cartQuantity = action.payload.quantity;
				if (item.cartQuantity <= 0) {
					state.items = state.items.filter((i) => i.id !== action.payload.id);
				}
			}
			const { totalItems, totalPrice } = calculateTotals(state.items);
			state.totalItems = totalItems;
			state.totalPrice = totalPrice;
		},
		clearCart: (state) => {
			state.items = [];
			state.totalItems = 0;
			state.totalPrice = 0;
		},
		clearError: (state) => {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		// Fetch Cart
		builder
			.addCase(fetchCart.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchCart.fulfilled, (state, action: any) => {
				state.loading = false;
				state.items = action.payload;
				const { totalItems, totalPrice } = calculateTotals(action.payload);
				state.totalItems = totalItems;
				state.totalPrice = totalPrice;
			})
			.addCase(fetchCart.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Add to Cart
		builder
			.addCase(addToCartThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(addToCartThunk.fulfilled, (state, action: any) => {
				state.loading = false;
				state.items = action.payload;
				const { totalItems, totalPrice } = calculateTotals(action.payload);
				state.totalItems = totalItems;
				state.totalPrice = totalPrice;
			})
			.addCase(addToCartThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Update Cart Item
		builder
			.addCase(updateCartItemThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(updateCartItemThunk.fulfilled, (state, action: any) => {
				state.loading = false;
				state.items = action.payload;
				const { totalItems, totalPrice } = calculateTotals(action.payload);
				state.totalItems = totalItems;
				state.totalPrice = totalPrice;
			})
			.addCase(updateCartItemThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Remove from Cart
		builder
			.addCase(removeFromCartThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(removeFromCartThunk.fulfilled, (state, action: any) => {
				state.loading = false;
				state.items = action.payload;
				const { totalItems, totalPrice } = calculateTotals(action.payload);
				state.totalItems = totalItems;
				state.totalPrice = totalPrice;
			})
			.addCase(removeFromCartThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Clear Cart
		builder
			.addCase(clearCartThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(clearCartThunk.fulfilled, (state) => {
				state.loading = false;
				state.items = [];
				state.totalItems = 0;
				state.totalPrice = 0;
			})
			.addCase(clearCartThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export const {
	addToCart,
	removeFromCart,
	updateQuantity,
	clearCart,
	clearError,
} = cartSlice.actions;

export default cartSlice.reducer;
