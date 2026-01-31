import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Address, User } from "../types";
import {
	addAddressThunk,
	deleteAddressThunk,
	fetchAddresses,
	getCurrentUser,
	loginUser,
	signupUser,
	updateAddressThunk,
	updateUserProfile,
} from "./thunks";

interface UserState {
	user: User | null;
	addresses: Address[];
	selectedAddress: Address | null;
	isLoggedIn: boolean;
	token: string | null;
	loading: boolean;
	error: string | null;
}

const initialState: UserState = {
	user: null,
	addresses: [],
	selectedAddress: null,
	isLoggedIn: false,
	token: null,
	loading: false,
	error: null,
};

const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		setUser: (state, action: PayloadAction<User>) => {
			state.user = action.payload;
			state.isLoggedIn = true;
		},
		setToken: (state, action: PayloadAction<string>) => {
			state.token = action.payload;
		},
		updateUser: (state, action: PayloadAction<Partial<User>>) => {
			if (state.user) {
				state.user = { ...state.user, ...action.payload };
			}
		},
		logout: (state) => {
			state.user = null;
			state.isLoggedIn = false;
			state.token = null;
			state.addresses = [];
			state.selectedAddress = null;
			state.error = null;
		},
		addAddress: (state, action: PayloadAction<Address>) => {
			state.addresses.push(action.payload);
			if (action.payload.isDefault) {
				state.addresses.forEach((addr) => {
					if (addr.id !== action.payload.id) {
						addr.isDefault = false;
					}
				});
				state.selectedAddress = action.payload;
			}
		},
		updateAddress: (state, action: PayloadAction<Address>) => {
			const index = state.addresses.findIndex(
				(addr) => addr.id === action.payload.id,
			);
			if (index !== -1) {
				state.addresses[index] = action.payload;
			}
		},
		removeAddress: (state, action: PayloadAction<string>) => {
			state.addresses = state.addresses.filter(
				(addr) => addr.id !== action.payload,
			);
		},
		setSelectedAddress: (state, action: PayloadAction<Address>) => {
			state.selectedAddress = action.payload;
		},
		clearError: (state) => {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		// Login
		builder
			.addCase(loginUser.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(loginUser.fulfilled, (state, action: any) => {
				state.loading = false;
				state.user = action.payload.user;
				state.token = action.payload.token;
				state.isLoggedIn = true;
			})
			.addCase(loginUser.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
				state.isLoggedIn = false;
			});

		// Signup
		builder
			.addCase(signupUser.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(signupUser.fulfilled, (state, action: any) => {
				state.loading = false;
				state.user = action.payload.user;
				state.token = action.payload.token;
				state.isLoggedIn = true;
			})
			.addCase(signupUser.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Get Current User
		builder
			.addCase(getCurrentUser.pending, (state) => {
				state.loading = true;
			})
			.addCase(getCurrentUser.fulfilled, (state, action: any) => {
				state.loading = false;
				state.user = action.payload;
			})
			.addCase(getCurrentUser.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Update Profile
		builder
			.addCase(updateUserProfile.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(updateUserProfile.fulfilled, (state, action: any) => {
				state.loading = false;
				state.user = action.payload;
			})
			.addCase(updateUserProfile.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Fetch Addresses
		builder
			.addCase(fetchAddresses.pending, (state) => {
				state.loading = true;
			})
			.addCase(fetchAddresses.fulfilled, (state, action: any) => {
				state.loading = false;
				state.addresses = action.payload;
			})
			.addCase(fetchAddresses.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Add Address
		builder
			.addCase(addAddressThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(addAddressThunk.fulfilled, (state, action: any) => {
				state.loading = false;
				state.addresses.push(action.payload);
			})
			.addCase(addAddressThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Update Address
		builder
			.addCase(updateAddressThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(updateAddressThunk.fulfilled, (state, action: any) => {
				const index = state.addresses.findIndex(
					(a) => a.id === action.payload.id,
				);
				if (index !== -1) {
					state.addresses[index] = action.payload;
				}
				state.loading = false;
			})
			.addCase(updateAddressThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});

		// Delete Address
		builder
			.addCase(deleteAddressThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(deleteAddressThunk.fulfilled, (state, action: any) => {
				state.addresses = state.addresses.filter(
					(a) => a.id !== action.meta.arg,
				);
				state.loading = false;
			})
			.addCase(deleteAddressThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export const {
	setUser,
	setToken,
	updateUser,
	logout,
	addAddress,
	updateAddress,
	removeAddress,
	setSelectedAddress,
	clearError,
} = userSlice.actions;

export default userSlice.reducer;
