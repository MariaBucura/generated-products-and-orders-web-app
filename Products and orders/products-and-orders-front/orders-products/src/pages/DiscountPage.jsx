import DiscountForm from "../components/DiscountForm/DiscountForm";
import Navbar from "../components/Navbar/Navbar";

const DiscountPage = () => {
    return(
        <div>
            <Navbar></Navbar>
            <div className="add-product-area">
                <DiscountForm></DiscountForm>
            </div>
        </div>
    )
}

export default DiscountPage;