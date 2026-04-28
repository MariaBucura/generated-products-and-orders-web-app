import AccountOptions from "../components/AccountOptions/AccountOptions";
import Navbar from "../components/Navbar/Navbar";
import OrdersTab from "../components/OrdersTab/OrdersTab";

const Orders = () => {
    return (
        <div className="orders">
            <Navbar></Navbar>
            <div className="account-area">
                <AccountOptions></AccountOptions>
                <OrdersTab></OrdersTab>
            </div>
        </div>
    )
}

export default Orders;