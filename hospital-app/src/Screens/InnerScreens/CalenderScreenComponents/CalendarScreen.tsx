import { useState, useRef, useEffect } from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    Button,
    ToggleButton,
    ToggleButtonGroup,
    IconButton,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import TodayIcon from '@mui/icons-material/Today';
import './CalendarScreen.css';
import type { Event, ViewMode, FormData } from './types';
import MonthView from './MonthView.tsx';
import WeekView from './WeekView.tsx';
import DayView from './DayView.tsx';
import EventDialog from './EventDialog.tsx';

export default function CalendarScreen() {
    const [viewMode, setViewMode] = useState<ViewMode>('month');
    const [currentDate, setCurrentDate] = useState(new Date());
    const [events, setEvents] = useState<Event[]>([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string>('');
    const [editingEvent, setEditingEvent] = useState<Event | null>(null);
    const [scrollToHour, setScrollToHour] = useState<number | null>(null);
    const [pulseHour, setPulseHour] = useState<number | null>(null);
    const hourRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
    const [formData, setFormData] = useState<FormData>({
        title: '',
        description: '',
        startTime: '09:00',
        endTime: '10:00',
        attendees: [],
        color: '#40E0D0',
    });

    const handleViewChange = (_event: React.MouseEvent<HTMLElement>, newView: ViewMode | null) => {
        if (newView !== null) {
            setViewMode(newView);
            setScrollToHour(null); // Reset scroll when manually changing view
        }
    };

    // Scroll to specific hour when switching to day view from week view
    useEffect(() => {
        if (viewMode === 'day' && scrollToHour !== null && hourRefs.current[scrollToHour]) {
            setTimeout(() => {
                hourRefs.current[scrollToHour]?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                });
                // Trigger pulse animation after scrolling
                setPulseHour(scrollToHour);
                setScrollToHour(null); // Reset after scrolling
                
                // Remove pulse animation after 2 seconds (2 pulses * 1s each)
                setTimeout(() => {
                    setPulseHour(null);
                }, 2000);
            }, 100);
        }
    }, [viewMode, scrollToHour]);

    const handleDateChange = (direction: 'prev' | 'next' | 'today') => {
        const newDate = new Date(currentDate);
        if (direction === 'prev') {
            if (viewMode === 'day') newDate.setDate(newDate.getDate() - 1);
            else if (viewMode === 'week') newDate.setDate(newDate.getDate() - 7);
            else newDate.setMonth(newDate.getMonth() - 1);
        } else if (direction === 'next') {
            if (viewMode === 'day') newDate.setDate(newDate.getDate() + 1);
            else if (viewMode === 'week') newDate.setDate(newDate.getDate() + 7);
            else newDate.setMonth(newDate.getMonth() + 1);
        } else {
            setCurrentDate(new Date());
            return;
        }
        setCurrentDate(newDate);
    };

    const formatDate = (date: Date): string => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const handleDayClick = (date: string, startTime?: string, endTime?: string) => {
        setSelectedDate(date);
        setEditingEvent(null);
        setFormData({
            title: '',
            description: '',
            startTime: startTime || '09:00',
            endTime: endTime || '10:00',
            attendees: [],
            color: '#40E0D0',
        });
        setOpenDialog(true);
    };

    const handleEventClick = (event: Event, e: React.MouseEvent) => {
        e.stopPropagation();
        setEditingEvent(event);
        setFormData({
            title: event.title,
            description: event.description,
            startTime: event.startTime,
            endTime: event.endTime,
            attendees: event.attendees,
            color: event.color,
        });
        setOpenDialog(true);
    };

    const handleSaveEvent = () => {
        if (!formData.title.trim()) {
            alert('Please enter a title');
            return;
        }

        const eventDate = editingEvent ? editingEvent.date : selectedDate;

        if (editingEvent) {
            setEvents(events.map(e => 
                e.id === editingEvent.id 
                    ? { ...editingEvent, ...formData, date: eventDate }
                    : e
            ));
        } else {
            const newEvent: Event = {
                id: Date.now().toString(),
                ...formData,
                date: eventDate,
            };
            setEvents([...events, newEvent]);
        }

        setOpenDialog(false);
        setEditingEvent(null);
    };

    const handleDeleteEvent = () => {
        if (editingEvent) {
            setEvents(events.filter(e => e.id !== editingEvent.id));
            setOpenDialog(false);
            setEditingEvent(null);
        }
    };

    const getEventsForDate = (date: string): Event[] => {
        return events.filter(e => e.date === date);
    };

    const getMonthDays = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days: (Date | null)[] = [];
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    };

    const getWeekDays = () => {
        const startOfWeek = new Date(currentDate);
        const day = startOfWeek.getDay();
        const diff = startOfWeek.getDate() - day;
        startOfWeek.setDate(diff);

        const weekDays: Date[] = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + i);
            weekDays.push(date);
        }
        return weekDays;
    };

    const getDayHours = () => {
        return Array.from({ length: 24 }, (_, i) => i);
    };

    const getDateDisplay = () => {
        if (viewMode === 'day') {
            return currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        } else if (viewMode === 'week') {
            const weekDays = getWeekDays();
            const start = weekDays[0];
            const end = weekDays[6];
            return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
        } else {
            return currentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
        }
    };

    return (
        <Box className="calendar-background" sx={{ p: '5%', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Card
                sx={{
                    borderRadius: 3,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    backgroundColor: '#ffffff',
                    border: '1px solid rgba(0,0,0,0.05)',
                    overflow: 'hidden',
                }}
            >
                <CardContent sx={{ p: 3 }}>
                    {/* Header */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <IconButton 
                                onClick={() => handleDateChange('prev')} 
                                sx={{ 
                                    color: '#2d3748',
                                    '&:hover': { backgroundColor: '#f5f5f5' }
                                }}
                            >
                                <ChevronLeftIcon />
                            </IconButton>
                            <Button
                                startIcon={<TodayIcon />}
                                onClick={() => handleDateChange('today')}
                                sx={{
                                    textTransform: 'none',
                                    color: '#40E0D0',
                                    fontWeight: 600,
                                    '&:hover': { backgroundColor: '#c6efef' }
                                }}
                            >
                                Today
                            </Button>
                            <IconButton 
                                onClick={() => handleDateChange('next')} 
                                sx={{ 
                                    color: '#2d3748',
                                    '&:hover': { backgroundColor: '#f5f5f5' }
                                }}
                            >
                                <ChevronRightIcon />
                            </IconButton>
                            <Typography variant="h6" sx={{ fontWeight: 600, color: '#2d3748', ml: 2 }}>
                                {getDateDisplay()}
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                            <ToggleButtonGroup
                                value={viewMode}
                                exclusive
                                onChange={handleViewChange}
                                size="small"
                                sx={{
                                    '& .MuiToggleButton-root': {
                                        px: 3,
                                        py: 1,
                                        textTransform: 'none',
                                        border: '1px solid rgba(0,0,0,0.12)',
                                        fontWeight: 500,
                                        '&.Mui-selected': {
                                            backgroundColor: '#40E0D0',
                                            color: '#ffffff',
                                            '&:hover': {
                                                backgroundColor: '#2dd4bf',
                                            },
                                        },
                                    },
                                }}
                            >
                            <ToggleButton value="day">Day</ToggleButton>
                            <ToggleButton value="week">Week</ToggleButton>
                            <ToggleButton value="month">Month</ToggleButton>
                        </ToggleButtonGroup>
                    </Box>
                    </Box>

                    {/* Calendar View */}
                    <Box sx={{ mt: 4, mb: 2 }}>
                        {viewMode === 'month' && (
                            <MonthView
                                days={getMonthDays()}
                                getEventsForDate={getEventsForDate}
                                formatDate={formatDate}
                                onDayClick={(date, scrollToHour) => {
                                    setCurrentDate(date);
                                    setScrollToHour(scrollToHour);
                                    setViewMode('day');
                                }}
                                onEventClick={(date, eventHour) => {
                                    setCurrentDate(date);
                                    setScrollToHour(eventHour);
                                    setViewMode('day');
                                }}
                            />
                        )}
                        {viewMode === 'week' && (
                            <WeekView
                                weekDays={getWeekDays()}
                                getEventsForDate={getEventsForDate}
                                formatDate={formatDate}
                                onDayClick={(date) => handleDayClick(date)}
                                onTimeSlotClick={(date, hour) => {
                                    setCurrentDate(date);
                                    setScrollToHour(hour);
                                    setViewMode('day');
                                }}
                                onEventClick={(date, eventHour) => {
                                    setCurrentDate(date);
                                    setScrollToHour(eventHour);
                                    setViewMode('day');
                                }}
                            />
                        )}
                        {viewMode === 'day' && (
                            <DayView
                                hours={getDayHours()}
                                dayEvents={getEventsForDate(formatDate(currentDate))}
                                dateStr={formatDate(currentDate)}
                                hourRefs={hourRefs}
                                pulseHour={pulseHour}
                                onHourClick={(dateStr, time, endTime) => handleDayClick(dateStr, time, endTime)}
                                onEventClick={handleEventClick}
                            />
                        )}
                    </Box>
                </CardContent>
            </Card>

            {/* Space for future components */}
            <Box sx={{ minHeight: '400px', mt: 4 }} />

            {/* Event Dialog */}
            <EventDialog
                open={openDialog}
                editingEvent={editingEvent}
                formData={formData}
                selectedDate={selectedDate}
                onClose={() => {
                    setOpenDialog(false);
                    setEditingEvent(null);
                }}
                onSave={handleSaveEvent}
                onDelete={handleDeleteEvent}
                onFormDataChange={setFormData}
            />
        </Box>
    );
}
