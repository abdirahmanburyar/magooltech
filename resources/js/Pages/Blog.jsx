import React, { useState } from 'react'
import Layout from '../Layouts/Layout'
import { Link } from '@inertiajs/react'
import { Calendar, User, ArrowRight, Search, Tag, Clock } from 'lucide-react'

export default function Blog({ posts }) {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')

    const categories = [
        { id: 'all', name: 'All Posts' },
        { id: 'technology', name: 'Technology' },
        { id: 'business', name: 'Business' },
        { id: 'tutorials', name: 'Tutorials' },
        { id: 'news', name: 'News' }
    ]

    const filteredPosts = posts?.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
        return matchesSearch && matchesCategory
    }) || []

    const featuredPost = posts?.[0]

    return (
        <Layout>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                            Our <span className="text-green-600">Blog</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Stay updated with the latest insights, tutorials, and trends in technology, 
                            business, and digital transformation.
                        </p>
                    </div>
                </div>
            </section>

            {/* Search and Filter */}
            <section className="py-8 bg-white border-b">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                            {/* Search */}
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search articles..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>

                            {/* Category Filter */}
                            <div className="flex flex-wrap gap-2">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setSelectedCategory(category.id)}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                                            selectedCategory === category.id
                                                ? 'bg-green-600 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-green-100'
                                        }`}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            {featuredPost && (
                <section className="py-16 bg-gray-50">
                    <div className="container-custom">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Article</h2>
                            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="aspect-w-16 aspect-h-9">
                                        <img 
                                            src={featuredPost.image || '/assets/images/blog-placeholder.jpg'} 
                                            alt={featuredPost.title}
                                            className="w-full h-64 lg:h-full object-cover"
                                            onError={(e) => {
                                                e.target.src = '/assets/images/blog-placeholder.jpg'
                                            }}
                                        />
                                    </div>
                                    <div className="p-8 lg:p-12">
                                        <div className="flex items-center gap-4 mb-4">
                                            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                                {featuredPost.category || 'Technology'}
                                            </span>
                                            <div className="flex items-center text-gray-500 text-sm">
                                                <Calendar className="w-4 h-4 mr-1" />
                                                {new Date(featuredPost.published_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                                            {featuredPost.title}
                                        </h3>
                                        <p className="text-gray-600 mb-6 leading-relaxed">
                                            {featuredPost.excerpt || featuredPost.content?.substring(0, 200) + '...'}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center text-sm text-gray-500">
                                                <User className="w-4 h-4 mr-1" />
                                                {featuredPost.author || 'Magool Tech Team'}
                                            </div>
                                            <Link
                                                href={`/blog/${featuredPost.slug}`}
                                                className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200"
                                            >
                                                Read More
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Blog Posts Grid */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Latest Articles</h2>
                        
                        {filteredPosts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {filteredPosts.map((post) => (
                                    <article key={post.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                                        <div className="aspect-w-16 aspect-h-9">
                                            <img 
                                                src={post.image || '/assets/images/blog-placeholder.jpg'} 
                                                alt={post.title}
                                                className="w-full h-48 object-cover"
                                                onError={(e) => {
                                                    e.target.src = '/assets/images/blog-placeholder.jpg'
                                                }}
                                            />
                                        </div>
                                        <div className="p-6">
                                            <div className="flex items-center gap-4 mb-3">
                                                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                                    {post.category || 'Technology'}
                                                </span>
                                                <div className="flex items-center text-gray-500 text-sm">
                                                    <Calendar className="w-4 h-4 mr-1" />
                                                    {new Date(post.published_at).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                                                {post.title}
                                            </h3>
                                            <p className="text-gray-600 mb-4 line-clamp-3">
                                                {post.excerpt || post.content?.substring(0, 120) + '...'}
                                            </p>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <User className="w-4 h-4 mr-1" />
                                                    {post.author || 'Magool Tech Team'}
                                                </div>
                                                <Link
                                                    href={`/blog/${post.slug}`}
                                                    className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200"
                                                >
                                                    Read More
                                                    <ArrowRight className="ml-2 h-4 w-4" />
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="text-gray-400 mb-4">
                                    <Search className="w-16 h-16 mx-auto" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    No articles found
                                </h3>
                                <p className="text-gray-600">
                                    No articles match your search criteria. Try adjusting your search or filter.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Newsletter Signup */}
            <section className="py-20 bg-green-600">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                            Stay Updated
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Subscribe to our newsletter and never miss the latest insights and updates
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-3 rounded-full border-0 focus:ring-2 focus:ring-white focus:ring-opacity-50"
                            />
                            <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
