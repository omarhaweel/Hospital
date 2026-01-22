import { useState } from 'react';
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
import './DoctorsScreen.css';

interface Doctor {
    id: number;
    firstName: string;
    lastName: string;
    speciality: string;
    department: string;
}

type Order = 'asc' | 'desc';
type OrderBy = keyof Doctor;

// Mock data for demonstration
const mockDoctors: Doctor[] = [
    { id: 1, firstName: 'Dr. James', lastName: 'Wilson', speciality: 'Cardiologist', department: 'Cardiology' },
    { id: 2, firstName: 'Dr. Sarah', lastName: 'Anderson', speciality: 'Pediatrician', department: 'Pediatrics' },
    { id: 3, firstName: 'Dr. Michael', lastName: 'Chen', speciality: 'Orthopedic Surgeon', department: 'Orthopedics' },
    { id: 4, firstName: 'Dr. Emily', lastName: 'Martinez', speciality: 'Neurologist', department: 'Neurology' },
    { id: 5, firstName: 'Dr. Robert', lastName: 'Taylor', speciality: 'Oncologist', department: 'Oncology' },
    { id: 6, firstName: 'Dr. Lisa', lastName: 'Brown', speciality: 'Cardiologist', department: 'Cardiology' },
];

export default function DoctorsScreen() {
    const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors);
    const [searchTerm, setSearchTerm] = useState('');
    const [order, setOrder] = useState<Order>('asc');
    const [orderBy, setOrderBy] = useState<OrderBy>('firstName');

    const handleRequestSort = (property: OrderBy) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const handleEdit = (id: number) => {
        console.log('Edit doctor:', id);
        // TODO: Implement edit functionality
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this doctor?')) {
            setDoctors(doctors.filter((doctor) => doctor.id !== id));
        }
    };

    const handleAddDoctor = () => {
        console.log('Add new doctor');
        // TODO: Navigate to add doctor screen or open dialog
    };

    const sortedDoctors = [...doctors].sort((a, b) => {
        let aValue: string | number = a[orderBy];
        let bValue: string | number = b[orderBy];

        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
        }
        if (typeof bValue === 'string') {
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
                        backgroundColor: '#64b5f6',
                        '&:hover': {
                            backgroundColor: '#42a5f5',
                        },
                        textTransform: 'none',
                        borderRadius: 2,
                        px: 3,
                    }}
                >
                    Add a Doctor
                </Button>
            </Box>

            <Box sx={{ mb: 3 }}>
                <TextField
                    fullWidth
                    placeholder="Search doctors by name, speciality, department, or ID..."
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

            <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f7fafc' }}>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'id'}
                                    direction={orderBy === 'id' ? order : 'asc'}
                                    onClick={() => handleRequestSort('id')}
                                    sx={{ fontWeight: 600, color: '#2d3748' }}
                                >
                                    ID
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'firstName'}
                                    direction={orderBy === 'firstName' ? order : 'asc'}
                                    onClick={() => handleRequestSort('firstName')}
                                    sx={{ fontWeight: 600, color: '#2d3748' }}
                                >
                                    First Name
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'lastName'}
                                    direction={orderBy === 'lastName' ? order : 'asc'}
                                    onClick={() => handleRequestSort('lastName')}
                                    sx={{ fontWeight: 600, color: '#2d3748' }}
                                >
                                    Last Name
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'speciality'}
                                    direction={orderBy === 'speciality' ? order : 'asc'}
                                    onClick={() => handleRequestSort('speciality')}
                                    sx={{ fontWeight: 600, color: '#2d3748' }}
                                >
                                    Speciality
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'department'}
                                    direction={orderBy === 'department' ? order : 'asc'}
                                    onClick={() => handleRequestSort('department')}
                                    sx={{ fontWeight: 600, color: '#2d3748' }}
                                >
                                    Department
                                </TableSortLabel>
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, color: '#2d3748' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredDoctors.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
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
                                        '&:hover': {
                                            backgroundColor: 'rgba(0, 0, 0, 0.02)',
                                        },
                                    }}
                                >
                                    <TableCell>{doctor.id}</TableCell>
                                    <TableCell>{doctor.firstName}</TableCell>
                                    <TableCell>{doctor.lastName}</TableCell>
                                    <TableCell>{doctor.speciality}</TableCell>
                                    <TableCell>{doctor.department}</TableCell>
                                    <TableCell>
                                        <IconButton
                                            onClick={() => handleEdit(doctor.id)}
                                            sx={{
                                                color: '#64b5f6',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(100, 181, 246, 0.1)',
                                                },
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
                                                },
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
        </Box>
    );
}
