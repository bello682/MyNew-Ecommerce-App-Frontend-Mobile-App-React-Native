import { MaterialIcons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
	FlatList,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { Header } from "../components/Header";
import { ProductCard } from "../components/ProductCard";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";
import { Product } from "../types";

interface SearchScreenProps {
	navigation: any;
}

interface FilterOptions {
	priceRange: [number, number];
	rating: number;
	inStockOnly: boolean;
}

export default function SearchScreen({ navigation }: SearchScreenProps) {
	const [searchQuery, setSearchQuery] = useState("");
	const [showFilters, setShowFilters] = useState(false);
	const [sortBy, setSortBy] = useState<"price-low" | "price-high" | "rating">(
		"price-low",
	);
	const [filters, setFilters] = useState<FilterOptions>({
		priceRange: [0, 1000],
		rating: 0,
		inStockOnly: false,
	});
	const [products, setProducts] = useState<Product[]>([]);
	const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

	useEffect(() => {
		// Simulate loading products
		const mockProducts: Product[] = [
			{
				id: "1",
				name: "Smart Phone X",
				price: 599.99,
				originalPrice: 799.99,
				image: "https://via.placeholder.com/200",
				rating: 4.5,
				reviews: 120,
				description: "Latest smartphone with advanced features",
				category: "Electronics",
				inStock: true,
			},
			{
				id: "2",
				name: "Laptop Pro",
				price: 1299.99,
				originalPrice: 1599.99,
				image: "https://via.placeholder.com/200",
				rating: 4.8,
				reviews: 89,
				description: "High performance laptop",
				category: "Computers",
				inStock: true,
			},
			{
				id: "3",
				name: "Wireless Speaker",
				price: 79.99,
				originalPrice: 99.99,
				image: "https://via.placeholder.com/200",
				rating: 4.2,
				reviews: 340,
				description: "Portable wireless speaker",
				category: "Audio",
				inStock: false,
			},
			{
				id: "4",
				name: "USB-C Cable",
				price: 19.99,
				originalPrice: 29.99,
				image: "https://via.placeholder.com/200",
				rating: 4.7,
				reviews: 1200,
				description: "Durable USB-C charging cable",
				category: "Accessories",
				inStock: true,
			},
			{
				id: "5",
				name: "Phone Case",
				price: 24.99,
				originalPrice: 39.99,
				image: "https://via.placeholder.com/200",
				rating: 4.4,
				reviews: 450,
				description: "Protective phone case",
				category: "Accessories",
				inStock: true,
			},
			{
				id: "6",
				name: "Screen Protector",
				price: 9.99,
				originalPrice: 14.99,
				image: "https://via.placeholder.com/200",
				rating: 4.6,
				reviews: 890,
				description: "Tempered glass screen protector",
				category: "Accessories",
				inStock: true,
			},
		];
		setProducts(mockProducts);
		setFilteredProducts(mockProducts);
	}, []);

	useEffect(() => {
		filterAndSortProducts();
	}, [searchQuery, filters, sortBy]);

	const filterAndSortProducts = () => {
		let result = products.filter((product) => {
			// Search query filter
			const matchesSearch = product.name
				.toLowerCase()
				.includes(searchQuery.toLowerCase());

			// Price filter
			const matchesPrice =
				product.price >= filters.priceRange[0] &&
				product.price <= filters.priceRange[1];

			// Rating filter
			const matchesRating = product.rating >= filters.rating;

			// Stock filter
			const matchesStock = !filters.inStockOnly || product.inStock;

			return matchesSearch && matchesPrice && matchesRating && matchesStock;
		});

		// Sort
		result = result.sort((a, b) => {
			switch (sortBy) {
				case "price-low":
					return a.price - b.price;
				case "price-high":
					return b.price - a.price;
				case "rating":
					return b.rating - a.rating;
				default:
					return 0;
			}
		});

		setFilteredProducts(result);
	};

	const handleAddToCart = (product: Product) => {
		alert(`Added ${product.name} to cart!`);
	};

	const FilterSection = () => (
		// @ts-ignore - React Native Card children type compatibility
		<Card style={{ marginHorizontal: Spacing.lg }}>
			<View style={styles.filterContent}>
				<View style={styles.filterGroup}>
					<Text style={styles.filterLabel}>Sort By:</Text>
					<View style={styles.sortButtons}>
						{[
							{
								label: "Price: Low to High",
								value: "price-low" as const,
							},
							{
								label: "Price: High to Low",
								value: "price-high" as const,
							},
							{ label: "Rating", value: "rating" as const },
						].map((option) => (
							<TouchableOpacity
								key={option.value}
								style={[
									styles.sortButton,
									sortBy === option.value && styles.sortButtonActive,
								]}
								onPress={() => setSortBy(option.value)}>
								<Text
									style={[
										styles.sortButtonText,
										sortBy === option.value && styles.sortButtonTextActive,
									]}>
									{option.label}
								</Text>
							</TouchableOpacity>
						))}
					</View>
				</View>

				<View style={styles.filterGroup}>
					<Text style={styles.filterLabel}>
						Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
					</Text>
					<View style={styles.priceInputs}>
						<TextInput
							style={styles.priceInput}
							placeholder='Min'
							value={filters.priceRange[0].toString()}
							onChangeText={(text) => {
								const value = parseInt(text) || 0;
								setFilters({
									...filters,
									priceRange: [value, filters.priceRange[1]],
								});
							}}
							keyboardType='numeric'
						/>
						<TextInput
							style={styles.priceInput}
							placeholder='Max'
							value={filters.priceRange[1].toString()}
							onChangeText={(text) => {
								const value = parseInt(text) || 1000;
								setFilters({
									...filters,
									priceRange: [filters.priceRange[0], value],
								});
							}}
							keyboardType='numeric'
						/>
					</View>
				</View>

				<TouchableOpacity
					style={styles.inStockButton}
					onPress={() =>
						setFilters({
							...filters,
							inStockOnly: !filters.inStockOnly,
						})
					}>
					<MaterialIcons
						name={filters.inStockOnly ? "check-box" : "check-box-outline-blank"}
						size={20}
						color={Colors.primary}
					/>
					<Text style={styles.inStockText}>In Stock Only</Text>
				</TouchableOpacity>

				<TouchableOpacity
					style={styles.closeFilterButton}
					onPress={() => setShowFilters(false)}>
					<Text style={styles.closeFilterText}>Done</Text>
				</TouchableOpacity>
			</View>
		</Card>
	);

	return (
		<SafeAreaView style={styles.container} edges={["bottom"]}>
			<Header title='Search Products' showBack={false} />

			<View style={styles.searchContainer}>
				<View style={styles.searchInputContainer}>
					<MaterialIcons name='search' size={20} color={Colors.gray} />
					<TextInput
						style={styles.searchInput}
						placeholder='Search products...'
						value={searchQuery}
						onChangeText={setSearchQuery}
						placeholderTextColor={Colors.textLight}
					/>
					{searchQuery !== "" && (
						<TouchableOpacity onPress={() => setSearchQuery("")}>
							<MaterialIcons name='close' size={20} color={Colors.gray} />
						</TouchableOpacity>
					)}
				</View>

				<TouchableOpacity
					style={styles.filterButton}
					onPress={() => setShowFilters(!showFilters)}>
					<MaterialIcons name='filter-list' size={20} color={Colors.white} />
				</TouchableOpacity>
			</View>

			{showFilters && <FilterSection />}

			{filteredProducts.length === 0 ? (
				<EmptyState
					icon='search'
					title='No Products Found'
					subtitle={
						searchQuery
							? `No results for "${searchQuery}"`
							: "Try adjusting your filters"
					}
				/>
			) : (
				<FlatList
					data={filteredProducts}
					renderItem={({ item }) => (
						<ProductCard
							product={item}
							onPress={() =>
								navigation.navigate("ProductDetails", {
									productId: item.id,
								})
							}
							onAddToCart={() => handleAddToCart(item)}
						/>
					)}
					keyExtractor={(item) => item.id}
					numColumns={2}
					contentContainerStyle={styles.listContent}
					columnWrapperStyle={styles.columnWrapper}
					scrollEnabled
					showsVerticalScrollIndicator={false}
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
	searchContainer: {
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.md,
		gap: Spacing.md,
	},
	searchInputContainer: {
		flex: 1,
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: Colors.white,
		paddingHorizontal: Spacing.md,
		borderRadius: BorderRadius.lg,
		gap: Spacing.sm,
	},
	searchInput: {
		flex: 1,
		paddingVertical: Spacing.md,
		fontSize: FontSizes.md,
		color: Colors.text,
	},
	filterButton: {
		backgroundColor: Colors.primary,
		width: 44,
		height: 44,
		borderRadius: BorderRadius.lg,
		justifyContent: "center",
		alignItems: "center",
	},
	listContent: {
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.lg,
	},
	columnWrapper: {
		gap: Spacing.lg,
	},
	filterContent: {
		gap: Spacing.lg,
		paddingBottom: Spacing.lg,
	},
	filterGroup: {
		gap: Spacing.sm,
	},
	filterLabel: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
	},
	sortButtons: {
		flexDirection: "row",
		flexWrap: "wrap",
		gap: Spacing.sm,
	},
	sortButton: {
		paddingHorizontal: Spacing.md,
		paddingVertical: Spacing.sm,
		borderRadius: BorderRadius.lg,
		backgroundColor: Colors.light,
		borderWidth: 1,
		borderColor: Colors.gray300,
	},
	sortButtonActive: {
		backgroundColor: Colors.primary,
		borderColor: Colors.primary,
	},
	sortButtonText: {
		fontSize: FontSizes.sm,
		color: Colors.text,
		fontWeight: "500",
	},
	sortButtonTextActive: {
		color: Colors.white,
	},
	priceInputs: {
		flexDirection: "row",
		gap: Spacing.md,
	},
	priceInput: {
		flex: 1,
		backgroundColor: Colors.light,
		borderRadius: BorderRadius.md,
		paddingHorizontal: Spacing.md,
		paddingVertical: Spacing.sm,
		borderWidth: 1,
		borderColor: Colors.gray300,
		fontSize: FontSizes.md,
		color: Colors.text,
	},
	inStockButton: {
		flexDirection: "row",
		alignItems: "center",
		gap: Spacing.md,
		paddingVertical: Spacing.sm,
	},
	inStockText: {
		fontSize: FontSizes.md,
		color: Colors.text,
		fontWeight: "500",
	},
	closeFilterButton: {
		backgroundColor: Colors.primary,
		paddingVertical: Spacing.md,
		borderRadius: BorderRadius.md,
		alignItems: "center",
		marginTop: Spacing.md,
	},
	closeFilterText: {
		color: Colors.white,
		fontWeight: "600",
		fontSize: FontSizes.md,
	},
});
