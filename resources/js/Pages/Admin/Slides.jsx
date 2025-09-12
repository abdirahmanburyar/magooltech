import { Head, Link, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { Plus, Edit, Trash2, Eye, EyeOff, ExternalLink } from 'lucide-react'

export default function Slides({ slides }) {
    const { delete: destroy } = useForm()

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this slide?')) {
            destroy(route('admin.slides.destroy', id))
        }
    }

    return (
        <AdminLayout>
            <Head title="Slideshow Management" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Slideshow Management</h1>
                        <p className="text-gray-600">Manage your homepage slideshow content</p>
                    </div>
                    <Link
                        href={route('admin.slides.create')}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Slide
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-gray-900">{slides.length}</div>
                        <div className="text-sm text-gray-600">Total Slides</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-green-600">
                            {slides.filter(slide => slide.is_active).length}
                        </div>
                        <div className="text-sm text-gray-600">Active Slides</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-blue-600">
                            {slides.filter(slide => slide.is_published).length}
                        </div>
                        <div className="text-sm text-gray-600">Published Slides</div>
                    </div>
                </div>

                {/* Slides Gallery */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Slideshow Gallery</h3>
                    </div>
                    
                    {slides.length === 0 ? (
                        <div className="p-8 text-center">
                            <div className="text-gray-400 mb-4">
                                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No slides yet</h3>
                            <p className="text-gray-600 mb-4">Get started by adding your first slideshow slide.</p>
                            <Link
                                href={route('admin.slides.create')}
                                className="btn-primary"
                            >
                                Add Slide
                            </Link>
                        </div>
                    ) : (
                        <div className="p-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                                {slides.map((slide, index) => (
                                    <div key={slide.id} className="group relative bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                                        {/* Image Container */}
                                        <div className="aspect-w-16 aspect-h-9 bg-gray-100">
                                            <img
                                                src={slide.image.startsWith('http') ? slide.image : `/storage/${slide.image}`}
                                                alt="Slide Image"
                                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                                onError={(e) => {
                                                    e.target.src = '/images/placeholder-slide.jpg'
                                                }}
                                            />
                                        </div>

                                        {/* Overlay with Status and Actions */}
                                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                                                {/* Status Badges */}
                                                <div className="flex flex-col gap-1 mb-2">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                        slide.is_active 
                                                            ? 'bg-green-500 text-white' 
                                                            : 'bg-gray-500 text-white'
                                                    }`}>
                                                        {slide.is_active ? 'Active' : 'Inactive'}
                                                    </span>
                                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                        slide.is_published 
                                                            ? 'bg-blue-500 text-white' 
                                                            : 'bg-yellow-500 text-white'
                                                    }`}>
                                                        {slide.is_published ? 'Published' : 'Draft'}
                                                    </span>
                                                </div>
                                                
                                                {/* Action Buttons */}
                                                <div className="flex items-center gap-2">
                                                    <Link
                                                        href={route('admin.slides.edit', slide.id)}
                                                        className="p-2 bg-white text-indigo-600 rounded-full hover:bg-indigo-50 transition-colors"
                                                        title="Edit Slide"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(slide.id)}
                                                        className="p-2 bg-white text-red-600 rounded-full hover:bg-red-50 transition-colors"
                                                        title="Delete Slide"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Order Badge */}
                                        <div className="absolute top-2 left-2">
                                            <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                                                #{slide.sort_order}
                                            </span>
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
