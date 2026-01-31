import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./index";

// Custom hooks with proper typing
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// User hooks
export const useUser = () => useAppSelector((state) => state.user.user);
export const useIsLoggedIn = () =>
	useAppSelector((state) => state.user.isLoggedIn);
export const useUserLoading = () =>
	useAppSelector((state) => state.user.loading);
export const useUserError = () => useAppSelector((state) => state.user.error);
export const useAddresses = () =>
	useAppSelector((state) => state.user.addresses);
export const useSelectedAddress = () =>
	useAppSelector((state) => state.user.selectedAddress);

// Product hooks
export const useProducts = () =>
	useAppSelector((state) => state.products.items);
export const useSelectedProduct = () =>
	useAppSelector((state) => state.products.selectedProduct);
export const useProductsLoading = () =>
	useAppSelector((state) => state.products.loading);
export const useProductsError = () =>
	useAppSelector((state) => state.products.error);
export const useCategories = () =>
	useAppSelector((state) => state.products.categories);
export const useSearchResults = () =>
	useAppSelector((state) => state.products.searchResults);

// Cart hooks
export const useCart = () => useAppSelector((state) => state.cart.items);
export const useCartTotal = () =>
	useAppSelector((state) => state.cart.totalPrice);
export const useCartItems = () =>
	useAppSelector((state) => state.cart.totalItems);
export const useCartLoading = () =>
	useAppSelector((state) => state.cart.loading);
export const useCartError = () => useAppSelector((state) => state.cart.error);

// Order hooks
export const useOrders = () => useAppSelector((state) => state.order.orders);
export const useCurrentOrder = () =>
	useAppSelector((state) => state.order.currentOrder);
export const useOrdersLoading = () =>
	useAppSelector((state) => state.order.loading);
export const useOrdersError = () =>
	useAppSelector((state) => state.order.error);

// Wishlist hooks
export const useWishlist = () =>
	useAppSelector((state) => state.wishlist.items);
export const useWishlistLoading = () =>
	useAppSelector((state) => state.wishlist.loading);
export const useWishlistError = () =>
	useAppSelector((state) => state.wishlist.error);
