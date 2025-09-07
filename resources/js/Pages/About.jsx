import React from 'react'
import Layout from '../Layouts/Layout'
import { CheckCircle, Users, Target, Award, Mail, Phone, ExternalLink, Star, Quote } from 'lucide-react'

export default function About({ team, testimonials }) {
    const stats = [
        { number: '50+', label: 'Projects Completed' },
        { number: '25+', label: 'Happy Clients' },
        { number: '5+', label: 'Years Experience' },
        { number: '24/7', label: 'Support Available' }
    ]

    const values = [
        {
            icon: Target,
            title: 'Mission',
            description: 'To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and innovation in the digital landscape.'
        },
        {
            icon: Award,
            title: 'Vision',
            description: 'To be the leading technology partner for businesses seeking digital transformation and sustainable growth in the modern marketplace.'
        },
        {
            icon: Users,
            title: 'Values',
            description: 'We believe in integrity, innovation, collaboration, and delivering exceptional value to our clients through personalized solutions.'
        }
    ]

    // Team data is now passed as props from the parent component

    return (
        <Layout>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                            About <span className="text-green-600">Magool Tech</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            We are a technology solutions company dedicated to helping businesses 
                            achieve their digital transformation goals through innovative technology 
                            and expert guidance.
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

            {/* Mission, Vision, Values */}
            <section className="py-20 bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Our Foundation
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Built on strong principles and a clear vision for the future
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-6">
                                    <value.icon className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                                Our Story
                            </h2>
                        </div>

                        <div className="prose prose-lg max-w-none">
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Founded in 2019, Magool Tech Solutions began as a small team of passionate 
                                technology professionals who believed in the power of digital transformation. 
                                What started as a vision to help local businesses embrace technology has 
                                grown into a comprehensive technology solutions provider.
                            </p>
                            
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Over the years, we have successfully implemented hundreds of projects, 
                                from small business websites to enterprise-level ERP systems. Our 
                                expertise spans across Odoo ERP implementation, digital marketing, 
                                biometric security solutions, and IT consulting.
                            </p>

                            <p className="text-gray-600 leading-relaxed">
                                Today, we continue to evolve and adapt to the ever-changing technology 
                                landscape, always staying ahead of the curve to provide our clients 
                                with the most innovative and effective solutions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            {team && team.length > 0 && (
                <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-green-50">
                    <div className="container-custom">
                        <div className="text-center mb-20">
                            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                                <Users className="w-4 h-4" />
                                Our Team
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                                Meet Our <span className="text-green-600">Expert Team</span>
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                                The brilliant minds behind our success, dedicated to delivering exceptional results and innovative solutions for our clients
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {team.map((member, index) => (
                                <a
                                    key={member.id}
                                    href={`/team/${member.slug}`}
                                    className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-green-200 block"
                                    style={{
                                        animationDelay: `${index * 100}ms`
                                    }}
                                >
                                    {/* Image Container with Gradient Overlay */}
                                    <div className="relative aspect-square overflow-hidden">
                                                <img
                                                    src={member.avatar.startsWith('http') ? member.avatar : `/storage/${member.avatar}`}
                                                    alt={member.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    onError={(e) => {
                                                        e.target.style.display = 'none'
                                                        e.target.nextSibling.style.display = 'flex'
                                                    }}
                                                />
                                        {/* Fallback for missing images */}
                                        <div className="hidden w-full h-full bg-gradient-to-br from-green-400 to-green-600 items-center justify-center">
                                            <div className="text-center text-white">
                                                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                                                    <Users className="w-8 h-8" />
                                                </div>
                                                <p className="text-sm font-medium">{member.name.split(' ').map(n => n[0]).join('')}</p>
                                            </div>
                                        </div>
                                        
                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        
                                        {/* Social Links Overlay */}
                                        <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                                            {member.social_links && Object.keys(member.social_links).length > 0 && (
                                                <div className="flex gap-2 justify-center">
                                                    {Object.entries(member.social_links).map(([platform, url]) => (
                                                        <a
                                                            key={platform}
                                                            href={url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="p-2 bg-white bg-opacity-20 backdrop-blur-sm text-white rounded-full hover:bg-opacity-30 transition-all duration-200"
                                                        >
                                                            <ExternalLink className="w-4 h-4" />
                                                        </a>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="text-center">
                                            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                                                {member.name}
                                            </h3>
                                            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                                                <Award className="w-3 h-3" />
                                                {member.position}
                                            </div>
                                            
                                            {member.bio && (
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                                                    {member.bio}
                                                </p>
                                            )}
                                            
                                            {/* Contact Info */}
                                            <div className="space-y-2">
                                                {member.email && (
                                                    <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                                                        <Mail className="w-4 h-4" />
                                                        <a 
                                                            href={`mailto:${member.email}`}
                                                            className="hover:text-green-600 transition-colors truncate"
                                                        >
                                                            {member.email}
                                                        </a>
                                                    </div>
                                                )}
                                                {member.phone && (
                                                    <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                                                        <Phone className="w-4 h-4" />
                                                        <a 
                                                            href={`tel:${member.phone}`}
                                                            className="hover:text-green-600 transition-colors"
                                                        >
                                                            {member.phone}
                                                        </a>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Decorative Elements */}
                                    <div className="absolute top-4 right-4 w-2 h-2 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="absolute bottom-4 right-4 w-1 h-1 bg-green-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </a>
                            ))}
                        </div>

                        {/* Call to Action */}
                        <div className="text-center mt-16">
                            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto border border-gray-100">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    Want to Join Our Team?
                                </h3>
                                <p className="text-gray-600 mb-6">
                                    We're always looking for talented individuals who share our passion for innovation and excellence.
                                </p>
                                <a 
                                    href="/contact" 
                                    className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
                                >
                                    <Mail className="w-4 h-4" />
                                    Get in Touch
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Testimonials Section */}
            {testimonials && testimonials.length > 0 && (
                <section className="py-20 bg-white">
                    <div className="container-custom">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                                What Our Clients Say
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Don't just take our word for it. Here's what our satisfied clients have to say about our services.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {testimonials.map((testimonial) => (
                                <div key={testimonial.id} className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300 relative">
                                    {/* Quote Icon */}
                                    <div className="absolute top-4 right-4 text-green-600 opacity-20">
                                        <Quote className="w-8 h-8" />
                                    </div>

                                    {/* Rating */}
                                    <div className="flex items-center gap-1 mb-4">
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-5 h-5 ${
                                                    i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                                }`}
                                            />
                                        ))}
                                        <span className="text-sm text-gray-500 ml-2">
                                            ({testimonial.rating}/5)
                                        </span>
                                    </div>

                                    {/* Testimonial Content */}
                                    <blockquote className="text-gray-700 mb-6 leading-relaxed">
                                        "{testimonial.content}"
                                    </blockquote>

                                    {/* Client Info */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0">
                                            {testimonial.avatar ? (
                                                <img
                                                    src={testimonial.avatar}
                                                    alt={testimonial.name}
                                                    className="w-12 h-12 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                                                    <span className="text-white font-semibold text-lg">
                                                        {testimonial.name.charAt(0).toUpperCase()}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-gray-900">
                                                {testimonial.name}
                                            </h4>
                                            {(testimonial.position || testimonial.company) && (
                                                <p className="text-sm text-gray-600">
                                                    {testimonial.position && testimonial.company
                                                        ? `${testimonial.position} at ${testimonial.company}`
                                                        : testimonial.position || testimonial.company
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="py-20 bg-green-600">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                            Ready to Work With Us?
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Let's discuss how we can help transform your business with technology
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/contact"
                                className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200"
                            >
                                Get In Touch
                            </a>
                            <a
                                href="/services"
                                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200"
                            >
                                View Our Services
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
