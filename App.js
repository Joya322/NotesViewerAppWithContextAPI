import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import NotesScreen from "./src/screens/NotesScreen";
import NotesProvider from "./src/context/NotesContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <NotesProvider>
        <SafeAreaView style={{ flex: 1 }}>
          <View style={styles.container}>
            <NotesScreen />
          </View>
          <StatusBar style="auto" />
        </SafeAreaView>
      </NotesProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
