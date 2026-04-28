import ChangePasswordTab from "../components/ChangePasswordTab/ChangePasswordTab";
import AccountOptions from "../components/AccountOptions/AccountOptions";
import Navbar from "../components/Navbar/Navbar";

const ChangePassword = () => {
    return(
        <div>
            <Navbar></Navbar>
            <div className="account-area">
            <AccountOptions></AccountOptions>
            <ChangePasswordTab></ChangePasswordTab>
            </div>
        </div>
    )
}

export default ChangePassword;