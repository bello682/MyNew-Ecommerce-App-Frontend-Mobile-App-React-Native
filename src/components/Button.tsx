import React from "react";
import {
	TouchableOpacity,
	Text,
	StyleSheet,
	ViewStyle,
	TextStyle,
} from "react-native";
import { Colors, Spacing, BorderRadius, FontSizes } from "../styles/theme";

interface ButtonProps {
	title: string;
	onPress: () => void;
	variant?: "primary" | "secondary" | "danger";
	disabled?: boolean;
	style?: ViewStyle;
	textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
	title,
	onPress,
	variant = "primary",
	disabled = false,
	style,
	textStyle,
}) => {
	const getBackgroundColor = () => {
		if (disabled) return Colors.gray300;
		switch (variant) {
			case "primary":
				return Colors.primary;
			case "secondary":
				return Colors.secondary;
			case "danger":
				return Colors.danger;
			default:
				return Colors.primary;
		}
	};

	return (
		<TouchableOpacity
			style={[
				styles.button,
				{ backgroundColor: getBackgroundColor() },
				disabled && styles.disabled,
				style,
			]}
			onPress={onPress}
			disabled={disabled}
			activeOpacity={0.8}>
			<Text style={[styles.text, textStyle]}>{title}</Text>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	button: {
		paddingVertical: Spacing.md,
		paddingHorizontal: Spacing.lg,
		borderRadius: BorderRadius.md,
		alignItems: "center",
		justifyContent: "center",
	},
	disabled: {
		opacity: 0.6,
	},
	text: {
		color: Colors.white,
		fontSize: FontSizes.lg,
		fontWeight: "700",
	},
});
