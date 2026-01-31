import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Order } from "../types";
import {
	cancelOrderThunk,
	createOrderThunk,
	fetchUserOrders,
	getOrderDetail,
} from "./thunks";

interface OrderState {
	orders: Order[];
	currentOrder: Order | null;
	loading: boolean;
	error: string | null;
}

const initialState: OrderState = {
	orders: [],
	currentOrder: null,
	loading: false,
	error: null,
};

const orderSlice = createSlice({
	name: "order",
	initialState,
	reducers: {
		createOrder: (state, action: PayloadAction<Order>) => {
			state.orders.push(action.payload);
			state.currentOrder = action.payload;
		},
		setOrders: (state, action: PayloadAction<Order[]>) => {
			state.orders = action.payload;
		},
		updateOrderStatus: (
			state,
			action: PayloadAction<{ orderId: string; status: Order["status"] }>,
		) => {
			const order = state.orders.find((o) => o.id === action.payload.orderId);
			if (order) {
				order.status = action.payload.status;
			}
		},
		setLoading: (state, action: PayloadAction<boolean>) => {
			state.loading = action.payload;
		},
		setError: (state, action: PayloadAction<string | null>) => {
			state.error = action.payload;
		},
		clearError: (state) => {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		// Create Order
		builder
			.addCase(createOrderThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(createOrderThunk.fulfilled, (state, action: any) => {
				state.loading = false;
				state.orders.push(action.payload);
				state.currentOrder = action.payload;
			})
			.addCase(createOrderThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Fetch User Orders
		builder
			.addCase(fetchUserOrders.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchUserOrders.fulfilled, (state, action: any) => {
				state.loading = false;
				state.orders = action.payload;
			})
			.addCase(fetchUserOrders.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Get Order Detail
		builder
			.addCase(getOrderDetail.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(getOrderDetail.fulfilled, (state, action: any) => {
				state.loading = false;
				state.currentOrder = action.payload;
			})
			.addCase(getOrderDetail.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Cancel Order
		builder
			.addCase(cancelOrderThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(cancelOrderThunk.fulfilled, (state, action: any) => {
				state.loading = false;
				const index = state.orders.findIndex((o) => o.id === action.payload.id);
				if (index !== -1) {
					state.orders[index] = action.payload;
				}
				if (state.currentOrder?.id === action.payload.id) {
					state.currentOrder = action.payload;
				}
			})
			.addCase(cancelOrderThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export const {
	createOrder,
	setOrders,
	updateOrderStatus,
	setLoading,
	setError,
	clearError,
} = orderSlice.actions;

export default orderSlice.reducer;
