import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
	ActivityIndicator,
	FlatList,
	StatusBar,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Input } from "../components/Input";
import { ProductCard } from "../components/ProductCard";
import { addToCart } from "../slices/cartSlice";
import { setFilterCategory } from "../slices/productsSlice";
import { fetchCategories, fetchProducts } from "../slices/thunks";
import {
	useAppDispatch,
	useAppSelector,
	useProducts,
	useProductsError,
	useProductsLoading,
} from "../store/hooks";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";

interface Props {
	navigation: any;
}

const CATEGORIES = ["all", "electronics", "clothing", "food", "books"];

export default function HomeScreen({ navigation }: Props) {
	const dispatch = useAppDispatch();
	const products = useProducts();
	const loading = useProductsLoading();
	const error = useProductsError();
	const filterCategory = useAppSelector(
		(state) => state.products.filterCategory,
	);
	const [searchQuery, setSearchQuery] = useState("");
	const [filteredProducts, setFilteredProducts] = useState(products);

	useEffect(() => {
		// Load products from backend via Redux thunk
		dispatch(fetchProducts());
		dispatch(fetchCategories());
	}, [dispatch]);

	useEffect(() => {
		filterProductsByCategory();
	}, [filterCategory, products]);

	useEffect(() => {
		searchProducts();
	}, [searchQuery]);

	const filterProductsByCategory = () => {
		if (filterCategory === "all") {
			setFilteredProducts(products);
		} else {
			setFilteredProducts(
				products.filter((product) => product.category === filterCategory),
			);
		}
	};

	const searchProducts = () => {
		if (!searchQuery.trim()) {
			filterProductsByCategory();
			return;
		}

		const query = searchQuery.toLowerCase();
		const searched = products.filter(
			(product) =>
				product.name.toLowerCase().includes(query) ||
				product.description.toLowerCase().includes(query),
		);
		setFilteredProducts(searched);
	};

	const handleProductPress = (productId: string) => {
		navigation.navigate("ProductDetails", { productId });
	};

	const handleAddToCart = (product: any) => {
		dispatch(addToCart(product));
	};

	const handleCategoryPress = (category: string) => {
		dispatch(setFilterCategory(category));
	};

	return (
		/* 2. edges={['top']} ensures the app starts below the status bar/notch */
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<StatusBar barStyle='dark-content' backgroundColor={Colors.white} />

			{/* Header */}
			<View style={styles.header}>
				<Text style={styles.headerTitle}>MyEcommerce</Text>
				<TouchableOpacity>
					<Ionicons
						name='notifications-outline'
						size={24}
						color={Colors.text}
					/>
				</TouchableOpacity>
			</View>

			{/* Search Bar with Search Button */}
			<View style={styles.searchContainer}>
				<View style={styles.searchInputWrapper}>
					<Input
						placeholder='Search products...'
						icon='search'
						value={searchQuery}
						onChangeText={setSearchQuery}
					/>
				</View>
				<TouchableOpacity
					style={styles.advancedSearchButton}
					onPress={() => navigation.navigate("Search")}>
					<Ionicons name='options' size={20} color={Colors.white} />
				</TouchableOpacity>
			</View>

			{/* Categories */}
			<View style={styles.categoriesContainer}>
				<FlatList
					data={CATEGORIES}
					horizontal
					showsHorizontalScrollIndicator={false}
					keyExtractor={(item) => item}
					contentContainerStyle={styles.categoriesList}
					renderItem={({ item }) => (
						<TouchableOpacity
							style={[
								styles.categoryButton,
								filterCategory === item && styles.categoryButtonActive,
							]}
							onPress={() => handleCategoryPress(item)}>
							<Text
								style={[
									styles.categoryText,
									filterCategory === item && styles.categoryTextActive,
								]}>
								{item.charAt(0).toUpperCase() + item.slice(1)}
							</Text>
						</TouchableOpacity>
					)}
				/>
			</View>

			{/* Products */}
			{loading ? (
				<View style={styles.loadingContainer}>
					<ActivityIndicator size='large' color={Colors.primary} />
				</View>
			) : (
				<FlatList
					data={filteredProducts}
					keyExtractor={(item) => item.id}
					numColumns={2}
					columnWrapperStyle={styles.columnWrapper}
					contentContainerStyle={styles.listContent}
					renderItem={({ item }) => (
						<ProductCard
							product={item}
							onPress={() => handleProductPress(item.id)}
							onAddToCart={() => handleAddToCart(item)}
						/>
					)}
					ListEmptyComponent={
						<View style={styles.emptyContainer}>
							<Text style={styles.emptyText}>No products found</Text>
						</View>
					}
				/>
			)}
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: Colors.background,
	},
	header: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.lg,
		backgroundColor: Colors.white,
	},
	headerTitle: {
		fontSize: FontSizes.xxl,
		fontWeight: "700",
		color: Colors.primary,
	},
	searchContainer: {
		backgroundColor: Colors.white,
		paddingBottom: Spacing.md,
		paddingHorizontal: Spacing.lg,
		flexDirection: "row",
		alignItems: "center",
		gap: Spacing.md,
	},
	searchInputWrapper: {
		flex: 1,
	},
	advancedSearchButton: {
		backgroundColor: Colors.primary,
		width: 44,
		height: 44,
		borderRadius: BorderRadius.md,
		justifyContent: "center",
		alignItems: "center",
	},
	categoriesContainer: {
		backgroundColor: Colors.white,
		paddingVertical: Spacing.lg,
		borderBottomWidth: 1,
		borderBottomColor: Colors.gray200,
	},
	categoriesList: {
		paddingHorizontal: Spacing.lg,
	},
	categoryButton: {
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.sm,
		marginRight: Spacing.md,
		borderRadius: 20,
		borderWidth: 1,
		borderColor: Colors.gray300,
	},
	categoryButtonActive: {
		backgroundColor: Colors.primary,
		borderColor: Colors.primary,
	},
	categoryText: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
	},
	categoryTextActive: {
		color: Colors.white,
	},
	columnWrapper: {
		justifyContent: "space-between",
		paddingHorizontal: Spacing.lg,
	},
	listContent: {
		paddingVertical: Spacing.lg,
		paddingBottom: 100, // Extra space for TabBar if needed
	},
	loadingContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	emptyContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		marginTop: 100,
	},
	emptyText: {
		fontSize: FontSizes.lg,
		color: Colors.textLight,
	},
});
