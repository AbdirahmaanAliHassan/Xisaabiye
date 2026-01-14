"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import NoteCard from "./NoteCard";
import CreateNote from "./CreateNote";

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function NotesList() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await fetch("/api/notes");
      if (response.ok) {
        const data = await response.json();
        setNotes(data);
      } else {
        toast.error("Failed to load notes");
      }
    } catch (error) {
      toast.error("Error loading notes");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (title: string, content: string) => {
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        const newNote = await response.json();
        setNotes([newNote, ...notes]);
        toast.success("Note created successfully");
      } else {
        toast.error("Failed to create note");
      }
    } catch (error) {
      toast.error("Error creating note");
    }
  };

  const handleUpdate = async (id: string, title: string, content: string) => {
    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        const updatedNote = await response.json();
        setNotes(notes.map(note => note.id === id ? updatedNote : note));
        toast.success("Note updated successfully");
      } else {
        toast.error("Failed to update note");
      }
    } catch (error) {
      toast.error("Error updating note");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setNotes(notes.filter(note => note.id !== id));
        toast.success("Note deleted successfully");
      } else {
        toast.error("Failed to delete note");
      }
    } catch (error) {
      toast.error("Error deleting note");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-muted-foreground">Loading notes...</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <CreateNote onCreate={handleCreate} />
      {notes.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No notes yet. Create your first note above!
        </div>
      ) : (
        notes.map(note => (
          <NoteCard
            key={note.id}
            note={note}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
}