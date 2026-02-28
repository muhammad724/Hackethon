import React, { useEffect, useState } from 'react';
import api from '../Services/api';

const DoctorDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await api.get('/analytics/doctor/dashboard');
        setData(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load doctor dashboard data'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  const summary = data?.summary || {};

  return (
    <div className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Doctor Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-sm text-gray-500 mb-1">Today&apos;s Appointments</h2>
          <p className="text-2xl font-semibold">{summary.todayAppointments}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-sm text-gray-500 mb-1">Total Patients</h2>
          <p className="text-2xl font-semibold">{summary.totalPatients}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-sm text-gray-500 mb-1">Completion Rate</h2>
          <p className="text-2xl font-semibold">
            {summary.completionRate || 0}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="font-semibold mb-2">Today&apos;s Schedule</h2>
          <ul className="space-y-2 text-sm">
            {data.todaySchedule?.length ? (
              data.todaySchedule.map((apt) => (
                <li
                  key={apt._id}
                  className="flex justify-between border-b last:border-b-0 pb-1"
                >
                  <span>{apt.patient?.name}</span>
                  <span className="text-gray-500">
                    {new Date(apt.date).toLocaleTimeString()}
                  </span>
                </li>
              ))
            ) : (
              <li className="text-gray-500">No appointments for today.</li>
            )}
          </ul>
        </div>

        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="font-semibold mb-2">Upcoming Appointments</h2>
          <ul className="space-y-2 text-sm">
            {data.upcomingAppointments?.length ? (
              data.upcomingAppointments.map((apt) => (
                <li
                  key={apt._id}
                  className="flex justify-between border-b last:border-b-0 pb-1"
                >
                  <span>{apt.patient?.name}</span>
                  <span className="text-gray-500">
                    {new Date(apt.date).toLocaleString()}
                  </span>
                </li>
              ))
            ) : (
              <li className="text-gray-500">
                No upcoming appointments found.
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;

