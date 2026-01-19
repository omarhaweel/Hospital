// SignUpScreen.tsx
import { useState } from 'react';
import './SignUpScreen.css';
import hospitalIcon from '../assets/hospital-icon.svg';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUpScreen = () => {
    const navigate = useNavigate();
    const [name, setName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    const [isAdmin, setIsAdmin] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        // Validate passwords match
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        setIsLoading(true);
        
        // Register user API call
        try {
            // Log signup attempt WITHOUT password (security best practice)
            console.log('Signup attempt:', { name, email, isAdmin });
            
            const response = await axios.post('http://localhost:3000/v1/api/users/register', {
                name,
                email,
                password,
                is_admin: isAdmin
            });
            
            if (response.status === 201) {
                alert('Account created successfully!');
                // Redirect to login page
                navigate('/');
            } else {
                alert('Failed to create account. Please try again.');
            }
        } catch (error: any) {
            console.error('Signup error:', error);
            const errorMessage = error.response?.data?.message || 'Failed to create account. Please try again.';
            alert(errorMessage);
        } finally {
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
                    <p className="login-subtitle">Create your account</p>
                </div>
                <br />

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            className="form-input"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>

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
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                            minLength={6}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword" className="form-label">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            id="confirmPassword"
                            className="form-input"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            disabled={isLoading}
                            minLength={6}
                        />
                    </div>

                    <div className="form-options">
                        <label className="checkbox-label">
                            <input 
                                type="checkbox" 
                                className="checkbox-input"
                                checked={isAdmin}
                                onChange={(e) => setIsAdmin(e.target.checked)}
                                disabled={isLoading}
                            />
                            <span>Register as Admin</span>
                        </label>
                    </div>

                    <button 
                        type="submit" 
                        className="login-button"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="button-loading">
                                <span className="spinner"></span>
                                Creating account...
                            </span>
                        ) : (
                            'Sign Up'
                        )}
                    </button>
                </form>

                <div className="login-footer">
                    <p>
                        Already have an account?{' '}
                        <a href="#" className="signup-link" onClick={(e) => {
                            e.preventDefault();
                            navigate('/');
                        }}>Sign in</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUpScreen;
