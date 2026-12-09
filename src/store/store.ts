
import { configureStore } from '@reduxjs/toolkit'
import dataReducer from './Redux'
import usersReducer from './userSlice'

export const store = configureStore({
    reducer: {
        dataList: dataReducer,
        users: usersReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
