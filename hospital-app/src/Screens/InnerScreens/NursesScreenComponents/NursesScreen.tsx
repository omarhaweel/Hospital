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
import './NursesScreen.css';

interface Nurse {
    id: number;
    firstName: string;
    lastName: string;
    speciality: string;
    department: string;
}

type Order = 'asc' | 'desc';
type OrderBy = keyof Nurse;

// Mock data for demonstration
const mockNurses: Nurse[] = [
    { id: 1, firstName: 'Mary', lastName: 'Johnson', speciality: 'Critical Care', department: 'ICU' },
    { id: 2, firstName: 'Patricia', lastName: 'Williams', speciality: 'Pediatric Care', department: 'Pediatrics' },
    { id: 3, firstName: 'Jennifer', lastName: 'Davis', speciality: 'Emergency Care', department: 'Emergency' },
    { id: 4, firstName: 'Linda', lastName: 'Miller', speciality: 'Surgical Care', department: 'Surgery' },
    { id: 5, firstName: 'Barbara', lastName: 'Garcia', speciality: 'Cardiac Care', department: 'Cardiology' },
    { id: 6, firstName: 'Elizabeth', lastName: 'Rodriguez', speciality: 'Oncology Care', department: 'Oncology' },
];

export default function NursesScreen() {
    const [nurses, setNurses] = useState<Nurse[]>(mockNurses);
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
        console.log('Edit nurse:', id);
        // TODO: Implement edit functionality
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this nurse?')) {
            setNurses(nurses.filter((nurse) => nurse.id !== id));
        }
    };

    const handleAddNurse = () => {
        console.log('Add new nurse');
        // TODO: Navigate to add nurse screen or open dialog
    };

    const sortedNurses = [...nurses].sort((a, b) => {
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

    const filteredNurses = sortedNurses.filter((nurse) => {
        const searchLower = searchTerm.toLowerCase();
        return (
            nurse.firstName.toLowerCase().includes(searchLower) ||
            nurse.lastName.toLowerCase().includes(searchLower) ||
            nurse.speciality.toLowerCase().includes(searchLower) ||
            nurse.department.toLowerCase().includes(searchLower) ||
            nurse.id.toString().includes(searchLower)
        );
    });

    return (
        <Box className="nurses-background" sx={{ p: 3, minHeight: '100vh' }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#2d3748' }}>
                    Nurses
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddNurse}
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
                    Add a Nurse
                </Button>
            </Box>

            <Box sx={{ mb: 3 }}>
                <TextField
                    fullWidth
                    placeholder="Search nurses by name, speciality, department, or ID..."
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
                            <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredNurses.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body2" sx={{ color: '#718096' }}>
                                        No nurses found
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredNurses.map((nurse) => (
                                <TableRow
                                    key={nurse.id}
                                    sx={{
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, #c6efef 0%, #d0f3e6 100%)',
                                            transform: 'translateX(4px)',
                                            boxShadow: '0 2px 8px rgba(64, 224, 208, 0.15)',
                                        },
                                    }}
                                >
                                    <TableCell>{nurse.id}</TableCell>
                                    <TableCell>{nurse.firstName}</TableCell>
                                    <TableCell>{nurse.lastName}</TableCell>
                                    <TableCell>{nurse.speciality}</TableCell>
                                    <TableCell>{nurse.department}</TableCell>
                                    <TableCell>
                                        <IconButton
                                            onClick={() => handleEdit(nurse.id)}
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
                                            onClick={() => handleDelete(nurse.id)}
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
        </Box>
    );
}
