import { Box, Typography } from '@mui/material';
import DepartmentComponent from './DepartmentComponent';
import cardiologyIcon from './DepartmentsSvgs/cardiology.svg';
import neurologyIcon from './DepartmentsSvgs/neurology.svg';
import pediatricsIcon from './DepartmentsSvgs/pediatry.svg';
import orthopedicsIcon from './DepartmentsSvgs/orthopedics.svg';
import oncologyIcon from './DepartmentsSvgs/oncology.svg';
import emergencyMedicineIcon from './DepartmentsSvgs/emergency.svg';
import surgeryIcon from './DepartmentsSvgs/surgery.svg';
import radiologyIcon from './DepartmentsSvgs/radiology.svg';

interface Department {
    id: number;
    name: string;
    description: string;
    doctorCount: number;
    patientCount: number;
    icon: string;
}

// Dummy data for departments
const dummyDepartments: Department[] = [
    {
        id: 1,
        name: 'Cardiology',
        description: 'Specialized in the diagnosis and treatment of heart and cardiovascular system disorders.',
        doctorCount: 12,
        patientCount: 245,
        icon: cardiologyIcon,
    },
    {
        id: 2,
        name: 'Neurology',
        description: 'Focused on disorders of the nervous system, including the brain, spinal cord, and nerves.',
        doctorCount: 8,
        patientCount: 189,
        icon: neurologyIcon,
    },
    {
        id: 3,
        name: 'Pediatrics',
        description: 'Dedicated to the medical care of infants, children, and adolescents.',
        doctorCount: 15,
        patientCount: 312,
        icon: pediatricsIcon,
    },
    {
        id: 4,
        name: 'Orthopedics',
        description: 'Specializes in the treatment of musculoskeletal system injuries and disorders.',
        doctorCount: 10,
        patientCount: 198,
        icon: orthopedicsIcon,
    },
    {
        id: 5,
        name: 'Oncology',
        description: 'Focused on the diagnosis, treatment, and research of cancer.',
        doctorCount: 7,
        patientCount: 156,
        icon: oncologyIcon,
    },
    {
        id: 6,
        name: 'Emergency Medicine',
        description: 'Provides immediate medical care for acute illnesses and injuries.',
        doctorCount: 20,
        patientCount: 450,
        icon: emergencyMedicineIcon,
    },
    {
        id: 7,
        name: 'Surgery',
        description: 'Performs surgical procedures to treat diseases, injuries, and deformities.',
        doctorCount: 14,
        patientCount: 278,
        icon: surgeryIcon,
    },
    {
        id: 8,
        name: 'Radiology',
        description: 'Uses medical imaging to diagnose and treat diseases within the body.',
        doctorCount: 9,
        patientCount: 201,
        icon: radiologyIcon,
    },
];

export default function DepartmentsScreen() {
    return (
        <Box 
            sx={{ 
                p: 4, 
                minHeight: '100vh',
                overflowY: 'auto',
                backgroundColor: '#f7fafc',
            }}
        >
            <Typography 
                variant="h4" 
                sx={{ 
                    fontWeight: 700, 
                    color: '#2d3748', 
                    mb: 5,
                    fontSize: '2rem',
                }}
            >
                Departments
            </Typography>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: '1fr',
                        md: 'repeat(3, 1fr)',
                        lg: 'repeat(3, 1fr)',
                        xl: 'repeat(3, 1fr)',
                    },
                    gap: 4,
                }}
            >
                {dummyDepartments.map((department) => (
                    <Box key={department.id}>
                        <DepartmentComponent
                            name={department.name}
                            description={department.description}
                            doctorCount={department.doctorCount}
                            patientCount={department.patientCount}
                            icon={department.icon}
                        />
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
