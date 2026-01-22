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
    Chip,
    InputAdornment,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import './PatientsScreen.css';

interface Patient {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    department: string;
    admissionDate: string;
    status: 'Active' | 'Discharged' | 'Critical';
}

type Order = 'asc' | 'desc';
type OrderBy = keyof Patient;

// Mock data for demonstration
const mockPatients: Patient[] = [
    { id: 1, firstName: 'John', lastName: 'Doe', age: 45, department: 'Cardiology', admissionDate: '2024-01-15', status: 'Active' },
    { id: 2, firstName: 'Jane', lastName: 'Smith', age: 32, department: 'Pediatrics', admissionDate: '2024-01-20', status: 'Active' },
    { id: 3, firstName: 'Michael', lastName: 'Johnson', age: 58, department: 'Orthopedics', admissionDate: '2024-01-10', status: 'Critical' },
    { id: 4, firstName: 'Emily', lastName: 'Williams', age: 28, department: 'Neurology', admissionDate: '2024-01-18', status: 'Active' },
    { id: 5, firstName: 'Robert', lastName: 'Brown', age: 65, department: 'Oncology', admissionDate: '2024-01-05', status: 'Discharged' },
    { id: 6, firstName: 'Sarah', lastName: 'Davis', age: 41, department: 'Cardiology', admissionDate: '2024-01-22', status: 'Active' },
];

const getStatusColor = (status: Patient['status']) => {
    switch (status) {
        case 'Active':
            return 'success';
        case 'Critical':
            return 'error';
        case 'Discharged':
            return 'default';
        default:
            return 'default';
    }
};

export default function PatientsScreen() {
    const [patients, setPatients] = useState<Patient[]>(mockPatients);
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
        console.log('Edit patient:', id);
        // TODO: Implement edit functionality
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this patient?')) {
            setPatients(patients.filter((patient) => patient.id !== id));
        }
    };

    const handleAddPatient = () => {
        console.log('Add new patient');
        // TODO: Navigate to add patient screen or open dialog
    };

    const sortedPatients = [...patients].sort((a, b) => {
        let aValue: string | number = a[orderBy];
        let bValue: string | number = b[orderBy];

        // Handle date sorting
        if (orderBy === 'admissionDate') {
            aValue = new Date(aValue as string).getTime();
            bValue = new Date(bValue as string).getTime();
        }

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

    const filteredPatients = sortedPatients.filter((patient) => {
        const searchLower = searchTerm.toLowerCase();
        return (
            patient.firstName.toLowerCase().includes(searchLower) ||
            patient.lastName.toLowerCase().includes(searchLower) ||
            patient.department.toLowerCase().includes(searchLower) ||
            patient.status.toLowerCase().includes(searchLower) ||
            patient.age.toString().includes(searchLower)
        );
    });

    return (
        <Box className="patients-background" sx={{ p: 3, minHeight: '100vh' }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#2d3748' }}>
                    Patients
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddPatient}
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
                    Add a Patient
                </Button>
            </Box>

            <Box sx={{ mb: 3 }}>
                <TextField
                    fullWidth
                    placeholder="Search patients by name, department, status, or age..."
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
                                    active={orderBy === 'age'}
                                    direction={orderBy === 'age' ? order : 'asc'}
                                    onClick={() => handleRequestSort('age')}
                                    sx={{ fontWeight: 600, color: '#2d3748' }}
                                >
                                    Age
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
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'admissionDate'}
                                    direction={orderBy === 'admissionDate' ? order : 'asc'}
                                    onClick={() => handleRequestSort('admissionDate')}
                                    sx={{ fontWeight: 600, color: '#2d3748' }}
                                >
                                    Admission Date
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'status'}
                                    direction={orderBy === 'status' ? order : 'asc'}
                                    onClick={() => handleRequestSort('status')}
                                    sx={{ fontWeight: 600, color: '#2d3748' }}
                                >
                                    Status
                                </TableSortLabel>
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, color: '#2d3748' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredPatients.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body2" sx={{ color: '#718096' }}>
                                        No patients found
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredPatients.map((patient) => (
                                <TableRow
                                    key={patient.id}
                                    sx={{
                                        '&:hover': {
                                            backgroundColor: 'rgba(0, 0, 0, 0.02)',
                                        },
                                    }}
                                >
                                    <TableCell>{patient.firstName}</TableCell>
                                    <TableCell>{patient.lastName}</TableCell>
                                    <TableCell>{patient.age}</TableCell>
                                    <TableCell>{patient.department}</TableCell>
                                    <TableCell>
                                        {new Date(patient.admissionDate).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric',
                                        })}
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={patient.status}
                                            color={getStatusColor(patient.status) as 'success' | 'error' | 'default'}
                                            size="small"
                                            sx={{
                                                fontWeight: 500,
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <IconButton
                                            onClick={() => handleEdit(patient.id)}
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
                                            onClick={() => handleDelete(patient.id)}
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
