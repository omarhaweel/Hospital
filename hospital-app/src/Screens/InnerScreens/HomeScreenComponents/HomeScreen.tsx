import { Box, Typography, Card, CardContent, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import EventIcon from '@mui/icons-material/Event';
import PhoneIcon from '@mui/icons-material/Phone';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PeopleIcon from '@mui/icons-material/People';
import { useRef } from 'react';
import './HomeScreen.css';

export default function HomeScreen() {
    const userName = localStorage.getItem('user_name') || 'User';
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };

    const cards = [
        {
            title: 'Appointments',
            value: '1,250',
            change: '+4.8%',
            changeType: 'up',
            period: 'from last week',
            icon: <EventIcon sx={{ fontSize: 40 }} />,
            iconBg: '#E8F5E9',
            iconColor: '#4CAF50',
            cardBg: '#ffffff',
        },
        {
            title: 'Call consultancy',
            value: '1,002',
            change: '+40%',
            changeType: 'up',
            period: 'from last week',
            icon: <PhoneIcon sx={{ fontSize: 40 }} />,
            iconBg: '#E0F2F1',
            iconColor: '#26A69A',
            cardBg: '#ffffff',
        },
        {
            title: 'Surgeries',
            value: '60',
            change: '-25%',
            changeType: 'down',
            period: 'from last week',
            icon: <LocalHospitalIcon sx={{ fontSize: 40 }} />,
            iconBg: '#FFEBEE',
            iconColor: '#EF5350',
            cardBg: '#ffffff',
        },
        {
            title: 'Total patient',
            value: '1,835',
            change: '+2.1%',
            changeType: 'up',
            period: 'from last week',
            icon: <PeopleIcon sx={{ fontSize: 40 }} />,
            iconBg: '#E3F2FD',
            iconColor: '#42A5F5',
            cardBg: '#ffffff',
        },
    ];

    return (
        <Box className="home-background" sx={{ p: 3, minHeight: '100vh' }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#2d3748', mb: 3 }}>
                    Hello {userName}
                </Typography>
                
                <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <IconButton
                        onClick={scrollLeft}
                        sx={{
                            position: 'absolute',
                            left: -20,
                            zIndex: 2,
                            backgroundColor: '#ffffff',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                            '&:hover': {
                                backgroundColor: '#f5f5f5',
                            },
                        }}
                    >
                        <ChevronLeftIcon />
                    </IconButton>

                    <Box
                        ref={scrollContainerRef}
                        sx={{
                            display: 'flex',
                            gap: 2.5,
                            overflowX: 'auto',
                            scrollBehavior: 'smooth',
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                            '&::-webkit-scrollbar': {
                                display: 'none',
                            },
                            px: 4,
                            width: '95%',
                        }}
                    >
                        {cards.map((card, index) => (
                            <Card
                                key={index}
                                sx={{
                                    minWidth: 280,
                                    maxWidth: 280,
                                    borderRadius: 3,
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                                    backgroundColor: card.cardBg,
                                    transition: 'transform 0.2s, box-shadow 0.2s, background 0.2s',
                                    border: '1px solid rgba(0,0,0,0.05)',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                                        background: 'linear-gradient(to bottom, #40E0D0, #ffffff)',
                                    },
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: 56,
                                                height: 56,
                                                borderRadius: 2,
                                                backgroundColor: card.iconBg,
                                                flexShrink: 0,
                                            }}
                                        >
                                            <Box sx={{ color: card.iconColor }}>
                                                {card.icon}
                                            </Box>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            {card.changeType === 'up' ? (
                                                <ArrowUpwardIcon sx={{ fontSize: 16, color: '#4CAF50' }} />
                                            ) : (
                                                <ArrowDownwardIcon sx={{ fontSize: 16, color: '#EF5350' }} />
                                            )}
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: card.changeType === 'up' ? '#4CAF50' : '#EF5350',
                                                    fontWeight: 600,
                                                    fontSize: '0.875rem',
                                                }}
                                            >
                                                {card.change}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    
                                    <Box>
                                        <Typography
                                            variant="h4"
                                            sx={{
                                                fontWeight: 700,
                                                color: '#1a1a1a',
                                                fontSize: '2rem',
                                                mb: 0.5,
                                                lineHeight: 1.2,
                                            }}
                                        >
                                            {card.value}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: '#718096',
                                                fontSize: '0.875rem',
                                                mb: 0.5,
                                            }}
                                        >
                                            {card.title}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: '#a0aec0',
                                                fontSize: '0.75rem',
                                            }}
                                        >
                                            {card.period}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        ))}
                    </Box>
                   
                    <IconButton
                        onClick={scrollRight}
                        sx={{
                            position: 'absolute',
                            right: -20,
                            zIndex: 2,
                            backgroundColor: '#ffffff',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                            '&:hover': {
                                backgroundColor: '#f5f5f5',
                            },
                        }}
                    >
                        <ChevronRightIcon />
                    </IconButton>
                </Box>
            </Box>
        </Box>
    );
}
