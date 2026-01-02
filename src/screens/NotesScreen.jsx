import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  RefreshControl,
} from "react-native";

import { useCallback, useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";
import NoteCard from "../components/NoteCard";

const NotesScreen = () => {
  const { notes, loading, error, fetchNotes } = useContext(NotesContext);

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchNotes();
    setRefreshing(false);
  }, [fetchNotes]);

  // Loading Indicator
  if (loading) {
    return (
      <View style={styles.centeredView}>
        <ActivityIndicator size="large" />
        <Text style={styles.infoText}>Fetching notes…</Text>
      </View>
    );
  }

  // Error
  if (error) {
    return (
      <View style={styles.centeredView}>
        <Text style={styles.errorText}>{error}</Text>

        <TouchableOpacity style={styles.retryButton} onPress={fetchNotes}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  //   console.log(notes);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={fetchNotes}
        disabled={loading}
      >
        <Text style={styles.buttonText}>Fetch Notes</Text>
      </TouchableOpacity>

      {/* notes list */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <NoteCard title={item.title} body={item.body} />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 5,
    margin: 10,
    alignSelf: "center",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    color: "red",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "blue",
    borderRadius: 5,
  },
  retryText: {
    color: "white",
  },
  infoText: {
    marginTop: 10,
    fontSize: 16,
  },
});

export default NotesScreen;
