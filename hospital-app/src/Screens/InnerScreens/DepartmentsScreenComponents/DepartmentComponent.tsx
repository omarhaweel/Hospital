import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

interface DepartmentComponentProps {
    name: string;
    description: string;
    doctorCount: number;
    patientCount: number;
}

export default function DepartmentComponent({ 
    name, 
    description, 
    doctorCount, 
    patientCount 
}: DepartmentComponentProps) {
    return (
        <Card
            sx={{
                borderRadius: 3,
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                backgroundColor: '#ffffff',
                border: '1px solid rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                height: '100%',
                minHeight: 280,
                maxHeight: 320,
                display: 'flex',
                flexDirection: 'column',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 4px 16px rgba(64, 224, 208, 0.2)',
                    borderColor: '#40E0D0',
                },
            }}
        >
            <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            background: 'linear-gradient(135deg, #40E0D0 0%, #a8e6cf 100%)',
                        }}
                    >
                        <LocalHospitalIcon sx={{ fontSize: 28, color: '#ffffff' }} />
                    </Box>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#2d3748', mb: 1 }}>
                    {name}
                </Typography>
                <Typography 
                    variant="body2" 
                    sx={{ 
                        color: '#718096', 
                        mb: 2, 
                        flexGrow: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                    }}
                >
                    {description}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                        label={`${doctorCount} Doctors`}
                        size="small"
                        sx={{
                            backgroundColor: 'rgba(64, 224, 208, 0.1)',
                            color: '#40E0D0',
                            fontWeight: 600,
                        }}
                    />
                    <Chip
                        label={`${patientCount} Patients`}
                        size="small"
                        sx={{
                            backgroundColor: 'rgba(64, 224, 208, 0.1)',
                            color: '#40E0D0',
                            fontWeight: 600,
                        }}
                    />
                </Box>
            </CardContent>
        </Card>
    );
}
