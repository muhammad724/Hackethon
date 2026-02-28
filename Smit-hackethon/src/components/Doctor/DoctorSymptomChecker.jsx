import React, { useState } from 'react';
import api from '../Services/api';

const DoctorSymptomChecker = () => {
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [history, setHistory] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');

    try {
      const payload = {
        symptoms: symptoms
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        age: Number(age) || undefined,
        gender,
        medicalHistory: history,
      };

      const res = await api.post('/ai/symptom-checker', payload);
      setResult(res.data.analysis || 'No analysis returned.');
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Failed to run AI symptom checker. Ensure you have Pro subscription.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">AI Symptom Checker</h1>
      <p className="text-gray-600 mb-4 text-sm">
        Enter patient details and symptoms. This will call the backend AI
        endpoint and log a diagnosis record.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">
            Symptoms (comma separated)
          </label>
          <input
            type="text"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="w-full border rounded px-3 py-2"
            placeholder="fever, cough, headache"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Age</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Medical History (optional)
          </label>
          <textarea
            value={history}
            onChange={(e) => setHistory(e.target.value)}
            className="w-full border rounded px-3 py-2"
            rows="3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-blue-300"
        >
          {loading ? 'Analyzing...' : 'Run AI Analysis'}
        </button>
      </form>

      {error && <div className="text-red-600 mb-3 text-sm">{error}</div>}

      {result && (
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="font-semibold mb-2">AI Analysis</h2>
          <pre className="whitespace-pre-wrap text-sm text-gray-800">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
};

export default DoctorSymptomChecker;

