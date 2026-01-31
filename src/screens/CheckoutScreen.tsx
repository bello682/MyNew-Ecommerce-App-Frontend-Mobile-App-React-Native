import React, { useState } from "react";
import {
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
// 1. Correct import for SDK 54
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../components/Button";
import { Header } from "../components/Header";
import { Input } from "../components/Input";
import { clearCart } from "../slices/cartSlice";
import { createOrder, setLoading } from "../slices/orderSlice";
import { AppDispatch, RootState } from "../store";
import {
	BorderRadius,
	Colors,
	FontSizes,
	Shadows,
	Spacing,
} from "../styles/theme";

interface Props {
	navigation: any;
}

export default function CheckoutScreen({ navigation }: Props) {
	const dispatch = useDispatch<AppDispatch>();
	const { items, totalPrice } = useSelector((state: RootState) => state.cart);
	const { user } = useSelector((state: RootState) => state.user);

	const [fullName, setFullName] = useState(user?.name || "");
	const [email, setEmail] = useState(user?.email || "");
	const [phone, setPhone] = useState(user?.phone || "");
	const [address, setAddress] = useState(user?.address || "");
	const [city, setCity] = useState(user?.city || "");
	const [zipCode, setZipCode] = useState(user?.zipCode || "");
	const [selectedPayment, setSelectedPayment] = useState("card");

	const shippingCost = 5;
	const finalTotal = totalPrice + shippingCost;

	const validateForm = () => {
		if (!fullName || !email || !phone || !address || !city || !zipCode) {
			alert("Please fill in all fields");
			return false;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			alert("Please enter a valid email");
			return false;
		}
		return true;
	};

	const handlePlaceOrder = async () => {
		if (!validateForm()) return;

		dispatch(setLoading(true));

		try {
			// Simulate order creation
			setTimeout(() => {
				const orderId = "ORD" + Date.now();
				const newOrder = {
					id: orderId,
					items,
					totalPrice: finalTotal,
					status: "confirmed" as const,
					createdAt: new Date().toISOString(),
					deliveryDate: new Date(
						Date.now() + 3 * 24 * 60 * 60 * 1000,
					).toISOString(),
				};

				dispatch(createOrder(newOrder));
				dispatch(clearCart());

				alert("Order placed successfully!");
				navigation.navigate("OrderSuccess", { orderId });
			}, 1500);
		} catch (error) {
			alert("Failed to place order. Please try again.");
		}
	};

	return (
		/* 2. edges={['top']} ensures the header sits correctly below the status bar */
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<Header
				title='Checkout'
				onBackPress={() => navigation.goBack()}
				showBack
			/>

			<ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
				{/* Delivery Address */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>Delivery Address</Text>
					<Input
						placeholder='Full Name'
						icon='person'
						value={fullName}
						onChangeText={setFullName}
					/>
					<Input
						placeholder='Email'
						icon='mail'
						value={email}
						onChangeText={setEmail}
						keyboardType='email-address'
					/>
					<Input
						placeholder='Phone'
						icon='call'
						value={phone}
						onChangeText={setPhone}
						keyboardType='phone-pad'
					/>
					<Input
						placeholder='Street Address'
						icon='location'
						value={address}
						onChangeText={setAddress}
					/>
					<Input
						placeholder='City'
						icon='home'
						value={city}
						onChangeText={setCity}
					/>
					<Input
						placeholder='Zip Code'
						icon='pin'
						value={zipCode}
						onChangeText={setZipCode}
						keyboardType='number-pad'
					/>
				</View>

				{/* Payment Method */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>Payment Method</Text>

					<TouchableOpacity
						style={[
							styles.paymentOption,
							selectedPayment === "card" && styles.paymentOptionActive,
						]}
						onPress={() => setSelectedPayment("card")}>
						<Ionicons
							name={
								selectedPayment === "card"
									? "checkmark-circle"
									: "radio-button-off"
							}
							size={24}
							color={selectedPayment === "card" ? Colors.primary : Colors.gray}
						/>
						<View style={styles.paymentContent}>
							<Text style={styles.paymentTitle}>Credit/Debit Card</Text>
							<Text style={styles.paymentDesc}>Visa, Mastercard, Amex</Text>
						</View>
					</TouchableOpacity>

					<TouchableOpacity
						style={[
							styles.paymentOption,
							selectedPayment === "wallet" && styles.paymentOptionActive,
						]}
						onPress={() => setSelectedPayment("wallet")}>
						<Ionicons
							name={
								selectedPayment === "wallet"
									? "checkmark-circle"
									: "radio-button-off"
							}
							size={24}
							color={
								selectedPayment === "wallet" ? Colors.primary : Colors.gray
							}
						/>
						<View style={styles.paymentContent}>
							<Text style={styles.paymentTitle}>Digital Wallet</Text>
							<Text style={styles.paymentDesc}>Apple Pay, Google Pay</Text>
						</View>
					</TouchableOpacity>

					<TouchableOpacity
						style={[
							styles.paymentOption,
							selectedPayment === "cod" && styles.paymentOptionActive,
						]}
						onPress={() => setSelectedPayment("cod")}>
						<Ionicons
							name={
								selectedPayment === "cod"
									? "checkmark-circle"
									: "radio-button-off"
							}
							size={24}
							color={selectedPayment === "cod" ? Colors.primary : Colors.gray}
						/>
						<View style={styles.paymentContent}>
							<Text style={styles.paymentTitle}>Cash on Delivery</Text>
							<Text style={styles.paymentDesc}>Pay when you receive</Text>
						</View>
					</TouchableOpacity>
				</View>

				{/* Order Summary */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>Order Summary</Text>

					<View style={styles.summaryBox}>
						<View style={styles.summaryRow}>
							<Text style={styles.summaryLabel}>
								Subtotal ({items.length} items):
							</Text>
							<Text style={styles.summaryValue}>${totalPrice.toFixed(2)}</Text>
						</View>

						<View style={styles.summaryRow}>
							<Text style={styles.summaryLabel}>Shipping:</Text>
							<Text style={styles.summaryValue}>
								${shippingCost.toFixed(2)}
							</Text>
						</View>

						<View style={styles.divider} />

						<View style={styles.summaryRow}>
							<Text style={styles.totalLabel}>Total Amount:</Text>
							<Text style={styles.totalValue}>${finalTotal.toFixed(2)}</Text>
						</View>
					</View>
				</View>

				{/* Place Order Button */}
				<Button
					title='Place Order'
					onPress={handlePlaceOrder}
					style={styles.placeOrderButton}
				/>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: Colors.background,
	},
	content: {
		flex: 1,
	},
	section: {
		backgroundColor: Colors.white,
		marginHorizontal: Spacing.lg,
		marginVertical: Spacing.lg,
		padding: Spacing.lg,
		borderRadius: BorderRadius.lg,
		...Shadows.small,
	},
	sectionTitle: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.text,
		marginBottom: Spacing.lg,
	},
	paymentOption: {
		flexDirection: "row",
		alignItems: "center",
		padding: Spacing.md,
		borderRadius: BorderRadius.md,
		marginBottom: Spacing.md,
		backgroundColor: Colors.light,
	},
	paymentOptionActive: {
		backgroundColor: Colors.primary + "15",
		borderWidth: 2,
		borderColor: Colors.primary,
	},
	paymentContent: {
		marginLeft: Spacing.lg,
		flex: 1,
	},
	paymentTitle: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
	},
	paymentDesc: {
		fontSize: FontSizes.sm,
		color: Colors.textLight,
		marginTop: Spacing.xs,
	},
	summaryBox: {
		backgroundColor: Colors.light,
		padding: Spacing.lg,
		borderRadius: BorderRadius.md,
	},
	summaryRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: Spacing.md,
	},
	summaryLabel: {
		fontSize: FontSizes.md,
		color: Colors.textLight,
	},
	summaryValue: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
	},
	divider: {
		height: 1,
		backgroundColor: Colors.gray300,
		marginVertical: Spacing.md,
	},
	totalLabel: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.text,
	},
	totalValue: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.primary,
	},
	placeOrderButton: {
		marginHorizontal: Spacing.lg,
		marginVertical: Spacing.xl,
		paddingVertical: Spacing.lg,
	},
});
