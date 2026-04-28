import { useState } from 'react';
import './SettingsTab.css';
import axios from 'axios';
import { useAuth } from '../../Context';
import { useNavigate } from 'react-router-dom';

const SettingsTab = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    const [error, setError] = useState();
    const [firstName, setFirstName] = useState(null);
    const [lastName, setLastName] = useState(null);

    const toggleEdit = () => {
        setIsEditing(true);
    }

    const handleUpdateName = async (e) => {
        e.preventDefault();
        try{
            const response = await axios.put(`http://localhost:9000/user/name/${user._id}`, {
                firstName,
                lastName
            });
            setError('');
            setIsEditing(false);
            window.location.href = '/settings'
        }catch(err){
            setError('Unable to update name!');
        }
    }

    if(!user){
        return(
            <p>
                Loading user info..
            </p>
        )
    }

    return (
        <form onSubmit={handleUpdateName} className="settings-area">
            <div className="edit-container">
                {isEditing ?
                    <button type='submit' className="form-button form-button-spacing" style={{
                        "height": "height: 40px"
                    }}>
                        Save changes
                    </button> :
                    <div className="form-button form-button-spacing" onClick={toggleEdit}>
                    Edit info
                </div>
                    }
                    <div onClick={() => navigate('/password')} className="form-button form-button-spacing" style={{
                        "backgroundColor": "#2c0c7e",
                        "color": "#f1fefe",
                    }}>
                        Change password
                    </div>
                    <div onClick={() => navigate('/deleteaccount')} className="form-button form-button-spacing" style={{
                        "backgroundColor": "#8410a8",
                        "color": "#f1fefe",
                    }}>
                        Delete Account
                    </div>
            </div>
            <div className="personal-info">
                <div className="settings-container">
                    <div className="header-text">
                        Personal Information

                    </div>
                    <div className="info-area">
                        {isEditing ? <div>
                            <div className="error-text">
                                {error}
                            </div>
                            <div className="user-info">
                                <div className="input-label">
                                    first name
                                </div>
                                <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="form-input" />
                            </div>
                            <div className="input-container">
                                <div className="input-label">
                                    last name
                                </div>
                                <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="form-input" />
                            </div>
                        </div> : <div>
                            <div className="input-label">
                                first name
                            </div>
                            <div className="name-text">
                                {user.firstName ? <div>
                                    {user.firstName}
                                </div> : <div>
                                    Set up your first name!</div>}
                            </div>
                            <div className="input-label">
                                last name
                            </div>
                            <div className="name-text">
                            {user.lastName ? <div>
                                    {user.lastName}
                                </div> : <div>
                                    Set up your last name!</div>}
                            </div>
                        </div>}
                    </div>
                </div>
            </div>
        </form>
    )
}

export default SettingsTab;