import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../types";
import {
	addToWishlistThunk,
	fetchWishlist,
	removeFromWishlistThunk,
} from "./thunks";

interface WishlistState {
	items: Product[];
	loading: boolean;
	error: string | null;
}

const initialState: WishlistState = {
	items: [],
	loading: false,
	error: null,
};

const wishlistSlice = createSlice({
	name: "wishlist",
	initialState,
	reducers: {
		addToWishlist: (state, action: PayloadAction<Product>) => {
			const exists = state.items.some((item) => item.id === action.payload.id);
			if (!exists) {
				state.items.push(action.payload);
			}
		},
		removeFromWishlist: (state, action: PayloadAction<string>) => {
			state.items = state.items.filter((item) => item.id !== action.payload);
		},
		clearError: (state) => {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		// Fetch Wishlist
		builder
			.addCase(fetchWishlist.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchWishlist.fulfilled, (state, action: any) => {
				state.loading = false;
				state.items = action.payload;
			})
			.addCase(fetchWishlist.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Add to Wishlist
		builder
			.addCase(addToWishlistThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(addToWishlistThunk.fulfilled, (state, action: any) => {
				state.loading = false;
				state.items = action.payload;
			})
			.addCase(addToWishlistThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Remove from Wishlist
		builder
			.addCase(removeFromWishlistThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(removeFromWishlistThunk.fulfilled, (state, action: any) => {
				state.loading = false;
				state.items = action.payload;
			})
			.addCase(removeFromWishlistThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export const { addToWishlist, removeFromWishlist, clearError } =
	wishlistSlice.actions;

export default wishlistSlice.reducer;
