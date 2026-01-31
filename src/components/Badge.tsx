import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";

interface BadgeProps {
	label: string;
	variant?: "primary" | "success" | "warning" | "danger";
	size?: "sm" | "md" | "lg";
}

export const Badge: React.FC<BadgeProps> = ({
	label,
	variant = "primary",
	size = "md",
}) => {
	const getBackgroundColor = () => {
		switch (variant) {
			case "success":
				return Colors.success;
			case "warning":
				return Colors.warning;
			case "danger":
				return Colors.danger;
			default:
				return Colors.primary;
		}
	};

	const getSizeStyles = () => {
		switch (size) {
			case "sm":
				return {
					paddingHorizontal: Spacing.sm,
					paddingVertical: 2,
					fontSize: FontSizes.xs,
				};
			case "lg":
				return {
					paddingHorizontal: Spacing.lg,
					paddingVertical: Spacing.sm,
					fontSize: FontSizes.md,
				};
			default:
				return {
					paddingHorizontal: Spacing.md,
					paddingVertical: Spacing.xs,
					fontSize: FontSizes.sm,
				};
		}
	};

	return (
		<View
			style={[
				styles.badge,
				{ backgroundColor: getBackgroundColor() },
				getSizeStyles(),
			]}>
			<Text style={[styles.label, { fontSize: getSizeStyles().fontSize }]}>
				{label}
			</Text>
		</View>
	);
};

const styles = StyleSheet.create({
	badge: {
		borderRadius: BorderRadius.lg,
		alignSelf: "flex-start",
	},
	label: {
		color: Colors.white,
		fontWeight: "600",
	},
});
