import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../utils/api';
import {
    Search, MapPin, ArrowRight, Briefcase,
    Palette, TrendingUp, Megaphone, Wallet,
    Monitor, Cog, Users, ArrowRightCircle
} from 'lucide-react';
import Hero from '../components/Hero';

const Home = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [locationTerm, setLocationTerm] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            setLoading(true);
            try {
                const params = {};
                if (searchTerm) params.search = searchTerm;
                if (locationTerm) params.location = locationTerm;

                const res = await publicApi.get('/jobs', { params });
                setJobs(res.data.jobs || []);
            } catch (error) {
                console.error("Failed to fetch jobs", error);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(fetchJobs, 500);
        return () => clearTimeout(timer);
    }, [searchTerm, locationTerm]);

    const categories = [
        { name: 'Design', count: 235, icon: <Palette size={32} className="text-brand-600" /> },
        { name: 'Sales', count: 756, icon: <TrendingUp size={32} className="text-brand-600" /> },
        { name: 'Marketing', count: 140, icon: <Megaphone size={32} className="text-brand-600" /> },
        { name: 'Finance', count: 325, icon: <Wallet size={32} className="text-brand-600" /> },
        { name: 'Technology', count: 436, icon: <Monitor size={32} className="text-brand-600" /> },
        { name: 'Engineering', count: 436, icon: <Cog size={32} className="text-brand-600" /> },
        { name: 'Business', count: 436, icon: <Briefcase size={32} className="text-brand-600" /> },
        { name: 'Human Resources', count: 436, icon: <Users size={32} className="text-brand-600" /> },
    ];

    return (
        <div className="min-h-screen bg-white">

            {/* --- HERO SECTION --- */}
            <Hero 
                searchTerm={searchTerm} 
                locationTerm={locationTerm} 
                setSearchTerm={setSearchTerm} 
                setLocationTerm={setLocationTerm}>

            </Hero>

            {/* --- CATEGORIES SECTION --- */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-10">
                        <h2 className="text-3xl font-bold text-gray-900">Explore by <span className="text-brand-600">category</span></h2>
                        <Link to="/" className="text-brand-600 font-semibold hover:text-brand-700 flex items-center gap-1">
                            Show all jobs <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {categories.map((cat) => (
                            <div key={cat.name} className="group border border-gray-100 rounded-xl p-6 hover:shadow-lg hover:border-brand-200 transition cursor-pointer bg-white">
                                <div className="mb-4 bg-brand-50 w-16 h-16 rounded-lg flex items-center justify-center">
                                    {cat.icon}
                                </div>
                                <h3 className="font-bold text-gray-900 text-lg">{cat.name}</h3>
                                <p className="text-gray-500 text-sm mt-1">{cat.count} jobs available</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- PROMO BANNER --- */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-brand-600 rounded-3xl p-8 md:p-16 relative overflow-hidden text-center md:text-left">
                        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start posting jobs today</h2>
                                <p className="text-brand-100 text-lg mb-8">Start posting jobs for only $10.</p>
                                <button className="bg-white text-brand-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-50 transition shadow-lg">
                                    Sign Up For Free
                                </button>
                            </div>
                            {/* Mock Dashboard Image Placeholder */}
                            <div className="hidden md:block bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
                                    <span className="text-white font-bold">Dashboard</span>
                                    <span className="text-brand-200 text-xs">Good morning, Maria</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/20 p-3 rounded text-white">
                                        <div className="text-xs opacity-70">Visitors</div>
                                        <div className="text-xl font-bold">21,457</div>
                                    </div>
                                    <div className="bg-white/20 p-3 rounded text-white">
                                        <div className="text-xs opacity-70">Applicants</div>
                                        <div className="text-xl font-bold">158</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Abstract Shape */}
                        <div className="absolute -right-20 -bottom-40 w-96 h-96 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
                    </div>
                </div>
            </section>

            {/* --- FEATURED JOBS --- */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-900">Featured <span className="text-brand-600">jobs</span></h2>
                        <Link to="/" className="text-brand-600 font-semibold hover:text-brand-700 flex items-center gap-1">
                            Show all jobs <ArrowRight size={16} />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="text-center py-12">Loading featured jobs...</div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {jobs.slice(0, 4).map((job) => (
                                <JobCard key={job._id} job={job} featured={true} />
                            ))}
                            {jobs.length === 0 && (
                                <div className="col-span-full text-center text-gray-500">No featured jobs yet. Check back later!</div>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* --- LATEST JOBS --- */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-900">Latest <span className="text-brand-600">jobs open</span></h2>
                        <Link to="/" className="text-brand-600 font-semibold hover:text-brand-700 flex items-center gap-1">
                            Show all jobs <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {loading ? (
                            <div className="text-center py-12">Loading latest jobs...</div>
                        ) : (
                            jobs.map((job) => (
                                <JobListItem key={job._id} job={job} />
                            ))
                        )}
                        {jobs.length === 0 && (
                            <div className="text-center text-gray-500">No latest jobs available.</div>
                        )}
                    </div>
                </div>
            </section>

            {/* --- FOOTER --- */}
            <footer className="bg-brand-900 text-white pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <Briefcase className="text-brand-500" />
                                <span className="text-2xl font-bold">QuickHire</span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Great platform for the job seeker that passionate about startups. Find your dream job easier.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-4">About</h4>
                            <ul className="space-y-2 text-gray-400 text-sm">
                                <li><a href="#" className="hover:text-white">Companies</a></li>
                                <li><a href="#" className="hover:text-white">Pricing</a></li>
                                <li><a href="#" className="hover:text-white">Terms</a></li>
                                <li><a href="#" className="hover:text-white">Advice</a></li>
                                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-4">Resources</h4>
                            <ul className="space-y-2 text-gray-400 text-sm">
                                <li><a href="#" className="hover:text-white">Help Docs</a></li>
                                <li><a href="#" className="hover:text-white">Guide</a></li>
                                <li><a href="#" className="hover:text-white">Updates</a></li>
                                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-4">Get job notifications</h4>
                            <p className="text-gray-400 text-sm mb-4">The latest job news, articles, sent to your inbox weekly.</p>
                            <div className="flex gap-2">
                                <input type="email" placeholder="Email Address" className="bg-brand-800 border-none rounded px-4 py-2 text-sm w-full focus:ring-1 focus:ring-brand-500 outline-none" />
                                <button className="bg-brand-600 px-4 py-2 rounded text-sm font-bold hover:bg-brand-500">Subscribe</button>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                        <p>2021 @ QuickHire. All rights reserved.</p>
                        <div className="flex space-x-4 mt-4 md:mt-0">
                            <div className="w-8 h-8 bg-brand-800 rounded-full flex items-center justify-center hover:bg-brand-700 cursor-pointer">f</div>
                            <div className="w-8 h-8 bg-brand-800 rounded-full flex items-center justify-center hover:bg-brand-700 cursor-pointer">in</div>
                            <div className="w-8 h-8 bg-brand-800 rounded-full flex items-center justify-center hover:bg-brand-700 cursor-pointer">tw</div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

// Sub-component: Card for Featured Section
const JobCard = ({ job, featured }) => (
    <Link to={`/jobs/${job._id}`} className="block bg-white p-6 rounded-xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 h-full flex flex-col">
        <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl font-bold text-gray-600">
                {job.company.charAt(0)}
            </div>
            {featured && <span className="border border-gray-300 text-gray-600 text-xs px-2 py-1 rounded">Full Time</span>}
        </div>
        <h3 className="font-bold text-gray-900 text-lg mb-1">{job.title}</h3>
        <p className="text-gray-500 text-sm mb-4">{job.company} • {job.location}</p>
        <p className="text-gray-600 text-sm line-clamp-2 mb-6 flex-grow">
            {job.description.substring(0, 80)}...
        </p>
        <div className="flex gap-2 mt-auto">
            <span className="bg-orange-50 text-orange-600 text-xs px-2 py-1 rounded-full font-medium">{job.category}</span>
            <span className="bg-green-50 text-green-600 text-xs px-2 py-1 rounded-full font-medium">Design</span>
        </div>
    </Link>
);

// Sub-component: List Item for Latest Section
const JobListItem = ({ job }) => (
    <Link to={`/jobs/${job._id}`} className="flex flex-col md:flex-row items-start md:items-center bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md hover:border-brand-200 transition group">
        <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-4 md:mb-0 md:mr-6 flex-shrink-0">
            {job.company.charAt(0)}
        </div>

        <div className="flex-grow mb-4 md:mb-0">
            <h3 className="font-bold text-gray-900 text-lg group-hover:text-brand-600 transition">{job.title}</h3>
            <div className="flex items-center text-gray-500 text-sm mt-1 gap-2">
                <span>{job.company}</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <span>{job.location}</span>
            </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="bg-green-50 text-green-600 text-xs px-3 py-1 rounded-full font-medium">Full-Time</span>
            <span className="bg-yellow-50 text-yellow-600 text-xs px-3 py-1 rounded-full font-medium">{job.category}</span>
            <span className="bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-full font-medium hidden md:inline-block">Design</span>
        </div>
    </Link>
);

export default Home;