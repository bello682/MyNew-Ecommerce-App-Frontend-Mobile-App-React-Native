import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../types";
import {
	fetchCategories,
	fetchProducts,
	getProductDetail,
	searchProducts,
} from "./thunks";

interface ProductsState {
	items: Product[];
	selectedProduct: Product | null;
	categories: string[];
	searchResults: Product[];
	loading: boolean;
	error: string | null;
	filterCategory: string;
}

const initialState: ProductsState = {
	items: [],
	selectedProduct: null,
	categories: [],
	searchResults: [],
	loading: false,
	error: null,
	filterCategory: "all",
};

const productsSlice = createSlice({
	name: "products",
	initialState,
	reducers: {
		setProducts: (state, action: PayloadAction<Product[]>) => {
			state.items = action.payload;
			state.loading = false;
		},
		setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
			state.selectedProduct = action.payload;
		},
		setLoading: (state, action: PayloadAction<boolean>) => {
			state.loading = action.payload;
		},
		setError: (state, action: PayloadAction<string | null>) => {
			state.error = action.payload;
		},
		setFilterCategory: (state, action: PayloadAction<string>) => {
			state.filterCategory = action.payload;
		},
		clearError: (state) => {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		// Fetch Products
		builder
			.addCase(fetchProducts.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchProducts.fulfilled, (state, action: any) => {
				state.loading = false;
				state.items = action.payload;
			})
			.addCase(fetchProducts.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Get Product Detail
		builder
			.addCase(getProductDetail.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(getProductDetail.fulfilled, (state, action: any) => {
				state.loading = false;
				state.selectedProduct = action.payload;
			})
			.addCase(getProductDetail.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Search Products
		builder
			.addCase(searchProducts.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(searchProducts.fulfilled, (state, action: any) => {
				state.loading = false;
				state.searchResults = action.payload;
			})
			.addCase(searchProducts.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Fetch Categories
		builder
			.addCase(fetchCategories.pending, (state) => {
				state.loading = true;
			})
			.addCase(fetchCategories.fulfilled, (state, action: any) => {
				state.loading = false;
				state.categories = action.payload;
			})
			.addCase(fetchCategories.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export const {
	setProducts,
	setSelectedProduct,
	setLoading,
	setError,
	setFilterCategory,
	clearError,
} = productsSlice.actions;

export default productsSlice.reducer;
