import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

export const productsApi = createApi({
    reducerPath: 'productsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://dummyjson.com/',
    }),
    endpoints: (builder) => ({

        getProducts: builder.query({
            query: () => 'products?limit=194',
        }),

        getProductById: builder.query({
            query: (id) => `products/${id}`,
        }),
    }),
})

export const {
    useGetProductsQuery,
    useGetProductByIdQuery,
} = productsApi