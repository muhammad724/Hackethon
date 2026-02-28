import React, { useEffect, useState } from 'react';
import api from '../Services/api';

const PatientAppointments = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await api.get('/appointments/my-appointments');
        setAppointments(res.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Failed to load your appointments'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="p-6">Loading appointments...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="flex-1 p-6">
      <h1 className="text-2xl font-bold mb-4">My Appointments</h1>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Doctor</th>
              <th className="px-4 py-2 text-left">Specialization</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="px-4 py-4 text-center text-gray-500"
                >
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map((apt) => (
                <tr key={apt._id} className="border-t">
                  <td className="px-4 py-2">{apt.doctor?.name}</td>
                  <td className="px-4 py-2">
                    {apt.doctor?.specialization || 'General'}
                  </td>
                  <td className="px-4 py-2">
                    {new Date(apt.date).toLocaleString()}
                  </td>
                  <td className="px-4 py-2 capitalize">{apt.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientAppointments;

