import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { Colors } from "../styles/theme";

import CartScreen from "../screens/CartScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import HomeScreen from "../screens/HomeScreen";
import OrdersScreen from "../screens/OrdersScreen";
import OrderSuccessScreen from "../screens/OrderSuccessScreen";
import ProductDetailsScreen from "../screens/ProductDetailsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SearchScreen from "../screens/SearchScreen";
import SettingsScreen from "../screens/SettingsScreen";
import WishlistScreen from "../screens/WishlistScreen";

export type RootStackParamList = {
	HomeTabs: undefined;
	ProductDetails: { productId: string };
	Checkout: undefined;
};

export type HomeStackParamList = {
	Home: undefined;
	ProductDetails: { productId: string };
	Search: undefined;
};

export type CartStackParamList = {
	CartList: undefined;
	Checkout: undefined;
	OrderSuccess: { orderId: string };
};

export type ProfileStackParamList = {
	ProfileHome: undefined;
	Orders: undefined;
	Wishlist: undefined;
	Settings: undefined;
};

export type TabParamList = {
	HomeStack: undefined;
	CartStack: undefined;
	ProfileStack: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const HomeStack = createStackNavigator<HomeStackParamList>();
const CartStack = createStackNavigator<CartStackParamList>();
const ProfileStack = createStackNavigator<ProfileStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const HomeStackNavigator = () => {
	return (
		// @ts-ignore - React Navigation v7 type compatibility
		<HomeStack.Navigator
			screenOptions={{
				headerShown: false,
			}}>
			<HomeStack.Screen name='Home' component={HomeScreen} />
			<HomeStack.Screen
				name='ProductDetails'
				component={ProductDetailsScreen}
				options={{
					headerShown: false,
				}}
			/>
			<HomeStack.Screen
				name='Search'
				component={SearchScreen}
				options={{
					headerShown: false,
				}}
			/>
		</HomeStack.Navigator>
	);
};

const CartStackNavigator = () => {
	return (
		// @ts-ignore - React Navigation v7 type compatibility
		<CartStack.Navigator
			screenOptions={{
				headerShown: false,
			}}>
			<CartStack.Screen name='CartList' component={CartScreen} />
			<CartStack.Screen
				name='Checkout'
				component={CheckoutScreen}
				options={{
					headerShown: false,
				}}
			/>
			<CartStack.Screen
				name='OrderSuccess'
				component={OrderSuccessScreen}
				options={{
					headerShown: false,
				}}
			/>
		</CartStack.Navigator>
	);
};

const ProfileStackNavigator = () => {
	return (
		// @ts-ignore - React Navigation v7 type compatibility
		<ProfileStack.Navigator
			screenOptions={{
				headerShown: false,
			}}>
			<ProfileStack.Screen
				name='ProfileHome'
				component={ProfileScreen}
				options={{
					headerShown: false,
				}}
			/>
			<ProfileStack.Screen
				name='Orders'
				component={OrdersScreen}
				options={{
					headerShown: false,
				}}
			/>
			<ProfileStack.Screen
				name='Wishlist'
				component={WishlistScreen}
				options={{
					headerShown: false,
				}}
			/>
			<ProfileStack.Screen
				name='Settings'
				component={SettingsScreen}
				options={{
					headerShown: false,
				}}
			/>
		</ProfileStack.Navigator>
	);
};

const TabNavigator = () => {
	return (
		// @ts-ignore - React Navigation v7 type compatibility
		<Tab.Navigator
			screenOptions={({ route }) => ({
				headerShown: false,
				tabBarIcon: ({ focused, color, size }) => {
					let iconName: keyof typeof Ionicons.glyphMap = "home";

					if ((route.name as string) === "HomeStack") {
						iconName = focused ? "home" : "home-outline";
					} else if ((route.name as string) === "CartStack") {
						iconName = focused ? "cart" : "cart-outline";
					} else if ((route.name as string) === "ProfileStack") {
						iconName = focused ? "person" : "person-outline";
					}

					return <Ionicons name={iconName} size={size} color={color} />;
				},
				tabBarActiveTintColor: Colors.primary,
				tabBarInactiveTintColor: Colors.gray,
				tabBarStyle: {
					backgroundColor: Colors.white,
					borderTopColor: Colors.gray200,
					borderTopWidth: 1,
					paddingBottom: 5,
				},
			})}>
			<Tab.Screen
				name={"HomeStack" as const}
				component={HomeStackNavigator}
				options={{
					tabBarLabel: "Home",
				}}
			/>
			<Tab.Screen
				name={"CartStack" as const}
				component={CartStackNavigator}
				options={{
					tabBarLabel: "Cart",
				}}
			/>
			<Tab.Screen
				name={"ProfileStack" as const}
				component={ProfileStackNavigator}
				options={{
					tabBarLabel: "Profile",
				}}
			/>
		</Tab.Navigator>
	);
};

export const RootNavigator = () => {
	return (
		// @ts-ignore - React Navigation v7 type compatibility
		<NavigationContainer>
			<TabNavigator />
		</NavigationContainer>
	);
};
