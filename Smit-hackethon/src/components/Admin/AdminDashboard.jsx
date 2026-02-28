import React, { useEffect, useState } from 'react';
import api from '../Services/api';

const StatCard = ({ label, value }) => (
  <div className="bg-white shadow rounded-lg p-4">
    <h2 className="text-sm text-gray-500 mb-1">{label}</h2>
    <p className="text-2xl font-semibold">{value}</p>
  </div>
);

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await api.get('/analytics/admin/dashboard');
        setData(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load admin dashboard data'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="p-6">Loading dashboard...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  const summary = data?.summary || {};
  const recentAppointments = data?.recentData?.recentAppointments || [];
  const recentPatients = data?.recentData?.recentPatients || [];

  return (
    <div className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Patients" value={summary.totalPatients} />
        <StatCard label="Doctors" value={summary.totalDoctors} />
        <StatCard label="Receptionists" value={summary.totalReceptionists} />
        <StatCard label="Appointments" value={summary.totalAppointments} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="font-semibold mb-2 text-sm">
            Recent Appointments
          </h2>
          <ul className="space-y-1 text-sm">
            {recentAppointments.length === 0 ? (
              <li className="text-gray-500">No recent appointments.</li>
            ) : (
              recentAppointments.map((apt) => (
                <li key={apt._id} className="flex justify-between border-b last:border-b-0 pb-1">
                  <span>
                    {apt.patient?.name} with {apt.doctor?.name}
                  </span>
                  <span className="text-gray-500">
                    {new Date(apt.date).toLocaleDateString()}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="font-semibold mb-2 text-sm">Recent Patients</h2>
          <ul className="space-y-1 text-sm">
            {recentPatients.length === 0 ? (
              <li className="text-gray-500">No recent patients.</li>
            ) : (
              recentPatients.map((p) => (
                <li key={p._id} className="flex justify-between border-b last:border-b-0 pb-1">
                  <span>{p.name}</span>
                  <span className="text-gray-500">
                    {new Date(p.createdAt).toLocaleDateString()}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

