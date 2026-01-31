import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
	Alert,
	ScrollView,
	StatusBar,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { loginUser } from "../slices/thunks";
import { logout, updateUser } from "../slices/userSlice";
import { AppDispatch, RootState } from "../store";
import { Colors, Shadows, Spacing } from "../styles/theme";

interface Props {
	navigation: any;
}

export default function ProfileScreen({ navigation }: Props) {
	const dispatch = useDispatch<AppDispatch>();
	const { user, isLoggedIn } = useSelector((state: RootState) => state.user);
	const { orders } = useSelector((state: RootState) => state.order);

	const [isEditing, setIsEditing] = useState(false);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");

	useEffect(() => {
		if (user) {
			setName(user.name);
			setEmail(user.email);
			setPhone(user.phone || "");
		}
	}, [user, isEditing]);

	const handleLogin = () => {
		// Demo login for testing
		dispatch(
			loginUser({
				email: "demo@example.com",
				password: "demo123",
			}) as any,
		);
	};

	const handleSaveProfile = () => {
		if (!name.trim() || !email.trim() || !phone.trim()) {
			Alert.alert("Error", "Please fill in all fields");
			return;
		}
		dispatch(updateUser({ name, email, phone }));
		setIsEditing(false);
		Alert.alert("Success", "Profile updated successfully!");
	};

	const handleLogout = () => {
		Alert.alert("Logout", "Are you sure you want to logout?", [
			{ text: "Cancel", style: "cancel" },
			{
				text: "Logout",
				style: "destructive",
				onPress: () => dispatch(logout()),
			},
		]);
	};

	const QuickAccessButton = ({ icon, label, onPress }: any) => (
		<TouchableOpacity style={styles.quickAccessButton} onPress={onPress}>
			<View style={styles.quickAccessIconContainer}>
				<MaterialIcons name={icon} size={26} color={Colors.primary} />
			</View>
			<Text style={styles.quickAccessLabel}>{label}</Text>
		</TouchableOpacity>
	);

	return (
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<StatusBar barStyle='dark-content' backgroundColor={Colors.white} />

			<View style={styles.header}>
				<Text style={styles.headerTitle}>Account</Text>
				{isLoggedIn && !isEditing && (
					<TouchableOpacity onPress={handleLogout}>
						<Ionicons name='log-out-outline' size={24} color={Colors.danger} />
					</TouchableOpacity>
				)}
			</View>

			<ScrollView
				style={styles.content}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={styles.scrollContent}>
				{!isLoggedIn ? (
					<View style={styles.loginContainer}>
						<View style={styles.iconCircle}>
							<Ionicons name='person' size={60} color={Colors.gray500} />
						</View>
						<Text style={styles.loginTitle}>Welcome</Text>
						<Text style={styles.loginText}>
							Sign in to track orders and manage your account details.
						</Text>
						<Button
							title='Sign In / Create Account'
							onPress={handleLogin}
							style={styles.loginButton}
						/>
					</View>
				) : (
					<>
						{/* Modern Profile Header */}
						<View style={styles.profileHero}>
							<View style={styles.avatarWrapper}>
								<View style={styles.avatarContainer}>
									<Text style={styles.avatarText}>
										{user?.name?.charAt(0).toUpperCase()}
									</Text>
								</View>
								{!isEditing && (
									<TouchableOpacity
										style={styles.editBadge}
										onPress={() => setIsEditing(true)}>
										<Ionicons name='pencil' size={14} color={Colors.white} />
									</TouchableOpacity>
								)}
							</View>
							<Text style={styles.profileName}>{user?.name}</Text>
							<Text style={styles.profileEmail}>{user?.email}</Text>
						</View>

						{/* Quick Access Grid */}
						{!isEditing && (
							<View style={styles.gridContainer}>
								<QuickAccessButton
									icon='shopping-bag'
									label='Orders'
									onPress={() =>
										navigation.navigate("ProfileStack", { screen: "Orders" })
									}
								/>
								<QuickAccessButton
									icon='favorite'
									label='Wishlist'
									onPress={() =>
										navigation.navigate("ProfileStack", { screen: "Wishlist" })
									}
								/>
								<QuickAccessButton
									icon='settings'
									label='Settings'
									onPress={() =>
										navigation.navigate("ProfileStack", { screen: "Settings" })
									}
								/>
								<QuickAccessButton
									icon='help-center'
									label='Support'
									onPress={() => Alert.alert("Support", "Coming soon!")}
								/>
							</View>
						)}

						{/* Info Section */}
						<View style={styles.mainSection}>
							<Text style={styles.sectionHeading}>
								{isEditing ? "Edit Profile" : "Personal Details"}
							</Text>

							{isEditing ? (
								<View style={styles.formContainer}>
									<Input
										label='Full Name'
										placeholder='Full Name'
										icon='person-outline'
										value={name}
										onChangeText={setName}
									/>
									<Input
										label='Email'
										placeholder='Email'
										icon='mail-outline'
										value={email}
										onChangeText={setEmail}
										keyboardType='email-address'
									/>
									<Input
										label='Phone'
										placeholder='Phone'
										icon='call-outline'
										value={phone}
										onChangeText={setPhone}
										keyboardType='phone-pad'
									/>
									<View style={styles.formButtons}>
										<Button
											title='Save Changes'
											onPress={handleSaveProfile}
											style={styles.saveBtn}
										/>
										<Button
											title='Cancel'
											onPress={() => setIsEditing(false)}
											variant='secondary'
										/>
									</View>
								</View>
							) : (
								<View style={styles.infoList}>
									<InfoRow
										icon='person-outline'
										label='Name'
										value={user?.name}
									/>
									<InfoRow
										icon='mail-outline'
										label='Email'
										value={user?.email}
									/>
									<InfoRow
										icon='call-outline'
										label='Phone'
										value={user?.phone}
									/>
									<InfoRow
										icon='location-outline'
										label='Address'
										value={`${user?.address}, ${user?.city}`}
										isLast
									/>
								</View>
							)}
						</View>

						{/* Recent Activity */}
						{!isEditing && orders.length > 0 && (
							<View style={styles.mainSection}>
								<View style={styles.sectionHeaderRow}>
									<Text style={styles.sectionHeading}>Recent Orders</Text>
									<TouchableOpacity
										onPress={() => navigation.navigate("Orders")}>
										<Text style={styles.viewAllBtn}>View All</Text>
									</TouchableOpacity>
								</View>
								{orders.slice(0, 2).map((order: any) => (
									<OrderCard key={order.id} order={order} />
								))}
							</View>
						)}
					</>
				)}
			</ScrollView>
		</SafeAreaView>
	);
}

