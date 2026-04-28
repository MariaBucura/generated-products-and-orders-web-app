import { useState } from 'react';
import './RegisterForm.css';
import axios from 'axios';

const RegisterForm = () => {

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [confirmPassword, setConfirmPassword] = useState();
    const [error, setError] = useState();

    const handleRegister = async (e) => {
        e.preventDefault();

        try{

            if(password != confirmPassword){
                throw new Error('Passwords don\'t match!');
            }

            const response = await axios.post('http://localhost:9000/auth/register', {
                email,
                password
            }, {
                withCredentials: true
            });

            const response1 = await axios.post('http://localhost:9000/auth/auth', {
                email,
                password
            }, {
                withCredentials: true
            });

            window.location.href = '/';
        }catch(err){
            setError('Unable to register!');
        }
    }

    return (
        <div className="register-area">
            <form onSubmit={handleRegister} className="register-container">
                <div className="register-contents">
                    <div className="register-inputs">
                        <div className="header-text">
                            Sign in
                        </div>
                        {error && <p className='error-text'>{error}</p>}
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
                    <div className="input-container">
                        <div className="input-label">
                            confirm password
                        </div>
                        <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}  className="form-input" />
                    </div>
                    <button type='submit' className="form-button">
                        Sign in
                    </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default RegisterForm;