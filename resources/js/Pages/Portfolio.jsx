import React, { useState } from 'react'
import Layout from '../Layouts/Layout'
import { Link } from '@inertiajs/react'
import { ExternalLink, Calendar, Filter, X } from 'lucide-react'

export default function Portfolio({ portfolios }) {
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedProject, setSelectedProject] = useState(null)

    const categories = [
        { id: 'all', name: 'All Projects' },
        { id: 'odoo-erp', name: 'Odoo ERP' },
        { id: 'web-development', name: 'Web Development' },
        { id: 'mobile-app', name: 'Mobile Apps' },
        { id: 'digital-marketing', name: 'Digital Marketing' }
    ]

    const filteredPortfolios = portfolios?.filter(portfolio => 
        selectedCategory === 'all' || portfolio.category === selectedCategory
    ) || []

    const stats = [
        { number: '50+', label: 'Projects Completed' },
        { number: '25+', label: 'Happy Clients' },
        { number: '15+', label: 'Countries Served' },
        { number: '99%', label: 'Client Satisfaction' }
    ]

    return (
        <Layout>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                            Our <span className="text-green-600">Portfolio</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Explore our successful projects and see how we've helped businesses 
                            transform their operations with innovative technology solutions.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl font-bold text-green-600 mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-gray-600 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Filter Section */}
            <section className="py-8 bg-gray-50">
                <div className="container-custom">
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                                    selectedCategory === category.id
                                        ? 'bg-green-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-green-100'
                                }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPortfolios.map((portfolio) => (
                            <div 
                                key={portfolio.id} 
                                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
                                onClick={() => setSelectedProject(portfolio)}
                            >
                                <div className="aspect-w-16 aspect-h-10 bg-gray-200 overflow-hidden">
                                    <img 
                                        src={portfolio.image || '/assets/images/portfolio-placeholder.jpg'} 
                                        alt={portfolio.title}
                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                        onError={(e) => {
                                            e.target.src = '/assets/images/portfolio-placeholder.jpg'
                                        }}
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                            {portfolio.category || 'Web Development'}
                                        </span>
                                        <div className="flex items-center text-gray-500 text-sm">
                                            <Calendar className="w-4 h-4 mr-1" />
                                            {new Date(portfolio.project_date).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                        {portfolio.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4 line-clamp-3">
                                        {portfolio.description}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-500">
                                            Client: {portfolio.client_name}
                                        </span>
                                        <ExternalLink className="w-5 h-5 text-green-600 group-hover:text-green-700" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredPortfolios.length === 0 && (
                        <div className="text-center py-16">
                            <div className="text-gray-400 mb-4">
                                <Filter className="w-16 h-16 mx-auto" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                No projects found
                            </h3>
                            <p className="text-gray-600">
                                No projects match the selected category. Try selecting a different filter.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Project Modal */}
            {selectedProject && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="relative">
                            <img 
                                src={selectedProject.image || '/assets/images/portfolio-placeholder.jpg'} 
                                alt={selectedProject.title}
                                className="w-full h-64 object-cover rounded-t-2xl"
                                onError={(e) => {
                                    e.target.src = '/assets/images/portfolio-placeholder.jpg'
                                }}
                            />
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200"
                            >
                                <X className="w-6 h-6 text-gray-600" />
                            </button>
                        </div>
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-4">
                                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                    {selectedProject.category || 'Web Development'}
                                </span>
                                <div className="flex items-center text-gray-500 text-sm">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {new Date(selectedProject.project_date).toLocaleDateString()}
                                </div>
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                {selectedProject.title}
                            </h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {selectedProject.description}
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Client</h4>
                                    <p className="text-gray-600">{selectedProject.client}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Project Date</h4>
                                    <p className="text-gray-600">
                                        {new Date(selectedProject.project_date).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            {selectedProject.technologies && (
                                <div className="mb-8">
                                    <h4 className="font-semibold text-gray-900 mb-3">Technologies Used</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.technologies.map((tech, index) => (
                                            <span 
                                                key={index}
                                                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="/contact"
                                    className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors duration-200 text-center"
                                >
                                    Start Similar Project
                                </Link>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:border-gray-400 transition-colors duration-200"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* CTA Section */}
            <section className="py-20 bg-green-600">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                            Ready to Start Your Project?
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Let's create something amazing together. Get in touch to discuss your project requirements.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200"
                            >
                                Start Your Project
                            </Link>
                            <Link
                                href="/services"
                                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200"
                            >
                                View Our Services
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
