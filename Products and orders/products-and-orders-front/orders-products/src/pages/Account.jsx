import AccountOptions from "../components/AccountOptions/AccountOptions";
import Navbar from "../components/Navbar/Navbar";
import SettingsTab from "../components/SettingsTab/SettingsTab";

const Account = () => {
    return(
        <div>
            <Navbar></Navbar>
            <div className="account-area">
            <AccountOptions></AccountOptions>
            </div>
        </div>
    )
}

export default Account;