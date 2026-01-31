import React from "react";
// 1. Removed SafeAreaView from 'react-native'
import { StyleSheet, Text, View } from "react-native";
// 2. Imported from the correct library
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, FontSizes, Spacing } from "../styles/theme";

interface HeaderProps {
	title: string;
	onBackPress?: () => void;
	rightIcon?: keyof typeof Ionicons.glyphMap;
	onRightPress?: () => void;
	showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
	title,
	onBackPress,
	rightIcon,
	onRightPress,
	showBack = true,
}) => {
	return (
		/* edges={['top']} ensures it only pads the status bar, not the bottom of the screen */
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<View style={styles.container}>
				{showBack && (
					<Ionicons
						name='arrow-back'
						size={24}
						color={Colors.text}
						onPress={onBackPress}
					/>
				)}

				<Text style={styles.title}>{title}</Text>

				{rightIcon && (
					<Ionicons
						name={rightIcon}
						size={24}
						color={Colors.text}
						onPress={onRightPress}
					/>
				)}

				{!rightIcon && <View style={styles.rightPlaceholder} />}
			</View>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	safeArea: {
		backgroundColor: Colors.white,
		/* Removed manual StatusBar.currentHeight padding as it's now handled by the component */
	},
	container: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.lg,
		backgroundColor: Colors.white,
	},
	title: {
		fontSize: FontSizes.xl,
		fontWeight: "700",
		color: Colors.text,
		flex: 1,
		textAlign: "center",
	},
	rightPlaceholder: {
		width: 24,
	},
});
