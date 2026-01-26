import { Box, Typography, Grid } from '@mui/material';
import DepartmentComponent from './DepartmentComponent';

interface Department {
    id: number;
    name: string;
    description: string;
    doctorCount: number;
    patientCount: number;
}

// Dummy data for departments
const dummyDepartments: Department[] = [
    {
        id: 1,
        name: 'Cardiology',
        description: 'Specialized in the diagnosis and treatment of heart and cardiovascular system disorders.',
        doctorCount: 12,
        patientCount: 245,
    },
    {
        id: 2,
        name: 'Neurology',
        description: 'Focused on disorders of the nervous system, including the brain, spinal cord, and nerves.',
        doctorCount: 8,
        patientCount: 189,
    },
    {
        id: 3,
        name: 'Pediatrics',
        description: 'Dedicated to the medical care of infants, children, and adolescents.',
        doctorCount: 15,
        patientCount: 312,
    },
    {
        id: 4,
        name: 'Orthopedics',
        description: 'Specializes in the treatment of musculoskeletal system injuries and disorders.',
        doctorCount: 10,
        patientCount: 198,
    },
    {
        id: 5,
        name: 'Oncology',
        description: 'Focused on the diagnosis, treatment, and research of cancer.',
        doctorCount: 7,
        patientCount: 156,
    },
    {
        id: 6,
        name: 'Emergency Medicine',
        description: 'Provides immediate medical care for acute illnesses and injuries.',
        doctorCount: 20,
        patientCount: 450,
    },
    {
        id: 7,
        name: 'Surgery',
        description: 'Performs surgical procedures to treat diseases, injuries, and deformities.',
        doctorCount: 14,
        patientCount: 278,
    },
    {
        id: 8,
        name: 'Radiology',
        description: 'Uses medical imaging to diagnose and treat diseases within the body.',
        doctorCount: 9,
        patientCount: 201,
    },
];

export default function DepartmentsScreen() {
    return (
        <Box sx={{ p: 3, minHeight: '100vh' }}>
            <Typography 
                variant="h4" 
                sx={{ 
                    fontWeight: 600, 
                    color: '#2d3748', 
                    mb: 4 
                }}
            >
                Departments
            </Typography>
            <Grid container spacing={3}>
                {dummyDepartments.map((department) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={department.id}>
                        <DepartmentComponent
                            name={department.name}
                            description={department.description}
                            doctorCount={department.doctorCount}
                            patientCount={department.patientCount}
                        />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
