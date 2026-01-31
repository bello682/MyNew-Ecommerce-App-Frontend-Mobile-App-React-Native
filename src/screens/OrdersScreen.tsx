import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
	FlatList,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge } from "../components/Badge";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { Header } from "../components/Header";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { Price } from "../components/Price";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";
import { Order } from "../types";

interface OrdersScreenProps {
	navigation: any;
}

export default function OrdersScreen({ navigation }: OrdersScreenProps) {
	const [orders, setOrders] = useState<Order[]>([]);
	const [loading, setLoading] = useState(true);
	const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

	useEffect(() => {
		// Simulate loading orders
		setTimeout(() => {
			setOrders([
				{
					id: "ORD-001",
					items: [],
					totalPrice: 299.99,
					status: "delivered",
					createdAt: "2024-01-15",
					deliveryDate: "2024-01-17",
				},
				{
					id: "ORD-002",
					items: [],
					totalPrice: 149.99,
					status: "shipped",
					createdAt: "2024-01-18",
					deliveryDate: undefined,
				},
				{
					id: "ORD-003",
					items: [],
					totalPrice: 89.99,
					status: "confirmed",
					createdAt: "2024-01-19",
					deliveryDate: undefined,
				},
			]);
			setLoading(false);
		}, 800);
	}, []);

	const getStatusColor = (status: string) => {
		switch (status) {
			case "delivered":
				return Colors.success;
			case "shipped":
				return Colors.warning;
			case "confirmed":
				return Colors.primary;
			case "pending":
				return Colors.gray;
			default:
				return Colors.gray;
		}
	};

	const getStatusIcon = (status: string) => {
		switch (status) {
			case "delivered":
				return "check-circle";
			case "shipped":
				return "local-shipping";
			case "confirmed":
				return "assignment-turned-in";
			case "pending":
				return "schedule";
			default:
				return "info";
		}
	};

	const renderOrderItem = ({ item }: { item: Order }) => {
		const isExpanded = expandedOrderId === item.id;

		return (
			<Card style={{ marginHorizontal: Spacing.lg }}>
				<TouchableOpacity
					onPress={() => setExpandedOrderId(isExpanded ? null : item.id)}
					activeOpacity={0.7}>
					<View style={styles.orderHeader}>
						<View style={styles.orderIdContainer}>
							<Text style={styles.orderId}>{item.id}</Text>
							<Badge
								label={
									item.status.charAt(0).toUpperCase() + item.status.slice(1)
								}
								variant={
									item.status === "delivered"
										? "success"
										: item.status === "shipped"
											? "warning"
											: "primary"
								}
								size='sm'
							/>
						</View>
						<MaterialIcons
							name={isExpanded ? "expand-less" : "expand-more"}
							size={24}
							color={Colors.text}
						/>
					</View>
				</TouchableOpacity>

				{isExpanded && (
					<View style={styles.orderDetails}>
						<View style={styles.detailRow}>
							<Text style={styles.label}>Date:</Text>
							<Text style={styles.value}>{item.createdAt}</Text>
						</View>
						<View style={styles.detailRow}>
							<Text style={styles.label}>Total:</Text>
							<Price price={item.totalPrice} size='md' />
						</View>
						{item.deliveryDate && (
							<View style={styles.detailRow}>
								<Text style={styles.label}>Delivered:</Text>
								<Text style={styles.value}>{item.deliveryDate}</Text>
							</View>
						)}
						<TouchableOpacity style={styles.trackButton}>
							<Ionicons name='location' size={16} color={Colors.white} />
							<Text style={styles.trackButtonText}>Track Order</Text>
						</TouchableOpacity>
					</View>
				)}
			</Card>
		);
	};

	if (loading) {
		return <LoadingSpinner />;
	}

	return (
		<SafeAreaView style={styles.container} edges={["bottom"]}>
			<Header title='My Orders' showBack={false} />
			{orders.length === 0 ? (
				<EmptyState
					icon='shopping-bag'
					title='No Orders Yet'
					subtitle='Start shopping to place your first order'
					actionLabel='Browse Products'
					onAction={() => navigation.navigate("HomeStack")}
				/>
			) : (
				<FlatList
					data={orders}
					renderItem={renderOrderItem}
					keyExtractor={(item) => item.id}
					contentContainerStyle={styles.listContent}
					showsVerticalScrollIndicator={false}
					scrollEnabled
				/>
			)}
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: Colors.background,
	},
	listContent: {
		paddingVertical: Spacing.lg,
	},
	orderHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
	orderIdContainer: {
		flex: 1,
		gap: Spacing.md,
	},
	orderId: {
		fontSize: FontSizes.lg,
		fontWeight: "700",
		color: Colors.text,
	},
	orderDetails: {
		marginTop: Spacing.lg,
		paddingTop: Spacing.lg,
		borderTopWidth: 1,
		borderTopColor: Colors.gray200,
	},
	detailRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: Spacing.md,
	},
	label: {
		fontSize: FontSizes.md,
		color: Colors.textLight,
		fontWeight: "500",
	},
	value: {
		fontSize: FontSizes.md,
		color: Colors.text,
		fontWeight: "600",
	},
	trackButton: {
		flexDirection: "row",
		backgroundColor: Colors.primary,
		paddingVertical: Spacing.md,
		paddingHorizontal: Spacing.lg,
		borderRadius: BorderRadius.md,
		alignItems: "center",
		justifyContent: "center",
		marginTop: Spacing.md,
		gap: Spacing.sm,
	},
	trackButtonText: {
		color: Colors.white,
		fontWeight: "600",
		fontSize: FontSizes.md,
	},
});
