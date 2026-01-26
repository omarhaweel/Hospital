import { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TableSortLabel,
    TextField,
    Button,
    IconButton,
    InputAdornment,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import AddDoctorForm from './AddDoctorForm';
import EditDoctorForm from './EditDoctorForm';
import axios from 'axios';
import './DoctorsScreen.css';

interface Doctor {
    id: number;
    firstName: string;
    lastName: string;
    speciality: string;
    department: string;
    email: string;
    createdAt: string;
    updatedAt: string;
}

type Order = 'asc' | 'desc';
type OrderBy = keyof Doctor;

const PORT = 3000; // Default backend port

// Helper function to format date
const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

// Transform backend doctor data (snake_case) to frontend format (camelCase)
const transformDoctor = (backendDoctor: any): Doctor => {
    return {
        id: parseInt(backendDoctor.doctor_id) || backendDoctor.id || 0,
        firstName: backendDoctor.first_name || '',
        lastName: backendDoctor.last_name || '',
        speciality: backendDoctor.speciality || '',
        department: backendDoctor.department || '',
        email: backendDoctor.email || '',
        createdAt: backendDoctor.created_at || new Date().toISOString(),
        updatedAt: backendDoctor.updated_at || new Date().toISOString(),
    };
};


export default function DoctorsScreen() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [order, setOrder] = useState<Order>('asc');
    const [orderBy, setOrderBy] = useState<OrderBy>('firstName');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
    const [loading, setLoading] = useState(false);

    // Fetch all doctors from backend
    const fetchAllDoctors = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`http://localhost:${PORT}/v1/api/doctors/get-all`);
            const transformedDoctors = response.data.map(transformDoctor);
            setDoctors(transformedDoctors);
        } catch (error) {
            console.error('Error fetching doctors:', error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch doctors on component mount, every time the page is loaded
    useEffect(() => {
        fetchAllDoctors();
    }, []);

    const handleRequestSort = (property: OrderBy) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const handleEdit = (id: number) => {
        const doctor = doctors.find((d) => d.id === id);
        if (doctor) {
            setSelectedDoctor(doctor);
            setEditDialogOpen(true);
        }
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this doctor?')) {
            try {
                // Convert id to string for the API call (backend expects doctor_id as string)
                await axios.delete(`http://localhost:${PORT}/v1/api/doctors/delete/${id.toString()}`);
                // Refresh the list after deletion
                await fetchAllDoctors();
            } catch (error) {
                console.error('Error deleting doctor:', error);
                alert('Failed to delete doctor. Please try again.');
            }
        }
    };

    const handleEditDialogClose = () => {
        setEditDialogOpen(false);
        setSelectedDoctor(null);
    };

    const handleDoctorUpdated = async () => {
        // Refresh the list after update
        await fetchAllDoctors();
    };

    const handleAddDoctor = () => {
        setDialogOpen(true);
    };

    const handleDialogClose = () => {
        setDialogOpen(false);
    };

    const handleDoctorAdded = async () => {
        // Refresh the list after adding
        await fetchAllDoctors();
    };

    const sortedDoctors = [...doctors].sort((a, b) => {
        let aValue: string | number = a[orderBy];
        let bValue: string | number = b[orderBy];

        // Handle date fields
        if (orderBy === 'createdAt' || orderBy === 'updatedAt') {
            aValue = new Date(aValue as string).getTime();
            bValue = new Date(bValue as string).getTime();
        } else if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
        }
        if (typeof bValue === 'string' && orderBy !== 'createdAt' && orderBy !== 'updatedAt') {
            bValue = bValue.toLowerCase();
        }

        if (order === 'asc') {
            return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
            return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
    });

    const filteredDoctors = sortedDoctors.filter((doctor) => {
        const searchLower = searchTerm.toLowerCase();
        return (
            doctor.firstName.toLowerCase().includes(searchLower) ||
            doctor.lastName.toLowerCase().includes(searchLower) ||
            doctor.speciality.toLowerCase().includes(searchLower) ||
            doctor.department.toLowerCase().includes(searchLower) ||
            doctor.email.toLowerCase().includes(searchLower) ||
            doctor.id.toString().includes(searchLower)
        );
    });

    return (
        <Box className="doctors-background" sx={{ p: 3, minHeight: '100vh' }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#2d3748' }}>
                    Doctors
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddDoctor}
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
                    Add a Doctor
                </Button>
            </Box>

            <Box sx={{ mb: 3 }}>
                <TextField
                    fullWidth
                    placeholder="Search doctors by name, speciality, department, email, or ID..."
                    value={searchTerm}
                    onChange={handleSearch}
                    variant="outlined"
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon sx={{ color: '#718096' }} />
                            </InputAdornment>
                        ),
                    }}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            backgroundColor: '#ffffff',
                        },
                    }}
                />
            </Box>

            <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', border: '1px solid rgba(64, 224, 208, 0.1)' }}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ background: 'linear-gradient(135deg, #40E0D0 0%, #a8e6cf 100%)' }}>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'id'}
                                    direction={orderBy === 'id' ? order : 'asc'}
                                    onClick={() => handleRequestSort('id')}
                                    sx={{ fontWeight: 600, color: '#ffffff' }}
                                >
                                    ID
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'firstName'}
                                    direction={orderBy === 'firstName' ? order : 'asc'}
                                    onClick={() => handleRequestSort('firstName')}
                                    sx={{ fontWeight: 600, color: '#ffffff' }}
                                >
                                    First Name
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'lastName'}
                                    direction={orderBy === 'lastName' ? order : 'asc'}
                                    onClick={() => handleRequestSort('lastName')}
                                    sx={{ fontWeight: 600, color: '#ffffff' }}
                                >
                                    Last Name
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'speciality'}
                                    direction={orderBy === 'speciality' ? order : 'asc'}
                                    onClick={() => handleRequestSort('speciality')}
                                    sx={{ fontWeight: 600, color: '#ffffff' }}
                                >
                                    Speciality
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'department'}
                                    direction={orderBy === 'department' ? order : 'asc'}
                                    onClick={() => handleRequestSort('department')}
                                    sx={{ fontWeight: 600, color: '#ffffff' }}
                                >
                                    Department
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'email'}
                                    direction={orderBy === 'email' ? order : 'asc'}
                                    onClick={() => handleRequestSort('email')}
                                    sx={{ fontWeight: 600, color: '#ffffff' }}
                                >
                                    Email
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'createdAt'}
                                    direction={orderBy === 'createdAt' ? order : 'asc'}
                                    onClick={() => handleRequestSort('createdAt')}
                                    sx={{ fontWeight: 600, color: '#ffffff' }}
                                >
                                    Created At
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'updatedAt'}
                                    direction={orderBy === 'updatedAt' ? order : 'asc'}
                                    onClick={() => handleRequestSort('updatedAt')}
                                    sx={{ fontWeight: 600, color: '#ffffff' }}
                                >
                                    Updated At
                                </TableSortLabel>
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredDoctors.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body2" sx={{ color: '#718096' }}>
                                        No doctors found
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredDoctors.map((doctor) => (
                                <TableRow
                                    key={doctor.id}
                                    sx={{
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, #c6efef 0%, #d0f3e6 100%)',
                                            transform: 'translateX(4px)',
                                            boxShadow: '0 2px 8px rgba(64, 224, 208, 0.15)',
                                        },
                                    }}
                                >
                                    <TableCell>{doctor.id}</TableCell>
                                    <TableCell>{doctor.firstName}</TableCell>
                                    <TableCell>{doctor.lastName}</TableCell>
                                    <TableCell>{doctor.speciality}</TableCell>
                                    <TableCell>{doctor.department}</TableCell>
                                    <TableCell>{doctor.email}</TableCell>
                                    <TableCell>{formatDate(doctor.createdAt)}</TableCell>
                                    <TableCell>{formatDate(doctor.updatedAt)}</TableCell>
                                    <TableCell>
                                        <IconButton
                                            onClick={() => handleEdit(doctor.id)}
                                            sx={{
                                                color: '#40E0D0',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(64, 224, 208, 0.1)',
                                                    transform: 'scale(1.1)',
                                                },
                                                transition: 'all 0.2s',
                                            }}
                                        >
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton
                                            onClick={() => handleDelete(doctor.id)}
                                            sx={{
                                                color: '#f44336',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(244, 67, 54, 0.1)',
                                                    transform: 'scale(1.1)',
                                                },
                                                transition: 'all 0.2s',
                                            }}
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <AddDoctorForm
                open={dialogOpen}
                onClose={handleDialogClose}
                onSuccess={handleDoctorAdded}
            />
            <EditDoctorForm
                open={editDialogOpen}
                onClose={handleEditDialogClose}
                onSuccess={handleDoctorUpdated}
                doctor={selectedDoctor}
            />
        </Box>
    );
}
