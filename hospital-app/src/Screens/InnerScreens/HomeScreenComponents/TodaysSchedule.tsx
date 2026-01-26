import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export default function TodaysSchedule() {
    const scheduleItems = [
        { time: '09:00 AM', title: 'Meeting with Dr. Smith', type: 'Meeting' },
        { time: '11:00 AM', title: 'Patient Consultation', type: 'Consultation' },
        { time: '02:00 PM', title: 'Surgery Review', type: 'Review' },
    ];

    return (
        <Card
            sx={{
                borderRadius: 3,
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                backgroundColor: '#ffffff',
                border: '1px solid rgba(0,0,0,0.05)',
                height: '100%',
            }}
        >
            <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#2d3748', mb: 2 }}>
                    Today's Schedule
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {scheduleItems.map((item, index) => (
                        <Box
                            key={index}
                            sx={{
                                p: 2,
                                borderRadius: 2,
                                border: '1px solid rgba(64, 224, 208, 0.2)',
                                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #c6efef 0%, #d0f3e6 100%)',
                                    transform: 'translateX(4px)',
                                    boxShadow: '0 2px 8px rgba(64, 224, 208, 0.15)',
                                },
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <AccessTimeIcon sx={{ fontSize: 16, color: '#40E0D0' }} />
                                <Typography variant="caption" sx={{ color: '#718096', fontWeight: 500 }}>
                                    {item.time}
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}>
                                {item.title}
                            </Typography>
                            <Chip
                                label={item.type}
                                size="small"
                                sx={{
                                    backgroundColor: 'rgba(64, 224, 208, 0.1)',
                                    color: '#40E0D0',
                                    fontSize: '0.7rem',
                                    height: 20,
                                }}
                            />
                        </Box>
                    ))}
                </Box>
            </CardContent>
        </Card>
    );
}
