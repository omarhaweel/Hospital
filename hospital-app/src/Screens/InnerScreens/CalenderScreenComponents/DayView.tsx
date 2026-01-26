import { Box, Paper, Typography, Chip } from '@mui/material';
import type { Event } from './types';
import './CalendarScreen.css';

interface DayViewProps {
    hours: number[];
    dayEvents: Event[];
    dateStr: string;
    hourRefs: React.MutableRefObject<{ [key: number]: HTMLDivElement | null }>;
    pulseHour: number | null;
    onHourClick: (dateStr: string, time: string, endTime: string) => void;
    onEventClick: (event: Event, e: React.MouseEvent) => void;
}

export default function DayView({ 
    hours, 
    dayEvents, 
    dateStr, 
    hourRefs, 
    pulseHour, 
    onHourClick, 
    onEventClick 
}: DayViewProps) {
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
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, px: 0.5, pb: 0.5 }}>
                {hours.map(hour => {
                    const hourEvents = dayEvents.filter(e => {
                        const [eventHour] = e.startTime.split(':').map(Number);
                        return eventHour === hour;
                    });

                    return (
                        <Paper
                            key={hour}
                            ref={(el) => {
                                hourRefs.current[hour] = el;
                            }}
                            elevation={0}
                            className={pulseHour === hour ? 'pulse-turquoise' : ''}
                            onClick={() => {
                                const time = `${hour.toString().padStart(2, '0')}:00`;
                                const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
                                onHourClick(dateStr, time, endTime);
                            }}
                            sx={{
                                p: 2.5,
                                border: '1px solid rgba(64, 224, 208, 0.2)',
                                cursor: 'pointer',
                                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                                minHeight: 90,
                                position: 'relative',
                                borderRadius: 3,
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #c6efef 0%, #d0f3e6 100%)',
                                    borderColor: '#40E0D0',
                                    transform: 'translateX(4px)',
                                    boxShadow: '0 4px 12px rgba(64, 224, 208, 0.2)',
                                },
                            }}
                        >
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Typography variant="body2" sx={{ color: '#718096', minWidth: 60, fontWeight: 500 }}>
                                    {hour.toString().padStart(2, '0')}:00
                                </Typography>
                                <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    {hourEvents.length === 0 ? (
                                        <Typography variant="body2" sx={{ color: '#a0aec0', fontStyle: 'italic' }}>
                                            Click to add events
                                        </Typography>
                                    ) : (
                                        hourEvents.map(event => (
                                            <Paper
                                                key={event.id}
                                                onClick={(e) => onEventClick(event, e)}
                                                sx={{
                                                    backgroundColor: event.color,
                                                    color: '#ffffff',
                                                    p: 1.5,
                                                    mb: 1,
                                                    borderRadius: 2,
                                                    cursor: 'pointer',
                                                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                                                    width: '95%',
                                                    '&:hover': {
                                                        opacity: 0.9,
                                                        boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
                                                    },
                                                }}
                                            >
                                                <Typography variant="caption" sx={{ fontSize: '0.75rem', display: 'block', mb: 0.5 }}>
                                                    {event.startTime} - {event.endTime}
                                                </Typography>
                                                <Typography variant="body1" sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 0.5 }}>
                                                    {event.title}
                                                </Typography>
                                                {event.description && (
                                                    <Typography variant="caption" sx={{ fontSize: '0.7rem', opacity: 0.9 }}>
                                                        {event.description}
                                                    </Typography>
                                                )}
                                                {event.attendees.length > 0 && (
                                                    <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                                        {event.attendees.map((attendee, idx) => (
                                                            <Chip
                                                                key={idx}
                                                                label={attendee}
                                                                size="small"
                                                                sx={{
                                                                    backgroundColor: 'rgba(255,255,255,0.3)',
                                                                    color: '#ffffff',
                                                                    fontSize: '0.65rem',
                                                                    height: 20,
                                                                }}
                                                            />
                                                        ))}
                                                    </Box>
                                                )}
                                            </Paper>
                                        ))
                                    )}
                                </Box>
                            </Box>
                        </Paper>
                    );
                })}
            </Box>
        </Box>
    );
}
