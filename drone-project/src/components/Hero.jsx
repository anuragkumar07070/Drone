import React from "react";
import { ArrowRight, Play, Zap } from "lucide-react";
import heroImage from "../images/landingImage.jpg";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative min-h-screen w-full bg-black flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImage}
                    alt="Drone Hero"
                    className="w-full h-full object-cover object-center"
                />
                {/* Enhanced Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70"></div>
            </div>

            {/* Animated Background Elements */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFB600] rounded-full blur-[150px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-20 w-full">
                <div className="max-w-4xl">
                    
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 bg-[#FFB600]/10 border border-[#FFB600]/30 rounded-full backdrop-blur-md animate-fadeIn">
                        <Zap size={18} className="text-[#FFB600]" />
                        <span className="text-[#FFB600] text-sm font-bold tracking-wide">
                            #1 Drone Technology Provider
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6 animate-slideUp">
                        Explore the Skies with{" "}
                        <span className="relative inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB600] via-[#FFA500] to-[#FFB600]">
                                Drone Excellence
                            </span>
                            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#FFB600] to-[#FFA500] rounded-full"></div>
                        </span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-lg md:text-xl text-gray-300 max-w-3xl mb-10 leading-relaxed animate-slideUp" style={{ animationDelay: '0.2s' }}>
                        Professional aerial solutions for photography, surveying, inspections, and beyond.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 animate-slideUp" style={{ animationDelay: '0.4s' }}>
                        <button className="group px-8 py-4 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black font-bold rounded-xl hover:shadow-2xl hover:shadow-[#FFB600]/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                            Get Started
                            <ArrowRight
                                size={20}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </button>
                        <button className="group px-8 py-4 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 font-bold rounded-xl hover:bg-white/20 hover:border-[#FFB600]/50 transition-all duration-300 flex items-center justify-center gap-2">
                            <Play size={20} className="group-hover:scale-110 transition-transform" />
                            Watch Demo
                        </button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
                <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
                    <div className="w-1.5 h-3 bg-[#FFB600] rounded-full animate-pulse"></div>
                </div>
                <p className="text-white/60 text-xs text-center mt-2 font-medium">Scroll</p>
            </div>

            {/* Animations */}
            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }
                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 1s ease-out;
                }
                .animate-slideUp {
                    animation: slideUp 0.8s ease-out backwards;
                }
            `}</style>
        </section>
    );
};

export default Hero;