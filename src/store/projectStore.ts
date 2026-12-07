
import { create } from "zustand";
import axios from "axios";

import type {
  LocalUser,
  ApiUser,
  DialogUser,
  DialogTarget,
} from "../types/project";

const API = "https://6ab43676217e43658831ade8.mockapi.io/users";

type LocalStore = {
  users: LocalUser[];
  addUser: (user: Omit<LocalUser, "id">) => void;
  editUser: (id: number, user: Omit<LocalUser, "id">) => void;
  deleteUser: (id: number) => void;
};

type ApiStore = {
  users: ApiUser[];
  loading: boolean;
  error: string;
  getUsers: () => Promise<void>;
  addUser: (user: Omit<ApiUser, "id">) => Promise<void>;
  editUser: (id: string, user: Omit<ApiUser, "id">) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
};

type DialogStore = {
  open: boolean;
  user: DialogUser | null;
  target: DialogTarget;
  openAdd: (target: DialogTarget) => void;
  openEdit: (user: DialogUser, target: DialogTarget) => void;
  closeDialog: () => void;
};

export const useLocalUsers = create<LocalStore>((set) => ({
  users: [
    {
      id: 1,
      name: "Li",
      foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhFz0LM4JHcpDDsHN3YcOXFdcHqx75n3JHK6BizOUhYiASi8Udkqph8qrj&s=10",
    },
    {
      id: 2,
      name: "Minato",
      foto: "https://wallpapers.com/images/featured/minato-pictures-a41cy5olkpa80fya.jpg",
    },
  ],

  addUser: (user) =>
    set((state) => ({
      users: [...state.users, { id: Date.now(), ...user }],
    })),

  editUser: (id, user) =>
    set((state) => ({
      users: state.users.map((item) =>
        item.id === id ? { ...item, ...user } : item
      ),
    })),

  deleteUser: (id) =>
    set((state) => ({
      users: state.users.filter((item) => item.id !== id),
    })),
}));

export const useApiUsers = create<ApiStore>((set) => ({
  users: [],
  loading: false,
  error: "",

  getUsers: async () => {
    set({ loading: true, error: "" });

    try {
      const res = await axios.get(API);
      set({ users: res.data });
    } catch {
      set({ error: "Не удалось загрузить пользователей" });
    } finally {
      set({ loading: false });
    }
  },

  addUser: async (user) => {
    try {
      const res = await axios.post(API, user);

      set((state) => ({
        users: [...state.users, res.data],
      }));
    } catch {
      set({ error: "Ошибка добавления пользователя" });
    }
  },

  editUser: async (id, user) => {
    try {
      const res = await axios.put(`${API}/${id}`, user);

      set((state) => ({
        users: state.users.map((item) =>
          item.id === id ? res.data : item
        ),
      }));
    } catch {
      set({ error: "Ошибка редактирования пользователя" });
    }
  },

  deleteUser: async (id) => {
    try {
      await axios.delete(`${API}/${id}`);

      set((state) => ({
        users: state.users.filter((item) => item.id !== id),
      }));
    } catch {
      set({ error: "Ошибка удаления пользователя" });
    }
  },
}));

export const useProjectDialog = create<DialogStore>((set) => ({
  open: false,
  user: null,
  target: "api",

  openAdd: (target) =>
    set({
      open: true,
      user: null,
      target,
    }),

  openEdit: (user, target) =>
    set({
      open: true,
      user,
      target,
    }),

  closeDialog: () =>
    set({
      open: false,
      user: null,
    }),
}));
