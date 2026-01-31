import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CartItem } from "../types";
import { Colors, Spacing, BorderRadius, FontSizes } from "../styles/theme";

interface CartItemComponentProps {
	item: CartItem;
	onIncrement: () => void;
	onDecrement: () => void;
	onRemove: () => void;
}

export const CartItemComponent: React.FC<CartItemComponentProps> = ({
	item,
	onIncrement,
	onDecrement,
	onRemove,
}) => {
	const itemTotal = item.price * item.cartQuantity;

	return (
		<View style={styles.container}>
			<Image source={{ uri: item.image }} style={styles.image} />

			<View style={styles.details}>
				<Text style={styles.name} numberOfLines={2}>
					{item.name}
				</Text>
				<Text style={styles.price}>${item.price.toFixed(2)}</Text>

				<View style={styles.quantityContainer}>
					<TouchableOpacity style={styles.quantityButton} onPress={onDecrement}>
						<Ionicons name='remove' size={16} color={Colors.primary} />
					</TouchableOpacity>

					<Text style={styles.quantity}>{item.cartQuantity}</Text>

					<TouchableOpacity style={styles.quantityButton} onPress={onIncrement}>
						<Ionicons name='add' size={16} color={Colors.primary} />
					</TouchableOpacity>
				</View>
			</View>

			<View style={styles.rightSection}>
				<Text style={styles.totalPrice}>${itemTotal.toFixed(2)}</Text>
				<TouchableOpacity style={styles.removeButton} onPress={onRemove}>
					<Ionicons name='trash-outline' size={20} color={Colors.danger} />
				</TouchableOpacity>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		backgroundColor: Colors.white,
		borderRadius: BorderRadius.md,
		padding: Spacing.md,
		marginHorizontal: Spacing.lg,
		marginVertical: Spacing.sm,
		alignItems: "center",
	},
	image: {
		width: 80,
		height: 80,
		borderRadius: BorderRadius.md,
		resizeMode: "cover",
	},
	details: {
		flex: 1,
		marginLeft: Spacing.lg,
	},
	name: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
		marginBottom: Spacing.xs,
	},
	price: {
		fontSize: FontSizes.md,
		fontWeight: "700",
		color: Colors.primary,
		marginBottom: Spacing.sm,
	},
	quantityContainer: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: Colors.light,
		borderRadius: BorderRadius.md,
		paddingHorizontal: Spacing.sm,
		alignSelf: "flex-start",
	},
	quantityButton: {
		padding: Spacing.xs,
	},
	quantity: {
		marginHorizontal: Spacing.md,
		fontWeight: "600",
		fontSize: FontSizes.md,
		color: Colors.text,
	},
	rightSection: {
		marginLeft: Spacing.md,
		alignItems: "center",
	},
	totalPrice: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.primary,
		marginBottom: Spacing.md,
	},
	removeButton: {
		padding: Spacing.xs,
	},
});
