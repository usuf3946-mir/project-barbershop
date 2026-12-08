import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface User {
    id: number
    name: string
    age: number
    img: string
    status: boolean
}

interface DataState {
    data: User[]
}

const initialState: DataState = {
    data: [
        {
            id: 1,
            name: 'Abdullo',
            age: 17,
            img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
            status: true
        },
        {
            id: 2,
            name: 'Umar',
            age: 16,
            img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
            status: false
        }
    ]
}

const dataSlice = createSlice({
    name: 'users',
    initialState,

    reducers: {
        addUser: (state, action: PayloadAction<User>) => {
            state.data.push(action.payload)
        },

        deleteUser: (state, action: PayloadAction<number>) => {
            state.data = state.data.filter(
                (user) => user.id !== action.payload
            )
        },

        editUser: (state, action: PayloadAction<User>) => {
            const index = state.data.findIndex(
                (user) => user.id === action.payload.id
            )

            if (index !== -1) {
                state.data[index] = action.payload
            }
        }
    }
})

export const { addUser, deleteUser, editUser } = dataSlice.actions

export default dataSlice.reducer