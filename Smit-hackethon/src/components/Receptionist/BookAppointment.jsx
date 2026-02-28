import React, { useEffect, useState } from 'react';
import api from '../Services/api';

const BookAppointment = () => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    patient: '',
    doctor: '',
    date: '',
    time: '',
    symptoms: '',
    type: 'consultation',
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [patientsRes, usersRes] = await Promise.all([
          api.get('/patients'),
          api.get('/admin/users'),
        ]);

        setPatients(patientsRes.data?.patients || []);
        const allUsers = usersRes.data?.users || [];
        setDoctors(allUsers.filter((u) => u.role === 'doctor'));
      } catch {
        // Non-blocking for now
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const payload = {
        patient: form.patient,
        doctor: form.doctor,
        date: form.date,
        timeSlot: {
          start: form.time,
        },
        symptoms: form.symptoms
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        type: form.type,
      };

      await api.post('/appointments', payload);
      setMessage('Appointment booked successfully.');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to book appointment'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6 max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Book Appointment</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Patient</label>
          <select
            name="patient"
            value={form.patient}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">Select patient</option>
            {patients.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Doctor</label>
          <select
            name="doctor"
            value={form.doctor}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">Select doctor</option>
            {doctors.map((d) => (
              <option key={d._id} value={d._id}>
                {d.name} ({d.specialization || 'General'})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Time</label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Symptoms (comma separated)
          </label>
          <input
            name="symptoms"
            value={form.symptoms}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-blue-300"
        >
          {loading ? 'Booking...' : 'Book'}
        </button>
      </form>

      {message && <div className="mt-3 text-green-600 text-sm">{message}</div>}
      {error && <div className="mt-3 text-red-600 text-sm">{error}</div>}
    </div>
  );
};

export default BookAppointment;

