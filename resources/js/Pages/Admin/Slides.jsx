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
                            {slides.filter(slide => slide.button_url).length}
                        </div>
                        <div className="text-sm text-gray-600">With CTA Button</div>
                    </div>
                </div>

                {/* Slides List */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Slideshow Slides</h3>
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
                            <div className="space-y-4">
                                {slides.map((slide, index) => (
                                    <div key={slide.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                        <div className="flex items-start gap-4">
                                            {/* Slide Image */}
                                            <div className="flex-shrink-0">
                                                <div className="w-32 h-20 bg-gray-100 rounded-lg overflow-hidden">
                                                    <img
                                                        src={slide.image}
                                                        alt={slide.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            </div>

                                            {/* Slide Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h4 className="text-lg font-medium text-gray-900 mb-1">
                                                            {slide.title}
                                                        </h4>
                                                        {slide.description && (
                                                            <p className="text-gray-600 mb-2 line-clamp-2">
                                                                {slide.description}
                                                            </p>
                                                        )}
                                                        
                                                        {/* CTA Button Info */}
                                                        {slide.button_text && slide.button_url && (
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <span className="text-sm text-gray-500">CTA:</span>
                                                                <a
                                                                    href={slide.button_url}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm"
                                                                >
                                                                    {slide.button_text}
                                                                    <ExternalLink className="w-3 h-3" />
                                                                </a>
                                                            </div>
                                                        )}

                                                        {/* Status and Order */}
                                                        <div className="flex items-center gap-4 text-sm">
                                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                                slide.is_active 
                                                                    ? 'bg-green-100 text-green-800' 
                                                                    : 'bg-gray-100 text-gray-800'
                                                            }`}>
                                                                {slide.is_active ? 'Active' : 'Inactive'}
                                                            </span>
                                                            <span className="text-gray-500">
                                                                Order: {slide.sort_order}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Actions */}
                                                    <div className="flex items-center gap-2 ml-4">
                                                        <Link
                                                            href={route('admin.slides.edit', slide.id)}
                                                            className="p-2 text-indigo-600 hover:text-indigo-900 rounded-lg hover:bg-indigo-50"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(slide.id)}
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
