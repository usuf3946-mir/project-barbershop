
import { create } from 'zustand'

export type User = {
  id: number
  name: string
  email: string
  city: string
  role?: string
}

type UserStore = {
  data: User[]
  addUser: (user: Omit<User, 'id'>) => void
  editUser: (id: number, user: Omit<User, 'id'>) => void
  deleteUser: (id: number) => void
}

export const useUserStore = create<UserStore>((set) => ({
  data: [],

  addUser: (user) => set((state) => ({
    data: [...state.data, {
      id: Date.now(),
      ...user
    }]
  })),

  editUser: (id, updatedUser) => set((state) => ({
    data: state.data.map((user) =>
      user.id === id
        ? { ...user, ...updatedUser }
        : user
    )
  })),

  deleteUser: (id) => set((state) => ({
    data: state.data.filter((user) => user.id !== id)
  }))
}))
