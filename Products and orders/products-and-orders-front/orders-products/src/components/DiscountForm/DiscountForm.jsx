import { useState } from "react";
import axios from "axios";

const DiscountForm = () => {
    const [email, setEmail] = useState();
    const [discount, setDiscount] = useState();
    const [error, setError] = useState();

    const handleApplyDiscount = async (e) => {
        e.preventDefault();

        try{
            const response = await axios.put('http://localhost:9000/order/discount', {
                email,
                discount
            });
            
            window.location.href = `orders`;
        }catch(err){
            setError('Unable to apply discount!');
        }
    }

    return (
        <form onSubmit={handleApplyDiscount} className="product-form">
            <div className="product-form-contents">
            <div className="form-actions">
            <div className="header-text">
                Apply discount
            </div>
            </div>
            {error && <div className='error-text'>
                {error}
                </div>}
            <div className="input-container">
                <div className="input-label">
                    user email
                </div>
                <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" />
            </div>
            <div className="input-container">
                <div className="input-label">
                    discount percentage
                </div>
                <input type="text" value={discount} onChange={(e) => setDiscount(e.target.value)} className="form-input" />
            </div>
            <div className="form-actions">
            <button type='submit' className="form-button">
                Apply discount
            </button>
            </div>
            </div>

        </form>
    )
}

export default DiscountForm;