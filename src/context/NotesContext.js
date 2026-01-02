import { createContext, useState } from "react";
import { fetchNotesApi } from "../api/NotesApi";

import { loadNotes, saveNotes } from "../storage/notesStorage";

export const NotesContext = createContext();

const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotes = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchNotesApi();

      if (!Array.isArray(data)) {
        throw new Error("JSON_ERROR");
      }

      if (data.length === 0) {
        setNotes([]);
        setError("No notes available.");
        return;
      }

      await saveNotes(data);
      setNotes(data);

    } catch (err) {
      const cachedData = await loadNotes();

      if (cachedData && cachedData.length > 0) {
        setNotes(cachedData);
        setError("Unable to connect. Loading offline data…");

      } else {
        setNotes([]);

        if (err.message === "JSON_ERROR") {
          setError("Something went wrong.");
        } else {
          setError("No notes available.");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <NotesContext.Provider value={{ notes, loading, error, fetchNotes }}>
      {children}
    </NotesContext.Provider>
  );
};

export default NotesProvider;
