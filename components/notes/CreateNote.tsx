"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Save, X } from "lucide-react";

interface CreateNoteProps {
  onCreate: (title: string, content: string) => void;
}

export default function CreateNote({ onCreate }: CreateNoteProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    if (title.trim() && content.trim()) {
      onCreate(title, content);
      setTitle("");
      setContent("");
      setIsCreating(false);
    }
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setIsCreating(false);
  };

  if (!isCreating) {
    return (
      <Card className="w-full cursor-pointer hover:shadow-lg transition-shadow bg-white border-blue-200 hover:border-blue-300" onClick={() => setIsCreating(true)}>
        <CardContent className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-2 text-blue-600">
            <Plus className="h-5 w-5" />
            <span>Add a new note</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">New Note</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
          autoFocus
        />
        <textarea
          value={content}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
          placeholder="Note content"
          rows={4}
          className="w-full p-2 border rounded-md resize-none"
        />
        <div className="flex space-x-2">
          <Button onClick={handleSave} disabled={!title.trim() || !content.trim()}>
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button variant="outline" onClick={handleCancel}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}