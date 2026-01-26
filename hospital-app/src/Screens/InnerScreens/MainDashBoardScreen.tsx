import { useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Typography, Divider } from '@mui/material';
import './MainScreenDashBoard.css';
import calendarIcon from '../../assets/DashBoard/calendar-svgrepo-com.svg';
import contactIcon from '../../assets/DashBoard/contacts-phone-mobile-svgrepo-com.svg';
import departmentIcon from '../../assets/DashBoard/department-svgrepo-com.svg';
import helpIcon from '../../assets/DashBoard/help-circle-svgrepo-com.svg';
import homeIcon from '../../assets/DashBoard/hospital-svgrepo-com.svg';
import logoutIcon from '../../assets/DashBoard/logout-3-svgrepo-com.svg';
import nurseIcon from '../../assets/DashBoard/nurse-person-svgrepo-com.svg';
import patientIcon from '../../assets/DashBoard/patient-profile-people-svgrepo-com.svg';
import securityIcon from '../../assets/DashBoard/security-svgrepo-com.svg';
import settingsIcon from '../../assets/DashBoard/settings-svgrepo-com.svg';
import doctorIcon from '../../assets/DashBoard/stethoscope-svgrepo-com.svg';
import { useNavigate } from 'react-router-dom';
import HomeScreen from './HomeScreenComponents/HomeScreen';
import DoctorsScreen from './DoctorScreenComponents/DoctorsScreen';
import NursesScreen from './NursesScreenComponents/NursesScreen';
import PatientsScreen from './PatientsScreenComponents/PatientsScreen';
import DepartmentsScreen from './DepartmentsScreenComponents/DepartmentsScreen';
import CalendarScreen from './CalenderScreenComponents/CalendarScreen';
import SecurityScreen from './SecurityScreenComponents/SecurityScreen';
import ContactsScreen from './ContactsScreenComponents/ContactsScreen';
import SettingsScreen from './SecurityScreenComponents/SettingsScreen';
import HelpScreen from './HelpScreenComponents/HelpScreen';



const drawerWidth = 280;

interface SidebarItem {
    name: string;
    icon: string;
    onClick?: () => void;
}

// upper items
const upperItems: SidebarItem[] = [
    { name: 'Home', icon: homeIcon },
    { name: 'Doctors', icon: doctorIcon },
    { name: 'Nurses', icon: nurseIcon },
    { name: 'Patients', icon: patientIcon },
    { name: 'Departments', icon: departmentIcon },
];

const middleItems: SidebarItem[] = [
    { name: 'Calendar', icon: calendarIcon },
    { name: 'Security', icon: securityIcon },
    { name: 'Contact', icon: contactIcon },
];

const bottomItems: SidebarItem[] = [
    { name: 'Settings', icon: settingsIcon },
    { name: 'Help', icon: helpIcon },
    { name: 'Logout', icon: logoutIcon },
];

type ScreenName = 'Home' | 'Doctors' | 'Nurses' | 'Patients' | 'Departments' | 'Calendar' | 'Security' | 'Contact' | 'Settings' | 'Help' | 'Logout';

