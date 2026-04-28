import { useState, useEffect } from 'react';
import './ProductsTab.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ProductsTab = () => {

    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try{
                const response = await axios.get('http://localhost:9000/product/all/products');
                setProducts(response.data);
            }catch(err){
                console.error("Unable to fetch products!", err);
            }
        }

        fetchProducts();
    }, [products]);

    if(!products) return <p>Loading...</p>

    return(
        <div className="products-area">
            {products && <div className='grid-area'>
                {products.map((product) => {
                return(
                    <div onClick={() => navigate(`/product/${product._id}`)} className="product-item">
                        <div className="product-item-details">
                        <div className="product-name">
                            {product.name}
                        </div>
                        <div className="times-bought">
                            ${product.price}
                        </div>
                        </div>
                        </div>
                )
            })}
            </div>}
        </div>
    )
}

export default ProductsTab;