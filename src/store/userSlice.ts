
import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'

export interface User {
    id: number
    name: string
    age: number
}

interface UsersState {
    data: User[]
    isLoading: boolean
    isSaving: boolean
    isDeleting: boolean
    searchInp: string
    error: string
}

const initialState: UsersState = {
    data: [],
    isLoading: false,
    isSaving: false,
    isDeleting: false,
    searchInp: '',
    error: ''
}

export const api = 'https://to-dos-api.softclub.tj/api/users'

export const getUsers = createAsyncThunk(
    'users/getUsers',
    async () => {
        const res = await axios.get(api)
        return res.data.data as User[]
    }
)

export const addUser = createAsyncThunk(
    'users/addUser',
    async (user: Omit<User, 'id'>, { dispatch }) => {
        await axios.post(api, user)
        await dispatch(getUsers())
    }
)

export const editUser = createAsyncThunk(
    'users/editUser',
    async (user: User, { dispatch }) => {
        await axios.put(`${api}/${user.id}`, user)
        await dispatch(getUsers())
    }
)

export const deleteUser = createAsyncThunk(
    'users/deleteUser',
    async (id: number, { dispatch }) => {
        await axios.delete(`${api}/${id}`)
        await dispatch(getUsers())
    }
)

const usersSlice = createSlice({
    name: 'users',
    initialState,

    reducers: {
        setSearch: (state, action: PayloadAction<string>) => {
            state.searchInp = action.payload
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getUsers.pending, (state) => {
                state.isLoading = true
                state.error = ''
            })
            .addCase(getUsers.fulfilled, (state, action) => {
                state.isLoading = false
                state.data = action.payload
            })
            .addCase(getUsers.rejected, (state) => {
                state.isLoading = false
                state.error = 'Failed to load users'
            })

            .addCase(addUser.pending, (state) => {
                state.isSaving = true
            })
            .addCase(addUser.fulfilled, (state) => {
                state.isSaving = false
            })
            .addCase(addUser.rejected, (state) => {
                state.isSaving = false
                state.error = 'Failed to add user'
            })

            .addCase(editUser.pending, (state) => {
                state.isSaving = true
            })
            .addCase(editUser.fulfilled, (state) => {
                state.isSaving = false
            })
            .addCase(editUser.rejected, (state) => {
                state.isSaving = false
                state.error = 'Failed to edit user'
            })

            .addCase(deleteUser.pending, (state) => {
                state.isDeleting = true
            })
            .addCase(deleteUser.fulfilled, (state) => {
                state.isDeleting = false
            })
            .addCase(deleteUser.rejected, (state) => {
                state.isDeleting = false
                state.error = 'Failed to delete user'
            })
    }
})

export const { setSearch } = usersSlice.actions

export default usersSlice.reducer