const InfoRow = ({ icon, label, value, isLast }: any) => (
	<View style={[styles.infoRow, !isLast && styles.rowBorder]}>
		<View style={styles.infoIconBox}>
			<Ionicons name={icon} size={20} color={Colors.primary} />
		</View>
		<View style={styles.infoTextWrapper}>
			<Text style={styles.infoLabelText}>{label}</Text>
			<Text style={styles.infoValueText}>{value || "Not specified"}</Text>
		</View>
	</View>
);

const OrderCard = ({ order }: any) => (
	<View style={styles.orderCard}>
		<View style={styles.orderTop}>
			<Text style={styles.orderIdText}>
				#{order.id.slice(-6).toUpperCase()}
			</Text>
			<View
				style={[
					styles.badge,
					{
						backgroundColor:
							order.status === "delivered" ? "#E8F5E9" : "#FFF3E0",
					},
				]}>
				<Text
					style={[
						styles.badgeText,
						{ color: order.status === "delivered" ? "#2E7D32" : "#EF6C00" },
					]}>
					{order.status}
				</Text>
			</View>
		</View>
		<Text style={styles.orderPriceText}>${order.totalPrice.toFixed(2)}</Text>
	</View>
);

const styles = StyleSheet.create({
	safeArea: { flex: 1, backgroundColor: "#F8F9FB" },
	header: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingHorizontal: Spacing.xl,
		paddingVertical: Spacing.lg,
		backgroundColor: Colors.white,
	},
	headerTitle: { fontSize: 24, fontWeight: "800", color: Colors.text },
	content: { flex: 1 },
	scrollContent: { paddingBottom: 40 },

	// Login State
	loginContainer: { alignItems: "center", padding: 40, marginTop: 40 },
	iconCircle: {
		width: 100,
		height: 100,
		borderRadius: 50,
		backgroundColor: "#F0F0F0",
		justifyContent: "center",
		alignItems: "center",
		marginBottom: 20,
	},
	loginTitle: { fontSize: 28, fontWeight: "800", color: Colors.text },
	loginText: {
		fontSize: 16,
		color: "#666",
		textAlign: "center",
		marginTop: 10,
		lineHeight: 24,
	},
	loginButton: { marginTop: 30, width: "100%", borderRadius: 16 },

	// Profile Hero
	profileHero: {
		alignItems: "center",
		paddingVertical: 30,
		backgroundColor: Colors.white,
		borderBottomLeftRadius: 30,
		borderBottomRightRadius: 30,
		...Shadows.small,
	},
	avatarWrapper: { position: "relative", marginBottom: 15 },
	avatarContainer: {
		width: 90,
		height: 90,
		borderRadius: 45,
		backgroundColor: Colors.primary,
		justifyContent: "center",
		alignItems: "center",
		elevation: 5,
	},
	avatarText: { color: Colors.white, fontSize: 32, fontWeight: "bold" },
	editBadge: {
		position: "absolute",
		bottom: 0,
		right: 0,
		backgroundColor: "#333",
		padding: 8,
		borderRadius: 20,
		borderWidth: 3,
		borderColor: Colors.white,
	},
	profileName: { fontSize: 22, fontWeight: "800", color: Colors.text },
	profileEmail: { fontSize: 14, color: "#888", marginTop: 4 },

	// Grid
	gridContainer: {
		flexDirection: "row",
		flexWrap: "wrap",
		padding: 20,
		justifyContent: "space-between",
	},
	quickAccessButton: {
		width: "47%",
		backgroundColor: Colors.white,
		padding: 20,
		borderRadius: 20,
		marginBottom: 15,
		alignItems: "center",
		...Shadows.small,
	},
	quickAccessIconContainer: {
		width: 50,
		height: 50,
		borderRadius: 15,
		backgroundColor: "#F0F4FF",
		justifyContent: "center",
		alignItems: "center",
		marginBottom: 10,
	},
	quickAccessLabel: { fontSize: 14, fontWeight: "700", color: Colors.text },

	// Sections
	mainSection: {
		backgroundColor: Colors.white,
		marginHorizontal: 20,
		borderRadius: 24,
		padding: 20,
		marginBottom: 20,
		...Shadows.small,
	},
	sectionHeading: {
		fontSize: 18,
		fontWeight: "800",
		color: Colors.text,
		marginBottom: 15,
	},
	sectionHeaderRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 15,
	},
	viewAllBtn: { color: Colors.primary, fontWeight: "700" },

	// Info Rows
	infoList: { marginTop: 5 },
	infoRow: { flexDirection: "row", alignItems: "center", paddingVertical: 15 },
	rowBorder: { borderBottomWidth: 1, borderBottomColor: "#F0F0F0" },
	infoIconBox: {
		width: 40,
		height: 40,
		borderRadius: 12,
		backgroundColor: "#F9F9F9",
		justifyContent: "center",
		alignItems: "center",
	},
	infoTextWrapper: { marginLeft: 15, flex: 1 },
	infoLabelText: {
		fontSize: 12,
		color: "#AAA",
		textTransform: "uppercase",
		fontWeight: "600",
	},
	infoValueText: {
		fontSize: 15,
		fontWeight: "600",
		color: Colors.text,
		marginTop: 2,
	},

	// Form
	formContainer: { marginTop: 10 },
	formButtons: { marginTop: 20 },
	saveBtn: { marginBottom: 10, borderRadius: 12 },

	// Order Card
	orderCard: {
		backgroundColor: "#FAFAFA",
		padding: 16,
		borderRadius: 16,
		marginBottom: 10,
		borderWidth: 1,
		borderColor: "#F0F0F0",
	},
	orderTop: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
	orderIdText: { fontWeight: "800", color: Colors.text, fontSize: 15 },
	badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
	badgeText: { fontSize: 11, fontWeight: "800", textTransform: "uppercase" },
	orderPriceText: {
		fontSize: 16,
		fontWeight: "800",
		color: Colors.primary,
		marginTop: 8,
	},
});
