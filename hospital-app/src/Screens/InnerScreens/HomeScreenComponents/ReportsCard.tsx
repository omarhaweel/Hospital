import { Box, Typography, Card, CardContent } from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';

export default function ReportsCard() {
    return (
        <Card
            sx={{
                borderRadius: 3,
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                backgroundColor: '#ffffff',
                border: '1px solid rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 4px 16px rgba(64, 224, 208, 0.2)',
                    borderColor: '#40E0D0',
                },
            }}
        >
            <CardContent sx={{ p: 3 }}>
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
                        <AssessmentIcon sx={{ fontSize: 28, color: '#ffffff' }} />
                    </Box>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#2d3748', mb: 1 }}>
                    24
                </Typography>
                <Typography variant="body2" sx={{ color: '#718096' }}>
                    Monthly Reports
                </Typography>
            </CardContent>
        </Card>
    );
}
