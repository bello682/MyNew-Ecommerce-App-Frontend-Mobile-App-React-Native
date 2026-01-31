import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors, FontSizes, Spacing } from "../styles/theme";

interface EmptyStateProps {
	icon: keyof typeof MaterialIcons.glyphMap;
	title: string;
	subtitle?: string;
	actionLabel?: string;
	onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
	icon,
	title,
	subtitle,
	actionLabel,
	onAction,
}) => {
	return (
		<View style={styles.container}>
			<MaterialIcons
				name={icon}
				size={64}
				color={Colors.gray}
				style={styles.icon}
			/>
			<Text style={styles.title}>{title}</Text>
			{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
			{actionLabel && onAction && (
				<Text style={styles.action} onPress={onAction}>
					{actionLabel}
				</Text>
			)}
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingHorizontal: Spacing.lg,
	},
	icon: {
		marginBottom: Spacing.lg,
		opacity: 0.5,
	},
	title: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.text,
		marginBottom: Spacing.sm,
		textAlign: "center",
	},
	subtitle: {
		fontSize: FontSizes.md,
		color: Colors.textLight,
		textAlign: "center",
		marginBottom: Spacing.lg,
	},
	action: {
		fontSize: FontSizes.md,
		color: Colors.primary,
		fontWeight: "600",
		marginTop: Spacing.md,
	},
});
