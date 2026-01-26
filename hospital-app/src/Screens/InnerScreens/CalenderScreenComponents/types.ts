export interface Event {
    id: string;
    title: string;
    description: string;
    startTime: string;
    endTime: string;
    date: string;
    attendees: string[];
    color: string;
}

export type ViewMode = 'day' | 'week' | 'month';

export interface FormData {
    title: string;
    description: string;
    startTime: string;
    endTime: string;
    attendees: string[];
    color: string;
}

export const colorOptions = [
    { value: '#40E0D0', label: 'Turquoise' },
    { value: '#4CAF50', label: 'Green' },
    { value: '#2196F3', label: 'Blue' },
    { value: '#FF9800', label: 'Orange' },
    { value: '#9C27B0', label: 'Purple' },
    { value: '#F44336', label: 'Red' },
    { value: '#E91E63', label: 'Pink' },
    { value: '#FFC107', label: 'Amber' },
];
