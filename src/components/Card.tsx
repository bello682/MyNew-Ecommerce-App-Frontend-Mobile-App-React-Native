import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { BorderRadius, Colors, Shadows } from "../styles/theme";

interface CardProps {
	children: React.ReactNode;
	style?: ViewStyle;
	shadow?: "small" | "medium" | "large";
	padding?: number;
}

export const Card: React.FC<CardProps> = ({
	children,
	style,
	shadow = "small",
	padding = 16,
}) => {
	return (
		<View style={[styles.card, { padding }, Shadows[shadow], style]}>
			{children}
		</View>
	);
};

const styles = StyleSheet.create({
	card: {
		backgroundColor: Colors.white,
		borderRadius: BorderRadius.lg,
		marginBottom: 12,
	},
});
