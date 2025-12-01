'use client';
import { useState, useEffect, useContext } from "react";
import api from "../../lib/api";
import { AuthContext } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import Toast from "../../components/Toast";
import TaskForm from "../../components/TaskForm";
import TaskItem from "../../components/TaskItem";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all");
  const [toast, setToast] = useState<{message: string, type: "success"|"error"} | null>(null);

  const { user } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/login");
    else loadTasks();
  }, [user]);

  async function loadTasks() {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      setTasks([]);
    }
  }

  async function addTask(title?: string) {
    if (!title) return;
    try {
      await api.post("/tasks", { title });
      setToast({ message: "Task added!", type: "success" });
      await loadTasks();
    } catch {
      setToast({ message: "Failed to add task", type: "error" });
    }
  }

  async function toggleTask(id: number) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    try {
      await api.put(`/tasks/${id}`, { completed: !task.completed });
      setToast({ message: "Task updated!", type: "success" });
      await loadTasks();
    } catch {
      setToast({ message: "Failed to update task", type: "error" });
    }
  }

  async function removeTask(id: number) {
    try {
      await api.delete(`/tasks/${id}`);
      setToast({ message: "Task deleted!", type: "success" });
      await loadTasks();
    } catch {
      setToast({ message: "Failed to delete task", type: "error" });
    }
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "pending" && !task.completed);
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h1>Your Tasks</h1>

      <div>
        <input
          placeholder="Search tasks..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={filter} onChange={e => setFilter(e.target.value as any)}>
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      <div style={{ marginTop: "20px" }}>
        <TaskForm onAdd={addTask} />
      </div>

      <ul style={{ marginTop: "20px" }}>
        {filteredTasks.map(t => (
          <TaskItem key={t.id} task={t} onToggle={toggleTask} onDelete={removeTask} />
        ))}
      </ul>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
