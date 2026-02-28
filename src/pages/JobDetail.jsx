import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { publicApi } from '../utils/api';
import { ArrowLeft, MapPin, Briefcase, Clock } from 'lucide-react';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', resume_link: '', cover_note: '' });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    publicApi.get(`/jobs/${id}`)
      .then(res => { setJob(res.data.job); setLoading(false); })
      .catch(() => { setLoading(false); setMessage({ type: 'error', text: 'Job not found' }); });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await publicApi.post('/applications', { ...formData, job_id: id });
      setMessage({ type: 'success', text: 'Application submitted successfully!' });
      setFormData({ name: '', email: '', resume_link: '', cover_note: '' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to submit application.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!job) return <div className="min-h-screen flex items-center justify-center text-red-500">Job not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-brand-600 mb-6 transition">
          <ArrowLeft size={20} className="mr-2" /> Back to Jobs
        </button>

        {/* Header Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-20 h-20 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center text-3xl font-bold flex-shrink-0">
              {job.company.charAt(0)}
            </div>
            <div className="flex-grow">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
              <div className="flex flex-wrap gap-4 text-gray-500 text-sm">
                <span className="flex items-center gap-1"><Briefcase size={16}/> {job.company}</span>
                <span className="flex items-center gap-1"><MapPin size={16}/> {job.location}</span>
                <span className="flex items-center gap-1"><Clock size={16}/> Full Time</span>
                <span className="bg-brand-50 text-brand-700 px-3 py-0.5 rounded-full font-medium">{job.category}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: Description */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Job Description</h3>
              <div className="prose prose-indigo max-w-none text-gray-600">
                <p className="whitespace-pre-line">{job.description}</p>
              </div>
            </div>
          </div>

          {/* Right: Apply Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Apply Now</h3>
              
              {message && (
                <div className={`mb-4 p-3 rounded text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input required type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none transition" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input required type="email" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none transition" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Resume Link (URL)</label>
                  <input required type="url" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none transition" value={formData.resume_link} onChange={e => setFormData({...formData, resume_link: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cover Note</label>
                  <textarea required rows="4" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none transition" value={formData.cover_note} onChange={e => setFormData({...formData, cover_note: e.target.value})}></textarea>
                </div>
                
                <button disabled={submitting} className="w-full bg-brand-600 text-white font-bold py-3.5 rounded-lg hover:bg-brand-700 transition shadow-lg shadow-brand-500/30 disabled:opacity-50">
                  {submitting ? 'Sending...' : 'Submit Application'}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetail;