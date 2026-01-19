// LoginScreen.tsx
import { useState } from 'react';
import './LoginScreen.css';
import hospitalIcon from '../assets/hospital-icon.svg';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginScreen = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        // call the Login API now
        try {
            const response = await axios.post('http://localhost:3000/v1/api/auth/login', { email, password });
            // wait for 2 seconds
            await new Promise(resolve => setTimeout(resolve, 2000));
            console.log(response.data);
            if (response.status === 200) {
                setIsLoading(false);
                alert('Login successful');
            } else {
                alert('Login failed');
                setIsLoading(false);
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Login error');
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="hospital-icon">
                        <img src={hospitalIcon} alt="Hospital Icon" width={60} height={60} />
                    </div>
                    <h1 className="login-title">Hospital Management</h1>
                </div>
                <br />
                

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email" className="form-label">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="form-input"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isLoading}
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="form-label">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            className="form-input"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-options">
                        <label className="checkbox-label">
                            <input type="checkbox" className="checkbox-input" />
                            <span>Remember me</span>
                        </label>
                        <a href="#" className="forgot-password">Forgot password?</a>
                    </div>

                    <button 
                        type="submit" 
                        className="login-button"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="button-loading">
                                <span className="spinner"></span>
                                Signing in...
                            </span>
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </form>

                <div className="login-footer">
                    <p>
                        Don't have an account?{' '}
                        <a href="#" className="signup-link" onClick={() =>
                            navigate('/signup')
                        }>Sign up</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;
