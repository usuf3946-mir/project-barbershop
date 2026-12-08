import { configureStore } from '@reduxjs/toolkit'
import dataReducer from './Redux'

export const store = configureStore({
    reducer: {
        dataList: dataReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch