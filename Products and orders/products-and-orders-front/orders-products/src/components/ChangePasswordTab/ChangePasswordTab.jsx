import { useState } from 'react';
import './ChangePasswordTab.css';
import axios from 'axios';
import { useAuth } from '../../Context';

const ChangePasswordTab = () => {

    const {user} = useAuth();

    const [oldPassword, setOldPassword] = useState();
    const [newPassword, setNewPassword] = useState();
    const [error, setError] = useState();
    const [message, setMessage] = useState();

    const handleChangePassword = async (e) => {
        e.preventDefault();

        try{
            const response = await axios.put(`http://localhost:9000/user/password/${user._id}`, {
                oldPassword,
                newPassword
            });

            setMessage('Password updated successfully!');
            window.location.href = './password';

        }catch(err){
            setError('Unable to update password!');
        }
    }

    return (
        <form onSubmit={handleChangePassword} className='password-area'>
            <div className="password-options">
                <button className="form-button">
                    Save Changes
                </button>
            </div>
            <div className="header-text">
                Change Password

            </div>
            <div>
                <div className="error-text">
                    {error && <div>
                        {error}
                    </div>}
                    {message && <div>
                        {message}
                        </div>}
                </div>
                <div className="user-info">
                    <div className="input-label">
                        old password
                    </div>
                    <input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className="form-input" />
                </div>
                <div className="input-container">
                    <div className="input-label">
                        new password
                    </div>
                    <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="form-input" />
                </div>
            </div>
        </form>
    )
}

export default ChangePasswordTab;