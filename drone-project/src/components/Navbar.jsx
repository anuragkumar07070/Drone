import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../images/logo.webp";

const Navbar = ({ setShowContactModal }) => {
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { name: "Home", id: "home" },
        { name: "About", id: "about" },
        { name: "Services", id: "services" },
        { name: "Industries", id: "industries" },
        { name: "Equipment", id: "equipment" },
        { name: "Academy", id: "academy" }
    ];

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
                
                {/* Logo */}
                <div className="flex items-center">
                    <img src={logo} alt="Logo" className="h-12 w-auto" />
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-8">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => scrollToSection(item.id)}
                            className="text-gray-300 hover:text-[#FFB600] transition-colors font-medium cursor-pointer"
                        >
                            {item.name}
                        </button>
                    ))}
                    
                    {/* Contact Button */}
                    <button
                        onClick={() => setShowContactModal(true)}
                        className="px-6 py-2 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black font-bold rounded-lg hover:shadow-lg hover:shadow-[#FFB600]/50 transform hover:scale-105 transition-all duration-300"
                    >
                        Contact
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden p-2 text-white hover:text-[#FFB600] transition-colors"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
                    <div className="px-6 py-4 space-y-3">
                        {menuItems.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => scrollToSection(item.id)}
                                className="block w-full text-left px-4 py-3 text-gray-300 hover:text-[#FFB600] hover:bg-white/5 rounded-lg transition-all font-medium"
                            >
                                {item.name}
                            </button>
                        ))}
                        
                        {/* Mobile Contact Button */}
                        <button
                            onClick={() => {
                                setShowContactModal(true);
                                setIsOpen(false);
                            }}
                            className="w-full px-6 py-3 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black font-bold rounded-lg hover:shadow-lg hover:shadow-[#FFB600]/50 transition-all duration-300"
                        >
                            Contact
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;