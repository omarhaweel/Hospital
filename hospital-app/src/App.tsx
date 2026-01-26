import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginScreen from './Screens/LoginScreenComponents/LoginScreen'
import SignUpScreen from './Screens/SignUpScreenComponents/SignUpScreen'
import MainDashBoardScreen from './Screens/InnerScreens/MainDashBoardScreen.tsx'
import HomeScreen from './Screens/InnerScreens/HomeScreenComponents/HomeScreen.tsx'
import NursesScreen from './Screens/InnerScreens/NursesScreenComponents/NursesScreen.tsx'
import PatientsScreen from './Screens/InnerScreens/PatientsScreenComponents/PatientsScreen.tsx'
import DepartmentsScreen from './Screens/InnerScreens/DepartmentsScreenComponents/DepartmentsScreen.tsx'
import CalendarScreen from './Screens/InnerScreens/CalenderScreenComponents/CalendarScreen.tsx'
import SecurityScreen from './Screens/InnerScreens/SecurityScreenComponents/SecurityScreen.tsx'
import SettingsScreen from './Screens/InnerScreens/SecurityScreenComponents/SettingsScreen.tsx'
import HelpScreen from './Screens/InnerScreens/HelpScreenComponents/HelpScreen.tsx'
import LogoutScreen from './Screens/InnerScreens/LogoutScreenComponents/LogoutScreen.tsx'
import DoctorsScreens from './Screens/InnerScreens/DoctorScreenComponents/DoctorsScreen.tsx'
import ContactsScreen from './Screens/InnerScreens/ContactsScreenComponents/ContactsScreen.tsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/signup" element={<SignUpScreen />} />
        <Route path="/main-dashboard" element={<MainDashBoardScreen/>} />
        <Route path="/home" element={<HomeScreen/>} />
        <Route path="/doctors" element={<DoctorsScreens/>} />
        <Route path="/nurses" element={<NursesScreen/>} />
        <Route path="/patients" element={<PatientsScreen/>} />
        <Route path="/departments" element={<DepartmentsScreen/>} />
        <Route path="/calendar" element={<CalendarScreen/>} />
        <Route path="/security" element={<SecurityScreen/>} />
        <Route path="/contact" element={<ContactsScreen/>} />
        <Route path="/settings" element={<SettingsScreen/>} />
        <Route path="/help" element={<HelpScreen/>} />
        <Route path="/logout" element={<LogoutScreen/>} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
