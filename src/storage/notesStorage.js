import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "notes_data";

export const saveNotes = async (notes) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {
    throw new Error("Failed to save notes");
  }
};

export const loadNotes = async () => {
  try {
    const storedData = await AsyncStorage.getItem(STORAGE_KEY);
    return storedData ? JSON.parse(storedData) : null;
  } catch (error) {
    return null;
  }
};
