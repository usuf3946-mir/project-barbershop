import axios from "axios";
import { create } from "zustand";
import type { User, UserId, UserInput } from "../types/user";

const API_URL = "https://6aaa8c3cff4dd5698b4eae6b.mockapi.io/data";

interface UserStore {
  users: User[];

  addLocalUser: (user: User) => void;
  updateLocalUser: (user: User) => void;
  removeLocalUser: (id: UserId) => void;

  remoteUsers: User[];
  isLoading: boolean;
  error: string | null;

  fetchUsers: () => Promise<void>;
  createRemoteUser: (input: UserInput) => Promise<void>;
  updateRemoteUser: (user: User) => Promise<void>;
  removeRemoteUser: (id: UserId) => Promise<void>;
}

export const useData = create<UserStore>((set) => ({
  users: [
    { id: 1, name: "Hojiakbar", age: 17 },
    { id: 2, name: "Qarbon", age: 18 },
    { id: 3, name: "Vali", age: 15 },
  ],

  addLocalUser: (user) =>
    set((state) => ({
      users: [...state.users, user],
    })),

  updateLocalUser: (changedUser) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === changedUser.id ? changedUser : user
      ),
    })),

  removeLocalUser: (id) =>
    set((state) => ({
      users: state.users.filter((user) => user.id !== id),
    })),

  remoteUsers: [],
  isLoading: false,
  error: null,

  fetchUsers: async () => {
    set({ isLoading: true, error: null });

    try {
      const response = await axios.get<User[]>(API_URL);

      set({
        remoteUsers: response.data,
      });
    } catch {
      set({
        error: "Не удалось загрузить пользователей.",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  createRemoteUser: async (input) => {
    try {
      const response = await axios.post<User>(
        API_URL,
        input
      );

      set((state) => ({
        remoteUsers: [...state.remoteUsers, response.data],
      }));
    } catch {
      set({
        error: "Не удалось добавить пользователя.",
      });
    }
  },

  updateRemoteUser: async (changedUser) => {
    try {
      const response = await axios.put<User>(
        `${API_URL}/${changedUser.id}`,
        changedUser
      );

      set((state) => ({
        remoteUsers: state.remoteUsers.map((user) =>
          user.id === response.data.id
            ? response.data
            : user
        ),
      }));
    } catch {
      set({
        error: "Не удалось изменить пользователя.",
      });
    }
  },

  removeRemoteUser: async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      set((state) => ({
        remoteUsers: state.remoteUsers.filter(
          (user) => user.id !== id
        ),
      }));
    } catch {
      set({
        error: "Не удалось удалить пользователя.",
      });
    }
  },
}));