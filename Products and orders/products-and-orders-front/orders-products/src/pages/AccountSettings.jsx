import AccountOptions from "../components/AccountOptions/AccountOptions";
import Navbar from "../components/Navbar/Navbar";
import SettingsTab from "../components/SettingsTab/SettingsTab";

const AccountSettings = () => {
    return(
        <div>
            <Navbar></Navbar>
            <div className="account-area">
            <AccountOptions></AccountOptions>
            <SettingsTab></SettingsTab>
            </div>
        </div>
    )
}

export default AccountSettings;