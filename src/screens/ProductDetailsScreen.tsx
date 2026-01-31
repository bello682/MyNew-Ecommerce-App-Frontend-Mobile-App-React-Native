import React, { useEffect, useState } from "react";
import {
	ActivityIndicator,
	Image,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";
// 1. Correct Import
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { Button } from "../components/Button";
import { Header } from "../components/Header";
import { fetchProductById } from "../services/productService";
import { addToCart } from "../slices/cartSlice";
import { setSelectedProduct } from "../slices/productsSlice";
import { AppDispatch } from "../store";
import {
	BorderRadius,
	Colors,
	FontSizes,
	Shadows,
	Spacing,
} from "../styles/theme";
import { Product } from "../types";

interface Props {
	route: any;
	navigation: any;
}

export default function ProductDetailsScreen({ route, navigation }: Props) {
	const dispatch = useDispatch<AppDispatch>();
	const { productId } = route.params;
	const [product, setProduct] = useState<Product | null>(null);
	const [loading, setLoading] = useState(true);
	const [quantity, setQuantity] = useState(1);

	useEffect(() => {
		loadProduct();
	}, [productId]);

	const loadProduct = async () => {
		try {
			setLoading(true);
			const data = await fetchProductById(productId);
			setProduct(data);
			dispatch(setSelectedProduct(data));
		} catch (error) {
			console.error("Error loading product:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleAddToCart = () => {
		if (product) {
			for (let i = 0; i < quantity; i++) {
				dispatch(addToCart(product));
			}
			alert("Added to cart!");
			navigation.goBack();
		}
	};

	// Shared Header to avoid code duplication
	const renderHeader = () => (
		<Header
			title='Product Details'
			onBackPress={() => navigation.goBack()}
			showBack
		/>
	);

	if (loading) {
		return (
			<SafeAreaView style={styles.safeArea} edges={["top"]}>
				{renderHeader()}
				<View style={styles.loadingContainer}>
					<ActivityIndicator size='large' color={Colors.primary} />
				</View>
			</SafeAreaView>
		);
	}

	if (!product) {
		return (
			<SafeAreaView style={styles.safeArea} edges={["top"]}>
				{renderHeader()}
				<View style={styles.errorContainer}>
					<Text style={styles.errorText}>Product not found</Text>
				</View>
			</SafeAreaView>
		);
	}

	const discount = Math.round(
		((product.originalPrice - product.price) / product.originalPrice) * 100,
	);

	return (
		/* 2. Using edges=['top'] to keep the header visible but allowing the content 
           to scroll behind the home indicator at the bottom for a modern feel */
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			{renderHeader()}

			<ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
				{/* Product Image */}
				<View style={styles.imageContainer}>
					<Image source={{ uri: product.image }} style={styles.image} />
					{discount > 0 && (
						<View style={styles.discountBadge}>
							<Text style={styles.discountText}>-{discount}%</Text>
						</View>
					)}
				</View>

				{/* Product Info */}
				<View style={styles.infoSection}>
					<Text style={styles.productName}>{product.name}</Text>

					{/* Rating */}
					<View style={styles.ratingSection}>
						<Ionicons name='star' size={18} color={Colors.warning} />
						<Text style={styles.ratingText}>{product.rating}</Text>
						<Text style={styles.reviewsText}>({product.reviews} reviews)</Text>
					</View>

					{/* Price */}
					<View style={styles.priceSection}>
						<Text style={styles.price}>${product.price.toFixed(2)}</Text>
						<Text style={styles.originalPrice}>
							${product.originalPrice.toFixed(2)}
						</Text>
						<View style={styles.saveBadge}>
							<Text style={styles.saveText}>
								Save ${(product.originalPrice - product.price).toFixed(2)}
							</Text>
						</View>
					</View>

					{/* Stock Status */}
					<View style={styles.stockSection}>
						<Ionicons
							name={product.inStock ? "checkmark-circle" : "close-circle"}
							size={20}
							color={product.inStock ? Colors.success : Colors.danger}
						/>
						<Text
							style={[
								styles.stockText,
								{
									color: product.inStock ? Colors.success : Colors.danger,
								},
							]}>
							{product.inStock ? "In Stock" : "Out of Stock"}
						</Text>
					</View>

					{/* Category & Description */}
					<View style={styles.categorySection}>
						<Text style={styles.categoryLabel}>Category</Text>
						<Text style={styles.categoryValue}>{product.category}</Text>
					</View>

					<View style={styles.descriptionSection}>
						<Text style={styles.descriptionLabel}>Description</Text>
						<Text style={styles.descriptionText}>{product.description}</Text>
					</View>

					{/* Quantity Selector */}
					{product.inStock && (
						<View style={styles.quantitySection}>
							<Text style={styles.quantityLabel}>Quantity</Text>
							<View style={styles.quantityContainer}>
								<Button
									title='-'
									onPress={() => setQuantity(Math.max(1, quantity - 1))}
									variant='secondary'
									style={styles.quantityButton}
								/>
								<Text style={styles.quantityValue}>{quantity}</Text>
								<Button
									title='+'
									onPress={() => setQuantity(quantity + 1)}
									variant='secondary'
									style={styles.quantityButton}
								/>
							</View>
						</View>
					)}

					{/* Add to Cart Button */}
					<Button
						title='Add to Cart'
						onPress={handleAddToCart}
						disabled={!product.inStock}
						style={styles.addButton}
					/>
				</View>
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
	imageContainer: {
		position: "relative",
		backgroundColor: Colors.white,
		height: 350, // Increased height for better product display
		justifyContent: "center",
		alignItems: "center",
	},
	image: {
		width: "100%",
		height: "100%",
		resizeMode: "contain", // Use contain for products to avoid cropping
	},
	discountBadge: {
		position: "absolute",
		top: Spacing.lg,
		right: Spacing.lg,
		backgroundColor: Colors.danger,
		paddingHorizontal: Spacing.md,
		paddingVertical: Spacing.xs,
		borderRadius: BorderRadius.md,
		...Shadows.small,
	},
	discountText: {
		color: Colors.white,
		fontSize: FontSizes.md,
		fontWeight: "700",
	},
	infoSection: {
		backgroundColor: Colors.white,
		padding: Spacing.lg,
		marginTop: -Spacing.xl, // Overlap effect for modern UI
		marginHorizontal: Spacing.lg,
		borderRadius: BorderRadius.xl,
		marginBottom: Spacing.xl,
		...Shadows.medium,
	},
	productName: {
		fontSize: FontSizes.xl,
		fontWeight: "700",
		color: Colors.text,
		marginBottom: Spacing.sm,
	},
	ratingSection: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: Spacing.md,
	},
	ratingText: {
		marginLeft: Spacing.xs,
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
	},
	reviewsText: {
		marginLeft: Spacing.xs,
		fontSize: FontSizes.sm,
		color: Colors.textLight,
	},
	priceSection: {
		marginBottom: Spacing.lg,
	},
	price: {
		fontSize: FontSizes.xxl,
		fontWeight: "700",
		color: Colors.primary,
	},
	originalPrice: {
		fontSize: FontSizes.md,
		color: Colors.textLight,
		textDecorationLine: "line-through",
		marginTop: 2,
	},
	saveBadge: {
		backgroundColor: Colors.success + "15",
		paddingHorizontal: Spacing.sm,
		paddingVertical: 2,
		borderRadius: BorderRadius.sm,
		alignSelf: "flex-start",
		marginTop: Spacing.xs,
	},
	saveText: {
		color: Colors.success,
		fontSize: FontSizes.sm,
		fontWeight: "600",
	},
	stockSection: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: Spacing.lg,
	},
	stockText: {
		marginLeft: Spacing.xs,
		fontSize: FontSizes.sm,
		fontWeight: "600",
	},
	categorySection: {
		marginBottom: Spacing.md,
	},
	categoryLabel: {
		fontSize: FontSizes.xs,
		color: Colors.textLight,
		textTransform: "uppercase",
		letterSpacing: 1,
		marginBottom: 4,
	},
	categoryValue: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
	},
	descriptionSection: {
		marginBottom: Spacing.lg,
	},
	descriptionLabel: {
		fontSize: FontSizes.xs,
		color: Colors.textLight,
		textTransform: "uppercase",
		letterSpacing: 1,
		marginBottom: 4,
	},
	descriptionText: {
		fontSize: FontSizes.md,
		color: Colors.text,
		lineHeight: 22,
	},
	quantitySection: {
		marginBottom: Spacing.lg,
		borderTopWidth: 1,
		borderTopColor: Colors.gray200,
		paddingTop: Spacing.lg,
	},
	quantityLabel: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
		marginBottom: Spacing.md,
	},
	quantityContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		backgroundColor: Colors.gray200,
		borderRadius: BorderRadius.lg,
		padding: Spacing.sm,
	},
	quantityButton: {
		width: 45,
		height: 45,
		padding: 0,
		borderRadius: BorderRadius.md,
	},
	quantityValue: {
		fontSize: FontSizes.xl,
		fontWeight: "700",
		color: Colors.text,
	},
	addButton: {
		marginTop: Spacing.md,
		paddingVertical: Spacing.lg,
	},
	loadingContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	errorContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	errorText: {
		fontSize: FontSizes.lg,
		color: Colors.danger,
	},
});
