import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors, FontSizes, Spacing } from "../styles/theme";

interface PriceProps {
	price: number;
	originalPrice?: number;
	size?: "sm" | "md" | "lg";
}

export const Price: React.FC<PriceProps> = ({
	price,
	originalPrice,
	size = "md",
}) => {
	const getSizeStyles = () => {
		switch (size) {
			case "sm":
				return {
					currentPrice: FontSizes.sm,
					originalPrice: FontSizes.xs,
				};
			case "lg":
				return {
					currentPrice: FontSizes.xxl,
					originalPrice: FontSizes.lg,
				};
			default:
				return {
					currentPrice: FontSizes.lg,
					originalPrice: FontSizes.md,
				};
		}
	};

	const sizeStyles = getSizeStyles();
	const discountPercent = originalPrice
		? Math.round(((originalPrice - price) / originalPrice) * 100)
		: 0;

	return (
		<View style={styles.container}>
			<Text
				style={[styles.currentPrice, { fontSize: sizeStyles.currentPrice }]}>
				${price.toFixed(2)}
			</Text>
			{originalPrice && originalPrice > price && (
				<View style={styles.originalPriceContainer}>
					<Text
						style={[
							styles.originalPrice,
							{ fontSize: sizeStyles.originalPrice },
						]}>
						${originalPrice.toFixed(2)}
					</Text>
					<Text style={styles.discount}>-{discountPercent}%</Text>
				</View>
			)}
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		gap: Spacing.sm,
	},
	currentPrice: {
		fontWeight: "700",
		color: Colors.primary,
	},
	originalPriceContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: Spacing.sm,
	},
	originalPrice: {
		textDecorationLine: "line-through",
		color: Colors.textLight,
	},
	discount: {
		fontSize: FontSizes.sm,
		fontWeight: "600",
		color: Colors.danger,
	},
});
