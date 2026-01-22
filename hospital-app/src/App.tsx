import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginScreen from './Screens/LoginScreen'
import SignUpScreen from './Screens/SignUpScreen'
import MainDashBoardScreen from './Screens/MainDashBoardScreen.tsx'
import HomeScreen from './Screens/InnerScreens/HomeScreenComponents/HomeScreen.tsx'
import NursesScreen from './Screens/InnerScreens/NursesScreen.tsx'
import PatientsScreen from './Screens/InnerScreens/PatientsScreen.tsx'
import DepartmentsScreen from './Screens/InnerScreens/DepartmentsScreen.tsx'
import CalendarScreen from './Screens/InnerScreens/CalendarScreen.tsx'
import SecurityScreen from './Screens/InnerScreens/SecurityScreen.tsx'
import SettingsScreen from './Screens/InnerScreens/SettingsScreen.tsx'
import HelpScreen from './Screens/InnerScreens/HelpScreen.tsx'
import LogoutScreen from './Screens/InnerScreens/LogoutScreen.tsx'
import DoctorsScreens from './Screens/InnerScreens/DoctorsScreen.tsx'
import ContactsScreen from './Screens/InnerScreens/ContactsScreen.tsx'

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
