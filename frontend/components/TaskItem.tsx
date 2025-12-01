'use client';
import React from "react";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

interface Props {
  task: Task;
  onToggle: (id: number) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li style={{ margin: "10px 0", display: "flex", alignItems: "center", gap: 10 }}>
      <span
        onClick={() => onToggle(task.id)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer",
          flex: 1
        }}
      >
        {task.title}
      </span>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
