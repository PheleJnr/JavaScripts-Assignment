import {configureStore} from '@reduxjs/toolkit';
import {dummyDataApi} from "../apis/dummyData.js";

export const store = configureStore({
    reducer: {
        [dummyDataApi.reducerPath]: dummyDataApi.reducer,

    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(dummyDataApi.middleware)
})

export default store;