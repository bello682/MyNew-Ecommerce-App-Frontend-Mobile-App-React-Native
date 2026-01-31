import React from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { RootNavigator } from "./src/navigation/RootNavigator";
import { store } from "./src/store";

export default function App() {
	return (
		<GestureHandlerRootView style={styles.container}>
			<SafeAreaProvider>
				{/* @ts-ignore - React-Redux Provider type compatibility */}
				<Provider store={store}>
					<RootNavigator />
				</Provider>
			</SafeAreaProvider>
		</GestureHandlerRootView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		marginTop: 20,
	},
});

//

// npm start -- --clear
