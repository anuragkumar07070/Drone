import React from "react";
import { Camera, Shield, Wind, Radar, Search ,Flame } from "lucide-react";

const Services = () => {
    const services = [
        {
            icon: <Camera size={48} strokeWidth={1.5} />,
            title: "Drone Services Quote",
            desc: "Get customized drone service quotes for your specific project needs. Professional consultation and competitive pricing for all drone operations."
        },
        {
            icon: <Shield size={48} strokeWidth={1.5} />,
            title: "Surveillance as a Service",
            desc: "Comprehensive aerial surveillance solutions for security, monitoring, and real-time threat detection across multiple locations."
        },
        {
            icon: <Wind size={48} strokeWidth={1.5} />,
            title: "Pipeline Services",
            desc: "Advanced drone-based pipeline inspection, monitoring, and maintenance for oil, gas, and water infrastructure networks."
        },
        {
            icon: <Radar size={48} strokeWidth={1.5} />,
            title: "Drone LiDAR Inspections",
            desc: "High-precision LiDAR scanning for 3D mapping, terrain analysis, and detailed infrastructure inspection with centimeter accuracy."
        },
        {
            icon: <Search size={48} strokeWidth={1.5} />,
            title: "Drone Inspection Services",
            desc: "Comprehensive inspection services for buildings, towers, solar panels, wind turbines, and industrial assets with detailed reporting."
        },
        {
            icon: <Flame size={48} strokeWidth={1.5} />,
            title: "Wildfire Services",
            desc: "Real-time wildfire detection, monitoring, and assessment. Thermal imaging and aerial surveillance for fire prevention and emergency response."
        }
    ];

    return (
        <section id="services" className="relative w-full h-screen flex items-center bg-gradient-to-br from-black via-gray-900 to-black text-white pt-20">
            <div className="max-w-7xl mx-auto px-6 md:px-8 w-full">
                
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                        Our <span className="text-[#FFB600]">Services</span>
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto">
                        Professional drone solutions delivering precision, efficiency, and innovation
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 hover:border-[#FFB600] transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#FFB600]/20"
                        >
                            {/* Icon Container */}
                            <div className="flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-[#FFB600] to-[#FFA500] rounded-xl group-hover:rotate-6 transition-transform duration-500 shadow-lg">
                                <div className="text-black scale-75">
                                    {service.icon}
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#FFB600] transition-colors duration-300">
                                {service.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {service.desc}
                            </p>

                            {/* Hover Effect Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#FFB600]/0 to-[#FFB600]/0 group-hover:from-[#FFB600]/5 group-hover:to-transparent rounded-2xl transition-all duration-500 pointer-events-none"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;