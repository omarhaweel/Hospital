import { Box, Paper, Typography } from '@mui/material';
import type { Event } from './types';

interface WeekViewProps {
    weekDays: Date[];
    getEventsForDate: (date: string) => Event[];
    formatDate: (date: Date) => string;
    onDayClick: (date: string) => void;
    onTimeSlotClick: (date: Date, hour: number) => void;
    onEventClick: (date: Date, eventHour: number) => void;
}

export default function WeekView({ 
    weekDays, 
    getEventsForDate, 
    formatDate, 
    onDayClick, 
    onTimeSlotClick,
    onEventClick 
}: WeekViewProps) {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
        <Box 
            sx={{ 
                maxHeight: '80vh', 
                overflowY: 'auto', 
                overflowX: 'hidden',
                pt: 2,
                px: 2,
                pb: 2,
                backgroundColor: '#ffffff',
                borderRadius: 2,
            }}
        >
            <Box sx={{ display: 'grid', gridTemplateColumns: '60px repeat(7, 1fr)', gap: 1, mb: 1, px: 0.5 }}>
                <Paper 
                    elevation={0}
                    sx={{ 
                        p: 1, 
                        background: 'linear-gradient(135deg, #40E0D0 0%, #a8e6cf 100%)',
                        minHeight: 80,
                        borderRadius: 3,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }} 
                />
                {weekDays.map((date, index) => (
                    <Paper
                        key={index}
                        elevation={0}
                        onClick={() => onDayClick(formatDate(date))}
                        sx={{
                            p: 2,
                            textAlign: 'center',
                            background: formatDate(date) === formatDate(new Date()) 
                                ? 'linear-gradient(135deg, #c6efef 0%, #d0f3e6 100%)' 
                                : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                            border: formatDate(date) === formatDate(new Date()) 
                                ? '2px solid #40E0D0' 
                                : '1px solid rgba(64, 224, 208, 0.2)',
                            borderRadius: 3,
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            '&:hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: '0 8px 16px rgba(64, 224, 208, 0.2)',
                                background: 'linear-gradient(135deg, #a8e6cf 0%, #40E0D0 100%)',
                            },
                        }}
                    >
                        <Typography 
                            variant="caption" 
                            sx={{ 
                                color: formatDate(date) === formatDate(new Date()) ? '#40E0D0' : '#718096', 
                                display: 'block', 
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                mb: 0.5,
                            }}
                        >
                            {dayNames[date.getDay()]}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: formatDate(date) === formatDate(new Date()) ? 800 : 600,
                                color: formatDate(date) === formatDate(new Date()) ? '#40E0D0' : '#2d3748',
                                fontSize: '1.25rem',
                            }}
                        >
                            {date.getDate()}
                        </Typography>
                    </Paper>
                ))}
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: '60px repeat(7, 1fr)', gap: 1, px: 0.5, pb: 0.5 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    {hours.map(hour => (
                        <Paper
                            key={hour}
                            elevation={0}
                            sx={{
                                height: 60,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'flex-end',
                                pr: 1,
                                borderRight: '1px solid rgba(64, 224, 208, 0.15)',
                                backgroundColor: 'transparent',
                                boxSizing: 'border-box',
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: '0.75rem',
                                    color: '#718096',
                                    textAlign: 'right',
                                }}
                            >
                                {hour.toString().padStart(2, '0')}:00
                            </Typography>
                        </Paper>
                    ))}
                </Box>
                {weekDays.map((date, dayIndex) => (
                    <Box
                        key={dayIndex}
                        sx={{
                            height: '1440px',
                            position: 'relative',
                            border: formatDate(date) === formatDate(new Date()) 
                                ? '2px solid #40E0D0' 
                                : '1px solid rgba(64, 224, 208, 0.2)',
                            borderRadius: 3,
                            cursor: 'pointer',
                            background: formatDate(date) === formatDate(new Date()) 
                                ? 'linear-gradient(135deg, #c6efef 0%, #d0f3e6 100%)' 
                                : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            '&:hover': {
                                boxShadow: '0 8px 16px rgba(64, 224, 208, 0.2)',
                                borderColor: '#40E0D0',
                            },
                        }}
                    >
                        {hours.map(hour => {
                            const hourEvents = getEventsForDate(formatDate(date)).filter(e => {
                                const [eventHour] = e.startTime.split(':').map(Number);
                                return eventHour === hour;
                            });
                            
                            const maxVisibleEvents = 2;
                            const visibleEvents = hourEvents.slice(0, maxVisibleEvents);
                            const remainingCount = hourEvents.length - maxVisibleEvents;
                            
                            return (
                                <Box
                                    key={hour}
                                    onClick={() => onTimeSlotClick(date, hour)}
                                    sx={{
                                        height: 60,
                                        borderBottom: '1px solid rgba(64, 224, 208, 0.15)',
                                        cursor: 'pointer',
                                        transition: 'background 0.2s',
                                        boxSizing: 'border-box',
                                        position: 'relative',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        width: '95%',
                                        '&:hover': {
                                            background: 'rgba(64, 224, 208, 0.05)',
                                        },
                                    }}
                                >
                                    {visibleEvents.length > 0 && (
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25, width: '95%', margin: '0 auto' }}>
                                            {visibleEvents.map(event => {
                                                const [eventHour] = event.startTime.split(':').map(Number);
                                                return (
                                                    <Box
                                                        key={event.id}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            onEventClick(date, eventHour);
                                                        }}
                                                        sx={{
                                                            backgroundColor: event.color,
                                                            color: '#ffffff',
                                                            fontSize: '0.6rem',
                                                            height: 16,
                                                            width: '100%',
                                                            cursor: 'pointer',
                                                            borderRadius: 1.5,
                                                            fontWeight: 600,
                                                            boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            px: 0.5,
                                                            overflow: 'hidden',
                                                            textOverflow: 'ellipsis',
                                                            whiteSpace: 'nowrap',
                                                            transition: 'all 0.2s',
                                                            '&:hover': {
                                                                opacity: 0.9,
                                                                transform: 'scale(1.02)',
                                                                boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
                                                            },
                                                        }}
                                                    >
                                                        {event.title}
                                                    </Box>
                                                );
                                            })}
                                            {remainingCount > 0 && (
                                                <Typography
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onTimeSlotClick(date, hour);
                                                    }}
                                                    sx={{
                                                        fontSize: '0.6rem',
                                                        color: '#40E0D0',
                                                        fontWeight: 700,
                                                        cursor: 'pointer',
                                                        mt: 0.25,
                                                        '&:hover': {
                                                            textDecoration: 'underline',
                                                        },
                                                    }}
                                                >
                                                    +{remainingCount} more
                                                </Typography>
                                            )}
                                        </Box>
                                    )}
                                </Box>
                            );
                        })}
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
