import { Head, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { ArrowLeft, Save, X, Upload, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

export default function SlideForm({ slide = null }) {
    const isEdit = !!slide
    const title = isEdit ? 'Edit Slide' : 'Create Slide'
    
    const [imageFile, setImageFile] = useState(null)
    const [imagePreview, setImagePreview] = useState(
        slide?.image ? (slide.image.startsWith('http') ? slide.image : `/storage/${slide.image}`) : ''
    )

    const { data, setData, post, put, processing, errors, reset } = useForm({
        image: slide?.image || '',
        is_active: slide?.is_active || true,
        is_published: slide?.is_published || false,
        sort_order: slide?.sort_order || 0,
    })

    const handleImageUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            setImageFile(file)
            const reader = new FileReader()
            reader.onload = (e) => {
                setImagePreview(e.target.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const removeImage = () => {
        setImageFile(null)
        setImagePreview('')
        setData('image', '')
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
        // For creating new slide, image file is required
        if (!isEdit && !imageFile) {
            alert('Please select an image to upload.')
            return
        }
        
        // If no new file is being uploaded (edit mode only), use regular form data
        if (!imageFile && isEdit) {
            const formData = { ...data }
            if (slide?.image) {
                formData.image = slide.image
            }
            
            put(route('admin.slides.update', slide.id), formData)
            return
        }
        
        // Use FormData when uploading a file (create or edit with new file)
        const formData = new FormData()
        
        // Add the image file
        formData.append('image', imageFile)
        
        // Add other form fields
        Object.keys(data).forEach(key => {
            if (key !== 'image' && data[key] !== null && data[key] !== undefined) {
                // Convert boolean values to proper booleans
                if (key === 'is_active' || key === 'is_published') {
                    formData.append(key, data[key] ? '1' : '0')
                } else {
                    formData.append(key, data[key])
                }
            }
        })
        
        
        if (isEdit) {
            // Use axios directly for file uploads
            window.axios.put(route('admin.slides.update', slide.id), formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                }
            }).then(response => {
                window.location.href = route('admin.slides')
            }).catch(error => {
                if (error.response && error.response.data) {
                    // Show validation errors to user
                    if (error.response.data.errors) {
                        const errorMessages = Object.values(error.response.data.errors).flat().join('\n')
                        alert('Validation errors:\n' + errorMessages)
                    }
                }
            })
        } else {
            // Use axios directly for file uploads
            window.axios.post(route('admin.slides.store'), formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                }
            }).then(response => {
                window.location.href = route('admin.slides')
            }).catch(error => {
                if (error.response && error.response.data) {
                    // Show validation errors to user
                    if (error.response.data.errors) {
                        const errorMessages = Object.values(error.response.data.errors).flat().join('\n')
                        alert('Validation errors:\n' + errorMessages)
                    }
                }
            })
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

                                {/* Image Upload */}
                                <div>
                                    <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
                                        Background Image *
                                    </label>
                                    <div className="space-y-3">
                                        {/* File Input */}
                                        <div className="flex items-center justify-center w-full">
                                            <label htmlFor="image" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <Upload className="w-8 h-8 mb-4 text-gray-500" />
                                                    <p className="mb-2 text-sm text-gray-500">
                                                        <span className="font-semibold">Click to upload</span> or drag and drop
                                                    </p>
                                                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                                </div>
                                                <input
                                                    id="image"
                                                    type="file"
                                                    className="hidden"
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                />
                                            </label>
                                        </div>
                                        
                                        {/* Image Preview */}
                                        {imagePreview && (
                                            <div className="relative">
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    className="w-full h-48 object-cover rounded-lg border border-gray-300"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={removeImage}
                                                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    {errors.image && (
                                        <p className="mt-1 text-sm text-red-600">{errors.image}</p>
                                    )}
                                </div>

                            </div>

                            {/* Right Column */}
                            <div className="space-y-6">
                                {/* Slide Preview */}
                                {imagePreview && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Slide Preview
                                        </label>
                                        <div className="border border-gray-300 rounded-lg overflow-hidden bg-gray-900">
                                            <div className="relative h-48 bg-cover bg-center" style={{ backgroundImage: `url(${imagePreview})` }}>
                                                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                                                <div className="relative z-10 h-full flex items-center justify-center">
                                                    <div className="text-center text-white">
                                                        <div className="text-4xl mb-2">🖼️</div>
                                                        <p className="text-sm opacity-90">Image Slide</p>
                                                    </div>
                                                </div>
                                            </div>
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
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            id="is_published"
                                            checked={data.is_published}
                                            onChange={(e) => setData('is_published', e.target.checked)}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                        />
                                        <label htmlFor="is_published" className="ml-2 block text-sm text-gray-900">
                                            Published (visible on website)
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
