import { create } from "zustand";

export interface KeyPerson {
  name: string;
  role: string;
  email: string;
}

export interface Resource {
  title: string;
  link: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  userId: string;
  key: string;
  keyPeople?: KeyPerson[];
  resources?: Resource[];
  startDate?: string;
  deadline?: string;
}

interface ProjectStore {
  projects: Project[];
  addProject: (project: Omit<Project, "id" | "createdAt">) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  loadProjects: () => void;
  verifyProjectKey: (projectId: string, enteredKey: string) => boolean;
  generateKey: () => string;
}

const STORAGE_KEY = 'taskflow_projects_public';

export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: [],

  loadProjects: () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const projects = JSON.parse(stored);
        set({ projects });
      } catch (error) {
        console.error("Failed to load projects:", error);
      }
    }
  },

  generateKey: () => {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  },

  verifyProjectKey: (projectId: string, enteredKey: string) => {
    const project = get().projects.find((p) => p.id === projectId);
    return project?.key === enteredKey;
  },

  addProject: (project) => {
    const newProject: Project = {
      ...project,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const updated = [...state.projects, newProject];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { projects: updated };
    });
  },

  updateProject: (id, updates) => {
    set((state) => {
      const updated = state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { projects: updated };
    });
  },

  deleteProject: (id) => {
    set((state) => {
      const updated = state.projects.filter((p) => p.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { projects: updated };
    });
  },
}));

export const initializeProjectSync = () => {
  const store = useProjectStore.getState();
  store.loadProjects();
};
