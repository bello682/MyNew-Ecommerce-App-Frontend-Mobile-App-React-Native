import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";

interface BannerProps {
	title: string;
	subtitle?: string;
	icon?: keyof typeof Ionicons.glyphMap;
	backgroundColor?: string;
	onPress?: () => void;
	style?: any;
}

export const Banner: React.FC<BannerProps> = ({
	title,
	subtitle,
	icon = "gift",
	backgroundColor = Colors.primary,
	onPress,
	style,
}) => {
	return (
		<TouchableOpacity
			style={[styles.container, style]}
			onPress={onPress}
			activeOpacity={0.8}>
			<View style={[styles.content, { backgroundColor }]}>
				<View style={styles.textContainer}>
					<Text style={styles.title}>{title}</Text>
					{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
				</View>
				{icon && (
					<Ionicons
						name={icon}
						size={48}
						color={Colors.white}
						style={styles.icon}
					/>
				)}
			</View>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	container: {
		marginHorizontal: Spacing.lg,
		marginVertical: Spacing.md,
		borderRadius: BorderRadius.xl,
		overflow: "hidden",
	},
	content: {
		padding: Spacing.xl,
		minHeight: 120,
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		borderRadius: BorderRadius.xl,
	},
	textContainer: {
		flex: 1,
	},
	title: {
		fontSize: FontSizes.xxl,
		fontWeight: "700",
		color: Colors.white,
		marginBottom: Spacing.sm,
	},
	subtitle: {
		fontSize: FontSizes.md,
		color: Colors.white,
		opacity: 0.9,
	},
	icon: {
		marginLeft: Spacing.lg,
	},
});
