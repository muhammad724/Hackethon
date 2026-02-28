import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const adminLinks = [
    { to: '/admin/dashboard', text: 'Dashboard' },
    { to: '/admin/doctors', text: 'Doctors' },
    { to: '/admin/receptionists', text: 'Receptionists' },
    { to: '/admin/subscriptions', text: 'Subscriptions' },
    { to: '/admin/analytics', text: 'Analytics' },
  ];

  const doctorLinks = [
    { to: '/doctor/dashboard', text: 'Dashboard' },
    { to: '/doctor/appointments', text: 'Appointments' },
    { to: '/doctor/patients', text: 'Patients' },
    { to: '/doctor/ai-symptom-checker', text: 'AI Symptom Checker' },
    { to: '/doctor/analytics', text: 'My Analytics' },
  ];

  const receptionistLinks = [
    { to: '/receptionist/dashboard', text: 'Dashboard' },
    { to: '/receptionist/register-patient', text: 'Register Patient' },
    { to: '/receptionist/book-appointment', text: 'Book Appointment' },
    { to: '/receptionist/schedule', text: 'Daily Schedule' },
  ];

  const patientLinks = [
    { to: '/patient/dashboard', text: 'Dashboard' },
    { to: '/patient/appointments', text: 'My Appointments' },
    { to: '/patient/prescriptions', text: 'My Prescriptions' },
    { to: '/patient/profile', text: 'Profile' },
  ];

  const getLinks = () => {
    switch (user?.role) {
      case 'admin':
        return adminLinks;
      case 'doctor':
        return doctorLinks;
      case 'receptionist':
        return receptionistLinks;
      case 'patient':
        return patientLinks;
      default:
        return [];
    }
  };

  const links = getLinks();

  return (
    <div className="w-64 bg-blue-800 text-white flex flex-col">
      <div className="p-4 text-center border-b border-blue-700">
        <h1 className="text-xl font-bold">AI Clinic Mgmt</h1>
        <p className="text-sm text-blue-300 mt-1">Welcome, {user?.name}</p>
        <p className="text-xs text-blue-400 capitalize">{user?.role}</p>
      </div>

      <nav className="flex-1 p-4">
        {links.map((link, index) => (
          <NavLink
            key={index}
            to={link.to}
            className={({ isActive }) =>
              `block p-3 mb-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-900 text-white'
                  : 'text-blue-100 hover:bg-blue-700'
              }`
            }
          >
            {link.text}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-blue-700">
        <button
          onClick={logout}
          className="flex items-center justify-center p-3 w-full text-blue-100 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;