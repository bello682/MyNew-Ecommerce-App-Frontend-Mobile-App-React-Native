import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../slices/cartSlice";
import orderReducer from "../slices/orderSlice";
import productsReducer from "../slices/productsSlice";
import userReducer from "../slices/userSlice";
import wishlistReducer from "../slices/wishlistSlice";

export const store = configureStore({
	reducer: {
		products: productsReducer,
		cart: cartReducer,
		user: userReducer,
		order: orderReducer,
		wishlist: wishlistReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
