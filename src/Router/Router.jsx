import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from '../Pages/LandingPage';
import Login_Register from '../Pages/Login_Register';
import Services from '../Pages/Services';
import Doctors from '../Pages/Doctors';
import Testimonials from '../Pages/Testimonials'
import Contact from '../Pages/contact';
import BookAppointment from '../Pages/BookAppointment'
import DoctorProfile from '../Pages/DoctorProfile';
import DeviceDetailes from '../Pages/DeviceDetailes';
import ServiceDetailes from '../Pages/ServiceDetailes';
import Specialties from '../Pages/Specialties';
import Devices from '../Pages/Devices';
import Home from '../Pages/Home';
import News from '../Pages/News';
import Instructions from '../Pages/Instructions';
import Offers from '../Pages/Offers';
import SkinCare from '../Pages/SkinCare';
import ChoosingSkincareRoutine from '../Pages/ChoosingSkincareRoutine';
import SkinTypeIdentifiction from '../Pages/SkinTypeIdentification';
import PatientAppointments from '../Pages/PatientAppointments';
import Settings from '../Pages/Settings';
import Notifications from '../Pages/Notifications';

const Router = () => {
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/Login_Register" element={<Login_Register />} />
            <Route path="/Services" element={<Services />} />
            <Route path="/Doctors" element={<Doctors />} />
            <Route path="/Testimonials" element={<Testimonials />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/BookAppointment" element={<BookAppointment />} />
            <Route path="/Doctor/:id" element={<DoctorProfile />} />
            <Route path="/Device/:id" element={<DeviceDetailes />} />
            <Route path="/Service/:id" element={<ServiceDetailes />} />
            <Route path="/Specialties" element={<Specialties/>} />
            <Route path="/Devices" element={<Devices/>} />
            <Route path="/Home" element={<Home/>} />
            <Route path="/News" element={<News/>} />
            <Route path="/Instructions" element={<Instructions/>} />
            <Route path="/Offers" element={<Offers/>} />
            <Route path="/SkinCare" element={<SkinCare/>} />
            <Route path="//SkinCare/SkinTypeIdentification" element={<SkinTypeIdentifiction/>} />
            <Route path="/SkinCare/ChoosingSkincareRoutine" element={<ChoosingSkincareRoutine/>} />
            <Route path="/PatientAppointments" element={<PatientAppointments/>} />
            <Route path="/Settings" element={<Settings/>} />
            <Route path="/Notification" element={<Notifications/>} />
        </Routes>
        </BrowserRouter>
    );
};

export default Router;