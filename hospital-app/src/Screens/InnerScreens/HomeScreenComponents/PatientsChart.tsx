import { Box, Typography } from '@mui/material';

export default function PatientsChart() {
    return (
        <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#2d3748', mb: 2 }}>
                Patients Overview
            </Typography>
            <Box sx={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', borderRadius: 2 }}>
                <Typography variant="body2" sx={{ color: '#718096' }}>
                    Chart will be displayed here
                </Typography>
            </Box>
        </Box>
    );
}
