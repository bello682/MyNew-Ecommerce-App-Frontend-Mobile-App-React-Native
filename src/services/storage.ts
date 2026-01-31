import AsyncStorage from "@react-native-async-storage/async-storage";

export const storage = {
	async getItem(key: string): Promise<string | null> {
		try {
			return await AsyncStorage.getItem(key);
		} catch (error) {
			console.error(`Error reading ${key}:`, error);
			return null;
		}
	},

	async setItem(key: string, value: string): Promise<void> {
		try {
			await AsyncStorage.setItem(key, value);
		} catch (error) {
			console.error(`Error writing ${key}:`, error);
		}
	},

	async removeItem(key: string): Promise<void> {
		try {
			await AsyncStorage.removeItem(key);
		} catch (error) {
			console.error(`Error removing ${key}:`, error);
		}
	},

	async clear(): Promise<void> {
		try {
			await AsyncStorage.clear();
		} catch (error) {
			console.error("Error clearing storage:", error);
		}
	},
};

// Token management helpers
export const tokenStorage = {
	async getToken(): Promise<string | null> {
		return await storage.getItem("token");
	},

	async setToken(token: string): Promise<void> {
		await storage.setItem("token", token);
	},

	async removeToken(): Promise<void> {
		await storage.removeItem("token");
	},
};
