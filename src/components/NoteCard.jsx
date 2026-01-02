import { StyleSheet, Text, View } from "react-native";

const NoteCard = ({ title, body }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginVertical: 5,
  },
  title: {
    fontWeight: "bold",
    textAlign: "justify",
    marginBottom: 5,
  },
  body: {
    textAlign: "justify",
  },
});

export default NoteCard;
