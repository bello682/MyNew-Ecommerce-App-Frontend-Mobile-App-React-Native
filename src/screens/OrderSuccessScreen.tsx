import { MaterialIcons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";

interface OrderSuccessScreenProps {
	navigation: any;
	route: any;
}

export default function OrderSuccessScreen({
	navigation,
	route,
}: OrderSuccessScreenProps) {
	const { orderId } = route.params;

	useEffect(() => {
		// Auto-hide navigation if needed
		const unsubscribe = navigation.addListener("beforeRemove", (e: any) => {
			// Prevent going back to checkout
			if (e.data.action.type === "GO_BACK") {
				e.preventDefault();
			}
		});

		return unsubscribe;
	}, [navigation]);

	const handleContinueShopping = () => {
		navigation.navigate("HomeStack", { screen: "Home" });
	};

	const handleViewOrder = () => {
		navigation.navigate("ProfileStack", { screen: "Orders" });
	};

	return (
		<SafeAreaView style={styles.container} edges={["bottom"]}>
			<View style={styles.content}>
				{/* Success Icon */}
				<View style={styles.iconContainer}>
					<MaterialIcons name='check-circle' size={80} color={Colors.success} />
				</View>

				{/* Success Message */}
				<Text style={styles.title}>Order Placed Successfully!</Text>
				<Text style={styles.subtitle}>
					Thank you for your purchase. Your order has been confirmed.
				</Text>

				{/* Order ID */}
				<View style={styles.orderIdContainer}>
					<Text style={styles.orderIdLabel}>Order ID</Text>
					<Text style={styles.orderId}>{orderId}</Text>
				</View>

				{/* Order Details */}
				<View style={styles.detailsContainer}>
					<DetailRow
						icon='local-shipping'
						label='Estimated Delivery'
						value='3-5 business days'
					/>
					<DetailRow
						icon='mail'
						label='Confirmation Email'
						value='Sent to your email'
					/>
					<DetailRow
						icon='assignment'
						label='Track Order'
						value='Check status anytime'
					/>
				</View>

				{/* Action Buttons */}
				<View style={styles.buttonContainer}>
					<TouchableOpacity
						style={styles.primaryButton}
						onPress={handleViewOrder}>
						<MaterialIcons
							name='local-shipping'
							size={20}
							color={Colors.white}
						/>
						<Text style={styles.primaryButtonText}>View Order</Text>
					</TouchableOpacity>

					<TouchableOpacity
						style={styles.secondaryButton}
						onPress={handleContinueShopping}>
						<MaterialIcons
							name='shopping-bag'
							size={20}
							color={Colors.primary}
						/>
						<Text style={styles.secondaryButtonText}>Continue Shopping</Text>
					</TouchableOpacity>
				</View>
			</View>
		</SafeAreaView>
	);
}

const DetailRow = ({
	icon,
	label,
	value,
}: {
	icon: keyof typeof MaterialIcons.glyphMap;
	label: string;
	value: string;
}) => (
	<View style={styles.detailRow}>
		<MaterialIcons name={icon} size={24} color={Colors.primary} />
		<View style={styles.detailTextContainer}>
			<Text style={styles.detailLabel}>{label}</Text>
			<Text style={styles.detailValue}>{value}</Text>
		</View>
	</View>
);

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: Colors.background,
	},
	content: {
		flex: 1,
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.xl,
		justifyContent: "center",
		alignItems: "center",
	},
	iconContainer: {
		marginBottom: Spacing.xl,
		alignItems: "center",
		justifyContent: "center",
	},
	title: {
		fontSize: FontSizes.xxxl,
		fontWeight: "700",
		color: Colors.text,
		marginBottom: Spacing.md,
		textAlign: "center",
	},
	subtitle: {
		fontSize: FontSizes.md,
		color: Colors.textLight,
		textAlign: "center",
		marginBottom: Spacing.xl,
		lineHeight: 22,
	},
	orderIdContainer: {
		backgroundColor: Colors.white,
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.md,
		borderRadius: BorderRadius.lg,
		alignItems: "center",
		marginBottom: Spacing.xl,
		width: "100%",
	},
	orderIdLabel: {
		fontSize: FontSizes.sm,
		color: Colors.textLight,
		marginBottom: Spacing.xs,
	},
	orderId: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.primary,
	},
	detailsContainer: {
		width: "100%",
		backgroundColor: Colors.white,
		borderRadius: BorderRadius.lg,
		padding: Spacing.lg,
		marginBottom: Spacing.xl,
	},
	detailRow: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: Spacing.lg,
	},
	detailTextContainer: {
		marginLeft: Spacing.lg,
		flex: 1,
	},
	detailLabel: {
		fontSize: FontSizes.sm,
		color: Colors.textLight,
		marginBottom: Spacing.xs,
	},
	detailValue: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
	},
	buttonContainer: {
		width: "100%",
		gap: Spacing.md,
	},
	primaryButton: {
		backgroundColor: Colors.primary,
		flexDirection: "row",
		paddingVertical: Spacing.lg,
		paddingHorizontal: Spacing.lg,
		borderRadius: BorderRadius.lg,
		alignItems: "center",
		justifyContent: "center",
		gap: Spacing.md,
	},
	primaryButtonText: {
		color: Colors.white,
		fontSize: FontSizes.md,
		fontWeight: "700",
	},
	secondaryButton: {
		backgroundColor: Colors.light,
		flexDirection: "row",
		paddingVertical: Spacing.lg,
		paddingHorizontal: Spacing.lg,
		borderRadius: BorderRadius.lg,
		alignItems: "center",
		justifyContent: "center",
		gap: Spacing.md,
		borderWidth: 1,
		borderColor: Colors.primary,
	},
	secondaryButtonText: {
		color: Colors.primary,
		fontSize: FontSizes.md,
		fontWeight: "700",
	},
});
