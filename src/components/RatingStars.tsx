import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Colors, Spacing } from "../styles/theme";

interface RatingStarsProps {
	rating: number;
	size?: number;
	showCount?: boolean;
	reviewCount?: number;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
	rating,
	size = 16,
	showCount = false,
	reviewCount = 0,
}) => {
	const fullStars = Math.floor(rating);
	const hasHalfStar = rating % 1 !== 0;

	return (
		<View style={styles.container}>
			<View style={styles.starsContainer}>
				{[1, 2, 3, 4, 5].map((star) => (
					<MaterialIcons
						key={star}
						name={
							star <= fullStars
								? "star"
								: star === fullStars + 1 && hasHalfStar
									? "star-half"
									: "star-outline"
						}
						size={size}
						color={star <= Math.ceil(rating) ? Colors.warning : Colors.gray300}
						style={{ marginRight: Spacing.xs }}
					/>
				))}
			</View>
			{showCount && (
				<View style={styles.textContainer}>
					<Text style={styles.rating}>{rating.toFixed(1)}</Text>
					{reviewCount > 0 && <Text style={styles.count}>({reviewCount})</Text>}
				</View>
			)}
		</View>
	);
};

import { Text } from "react-native";
import { FontSizes } from "../styles/theme";

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
	},
	starsContainer: {
		flexDirection: "row",
		alignItems: "center",
	},
	textContainer: {
		marginLeft: Spacing.sm,
		flexDirection: "row",
	},
	rating: {
		fontSize: FontSizes.sm,
		fontWeight: "600",
		color: Colors.text,
	},
	count: {
		fontSize: FontSizes.sm,
		color: Colors.textLight,
		marginLeft: Spacing.xs,
	},
});
