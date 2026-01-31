import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
	FlatList,
	StyleSheet,
	Switch,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { BorderRadius, Colors, FontSizes, Spacing } from "../styles/theme";

interface SettingsScreenProps {
	navigation: any;
}

interface SettingItem {
	id: string;
	title: string;
	subtitle?: string;
	icon: keyof typeof MaterialIcons.glyphMap;
	type: "button" | "toggle";
	value?: boolean;
	onPress?: () => void;
	onToggle?: (value: boolean) => void;
}

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
	const [notifications, setNotifications] = useState(true);
	const [darkMode, setDarkMode] = useState(false);
	const [twoFactor, setTwoFactor] = useState(false);

	const settingsData: SettingItem[] = [
		{
			id: "account",
			title: "Account Settings",
			subtitle: "Manage your profile and information",
			icon: "person",
			type: "button",
			onPress: () => alert("Account settings coming soon"),
		},
		{
			id: "addresses",
			title: "Saved Addresses",
			subtitle: "Manage delivery addresses",
			icon: "location-on",
			type: "button",
			onPress: () => alert("Saved addresses coming soon"),
		},
		{
			id: "payment",
			title: "Payment Methods",
			subtitle: "Manage payment methods",
			icon: "credit-card",
			type: "button",
			onPress: () => alert("Payment methods coming soon"),
		},
		{
			id: "notifications",
			title: "Notifications",
			subtitle: "Push notifications",
			icon: "notifications",
			type: "toggle",
			value: notifications,
			onToggle: (value) => setNotifications(value),
		},
		{
			id: "darkmode",
			title: "Dark Mode",
			subtitle: "Coming soon",
			icon: "dark-mode",
			type: "toggle",
			value: darkMode,
			onToggle: (value) => setDarkMode(value),
		},
		{
			id: "twofactor",
			title: "Two-Factor Authentication",
			subtitle: "Secure your account",
			icon: "security",
			type: "toggle",
			value: twoFactor,
			onToggle: (value) => setTwoFactor(value),
		},
		{
			id: "help",
			title: "Help & Support",
			subtitle: "Contact us or check FAQs",
			icon: "help",
			type: "button",
			onPress: () => alert("Help & Support coming soon"),
		},
		{
			id: "about",
			title: "About Us",
			subtitle: "App version 1.0.0",
			icon: "info",
			type: "button",
			onPress: () => alert("About Us coming soon"),
		},
		{
			id: "logout",
			title: "Logout",
			subtitle: "Sign out from your account",
			icon: "logout",
			type: "button",
			onPress: () => alert("Logging out..."),
		},
	];

	const renderSettingItem = ({ item }: { item: SettingItem }) => {
		return (
			<TouchableOpacity
				onPress={item.onPress}
				disabled={item.type === "toggle"}
				activeOpacity={item.type === "button" ? 0.7 : 1}>
				{/* @ts-ignore - React Native Card children type compatibility */}
				<Card style={{ marginHorizontal: Spacing.lg }}>
					<View style={styles.settingRow}>
						<View style={styles.settingContent}>
							<View style={styles.iconContainer}>
								<MaterialIcons
									name={item.icon}
									size={24}
									color={Colors.primary}
								/>
							</View>
							<View style={styles.textContainer}>
								<Text style={styles.title}>{item.title}</Text>
								{item.subtitle && (
									<Text style={styles.subtitle}>{item.subtitle}</Text>
								)}
							</View>
						</View>
						{item.type === "toggle" ? (
							<Switch
								value={item.value}
								onValueChange={item.onToggle}
								trackColor={{
									false: Colors.gray300,
									true: Colors.primary,
								}}
								thumbColor={Colors.white}
							/>
						) : (
							<Ionicons name='chevron-forward' size={24} color={Colors.gray} />
						)}
					</View>
				</Card>
			</TouchableOpacity>
		);
	};

	return (
		<SafeAreaView style={styles.container} edges={["bottom"]}>
			<Header title='Settings' showBack={false} />
			<FlatList
				data={settingsData}
				renderItem={renderSettingItem}
				keyExtractor={(item) => item.id}
				contentContainerStyle={styles.listContent}
				scrollEnabled
				showsVerticalScrollIndicator={false}
			/>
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
	settingRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
	settingContent: {
		flex: 1,
		flexDirection: "row",
		alignItems: "center",
		gap: Spacing.lg,
	},
	iconContainer: {
		width: 40,
		height: 40,
		borderRadius: BorderRadius.md,
		backgroundColor: Colors.light,
		justifyContent: "center",
		alignItems: "center",
	},
	textContainer: {
		flex: 1,
	},
	title: {
		fontSize: FontSizes.md,
		fontWeight: "600",
		color: Colors.text,
		marginBottom: Spacing.xs,
	},
	subtitle: {
		fontSize: FontSizes.sm,
		color: Colors.textLight,
	},
});
