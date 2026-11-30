import { configureStore } from '@reduxjs/toolkit';
import { userReducer, profileReducer } from './slices';

export const store = configureStore({
    reducer: {
        user: userReducer,
        acc: profileReducer
    }
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;