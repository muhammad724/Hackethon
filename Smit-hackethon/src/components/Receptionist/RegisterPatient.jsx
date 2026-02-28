import React, { useState } from 'react';
import api from '../Services/api';

const RegisterPatient = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    age: '',
    gender: 'male',
    contact: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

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
      await api.post('/patients', {
        ...form,
        age: Number(form.age) || undefined,
      });
      setMessage('Patient registered successfully.');
      setForm({
        name: '',
        email: '',
        age: '',
        gender: 'male',
        contact: '',
      });
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to register patient'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6 max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Register Patient</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Contact</label>
            <input
              name="contact"
              value={form.contact}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-blue-300"
        >
          {loading ? 'Saving...' : 'Save'}
        </button>
      </form>

      {message && <div className="mt-3 text-green-600 text-sm">{message}</div>}
      {error && <div className="mt-3 text-red-600 text-sm">{error}</div>}
    </div>
  );
};

export default RegisterPatient;

