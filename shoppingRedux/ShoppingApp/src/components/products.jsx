import React from 'react'
import {useGetAllProductsQuery} from "../apis/dummyData.js";


const Products = () => {

    const response = useGetAllProductsQuery();
    console.log(response);


    return (

        <div>Products</div>
    );

}

export default Products;