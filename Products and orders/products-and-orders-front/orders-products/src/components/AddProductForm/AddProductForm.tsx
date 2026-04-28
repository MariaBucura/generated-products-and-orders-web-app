import { useState } from 'react';
import './AddProductForm.css';
import { Vocabulary } from '../../Utils/Vocabulary';
import axios from 'axios';

const AddProductForm = () => {

    const [name, setName] = useState<string>();
    const [price, setPrice] = useState<string>();
    const [error, setError] = useState();

    const handleAddProduct = async (e: any) => {
        e.preventDefault();

        try{
            const response = await axios.post('http://localhost:9000/product/add', {
                name,
                price
            });
            
            window.location.href = `product/${response.data._id}`;
        }catch(err){
            //@ts-ignores
            setError('Unable to add product!');
        }
    }

    return (
        <form onSubmit={handleAddProduct} className="product-form">
            <div className="product-form-contents">
            <div className="form-actions">
            <div className="header-text">
                Add product
            </div>
            </div>
            {error && <div className='error-text'>
                {error}
                </div>}
            <div className="input-container">
                <div className="input-label">
                    product name
                </div>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-input" />
            </div>
            <div className="input-container">
                <div className="input-label">
                    product price
                </div>
                <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} className="form-input" />
            </div>
            <div className="form-actions">
            <button type='submit' className="form-button">
                {Vocabulary.addProduct}
            </button>
            </div>
            </div>

        </form>
    )
}

export default AddProductForm;