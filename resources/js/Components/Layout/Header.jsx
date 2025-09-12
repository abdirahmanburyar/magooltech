import React, { useState, useEffect } from 'react'
import { Link } from '@inertiajs/react'
import { Menu, X, Phone, Mail, ArrowRight } from 'lucide-react'

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navigation = [
        { name: 'Home', href: '/', current: false },
        { name: 'About', href: '/about', current: false },
        { name: 'Services', href: '/services', current: false },
        { name: 'Portfolio', href: '/portfolio', current: false },
        { name: 'Gallery', href: '/gallery', current: false },
        { name: 'Blog', href: '/blog', current: false },
        { name: 'Contact', href: '/contact', current: false },
    ]

    return (
        <>
            {/* Top Bar */}
            <div className="bg-gray-900 text-white py-2">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center space-x-6">
                            <div className="flex items-center space-x-2">
                                <Phone className="w-4 h-4" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4" />
                                <span>info@magooltech.com</span>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center space-x-4">
                            <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <header className={`sticky top-0 z-50 transition-all duration-300 ${
                isScrolled 
                    ? 'bg-white/95 backdrop-blur-md shadow-lg' 
                    : 'bg-white shadow-sm'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link href="/" className="flex items-center space-x-4 group">
                                <div className="relative">
                                    <img
                                        src="/assets/images/logo.png"
                                        alt="Magool Tech Solutions"
                                        className="h-12 w-12 rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-300"
                                    />
                                    <div className="absolute inset-0 rounded-xl bg-green-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                                </div>
                                <div>
                                    <span className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                                        Magool Tech
                                    </span>
                                    <div className="text-sm text-gray-600 font-medium">
                                        Solutions
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex space-x-1">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="relative px-4 py-2 text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 group"
                                >
                                    {item.name}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
                                </Link>
                            ))}
                        </nav>

                        {/* CTA Buttons */}
                        <div className="hidden lg:flex items-center space-x-4">
                            <Link
                                href="/contact"
                                className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200"
                            >
                                Contact Us
                            </Link>
                            <Link
                                href="/contact"
                                className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-full font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
                            >
                                <span>Get Started</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <div className="lg:hidden">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-gray-700 hover:text-green-600 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                            >
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
                        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                        <div className="px-2 pt-2 pb-4 space-y-1 bg-white border-t border-gray-200">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-gray-700 hover:text-green-600 hover:bg-gray-50 block px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="pt-4 space-y-2">
                                <Link
                                    href="/contact"
                                    className="text-gray-700 hover:text-green-600 block px-4 py-3 text-base font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Contact Us
                                </Link>
                                <Link
                                    href="/contact"
                                    className="bg-gradient-to-r from-green-600 to-green-700 text-white block px-4 py-3 rounded-lg text-base font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300 flex items-center justify-center space-x-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <span>Get Started</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}
