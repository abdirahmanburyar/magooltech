import { Head, Link, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { Plus, Edit, Trash2, Star, Eye, EyeOff } from 'lucide-react'

export default function Testimonials({ testimonials }) {
    const { delete: destroy } = useForm()

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this testimonial?')) {
            destroy(route('admin.testimonials.destroy', id))
        }
    }

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                className={`w-4 h-4 ${
                    i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
            />
        ))
    }

    return (
        <AdminLayout>
            <Head title="Testimonials Management" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Testimonials Management</h1>
                        <p className="text-gray-600">Manage customer testimonials and reviews</p>
                    </div>
                    <Link
                        href={route('admin.testimonials.create')}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Testimonial
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-gray-900">{testimonials.length}</div>
                        <div className="text-sm text-gray-600">Total Testimonials</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-green-600">
                            {testimonials.filter(testimonial => testimonial.is_active).length}
                        </div>
                        <div className="text-sm text-gray-600">Active Testimonials</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-yellow-600">
                            {testimonials.filter(testimonial => testimonial.is_featured).length}
                        </div>
                        <div className="text-sm text-gray-600">Featured Testimonials</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-blue-600">
                            {testimonials.length > 0 
                                ? (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
                                : '0.0'
                            }
                        </div>
                        <div className="text-sm text-gray-600">Average Rating</div>
                    </div>
                </div>

                {/* Testimonials List */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Testimonials</h3>
                    </div>
                    
                    {testimonials.length === 0 ? (
                        <div className="p-8 text-center">
                            <div className="text-gray-400 mb-4">
                                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No testimonials yet</h3>
                            <p className="text-gray-600 mb-4">Get started by adding your first customer testimonial.</p>
                            <Link
                                href={route('admin.testimonials.create')}
                                className="btn-primary"
                            >
                                Add Testimonial
                            </Link>
                        </div>
                    ) : (
                        <div className="p-6">
                            <div className="space-y-4">
                                {testimonials.map((testimonial) => (
                                    <div key={testimonial.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                                        <div className="flex items-start gap-4">
                                            {/* Avatar */}
                                            <div className="flex-shrink-0">
                                                <div className="w-12 h-12 bg-gray-100 rounded-full overflow-hidden">
                                                    {testimonial.avatar ? (
                                                        <img
                                                            src={testimonial.avatar}
                                                            alt={testimonial.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                                                            <span className="text-gray-600 font-medium text-lg">
                                                                {testimonial.name.charAt(0).toUpperCase()}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        {/* Name and Company */}
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <h4 className="text-lg font-medium text-gray-900">
                                                                {testimonial.name}
                                                            </h4>
                                                            {testimonial.is_featured && (
                                                                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                                                    <Star className="w-3 h-3" />
                                                                    Featured
                                                                </span>
                                                            )}
                                                        </div>

                                                        {/* Position and Company */}
                                                        {(testimonial.position || testimonial.company) && (
                                                            <p className="text-sm text-gray-600 mb-2">
                                                                {testimonial.position && testimonial.company 
                                                                    ? `${testimonial.position} at ${testimonial.company}`
                                                                    : testimonial.position || testimonial.company
                                                                }
                                                            </p>
                                                        )}

                                                        {/* Rating */}
                                                        <div className="flex items-center gap-1 mb-3">
                                                            {renderStars(testimonial.rating)}
                                                            <span className="text-sm text-gray-500 ml-2">
                                                                ({testimonial.rating}/5)
                                                            </span>
                                                        </div>

                                                        {/* Testimonial Content */}
                                                        <blockquote className="text-gray-700 mb-4">
                                                            <p className="line-clamp-3">"{testimonial.content}"</p>
                                                        </blockquote>

                                                        {/* Status and Order */}
                                                        <div className="flex items-center gap-4 text-sm">
                                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                                testimonial.is_active 
                                                                    ? 'bg-green-100 text-green-800' 
                                                                    : 'bg-gray-100 text-gray-800'
                                                            }`}>
                                                                {testimonial.is_active ? 'Active' : 'Inactive'}
                                                            </span>
                                                            <span className="text-gray-500">
                                                                Order: {testimonial.sort_order}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Actions */}
                                                    <div className="flex items-center gap-2 ml-4">
                                                        <Link
                                                            href={route('admin.testimonials.edit', testimonial.id)}
                                                            className="p-2 text-indigo-600 hover:text-indigo-900 rounded-lg hover:bg-indigo-50"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(testimonial.id)}
                                                            className="p-2 text-red-600 hover:text-red-900 rounded-lg hover:bg-red-50"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    )
}
