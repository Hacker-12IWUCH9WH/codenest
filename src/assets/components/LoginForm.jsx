import React from 'react';
import './LoginForm.css';
import { FaUserCircle } from "react-icons/fa";
import { FaLock } from "react-icons/fa";

const LoginForm = () => {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [rememberMe, setRememberMe] = React.useState(false);
    const [error, setError] = React.useState('');

    // Mock credentials for demonstration
    const MOCK_DB = {
        email: "user@example.com",
        password: "password123"
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors

        // 1. Email Validation (Basic Regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // 2. Password Validation (Min 8 characters)
        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        // 3. Mock Authentication
        if (email === MOCK_DB.email && password === MOCK_DB.password) {
            alert("Login Successful!");
            console.log("User logged in:", { email, rememberMe });
        } else {
            setError("Invalid email or password.");
        }
    };

    return (
        <div>
            <div className="wrapper">
                <form onSubmit={handleSubmit}>
                    <h1>Codenest</h1>
                    {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '10px' }}>{error}</p>}

                    <div className="input-box">
                        <input
                            type="email"
                            placeholder='Email'
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <FaUserCircle className='icon' />
                    </div>

                    <div className="input-box">
                        <input
                            type="password"
                            placeholder='Password'
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <FaLock className='icon' />

                    </div>

                    <div className="remember-forget">
                        <label>
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            Remember Me
                        </label>
                        <a href="#">Forgot Password?</a>
                    </div>

                    <button type='submit'>Login</button>

                    <div className="register-link">
                        <p>Don't have an account? <a href="#">Register</a></p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;