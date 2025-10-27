import { create } from "zustand";

export type Priority = "high" | "medium" | "low";
export type TaskStatus = "pending" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
  projectId: string;
}

interface TaskStore {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "createdAt" | "status">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  deleteTasksByProject: (projectId: string) => void;
  toggleTaskStatus: (id: string) => void;
  loadTasks: (userId: string) => void;
  getTasksByProject: (projectId: string) => Task[];
}

const getStorageKey = (userId: string) => `taskflow_tasks_${userId}`;

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],

  loadTasks: (userId: string) => {
    const stored = localStorage.getItem(getStorageKey(userId));
    if (stored) {
      try {
        const tasks = JSON.parse(stored);
        set({ tasks });
      } catch (error) {
        console.error("Failed to load tasks:", error);
      }
    }
  },

  addTask: (task) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: "pending",
    };

    set((state) => {
      const updated = [...state.tasks, newTask];
      return { tasks: updated };
    });
  },

  updateTask: (id, updates) => {
    set((state) => {
      const updated = state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t));
      return { tasks: updated };
    });
  },

  deleteTask: (id) => {
    set((state) => {
      const updated = state.tasks.filter((t) => t.id !== id);
      return { tasks: updated };
    });
  },

  toggleTaskStatus: (id) => {
    set((state) => {
      const updated = state.tasks.map((t) =>
        t.id === id ? { ...t, status: t.status === "pending" ? "completed" : "pending" } as Task : t
      );
      return { tasks: updated };
    });
  },

  deleteTasksByProject: (projectId) => {
    set((state) => {
      const updated = state.tasks.filter((t) => t.projectId !== projectId);
      return { tasks: updated };
    });
  },

  getTasksByProject: (projectId) => {
    return useTaskStore.getState().tasks.filter((t) => t.projectId === projectId);
  },
}));

// Subscribe to store changes to sync with localStorage
let currentUserId: string | null = null;

export const initializeTaskSync = (userId: string) => {
  currentUserId = userId;
  const store = useTaskStore.getState();
  store.loadTasks(userId);

  useTaskStore.subscribe((state) => {
    if (currentUserId) {
      localStorage.setItem(getStorageKey(currentUserId), JSON.stringify(state.tasks));
    }
  });
};
