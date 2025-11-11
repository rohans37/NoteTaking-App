import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
}

const Notes = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note>({
    id: Date.now().toString(),
    title: "",
    content: "",
    createdAt: new Date(),
  });

  const handleSaveNote = () => {
    if (!currentNote.title.trim() && !currentNote.content.trim()) {
      toast({
        title: "Empty note",
        description: "Please add a title or content to save the note.",
        variant: "destructive",
      });
      return;
    }

    const existingNoteIndex = notes.findIndex((n) => n.id === currentNote.id);
    if (existingNoteIndex >= 0) {
      const updatedNotes = [...notes];
      updatedNotes[existingNoteIndex] = currentNote;
      setNotes(updatedNotes);
    } else {
      setNotes([currentNote, ...notes]);
    }

    toast({
      title: "Note saved!",
      description: "Your note has been saved successfully.",
    });
  };

  const handleNewNote = () => {
    handleSaveNote();
    setCurrentNote({
      id: Date.now().toString(),
      title: "",
      content: "",
      createdAt: new Date(),
    });
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
    toast({
      title: "Note deleted",
      description: "Your note has been removed.",
    });
  };

  const handleLoadNote = (note: Note) => {
    setCurrentNote(note);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-xl font-bold">NoteFlow</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleNewNote}>
              <Plus className="w-4 h-4 mr-2" />
              New Note
            </Button>
            <Button variant="hero" size="sm" onClick={handleSaveNote}>
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Notes List Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-lg font-semibold px-2">Your Notes</h2>
            <div className="space-y-2">
              {notes.length === 0 ? (
                <p className="text-sm text-muted-foreground px-2">
                  No notes yet. Start writing!
                </p>
              ) : (
                notes.map((note) => (
                  <div
                    key={note.id}
                    className={`p-4 rounded-lg border border-border hover:border-primary cursor-pointer transition-all ${
                      currentNote.id === note.id ? "bg-accent" : "bg-card"
                    }`}
                    onClick={() => handleLoadNote(note)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">
                          {note.title || "Untitled Note"}
                        </h3>
                        <p className="text-sm text-muted-foreground truncate">
                          {note.content || "No content"}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNote(note.id);
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Note Editor */}
          <div className="lg:col-span-9 space-y-4">
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <Input
                placeholder="Note Title"
                value={currentNote.title}
                onChange={(e) =>
                  setCurrentNote({ ...currentNote, title: e.target.value })
                }
                className="text-2xl font-semibold border-none px-0 focus-visible:ring-0"
              />
              <Textarea
                placeholder="Start writing your note..."
                value={currentNote.content}
                onChange={(e) =>
                  setCurrentNote({ ...currentNote, content: e.target.value })
                }
                className="min-h-[500px] border-none px-0 focus-visible:ring-0 resize-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notes;
