'use client';
import React, { useState } from "react";

interface Props {
  onAdd: (title: string) => Promise<void>;
}

export default function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");

  const submit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!title.trim()) return;
    await onAdd(title.trim());
    setTitle("");
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 8, marginTop: 12 }}>
      <input
        placeholder="New Task"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ flex: 1, padding: 8 }}
      />
      <button type="submit">Add</button>
    </form>
  );
}
