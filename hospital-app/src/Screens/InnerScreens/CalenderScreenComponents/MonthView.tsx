import { Box, Paper, Typography } from '@mui/material';
import type { Event } from './types';

interface MonthViewProps {
    days: (Date | null)[];
    getEventsForDate: (date: string) => Event[];
    formatDate: (date: Date) => string;
    onDayClick: (date: Date, scrollToHour: number) => void;
    onEventClick: (date: Date, eventHour: number) => void;
}

export default function MonthView({ 
    days, 
    getEventsForDate, 
    formatDate, 
    onDayClick, 
    onEventClick 
}: MonthViewProps) {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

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
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1.5, mb: 2, px: 0.5 }}>
                {dayNames.map(day => (
                    <Paper
                        key={day}
                        elevation={0}
                        sx={{
                            p: 2,
                            textAlign: 'center',
                            fontWeight: 700,
                            background: 'linear-gradient(135deg, #40E0D0 0%, #a8e6cf 100%)',
                            color: '#ffffff',
                            fontSize: '0.875rem',
                            borderRadius: 3,
                            boxShadow: '0 4px 6px rgba(64, 224, 208, 0.2)',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                background: 'linear-gradient(135deg, #a8e6cf 0%, #40E0D0 100%)',
                                transform: 'translateY(-2px)',
                                boxShadow: '0 6px 12px rgba(64, 224, 208, 0.3)',
                            },
                        }}
                    >
                        {day}
                    </Paper>
                ))}
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1.5, px: 0.5 }}>
                {days.map((date, index) => (
                    <Box key={index}>
                        {date ? (
                            <Paper
                                onClick={() => {
                                    const dayEvents = getEventsForDate(formatDate(date));
                                    const firstEventHour = dayEvents.length > 0 
                                        ? parseInt(dayEvents[0].startTime.split(':')[0])
                                        : 9;
                                    onDayClick(new Date(date), firstEventHour);
                                }}
                                elevation={0}
                                sx={{
                                    minHeight: 140,
                                    p: 2,
                                    cursor: 'pointer',
                                    border: formatDate(date) === formatDate(new Date()) 
                                        ? '2px solid #40E0D0' 
                                        : '1px solid rgba(64, 224, 208, 0.2)',
                                    background: formatDate(date) === formatDate(new Date()) 
                                        ? 'linear-gradient(135deg, #c6efef 0%, #d0f3e6 100%)' 
                                        : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                                    borderRadius: 4,
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        height: '3px',
                                        background: formatDate(date) === formatDate(new Date()) 
                                            ? 'linear-gradient(90deg, #40E0D0 0%, #a8e6cf 100%)' 
                                            : 'transparent',
                                    },
                                    '&:hover': {
                                        transform: 'translateY(-4px) scale(1.02)',
                                        boxShadow: '0 12px 24px rgba(64, 224, 208, 0.2)',
                                        borderColor: '#40E0D0',
                                        background: 'linear-gradient(135deg, #c6efef 0%, #d0f3e6 100%)',
                                    },
                                }}
                            >
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: formatDate(date) === formatDate(new Date()) ? 800 : 600,
                                        mb: 1.5,
                                        color: formatDate(date) === formatDate(new Date()) ? '#40E0D0' : '#2d3748',
                                        fontSize: '1.1rem',
                                    }}
                                >
                                    {date.getDate()}
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1, alignItems: 'center' }}>
                                    {getEventsForDate(formatDate(date)).slice(0, 3).map(event => {
                                        const [eventHour] = event.startTime.split(':').map(Number);
                                        return (
                                            <Box
                                                key={event.id}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onEventClick(new Date(date), eventHour);
                                                }}
                                                sx={{
                                                    backgroundColor: event.color,
                                                    color: '#ffffff',
                                                    fontSize: '0.65rem',
                                                    height: 20,
                                                    width: '95%',
                                                    cursor: 'pointer',
                                                    borderRadius: 1.5,
                                                    fontWeight: 600,
                                                    boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    px: 0.75,
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap',
                                                    transition: 'all 0.2s',
                                                    '&:hover': {
                                                        opacity: 0.9,
                                                        transform: 'scale(1.02)',
                                                        boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                                                    },
                                                }}
                                            >
                                                {event.title}
                                            </Box>
                                        );
                                    })}
                                </Box>
                                {getEventsForDate(formatDate(date)).length > 3 && (
                                    <Typography 
                                        variant="caption" 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            const dayEvents = getEventsForDate(formatDate(date));
                                            const firstEventHour = dayEvents.length > 0 
                                                ? parseInt(dayEvents[0].startTime.split(':')[0])
                                                : 9;
                                            onDayClick(new Date(date), firstEventHour);
                                        }}
                                        sx={{ 
                                            color: '#40E0D0', 
                                            fontSize: '0.7rem',
                                            fontWeight: 600,
                                            mt: 0.5,
                                            display: 'block',
                                            cursor: 'pointer',
                                            '&:hover': {
                                                textDecoration: 'underline',
                                            },
                                        }}
                                    >
                                        +{getEventsForDate(formatDate(date)).length - 3} more
                                    </Typography>
                                )}
                            </Paper>
                        ) : (
                            <Paper 
                                elevation={0}
                                sx={{ 
                                    minHeight: 140, 
                                    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                                    borderRadius: 4,
                                    border: '1px solid rgba(0,0,0,0.05)',
                                }} 
                            />
                        )}
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
