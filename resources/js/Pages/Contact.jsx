import React, { useState } from 'react'
import Layout from '../Layouts/Layout'
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, MessageCircle } from 'lucide-react'

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        
        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false)
            setIsSubmitted(true)
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            })
        }, 2000)
    }

    const contactInfo = [
        {
            icon: Phone,
            title: 'Phone',
            details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
            description: 'Call us for immediate assistance'
        },
        {
            icon: Mail,
            title: 'Email',
            details: ['info@magooltech.com', 'support@magooltech.com'],
            description: 'Send us an email anytime'
        },
        {
            icon: MapPin,
            title: 'Office',
            details: ['123 Tech Street', 'Digital City, DC 12345'],
            description: 'Visit our office'
        }
    ]

    const officeHours = [
        { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
        { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
        { day: 'Sunday', hours: 'Closed' }
    ]

    return (
        <Layout>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                            Get In <span className="text-green-600">Touch</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Ready to transform your business? Let's discuss your project and 
                            find the perfect solution for your needs.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="text-center group">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-6 group-hover:bg-green-600 transition-colors duration-300">
                                    <info.icon className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                    {info.title}
                                </h3>
                                <div className="space-y-1 mb-3">
                                    {info.details.map((detail, idx) => (
                                        <p key={idx} className="text-gray-600 font-medium">
                                            {detail}
                                        </p>
                                    ))}
                                </div>
                                <p className="text-gray-500 text-sm">
                                    {info.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                                Send us a Message
                            </h2>
                            <p className="text-gray-600 mb-8">
                                Fill out the form below and we'll get back to you within 24 hours.
                            </p>

                            {isSubmitted ? (
                                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-green-800 mb-2">
                                        Message Sent Successfully!
                                    </h3>
                                    <p className="text-green-600">
                                        Thank you for your message. We'll get back to you soon.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="Your full name"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="+1 (555) 123-4567"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                                                Subject *
                                            </label>
                                            <input
                                                type="text"
                                                id="subject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="What's this about?"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            placeholder="Tell us about your project or question..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5 mr-2" />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Additional Info */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                                Why Choose Us?
                            </h2>
                            
                            <div className="space-y-6 mb-8">
                                <div className="flex items-start">
                                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Expert Team</h3>
                                        <p className="text-gray-600">Our experienced professionals deliver high-quality solutions.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">24/7 Support</h3>
                                        <p className="text-gray-600">Round-the-clock assistance for all your needs.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Custom Solutions</h3>
                                        <p className="text-gray-600">Tailored approaches that fit your specific requirements.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Office Hours */}
                            <div className="bg-gray-50 rounded-2xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                    <Clock className="w-5 h-5 mr-2 text-green-600" />
                                    Office Hours
                                </h3>
                                <div className="space-y-2">
                                    {officeHours.map((schedule, index) => (
                                        <div key={index} className="flex justify-between">
                                            <span className="text-gray-600">{schedule.day}</span>
                                            <span className="font-medium text-gray-900">{schedule.hours}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="mt-8 bg-gray-200 rounded-2xl h-64 flex items-center justify-center">
                                <div className="text-center text-gray-500">
                                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                                    <p>Interactive Map</p>
                                    <p className="text-sm">123 Tech Street, Digital City</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-gray-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                                Frequently Asked Questions
                            </h2>
                            <p className="text-xl text-gray-600">
                                Quick answers to common questions
                            </p>
                        </div>

                        <div className="space-y-6">
                            {[
                                {
                                    question: "How long does a typical project take?",
                                    answer: "Project timelines vary depending on complexity, but most projects are completed within 2-8 weeks. We provide detailed timelines during the consultation phase."
                                },
                                {
                                    question: "Do you provide ongoing support?",
                                    answer: "Yes, we offer comprehensive support packages including maintenance, updates, and technical assistance to ensure your solution continues to perform optimally."
                                },
                                {
                                    question: "What technologies do you work with?",
                                    answer: "We specialize in Odoo ERP, web development (React, Laravel, Node.js), mobile apps, digital marketing, and biometric security solutions."
                                },
                                {
                                    question: "Do you work with international clients?",
                                    answer: "Absolutely! We serve clients globally and have experience working across different time zones and business cultures."
                                }
                            ].map((faq, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                        {faq.question}
                                    </h3>
                                    <p className="text-gray-600">
                                        {faq.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
