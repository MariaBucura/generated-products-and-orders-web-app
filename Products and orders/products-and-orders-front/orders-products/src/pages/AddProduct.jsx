import AddProductForm from "../components/AddProductForm/AddProductForm";
import Navbar from "../components/Navbar/Navbar";

const AddProduct = () => {

    return(
        <div>
            <Navbar></Navbar>
            <div className="add-product-area">
                <AddProductForm></AddProductForm>
            </div>
        </div>
    )
}

export default AddProduct;