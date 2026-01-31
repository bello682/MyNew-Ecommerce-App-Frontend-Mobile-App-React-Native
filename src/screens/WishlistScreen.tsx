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
import { RatingStars } from "../components/RatingStars";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";
import { Product } from "../types";

interface WishlistScreenProps {
	navigation: any;
}

export default function WishlistScreen({ navigation }: WishlistScreenProps) {
	const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Simulate loading wishlist
		setTimeout(() => {
			setWishlistItems([
				{
					id: "5",
					name: "Premium Wireless Headphones",
					price: 199.99,
					originalPrice: 299.99,
					image: "https://via.placeholder.com/200",
					rating: 4.8,
					reviews: 245,
					description: "High quality sound with noise cancellation",
					category: "Electronics",
					inStock: true,
				},
				{
					id: "6",
					name: "Smart Watch Pro",
					price: 299.99,
					originalPrice: 399.99,
					image: "https://via.placeholder.com/200",
					rating: 4.6,
					reviews: 189,
					description: "Advanced fitness tracking and notifications",
					category: "Electronics",
					inStock: true,
				},
			]);
			setLoading(false);
		}, 800);
	}, []);

	const removeFromWishlist = (productId: string) => {
		setWishlistItems(wishlistItems.filter((item) => item.id !== productId));
	};

	const renderWishlistItem = ({ item }: { item: Product }) => {
		return (
			// @ts-ignore - React Native Card children type compatibility
			<Card style={{ marginHorizontal: Spacing.lg }}>
				<View style={styles.itemContainer}>
					<View style={styles.imageContainer}>
						<Ionicons name='image' size={48} color={Colors.gray} />
						{item.originalPrice > item.price && (
							<View style={styles.discountBadge}>
								<Text style={styles.discountText}>
									-
									{Math.round(
										((item.originalPrice - item.price) / item.originalPrice) *
											100,
									)}
									%
								</Text>
							</View>
						)}
					</View>

					<View style={styles.contentContainer}>
						<View style={styles.headerContainer}>
							<Text style={styles.productName} numberOfLines={2}>
								{item.name}
							</Text>
							<TouchableOpacity onPress={() => removeFromWishlist(item.id)}>
								<MaterialIcons name='close' size={20} color={Colors.danger} />
							</TouchableOpacity>
						</View>

						<Badge label={item.category} variant='primary' size='sm' />

						<View style={styles.ratingContainer}>
							<RatingStars rating={item.rating} size={14} />
							<Text style={styles.reviewCount}>({item.reviews})</Text>
						</View>

						<Price
							price={item.price}
							originalPrice={item.originalPrice}
							size='md'
						/>

						<TouchableOpacity
							style={styles.addToCartButton}
							onPress={() =>
								navigation.navigate("ProductDetails", {
									productId: item.id,
								})
							}>
							<Ionicons name='cart' size={16} color={Colors.white} />
							<Text style={styles.buttonText}>Add to Cart</Text>
						</TouchableOpacity>
					</View>
				</View>
			</Card>
		);
	};

	if (loading) {
		return <LoadingSpinner />;
	}

	return (
		<SafeAreaView style={styles.container} edges={["bottom"]}>
			<Header title='Wishlist' showBack={false} />
			{wishlistItems.length === 0 ? (
				<EmptyState
					icon='favorite-border'
					title='Empty Wishlist'
					subtitle='Add items to your wishlist to save them for later'
					actionLabel='Start Shopping'
					onAction={() => navigation.navigate("HomeStack")}
				/>
			) : (
				<FlatList
					data={wishlistItems}
					renderItem={renderWishlistItem}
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
	itemContainer: {
		flexDirection: "row",
		gap: Spacing.lg,
	},
	imageContainer: {
		width: 100,
		height: 100,
		backgroundColor: Colors.light,
		borderRadius: BorderRadius.md,
		justifyContent: "center",
		alignItems: "center",
		position: "relative",
	},
	discountBadge: {
		position: "absolute",
		top: -8,
		right: -8,
		backgroundColor: Colors.danger,
		paddingHorizontal: Spacing.sm,
		paddingVertical: 2,
		borderRadius: BorderRadius.lg,
	},
	discountText: {
		color: Colors.white,
		fontSize: FontSizes.xs,
		fontWeight: "600",
	},
	contentContainer: {
		flex: 1,
		justifyContent: "space-between",
	},
	headerContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "flex-start",
		marginBottom: Spacing.sm,
	},
	productName: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
		flex: 1,
		marginRight: Spacing.md,
	},
	ratingContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginVertical: Spacing.sm,
		gap: Spacing.sm,
	},
	reviewCount: {
		fontSize: FontSizes.sm,
		color: Colors.textLight,
	},
	addToCartButton: {
		flexDirection: "row",
		backgroundColor: Colors.primary,
		paddingVertical: Spacing.sm,
		paddingHorizontal: Spacing.md,
		borderRadius: BorderRadius.md,
		alignItems: "center",
		justifyContent: "center",
		gap: Spacing.xs,
		marginTop: Spacing.md,
	},
	buttonText: {
		color: Colors.white,
		fontWeight: "600",
		fontSize: FontSizes.sm,
	},
});
