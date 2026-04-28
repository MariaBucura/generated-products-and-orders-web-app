import AccountOptions from "../components/AccountOptions/AccountOptions";
import DeleteAccountTab from "../components/DeleteAccountTab/DeleteAccountTab";
import Navbar from "../components/Navbar/Navbar";

const DeleteAccount = () => {
    return(
        <div>
            <Navbar></Navbar>
            <div className="account-area">
            <AccountOptions></AccountOptions>
            <DeleteAccountTab></DeleteAccountTab>
            </div>
        </div>
    )
}

export default DeleteAccount;