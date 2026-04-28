import { useState } from 'react';
import './LoginForm.css';
import axios from 'axios';

const LoginForm = () => {

    const [error, setError] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();

    const handleLogin = async (e) =>{
        e.preventDefault();

        try{
            const response = await axios.post('http://localhost:9000/auth/auth', {
                email,
                password
            }, {
                withCredentials: true
            });

            window.location.href = '/';

        }catch(err){
            setError('Log in failed. Please check email and password');
        }
    }

    return (
        <div className="login-area">
            <form onSubmit={handleLogin} className="login-form-container">
                <div className="login-contents">
                    <div className="header-text">
                        Log in
                    </div>
                    {error && <p className='info-text'> {error} </p>}
                    <div className="input-container">
                        <div className="input-label">
                            email
                        </div>
                        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" />
                    </div>
                    <div className="input-container">
                        <div className="input-label">
                            password
                        </div>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" />
                    </div>
                    <button type='submit' className="form-button">
                        Log in
                    </button>
                </div>
            </form>
        </div>
    )
}

export default LoginForm;