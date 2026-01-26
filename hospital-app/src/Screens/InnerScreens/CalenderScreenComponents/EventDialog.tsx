import {
    Box,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import type { Event, FormData } from './types';
import { colorOptions } from './types';

interface EventDialogProps {
    open: boolean;
    editingEvent: Event | null;
    formData: FormData;
    selectedDate: string;
    onClose: () => void;
    onSave: () => void;
    onDelete: () => void;
    onFormDataChange: (data: FormData) => void;
}

export default function EventDialog({
    open,
    editingEvent,
    formData,
    selectedDate,
    onClose,
    onSave,
    onDelete,
    onFormDataChange,
}: EventDialogProps) {
    return (
        <Dialog 
            open={open} 
            onClose={onClose} 
            maxWidth="sm" 
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                    boxShadow: '0 12px 32px rgba(64, 224, 208, 0.15)',
                    border: '1px solid rgba(64, 224, 208, 0.2)',
                    overflow: 'hidden',
                }
            }}
        >
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #40E0D0 0%, #a8e6cf 100%)',
                    p: 3,
                    pb: 2,
                    position: 'relative',
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '2px',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
                    }
                }}
            >
                <DialogTitle 
                    sx={{ 
                        fontWeight: 700, 
                        color: '#ffffff', 
                        pb: 0,
                        fontSize: '1.5rem',
                        textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    }}
                >
                    {editingEvent ? 'Edit Event' : 'Add New Event'}
                </DialogTitle>
            </Box>
            <DialogContent sx={{ p: 3, pt: 3 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    <TextField
                        label="Title"
                        fullWidth
                        value={formData.title}
                        onChange={(e) => onFormDataChange({ ...formData, title: e.target.value })}
                        required
                        variant="outlined"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                                backgroundColor: '#ffffff',
                                '&:hover': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#40E0D0',
                                    }
                                },
                                '&.Mui-focused': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#40E0D0',
                                        borderWidth: 2,
                                    }
                                }
                            },
                            '& .MuiInputLabel-root.Mui-focused': {
                                color: '#40E0D0',
                            }
                        }}
                    />
                    <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={3}
                        value={formData.description}
                        onChange={(e) => onFormDataChange({ ...formData, description: e.target.value })}
                        variant="outlined"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                                backgroundColor: '#ffffff',
                                '&:hover': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#40E0D0',
                                    }
                                },
                                '&.Mui-focused': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#40E0D0',
                                        borderWidth: 2,
                                    }
                                }
                            },
                            '& .MuiInputLabel-root.Mui-focused': {
                                color: '#40E0D0',
                            }
                        }}
                    />
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <TextField
                            label="Start Time"
                            type="time"
                            fullWidth
                            value={formData.startTime}
                            onChange={(e) => onFormDataChange({ ...formData, startTime: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                            InputProps={{
                                startAdornment: (
                                    <AccessTimeIcon sx={{ color: '#40E0D0', mr: 1, fontSize: '1.2rem' }} />
                                ),
                            }}
                            variant="outlined"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                    backgroundColor: '#ffffff',
                                    '&:hover': {
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#40E0D0',
                                        }
                                    },
                                    '&.Mui-focused': {
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#40E0D0',
                                            borderWidth: 2,
                                        }
                                    }
                                },
                                '& .MuiInputLabel-root.Mui-focused': {
                                    color: '#40E0D0',
                                }
                            }}
                        />
                        <TextField
                            label="End Time"
                            type="time"
                            fullWidth
                            value={formData.endTime}
                            onChange={(e) => onFormDataChange({ ...formData, endTime: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                            InputProps={{
                                startAdornment: (
                                    <AccessTimeIcon sx={{ color: '#40E0D0', mr: 1, fontSize: '1.2rem' }} />
                                ),
                            }}
                            variant="outlined"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                    backgroundColor: '#ffffff',
                                    '&:hover': {
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#40E0D0',
                                        }
                                    },
                                    '&.Mui-focused': {
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            borderColor: '#40E0D0',
                                            borderWidth: 2,
                                        }
                                    }
                                },
                                '& .MuiInputLabel-root.Mui-focused': {
                                    color: '#40E0D0',
                                }
                            }}
                        />
                    </Box>
                    <TextField
                        label="Attendees (comma-separated)"
                        fullWidth
                        placeholder="john@example.com, jane@example.com"
                        value={formData.attendees.join(', ')}
                        onChange={(e) => {
                            const attendees = e.target.value.split(',').map(a => a.trim()).filter(a => a);
                            onFormDataChange({ ...formData, attendees });
                        }}
                        variant="outlined"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                                backgroundColor: '#ffffff',
                                '&:hover': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#40E0D0',
                                    }
                                },
                                '&.Mui-focused': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#40E0D0',
                                        borderWidth: 2,
                                    }
                                }
                            },
                            '& .MuiInputLabel-root.Mui-focused': {
                                color: '#40E0D0',
                            }
                        }}
                    />
                    <FormControl fullWidth>
                        <InputLabel sx={{ '&.Mui-focused': { color: '#40E0D0' } }}>Color</InputLabel>
                        <Select
                            value={formData.color}
                            label="Color"
                            onChange={(e) => onFormDataChange({ ...formData, color: e.target.value })}
                            sx={{
                                borderRadius: 2,
                                backgroundColor: '#ffffff',
                                '&:hover': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#40E0D0',
                                    }
                                },
                                '&.Mui-focused': {
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#40E0D0',
                                        borderWidth: 2,
                                    }
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                    borderColor: 'rgba(0,0,0,0.23)',
                                }
                            }}
                        >
                            {colorOptions.map(color => (
                                <MenuItem key={color.value} value={color.value}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <Box
                                            sx={{
                                                width: 28,
                                                height: 28,
                                                borderRadius: '50%',
                                                backgroundColor: color.value,
                                                border: '2px solid rgba(0,0,0,0.1)',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
                                            }}
                                        />
                                        <Typography sx={{ fontWeight: 500, color: '#2d3748' }}>
                                            {color.label}
                                        </Typography>
                                    </Box>
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <Box 
                        sx={{ 
                            pt: 2, 
                            borderTop: '1px solid rgba(64, 224, 208, 0.2)',
                            background: 'linear-gradient(135deg, rgba(64, 224, 208, 0.05) 0%, rgba(168, 230, 207, 0.05) 100%)',
                            borderRadius: 2,
                            p: 2,
                            mt: 1,
                        }}
                    >
                        <Typography 
                            variant="body2" 
                            sx={{ 
                                color: '#40E0D0', 
                                fontWeight: 600,
                                fontSize: '0.875rem',
                            }}
                        >
                            Date: {editingEvent ? editingEvent.date : selectedDate}
                        </Typography>
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 2, background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)', borderTop: '1px solid rgba(64, 224, 208, 0.1)' }}>
                {editingEvent && (
                    <Button
                        onClick={onDelete}
                        startIcon={<DeleteIcon />}
                        sx={{ 
                            color: '#f44336', 
                            mr: 'auto',
                            textTransform: 'none',
                            fontWeight: 600,
                            borderRadius: 2,
                            px: 2,
                            '&:hover': {
                                backgroundColor: 'rgba(244, 67, 54, 0.1)',
                                transform: 'translateY(-1px)',
                            },
                            transition: 'all 0.2s',
                        }}
                    >
                        Delete
                    </Button>
                )}
                <Button 
                    onClick={onClose} 
                    sx={{ 
                        textTransform: 'none',
                        color: '#718096',
                        fontWeight: 600,
                        borderRadius: 2,
                        px: 3,
                        '&:hover': {
                            backgroundColor: 'rgba(0,0,0,0.05)',
                            transform: 'translateY(-1px)',
                        },
                        transition: 'all 0.2s',
                    }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={onSave}
                    variant="contained"
                    sx={{
                        background: 'linear-gradient(135deg, #40E0D0 0%, #2dd4bf 100%)',
                        color: '#ffffff',
                        fontWeight: 600,
                        textTransform: 'none',
                        borderRadius: 2,
                        px: 4,
                        py: 1,
                        boxShadow: '0 4px 12px rgba(64, 224, 208, 0.3)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #2dd4bf 0%, #40E0D0 100%)',
                            boxShadow: '0 6px 16px rgba(64, 224, 208, 0.4)',
                            transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                >
                    {editingEvent ? 'Update' : 'Create'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
