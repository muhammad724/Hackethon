import React, { useEffect, useState } from 'react';
import api from '../Services/api';

const DoctorAppointments = () => {
  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async (selectedDate) => {
    try {
      setLoading(true);
      setError('');
      const res = await api.get(`/doctor/appointments/${selectedDate}`);
      setAppointments(res.data.appointments || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to load appointments'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments(date);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchAppointments(date);
  };

  return (
    <div className="flex-1 p-6">
      <h1 className="text-2xl font-bold mb-4">Doctor Appointments</h1>

      <form
        onSubmit={handleSubmit}
        className="mb-4 flex items-center space-x-2"
      >
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Load'}
        </button>
      </form>

      {error && <div className="text-red-600 mb-3">{error}</div>}

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Patient</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Phone</th>
              <th className="px-4 py-2 text-left">Time</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="px-4 py-4 text-center text-gray-500"
                >
                  No appointments for this date.
                </td>
              </tr>
            ) : (
              appointments.map((apt) => (
                <tr key={apt._id} className="border-t">
                  <td className="px-4 py-2">
                    {apt.patient?.name || 'N/A'}
                  </td>
                  <td className="px-4 py-2">
                    {apt.patient?.email || 'N/A'}
                  </td>
                  <td className="px-4 py-2">
                    {apt.patient?.phone || 'N/A'}
                  </td>
                  <td className="px-4 py-2">
                    {new Date(apt.date).toLocaleTimeString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DoctorAppointments;

