import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Product } from "../types";
import {
	Colors,
	Spacing,
	BorderRadius,
	Shadows,
	FontSizes,
} from "../styles/theme";

interface ProductCardProps {
	product: Product;
	onPress: () => void;
	onAddToCart: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
	product,
	onPress,
	onAddToCart,
}) => {
	const discount = Math.round(
		((product.originalPrice - product.price) / product.originalPrice) * 100,
	);

	return (
		<TouchableOpacity
			style={styles.container}
			onPress={onPress}
			activeOpacity={0.8}>
			<View style={styles.imageContainer}>
				<Image source={{ uri: product.image }} style={styles.image} />
				{discount > 0 && (
					<View style={styles.discountBadge}>
						<Text style={styles.discountText}>-{discount}%</Text>
					</View>
				)}
			</View>

			<View style={styles.content}>
				<Text style={styles.name} numberOfLines={2}>
					{product.name}
				</Text>

				<View style={styles.ratingContainer}>
					<Ionicons name='star' size={14} color={Colors.warning} />
					<Text style={styles.rating}>{product.rating}</Text>
					<Text style={styles.reviews}>({product.reviews})</Text>
				</View>

				<View style={styles.priceContainer}>
					<Text style={styles.price}>${product.price.toFixed(2)}</Text>
					<Text style={styles.originalPrice}>
						${product.originalPrice.toFixed(2)}
					</Text>
				</View>

				<TouchableOpacity
					style={styles.addButton}
					onPress={onAddToCart}
					activeOpacity={0.7}>
					<Ionicons name='add' size={20} color={Colors.white} />
					<Text style={styles.addButtonText}>Add</Text>
				</TouchableOpacity>
			</View>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: Colors.white,
		borderRadius: BorderRadius.lg,
		margin: Spacing.sm,
		overflow: "hidden",
		...Shadows.medium,
	},
	imageContainer: {
		position: "relative",
		backgroundColor: Colors.light,
		height: 150,
	},
	image: {
		width: "100%",
		height: "100%",
		resizeMode: "cover",
	},
	discountBadge: {
		position: "absolute",
		top: Spacing.sm,
		right: Spacing.sm,
		backgroundColor: Colors.danger,
		paddingHorizontal: Spacing.sm,
		paddingVertical: 4,
		borderRadius: BorderRadius.sm,
	},
	discountText: {
		color: Colors.white,
		fontSize: FontSizes.xs,
		fontWeight: "600",
	},
	content: {
		padding: Spacing.md,
	},
	name: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
		marginBottom: Spacing.xs,
		height: 35,
	},
	ratingContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: Spacing.sm,
	},
	rating: {
		marginLeft: Spacing.xs,
		fontSize: FontSizes.sm,
		fontWeight: "600",
		color: Colors.text,
	},
	reviews: {
		marginLeft: Spacing.xs,
		fontSize: FontSizes.xs,
		color: Colors.textLight,
	},
	priceContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: Spacing.md,
	},
	price: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.primary,
		marginRight: Spacing.sm,
	},
	originalPrice: {
		fontSize: FontSizes.sm,
		color: Colors.textLight,
		textDecorationLine: "line-through",
	},
	addButton: {
		backgroundColor: Colors.primary,
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center",
		paddingVertical: Spacing.sm,
		borderRadius: BorderRadius.md,
	},
	addButtonText: {
		color: Colors.white,
		marginLeft: Spacing.xs,
		fontWeight: "600",
		fontSize: FontSizes.md,
	},
});
