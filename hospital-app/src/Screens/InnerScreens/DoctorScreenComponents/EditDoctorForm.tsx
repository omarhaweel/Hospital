import { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    Typography,
    CircularProgress,
    Alert,
} from '@mui/material';
import axios from 'axios';

interface EditDoctorFormProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
    doctor: {
        id: number;
        firstName: string;
        lastName: string;
        speciality: string;
        department: string;
        email: string;
    } | null;
}

interface FormData {
    doctor_id: string;
    first_name: string;
    last_name: string;
    speciality: string;
    department: string;
    email: string;
}

const PORT = 3000; // Default backend port

export default function EditDoctorForm({ open, onClose, onSuccess, doctor }: EditDoctorFormProps) {
    const [formData, setFormData] = useState<FormData>({
        doctor_id: '',
        first_name: '',
        last_name: '',
        speciality: '',
        department: '',
        email: '',
    });
    const [originalDoctorId, setOriginalDoctorId] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Populate form when doctor data is available
    useEffect(() => {
        if (doctor) {
            const doctorIdStr = doctor.id.toString();
            setFormData({
                doctor_id: doctorIdStr,
                first_name: doctor.firstName,
                last_name: doctor.lastName,
                speciality: doctor.speciality,
                department: doctor.department,
                email: doctor.email,
            });
            setOriginalDoctorId(doctorIdStr);
        }
    }, [doctor]);

    const handleChange = (field: keyof FormData) => (event: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({
            ...prev,
            [field]: event.target.value,
        }));
        setError(null);
    };

    const handleSubmit = async () => {
        // Validate form
        if (!formData.doctor_id || !formData.first_name || !formData.last_name || 
            !formData.speciality || !formData.department || !formData.email) {
            setError('Please fill in all fields');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Use original doctor_id in URL to identify the record
            // Send new doctor_id in body if it changed
            await axios.put(
                `http://localhost:${PORT}/v1/api/doctors/update/${originalDoctorId}`,
                {
                    doctor_id: formData.doctor_id,
                    first_name: formData.first_name,
                    last_name: formData.last_name,
                    speciality: formData.speciality,
                    department: formData.department,
                    email: formData.email,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            // Close dialog and refresh list
            onSuccess();
            onClose();
        } catch (err: any) {
            console.error('Error updating doctor:', err);
            setError(
                err.response?.data?.message || 
                err.message || 
                'Failed to update doctor. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        if (!loading) {
            setError(null);
            onClose();
        }
    };

    if (!doctor) {
        return null;
    }

    return (
        <Dialog 
            open={open} 
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                },
            }}
        >
            <DialogTitle
                sx={{
                    background: 'linear-gradient(135deg, #40E0D0 0%, #a8e6cf 100%)',
                    color: '#ffffff',
                    fontWeight: 600,
                    pb: 2,
                }}
            >
                Edit Doctor
            </DialogTitle>
            <DialogContent sx={{ mt: 2 }}>
                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
                    <TextField
                        label="Doctor ID"
                        value={formData.doctor_id}
                        onChange={handleChange('doctor_id')}
                        fullWidth
                        required
                        variant="outlined"
                        disabled={loading}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                            },
                        }}
                    />
                    <TextField
                        label="First Name"
                        value={formData.first_name}
                        onChange={handleChange('first_name')}
                        fullWidth
                        required
                        variant="outlined"
                        disabled={loading}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                            },
                        }}
                    />
                    <TextField
                        label="Last Name"
                        value={formData.last_name}
                        onChange={handleChange('last_name')}
                        fullWidth
                        required
                        variant="outlined"
                        disabled={loading}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                            },
                        }}
                    />
                    <TextField
                        label="Speciality"
                        value={formData.speciality}
                        onChange={handleChange('speciality')}
                        fullWidth
                        required
                        variant="outlined"
                        disabled={loading}
                        placeholder="e.g., Cardiologist, Pediatrician"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                            },
                        }}
                    />
                    <TextField
                        label="Department"
                        value={formData.department}
                        onChange={handleChange('department')}
                        fullWidth
                        required
                        variant="outlined"
                        disabled={loading}
                        placeholder="e.g., Cardiology, Pediatrics"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                            },
                        }}
                    />
                    <TextField
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange('email')}
                        fullWidth
                        required
                        variant="outlined"
                        disabled={loading}
                        placeholder="doctor@hospital.com"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                            },
                        }}
                    />
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 2 }}>
                <Button
                    onClick={handleClose}
                    disabled={loading}
                    sx={{
                        color: '#718096',
                        textTransform: 'none',
                        borderRadius: 2,
                        px: 3,
                        '&:hover': {
                            backgroundColor: 'rgba(0, 0, 0, 0.04)',
                        },
                    }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    disabled={loading}
                    variant="contained"
                    sx={{
                        background: 'linear-gradient(135deg, #40E0D0 0%, #2dd4bf 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #2dd4bf 0%, #40E0D0 100%)',
                            boxShadow: '0 4px 12px rgba(64, 224, 208, 0.3)',
                        },
                        textTransform: 'none',
                        borderRadius: 2,
                        px: 3,
                        boxShadow: '0 2px 8px rgba(64, 224, 208, 0.2)',
                    }}
                >
                    {loading ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CircularProgress size={16} sx={{ color: '#ffffff' }} />
                            <Typography variant="body2" sx={{ color: '#ffffff' }}>
                                Updating...
                            </Typography>
                        </Box>
                    ) : (
                        'Update Doctor'
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
