import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-brand-600 text-white p-1.5 rounded-lg group-hover:bg-brand-700 transition">
              <Briefcase size={24} />
            </div>
            <div className='flex items-center'>
              <span><img src="/public/Frame 3.png" alt="Logo" className="h-8 w-auto" /></span>
              <span className="text-2xl font-bold text-gray-900 tracking-tight">QuickHire</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-brand-600 font-medium transition">Find Jobs</Link>
            <Link to="/" className="text-gray-600 hover:text-brand-600 font-medium transition">Browse Companies</Link>
            <div className="flex items-center space-x-4 ml-4">
              <Link to="/admin" className="text-[#007bff] font-semibold hover:text-[#0056b3]">Login</Link>
              <Link to="/admin" className="bg-[#007bff] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#0056b3] transition shadow-lg shadow-[#007bff]/30">Sign Up</Link>
            </div>
          </div>
          <div className="md:hidden">
            <Link to="/admin" className="text-brand-600 font-semibold">Admin</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;