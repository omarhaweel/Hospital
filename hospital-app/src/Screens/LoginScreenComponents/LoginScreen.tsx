// LoginScreen.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import hospitalIcon from '../../assets/hospital-icon.svg';
import {
    Box,
    Container,
    Paper,
    TextField,
    Button,
    Typography,
    Checkbox,
    FormControlLabel,
    Link,
    CircularProgress
} from '@mui/material';
import './LoginScreen.css';

const LoginScreen = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [rememberMe, setRememberMe] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        
        try {
            const response = await axios.post('http://localhost:3000/v1/api/auth/login', { email, password });
            await new Promise(resolve => setTimeout(resolve, 2000));
            if (response.status === 200) {
                // Store user data in localStorage
                localStorage.setItem('user_id', response.data.user.id);
                localStorage.setItem('user_name', response.data.user.name);
                localStorage.setItem('user_email', response.data.user.email);
                localStorage.setItem('user_is_admin', response.data.user.is_admin.toString());
                setIsLoading(false);
                navigate('/main-dashboard');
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
        <Box className="login-background">
            <Container maxWidth="sm" sx={{ height: '100vh', display: 'flex', alignItems: 'center' }}>
                <Paper 
                    elevation={0}
                    sx={{
                        width: '100%',
                        padding: 4,
                        borderRadius: 3,
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                    }}
                >
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                        <Typography 
                            variant="h4" 
                            component="h1" 
                            sx={{ 
                                fontWeight: 600,
                                color: '#2d3748',
                                mb: 1
                            }}
                        >
                            Hospital Management
                        </Typography>
                        <img src={hospitalIcon} alt="Hospital" style={{ width: '100px', height: '100px' }} />
                        <Typography 
                            variant="body2" 
                            sx={{ color: '#718096' }}
                        >
                            Please Login to access your account
                        </Typography>
                    </Box>

                    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <TextField
                            fullWidth
                            label="Email Address"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isLoading}
                            autoComplete="email"
                            variant="outlined"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                }
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                            variant="outlined"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                }
                            }}
                        />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        disabled={isLoading}
                                        sx={{
                                            color: '#90caf9',
                                            '&.Mui-checked': {
                                                color: '#64b5f6',
                                            }
                                        }}
                                    />
                                }
                                label="Remember me"
                                sx={{ fontSize: '0.875rem' }}
                            />
                            <Link
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                sx={{
                                    fontSize: '0.875rem',
                                    color: '#64b5f6',
                                    textDecoration: 'none',
                                    '&:hover': {
                                        textDecoration: 'underline',
                                    }
                                }}
                            >
                                Forgot password?
                            </Link>
                        </Box>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={isLoading}
                            sx={{
                                py: 1.5,
                                borderRadius: 2,
                                textTransform: 'none',
                                fontSize: '1rem',
                                fontWeight: 600,
                                backgroundColor: '#64b5f6',
                                '&:hover': {
                                    backgroundColor: '#42a5f5',
                                },
                                '&:disabled': {
                                    backgroundColor: '#90caf9',
                                }
                            }}
                        >
                            {isLoading ? (
                                <CircularProgress size={24} sx={{ color: 'white' }} />
                            ) : (
                                'Sign In'
                            )}
                        </Button>
                    </Box>

                    <Box sx={{ textAlign: 'center', mt: 3 }}>
                        <Typography variant="body2" sx={{ color: '#718096' }}>
                            Don't have an account?{' '}
                            <Link
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate('/signup');
                                }}
                                sx={{
                                    color: '#64b5f6',
                                    textDecoration: 'none',
                                    fontWeight: 600,
                                    '&:hover': {
                                        textDecoration: 'underline',
                                    }
                                }}
                            >
                                Sign up
                            </Link>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default LoginScreen;
