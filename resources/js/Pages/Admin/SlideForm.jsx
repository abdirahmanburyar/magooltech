import { Head, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { ArrowLeft, Save, X } from 'lucide-react'

export default function SlideForm({ slide = null }) {
    const isEdit = !!slide
    const title = isEdit ? 'Edit Slide' : 'Create Slide'

    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: slide?.title || '',
        description: slide?.description || '',
        image: slide?.image || '',
        button_text: slide?.button_text || '',
        button_url: slide?.button_url || '',
        is_active: slide?.is_active || true,
        sort_order: slide?.sort_order || 0,
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if (isEdit) {
            put(route('admin.slides.update', slide.id))
        } else {
            post(route('admin.slides.store'))
        }
    }

    return (
        <AdminLayout>
            <Head title={title} />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <a
                        href={route('admin.slides')}
                        className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </a>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                        <p className="text-gray-600">
                            {isEdit ? 'Update slideshow slide' : 'Add a new slideshow slide'}
                        </p>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white rounded-lg shadow">
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div className="space-y-6">
                                {/* Title */}
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                                        Slide Title *
                                    </label>
                                    <input
                                        type="text"
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter slide title"
                                    />
                                    {errors.title && (
                                        <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                                    )}
                                </div>

                                {/* Description */}
                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        rows={3}
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter slide description"
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                                    )}
                                </div>

                                {/* Image URL */}
                                <div>
                                    <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
                                        Background Image URL *
                                    </label>
                                    <input
                                        type="url"
                                        id="image"
                                        value={data.image}
                                        onChange={(e) => setData('image', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="https://example.com/slide-image.jpg"
                                    />
                                    {errors.image && (
                                        <p className="mt-1 text-sm text-red-600">{errors.image}</p>
                                    )}
                                </div>

                                {/* CTA Button Text */}
                                <div>
                                    <label htmlFor="button_text" className="block text-sm font-medium text-gray-700 mb-2">
                                        Button Text
                                    </label>
                                    <input
                                        type="text"
                                        id="button_text"
                                        value={data.button_text}
                                        onChange={(e) => setData('button_text', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="e.g., Learn More, Get Started, Contact Us"
                                    />
                                    {errors.button_text && (
                                        <p className="mt-1 text-sm text-red-600">{errors.button_text}</p>
                                    )}
                                </div>

                                {/* CTA Button URL */}
                                <div>
                                    <label htmlFor="button_url" className="block text-sm font-medium text-gray-700 mb-2">
                                        Button URL
                                    </label>
                                    <input
                                        type="url"
                                        id="button_url"
                                        value={data.button_url}
                                        onChange={(e) => setData('button_url', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="https://example.com/action"
                                    />
                                    {errors.button_url && (
                                        <p className="mt-1 text-sm text-red-600">{errors.button_url}</p>
                                    )}
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-6">
                                {/* Image Preview */}
                                {data.image && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Image Preview
                                        </label>
                                        <div className="border border-gray-300 rounded-lg overflow-hidden">
                                            <img
                                                src={data.image}
                                                alt="Slide Preview"
                                                className="w-full h-48 object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none'
                                                    e.target.nextSibling.style.display = 'flex'
                                                }}
                                            />
                                            <div className="hidden w-full h-48 bg-gray-100 items-center justify-center text-gray-500">
                                                <span>Invalid image URL</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* CTA Button Preview */}
                                {(data.button_text && data.button_url) && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Button Preview
                                        </label>
                                        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                                            <a
                                                href={data.button_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                                            >
                                                {data.button_text}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {/* Sort Order */}
                                <div>
                                    <label htmlFor="sort_order" className="block text-sm font-medium text-gray-700 mb-2">
                                        Sort Order
                                    </label>
                                    <input
                                        type="number"
                                        id="sort_order"
                                        value={data.sort_order}
                                        onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="0"
                                        min="0"
                                    />
                                    {errors.sort_order && (
                                        <p className="mt-1 text-sm text-red-600">{errors.sort_order}</p>
                                    )}
                                </div>

                                {/* Status Options */}
                                <div className="space-y-4">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            id="is_active"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                                        />
                                        <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                                            Active Slide
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
                            <a
                                href={route('admin.slides')}
                                className="btn-secondary flex items-center gap-2"
                            >
                                <X className="w-4 h-4" />
                                Cancel
                            </a>
                            <button
                                type="submit"
                                disabled={processing}
                                className="btn-primary flex items-center gap-2 disabled:opacity-50"
                            >
                                <Save className="w-4 h-4" />
                                {processing ? 'Saving...' : (isEdit ? 'Update' : 'Create')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    )
}
