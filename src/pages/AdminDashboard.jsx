import { useState, useEffect } from 'react';
import { adminApi } from '../utils/api';
import { Trash2, Plus, Briefcase } from 'lucide-react';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [secretKey, setSecretKey] = useState('');
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', company: '', location: '', category: 'Engineering', description: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    adminApi.defaults.headers.common['x-admin-key'] = secretKey;
    adminApi.get('/jobs')
      .then(() => {
        setIsAuthenticated(true);
        fetchJobs();
      })
      .catch(() => setMsg({ type: 'error', text: 'Invalid Admin Key' }));
  };

  const fetchJobs = async () => {
    try {
      const res = await adminApi.get('/jobs');
      setJobs(res.data.jobs || []);
    } catch (error) {
      console.error(error);
      setJobs([]);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await adminApi.post('/jobs', formData);
      setMsg({ type: 'success', text: 'Job created successfully!' });
      setShowForm(false);
      setFormData({ title: '', company: '', location: '', category: 'Engineering', description: '' });
      fetchJobs();
    } catch (err) { setMsg({ type: 'error', text: 'Failed to create job' }); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job?")) return;
    try {
      await adminApi.delete(`/jobs/${id}`);
      setMsg({ type: 'success', text: 'Job deleted!' });
      fetchJobs();
    } catch (err) { setMsg({ type: 'error', text: 'Failed to delete' }); }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
          <div className="text-center mb-6">
            <div className="bg-brand-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 text-brand-600">
              <Briefcase size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Access</h2>
            <p className="text-gray-500 text-sm mt-2">Enter your secret key to manage jobs.</p>
          </div>
          {msg && <p className="text-red-500 text-sm mb-4 text-center bg-red-50 p-2 rounded">{msg.text}</p>}
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter Admin Secret Key"
              className="w-full text-[#007bff] p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-brand-500 outline-none"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
            />
            <button className="w-full bg-[#007bff] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#0056b3] transition shadow-lg shadow-[#007bff]/30">
              Login to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-brand-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-brand-700 transition shadow-lg shadow-brand-500/30"
          >
            <Plus size={20} /> {showForm ? 'Cancel' : 'Add New Job'}
          </button>
        </div>

        {msg && (
          <div className={`mb-6 p-4 rounded-lg flex items-center ${msg.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {msg.text}
          </div>
        )}

        {showForm && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8 animate-fade-in-down">
            <h3 className="text-xl font-bold mb-6 text-gray-900">Post a New Job</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <input required placeholder="Job Title" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required placeholder="Company Name" className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} />
                <input required placeholder="Location" className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
              </div>
              <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Support">Support</option>
              </select>
              <textarea required placeholder="Job Description" rows="5" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}></textarea>
              <button disabled={loading} className="bg-brand-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-brand-700 transition disabled:opacity-50">
                {loading ? 'Posting...' : 'Post Job'}
              </button>
            </form>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Job Title</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {jobs.map(job => (
                <tr key={job._id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{job.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{job.company}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{job.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button onClick={() => handleDelete(job._id)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {jobs.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-500">No jobs posted yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;