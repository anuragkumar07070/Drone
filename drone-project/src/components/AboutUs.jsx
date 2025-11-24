import React from "react";
import aboutImage from "../images/aboutus.jpg";


const AboutUs = () => {
    const stats = [
        { number: "500+", label: "Projects Completed" },
        { number: "50+", label: "Expert Pilots" },
        { number: "6+", label: "Years Experience" },
    ];

    return (
        <section id="about" className="relative w-full h-screen flex items-center bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white pt-20">
            <div className="max-w-7xl mx-auto px-6 md:px-8 w-full">
                
                {/* Main Content Grid */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-8">
                    
                    {/* Left Side Image */}
                    <div className="relative h-[350px] md:h-[400px] group">
                        <img
                            src={aboutImage}
                            alt="About Us"
                            className="w-full h-full object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#FFB600] opacity-20 rounded-2xl blur-3xl"></div>
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-500 opacity-20 rounded-2xl blur-3xl"></div>
                    </div>

                    {/* Right Side Text */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                            About <span className="text-[#FFB600]">Volatus</span>
                        </h2>

                        <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
                            Volatus is a leading drone technology company delivering
                            industry-level UAV solutions for mapping, surveying,
                            cinematography, surveillance, and training.
                        </p>

                        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                            Backed by innovation, reliability, and proven performance,
                            we empower industries to explore, analyze, and achieve more
                            with next-generation aerial intelligence.
                        </p>

                        <button className="bg-[#FFB600] text-black px-6 py-3 rounded-lg font-bold hover:bg-[#FFA500] transform hover:scale-105 transition-all duration-300 shadow-xl">
                            Learn More →
                        </button>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl text-center border border-gray-700 hover:border-[#FFB600] transition-all duration-300 hover:scale-105"
                        >
                            <h3 className="text-4xl font-extrabold text-[#FFB600] mb-2">
                                {stat.number}
                            </h3>
                            <p className="text-gray-400 text-base">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutUs;