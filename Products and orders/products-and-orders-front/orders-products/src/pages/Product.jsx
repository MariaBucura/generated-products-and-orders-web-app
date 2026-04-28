import { useEffect, useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import ProductInfo from "../components/ProductInfo/ProductInfo";

const Product = (e) => {
    return(
        <div className="product-area-page">
            <Navbar></Navbar>
            <ProductInfo></ProductInfo>
        </div>
    )
}

export default Product;