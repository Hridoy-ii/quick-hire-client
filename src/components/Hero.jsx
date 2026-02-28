import {
    Search, MapPin, ArrowRight, Briefcase,
    Palette, TrendingUp, Megaphone, Wallet,
    Monitor, Cog, Users, ArrowRightCircle
} from 'lucide-react';

const Hero = ({ searchTerm, locationTerm, setSearchTerm, setLocationTerm }) => {

    return (
        <>
            <section className="relative bg-gradient-to-br from-brand-50 to-white pt-16 pb-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex items-center gap-12">
                        {/* Left Content */}
                        <div className="flex-1 text-left max-w-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                                Discover more than <br />
                                <span className="text-brand-600 relative inline-block">
                                    5000+ Jobs
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-200 -z-10" viewBox="0 0 200 9" fill="currentColor"><path d="M2.00025 6.99997C2.00025 6.99997 23.5002 0.499969 63.5002 2.49997C103.5 4.49997 135.5 8.49997 198 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                                </span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8">
                                Great platform for the job seeker that searching for new career heights and passionate about startups.
                            </p>


                        </div>

                        {/* Right Side - Image */}
                        <div className="hidden lg:flex flex-1 justify-end items-center">
                            <img src="/Banner/Pic.png" alt="Job seeker" className="w-full max-w-md object-contain" />
                        </div>
                    </div>

                    {/* Search Box - Bottom Center Elevated */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full flex justify-center z-50 pb-8">
                        <div className="bg-white p-2 rounded-xl shadow-2xl border border-gray-100 flex flex-row gap-2 max-w-4xl w-full mx-4 hover:shadow-3xl transition-shadow duration-300">
                            <div className="flex-1 flex items-center px-4 py-3 bg-gray-50 rounded-lg">
                                <Search className="text-gray-400 mr-3" size={20} />
                                <input
                                    type="text"
                                    placeholder="Job title or keyword"
                                    className="bg-transparent w-full outline-none text-gray-700 placeholder-gray-400"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex-1 flex items-center px-4 py-3 bg-gray-50 rounded-lg border-gray-200 gap-2">
                                <MapPin className="text-gray-400 mr-3" size={20} />
                                <input
                                    type="text"
                                    placeholder="Florence, Italy"
                                    className="bg-transparent w-full outline-none text-gray-700 placeholder-gray-400"
                                    value={locationTerm}
                                    onChange={(e) => setLocationTerm(e.target.value)}
                                />
                            </div>
                            <button className="bg-[#007bff] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#4640DE] transition shadow-lg shadow-2xl whitespace-nowrap">
                                Search my job
                            </button>
                        </div>
                    </div>
                    <div className="mt-12 text-sm text-gray-500">
                        Popular : <span className="font-medium text-gray-700">UI Designer, UX Researcher, Android, Admin</span>
                    </div>
                </div>

                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            </section>
        </>
    )
}
export default Hero;