export default function MainDashBoardScreen() {
    const navigate = useNavigate();
    const [selectedScreen, setSelectedScreen] = useState<ScreenName>('Home');

    const handleScreenChange = (screenName: ScreenName) => {
        if (screenName === 'Logout') {
            // Clear localStorage and navigate to login
            localStorage.clear();
            navigate('/');
        } else {
            setSelectedScreen(screenName);
        }
    };

    const renderScreen = () => {
        switch (selectedScreen) {
            case 'Home':
                return <HomeScreen />;
            case 'Doctors':
                return <DoctorsScreen />;
            case 'Nurses':
                return <NursesScreen />;
            case 'Patients':
                return <PatientsScreen />;
            case 'Departments':
                return <DepartmentsScreen />;
            case 'Calendar':
                return <CalendarScreen />;
            case 'Security':
                return <SecurityScreen />;
            case 'Contact':
                return <ContactsScreen />;
            case 'Settings':
                return <SettingsScreen />;
            case 'Help':
                return <HelpScreen />;
            default:
                return <HomeScreen />;
        }
    };

    return (
        <Box sx={{ display: 'flex', height: '100vh' }}>
            {/* Left Sidebar */}
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                        borderRight: '1px solid rgba(0, 0, 0, 0.08)',
                        backgroundColor: '#ffffff',
                    },
                }}
            >
                <Box sx={{ p: 2 }}>
                    <Typography 
                        variant="h6" 
                        sx={{ 
                            fontWeight: 600,
                            color: '#2d3748',
                            fontSize: '1.25rem',
                        }}
                    >
                        Hospital Management
                    </Typography>
                </Box>

                <List sx={{ pt: 2, pb: 2 }}>
                    {upperItems.map((item) => (
                        <ListItem
                            onClick={() => handleScreenChange(item.name as ScreenName)}
                            key={item.name}
                            disablePadding
                            sx={{
                                px: 2,
                                py: 0.5,
                                cursor: 'pointer',
                                backgroundColor: selectedScreen === item.name ? 'rgba(100, 181, 246, 0.1)' : 'transparent',
                                '&:hover': {
                                    backgroundColor: selectedScreen === item.name ? 'rgba(100, 181, 246, 0.15)' : 'rgba(0, 0, 0, 0.04)',
                                },
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 48,
                                    justifyContent: 'center',
                                }}
                            >
                                <img
                                    src={item.icon}
                                    alt={item.name}
                                    className="sidebar-icon"
                                    style={{
                                        width: 24,
                                        height: 24,
                                        objectFit: 'contain',
                                    }}
                                    
                                />
                            </ListItemIcon>
                            <ListItemText
                                primary={item.name}
                                sx={{
                                    '& .MuiListItemText-primary': {
                                        fontSize: '0.95rem',
                                        color: '#2d3748',
                                        fontWeight: 400,
                                    },
                                }}
                            />
                        </ListItem>
                    ))}
                </List>

                <Divider sx={{ my: 1 }} />

                <List sx={{ pt: 1, pb: 2 }}>
                    {middleItems.map((item) => (
                        <ListItem
                            onClick={() => handleScreenChange(item.name as ScreenName)}
                            key={item.name}
                            disablePadding
                            sx={{
                                px: 2,
                                py: 0.5,
                                cursor: 'pointer',
                                backgroundColor: selectedScreen === item.name ? 'rgba(100, 181, 246, 0.1)' : 'transparent',
                                '&:hover': {
                                    backgroundColor: selectedScreen === item.name ? 'rgba(100, 181, 246, 0.15)' : 'rgba(0, 0, 0, 0.04)',
                                },
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 48,
                                    justifyContent: 'center',
                                }}
                            >
                                <img
                                    src={item.icon}
                                    alt={item.name}
                                    className="sidebar-icon"
                                    style={{
                                        width: 24,
                                        height: 24,
                                        objectFit: 'contain',
                                    }}
                                />
                            </ListItemIcon>
                            <ListItemText
                                primary={item.name}
                                sx={{
                                    '& .MuiListItemText-primary': {
                                        fontSize: '0.95rem',
                                        color: '#2d3748',
                                        fontWeight: 400,
                                    },
                                }}
                            />
                        </ListItem>
                    ))}
                </List>
                <Divider sx={{ my: 1 }} />
                <List sx={{ pt: 1, pb: 2 }}>
                    {bottomItems.map((item) => (
                        <ListItem
                            onClick={() => handleScreenChange(item.name as ScreenName)}
                            key={item.name}
                            disablePadding
                            sx={{
                                px: 2,
                                py: 0.5,
                                cursor: 'pointer',
                                backgroundColor: selectedScreen === item.name ? 'rgba(100, 181, 246, 0.1)' : 'transparent',
                                '&:hover': {
                                    backgroundColor: selectedScreen === item.name ? 'rgba(100, 181, 246, 0.15)' : 'rgba(0, 0, 0, 0.04)',
                                },
                            }}
                        >
                            <ListItemIcon
                                sx={{ minWidth: 48, justifyContent: 'center' }}
                            >
                                <img src={item.icon} alt={item.name} className="sidebar-icon" style={{ width: 24, height: 24, objectFit: 'contain' }} />
                            </ListItemIcon>
                            <ListItemText primary={item.name} sx={{ '& .MuiListItemText-primary': { fontSize: '0.95rem', color: '#2d3748', fontWeight: 400 } }} />
                        </ListItem>
                    ))}
                </List>
            </Drawer>

            {/* Main Content Area */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    overflow: 'auto',
                    backgroundColor: '#f7fafc',
                    minHeight: '100vh',
                }}
            >
                {renderScreen()}
            </Box>
        </Box>
    );
}
