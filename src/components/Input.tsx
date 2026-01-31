import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
	StyleSheet,
	Text,
	TextInput,
	TextInputProps,
	View,
	ViewStyle,
} from "react-native";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";

interface InputProps extends TextInputProps {
	placeholder: string;
	label?: string; // Added label prop
	icon?: keyof typeof Ionicons.glyphMap;
	containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
	placeholder,
	label,
	icon,
	containerStyle,
	...props
}) => {
	return (
		<View style={[styles.wrapper, containerStyle]}>
			{label && <Text style={styles.label}>{label}</Text>}
			<View style={styles.container}>
				{icon && <Ionicons name={icon} size={20} color={Colors.textLight} />}
				<TextInput
					style={[styles.input, icon && styles.inputWithIcon]}
					placeholder={placeholder}
					placeholderTextColor={Colors.textLight}
					{...props}
				/>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	wrapper: {
		marginHorizontal: Spacing.lg,
		marginVertical: Spacing.xs,
	},
	label: {
		fontSize: FontSizes.sm,
		color: Colors.textLight,
		marginBottom: Spacing.xs,
		fontWeight: "600",
	},
	container: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: Colors.light,
		borderRadius: BorderRadius.md,
		paddingHorizontal: Spacing.md,
		borderWidth: 1,
		borderColor: Colors.gray300,
	},
	input: {
		flex: 1,
		paddingVertical: Spacing.md,
		fontSize: FontSizes.md,
		color: Colors.text,
	},
	inputWithIcon: {
		marginLeft: Spacing.md,
	},
});
