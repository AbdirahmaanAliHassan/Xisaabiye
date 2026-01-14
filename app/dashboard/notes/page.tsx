import NotesList from "@/components/notes/NotesList";

export default function NotesPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary mb-2">Notes</h1>
        <p className="text-muted-foreground">Organize your thoughts and ideas</p>
      </div>
      <NotesList />
    </div>
  );
}