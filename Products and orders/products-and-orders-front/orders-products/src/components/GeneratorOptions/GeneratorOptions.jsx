import axios from 'axios';
import './GeneratorOptions.css';

const GeneratorOptions = () => {

    const generateUsers = async () => {
        try{

            const response = await axios.post('http://localhost:9000/generator/users', {
                totalCount: 10000,
                batchSize: 500
            });

            alert("Users have been created!");

        }catch(err){
            console.error("Unable to generate users!", err);
            alert("Failed to create users!");
        }
    }

    const generateProducts = async () => {
        try{
            const response = await axios.post('http://localhost:9000/generator/products', {
                totalCount: 10000,
                batchSize: 500
            });

            alert("products have been created!");
        }catch(err){
            console.error("Unable to add products: ", err);
            alert("Failed to create products!");
        }
    }

    const generateOrders = async () => {
        try{

            const userResponse = await axios.get('http://localhost:9000/user/all/users');
            const users = userResponse.data;

            if(!users || users.length === 0){
                alert("No users found. Generate users first!");
                return;
            }

            const productResponse = await axios.get('http://localhost:9000/product/all/products');
            const products = productResponse.data;

            if(!products || products.length === 0){
                alert("No products found. generate products first!");
                return;
            }

            const response = await axios.post('http://localhost:9000/generator/orders', {
                totalCount: 10000,
                batchSize: 500
            });

            alert("Orders have been created!");
        }catch(err){
            console.error("Unable to create orders!", err);
            alert("Failed to create orders!");
        }
    }

    return(
        <div className="generator-area">
            <div className="generator-buttons">
                <div onClick={generateProducts} className="form-button button-spacing">
                    generate products
                </div>
                <div onClick={generateUsers} className="form-button button-spacing">
                    generate users
                </div>
                <div onClick={generateOrders} className="form-button button-spacing">
                    generate orders
                </div>
            </div>
        </div>
    )
}

export default GeneratorOptions;