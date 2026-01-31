import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { FlatList, StatusBar, StyleSheet, Text, View } from "react-native";
// 1. Import SafeAreaView from 'react-native-safe-area-context'
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../components/Button";
import { CartItemComponent } from "../components/CartItem";
import { removeFromCart, updateQuantity } from "../slices/cartSlice";
import { AppDispatch, RootState } from "../store";
import { Colors, FontSizes, Spacing } from "../styles/theme";

interface Props {
	navigation: any;
}

export default function CartScreen({ navigation }: Props) {
	const dispatch = useDispatch<AppDispatch>();
	const { items, totalPrice, totalItems } = useSelector(
		(state: RootState) => state.cart,
	);

	const handleIncrement = (id: string) => {
		const item = items.find((i) => i.id === id);
		if (item) {
			dispatch(updateQuantity({ id, quantity: item.cartQuantity + 1 }));
		}
	};

	const handleDecrement = (id: string) => {
		const item = items.find((i) => i.id === id);
		if (item && item.cartQuantity > 1) {
			dispatch(updateQuantity({ id, quantity: item.cartQuantity - 1 }));
		}
	};

	const handleRemove = (id: string) => {
		dispatch(removeFromCart(id));
	};

	const handleCheckout = () => {
		if (items.length > 0) {
			navigation.navigate("Checkout");
		}
	};

	return (
		/* 2. Added edges to handle only the top area for the header */
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<StatusBar barStyle='dark-content' backgroundColor={Colors.white} />

			{/* Header */}
			<View style={styles.header}>
				<Text style={styles.title}>Shopping Cart</Text>
				{items.length > 0 && (
					<View style={styles.badge}>
						<Text style={styles.badgeText}>{totalItems}</Text>
					</View>
				)}
			</View>

			{items.length > 0 ? (
				<>
					{/* Cart Items */}
					<FlatList
						data={items}
						keyExtractor={(item) => item.id}
						renderItem={({ item }) => (
							<CartItemComponent
								item={item}
								onIncrement={() => handleIncrement(item.id)}
								onDecrement={() => handleDecrement(item.id)}
								onRemove={() => handleRemove(item.id)}
							/>
						)}
						contentContainerStyle={styles.listContent}
						showsVerticalScrollIndicator={false}
					/>

					{/* Summary */}
					<View style={styles.summaryContainer}>
						<View style={styles.summaryRow}>
							<Text style={styles.summaryLabel}>Subtotal:</Text>
							<Text style={styles.summaryValue}>${totalPrice.toFixed(2)}</Text>
						</View>

						<View style={styles.summaryRow}>
							<Text style={styles.summaryLabel}>Shipping:</Text>
							<Text style={styles.summaryValue}>$5.00</Text>
						</View>

						<View style={styles.divider} />

						<View style={styles.summaryRow}>
							<Text style={styles.totalLabel}>Total:</Text>
							<Text style={styles.totalValue}>
								${(totalPrice + 5).toFixed(2)}
							</Text>
						</View>

						<Button
							title='Proceed to Checkout'
							onPress={handleCheckout}
							style={styles.checkoutButton}
						/>
					</View>
				</>
			) : (
				<View style={styles.emptyContainer}>
					<Ionicons name='cart-outline' size={100} color={Colors.gray} />
					<Text style={styles.emptyTitle}>Your cart is empty</Text>
					<Text style={styles.emptyText}>
						Add items to your cart to get started
					</Text>
					<Button
						title='Continue Shopping'
						onPress={() => navigation.navigate("HomeStack", { screen: "Home" })}
						style={styles.continueButton}
					/>
				</View>
			)}
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: Colors.background,
	},
	header: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.lg,
		backgroundColor: Colors.white,
		borderBottomWidth: 1,
		borderBottomColor: Colors.gray200,
	},
	title: {
		fontSize: FontSizes.xl,
		fontWeight: "700",
		color: Colors.text,
	},
	badge: {
		backgroundColor: Colors.primary,
		borderRadius: 12,
		minWidth: 24,
		height: 24,
		justifyContent: "center",
		alignItems: "center",
	},
	badgeText: {
		color: Colors.white,
		fontSize: FontSizes.sm,
		fontWeight: "700",
	},
	listContent: {
		paddingVertical: Spacing.lg,
	},
	summaryContainer: {
		backgroundColor: Colors.white,
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.xl,
		borderTopWidth: 1,
		borderTopColor: Colors.gray200,
	},
	summaryRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: Spacing.md,
	},
	summaryLabel: {
		fontSize: FontSizes.md,
		color: Colors.textLight,
		fontWeight: "500",
	},
	summaryValue: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
	},
	divider: {
		height: 1,
		backgroundColor: Colors.gray300,
		marginVertical: Spacing.md,
	},
	totalLabel: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.text,
	},
	totalValue: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.primary,
	},
	checkoutButton: {
		marginTop: Spacing.lg,
	},
	emptyContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingHorizontal: Spacing.lg,
	},
	emptyTitle: {
		fontSize: FontSizes.xl,
		fontWeight: "700",
		color: Colors.text,
		marginTop: Spacing.lg,
	},
	emptyText: {
		fontSize: FontSizes.md,
		color: Colors.textLight,
		marginTop: Spacing.sm,
		textAlign: "center",
	},
	continueButton: {
		marginTop: Spacing.xl,
		alignSelf: "stretch",
	},
});
