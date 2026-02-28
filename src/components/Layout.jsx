import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="bg-brand-900 text-white py-6 text-center mt-12">
        <p>&copy; {new Date().getFullYear()} QuickHire. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
