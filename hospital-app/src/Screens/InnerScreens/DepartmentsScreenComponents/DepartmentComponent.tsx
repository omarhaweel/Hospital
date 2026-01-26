import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

interface DepartmentComponentProps {
    name: string;
    description: string;
    doctorCount: number;
    patientCount: number;
    icon: string;
}

export default function DepartmentComponent({ 
    name, 
    description, 
    doctorCount, 
    patientCount,
    icon
}: DepartmentComponentProps) {
    return (
        <Card
            sx={{
                borderRadius: 4,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                backgroundColor: '#ffffff',
                border: '1px solid rgba(64, 224, 208, 0.2)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                height: 420,
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative',
                '&:hover': {
                    transform: 'translateY(-12px) scale(1.02)',
                    boxShadow: '0 12px 24px rgba(64, 224, 208, 0.3)',
                    borderColor: '#40E0D0',
                    '& .icon-container': {
                        transform: 'scale(1.1) rotate(5deg)',
                    },
                },
            }}
        >
            {/* Gradient header */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #40E0D0 0%, #2dd4bf 50%, #a8e6cf 100%)',
                    height: 120,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                    },
                }}
            >
                <Box
                    className="icon-container"
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.25)',
                        backdropFilter: 'blur(10px)',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                    }}
                >
                    <Box
                        component="img"
                        src={icon}
                        alt={name}
                        sx={{
                            width: 40,
                            height: 40,
                            objectFit: 'contain',
                            filter: 'brightness(0) invert(1)',
                        }}
                    />
                </Box>
            </Box>

            <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography 
                    variant="h5" 
                    sx={{ 
                        fontWeight: 700, 
                        color: '#2d3748', 
                        mb: 1.5,
                        fontSize: '1.5rem',
                    }}
                >
                    {name}
                </Typography>
                <Typography 
                    variant="body2" 
                    sx={{ 
                        color: '#718096', 
                        mb: 3, 
                        flexGrow: 1,
                        lineHeight: 1.6,
                        fontSize: '0.95rem',
                    }}
                >
                    {description}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 'auto' }}>
                    <Chip
                        icon={<MedicalServicesIcon sx={{ fontSize: 18, color: '#40E0D0' }} />}
                        label={`${doctorCount} Doctors`}
                        size="medium"
                        sx={{
                            backgroundColor: 'rgba(64, 224, 208, 0.15)',
                            color: '#40E0D0',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            height: 36,
                            '&:hover': {
                                backgroundColor: 'rgba(64, 224, 208, 0.25)',
                            },
                            '& .MuiChip-icon': {
                                marginLeft: '12px',
                            },
                        }}
                    />
                    <Chip
                        icon={<PeopleIcon sx={{ fontSize: 18, color: '#40E0D0' }} />}
                        label={`${patientCount} Patients`}
                        size="medium"
                        sx={{
                            backgroundColor: 'rgba(64, 224, 208, 0.15)',
                            color: '#40E0D0',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            height: 36,
                            '&:hover': {
                                backgroundColor: 'rgba(64, 224, 208, 0.25)',
                            },
                            '& .MuiChip-icon': {
                                marginLeft: '12px',
                            },
                        }}
                    />
                </Box>
            </CardContent>
        </Card>
    );
}
