import { Head, useForm, usePage } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { ArrowLeft, Save, X, Upload, Image as ImageIcon } from 'lucide-react'
import { useState } from 'react'
import MDEditor from '@uiw/react-md-editor'

export default function PortfolioForm({ portfolio = null }) {
    const isEdit = !!portfolio
    const title = isEdit ? 'Edit Portfolio Item' : 'Create Portfolio Item'
    const { csrf_token } = usePage().props

    const [images, setImages] = useState(portfolio?.images || [])
    const [uploading, setUploading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 })

    const { data, setData, post: submit, put, processing, errors, reset } = useForm({
        title: portfolio?.title || '',
        content: portfolio?.content || '',
        client_name: portfolio?.client_name || '',
        images: images, // JSON array of image paths
        is_featured: portfolio?.is_featured || false,
        status: portfolio?.status || 'draft',
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        
        // Update form data with current state
        setData('images', images)
        
        if (isEdit) {
            put(route('admin.portfolio.update', portfolio.id))
        } else {
            submit(route('admin.portfolio.store'))
        }
    }

    const handleImageUpload = async (e) => {
        const files = Array.from(e.target.files)
        if (files.length === 0) return

        setUploading(true)
        setUploadProgress({ current: 0, total: files.length })
        
        try {
            // Upload files one by one
            for (let i = 0; i < files.length; i++) {
                const file = files[i]
                setUploadProgress({ current: i + 1, total: files.length })
                
                const formData = new FormData()
                formData.append('image', file)
                formData.append('_token', csrf_token)

                const response = await window.axios.post(route('admin.portfolio.upload'), formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                })

                if (response.data.success) {
                    const updatedImages = [...images, response.data.image_path]
                    setImages(updatedImages)
                } else {
                    alert(`Upload failed for ${file.name}: ${response.data.message}`)
                }
            }
        } catch (error) {
            console.error('Upload error:', error)
            alert('Upload failed: ' + (error.response?.data?.message || 'Unknown error'))
        } finally {
            setUploading(false)
            setUploadProgress({ current: 0, total: 0 })
            e.target.value = '' // Reset file input
        }
    }

    const removeImage = async (imagePath) => {
        if (confirm('Are you sure you want to remove this image?')) {
            try {
                const response = await window.axios.delete(route('admin.portfolio.delete-image'), {
                    data: { image_path: imagePath },
                    headers: {
                        'X-CSRF-TOKEN': csrf_token,
                    },
                })

                if (response.data.success) {
                    const updatedImages = images.filter(img => img !== imagePath)
                    setImages(updatedImages)
                } else {
                    alert('Delete failed: ' + response.data.message)
                }
            } catch (error) {
                console.error('Delete error:', error)
                alert('Delete failed: ' + (error.response?.data?.message || 'Unknown error'))
            }
        }
    }

    const getImageUrl = (imagePath) => {
        if (imagePath.startsWith('http')) return imagePath
        return `/storage/${imagePath}`
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        e.currentTarget.classList.add('border-green-400', 'bg-green-50')
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        e.currentTarget.classList.remove('border-green-400', 'bg-green-50')
    }

    const handleDrop = (e) => {
        e.preventDefault()
        e.currentTarget.classList.remove('border-green-400', 'bg-green-50')
        
        const files = Array.from(e.dataTransfer.files).filter(file => 
            file.type.startsWith('image/')
        )
        
        if (files.length > 0) {
            // Create a fake event object to reuse the upload handler
            const fakeEvent = {
                target: {
                    files: files,
                    value: ''
                }
            }
            handleImageUpload(fakeEvent)
        }
    }

    return (
        <AdminLayout>
            <Head title={title} />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <a
                        href={route('admin.portfolio')}
                        className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </a>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                        <p className="text-gray-600">
                            {isEdit ? 'Update portfolio project' : 'Add a new portfolio project'}
                        </p>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white rounded-lg shadow">
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Main Content */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Title */}
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Title *
                                    </label>
                                    <input
                                        type="text"
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter project title"
                                    />
                                    {errors.title && (
                                        <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                                    )}
                                </div>

                                {/* Client Name */}
                                <div>
                                    <label htmlFor="client_name" className="block text-sm font-medium text-gray-700 mb-2">
                                        Client Name
                                    </label>
                                    <input
                                        type="text"
                                        id="client_name"
                                        value={data.client_name}
                                        onChange={(e) => setData('client_name', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter client name"
                                    />
                                    {errors.client_name && (
                                        <p className="mt-1 text-sm text-red-600">{errors.client_name}</p>
                                    )}
                                </div>

                                {/* Content */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Content
                                    </label>
                                    <div className="border border-gray-300 rounded-md overflow-hidden">
                                        <MDEditor
                                            value={data.content}
                                            onChange={(value) => setData('content', value || '')}
                                            data-color-mode="light"
                                            height={400}
                                            preview="edit"
                                            hideToolbar={false}
                                            visibleDragBar={false}
                                        />
                                    </div>
                                    {errors.content && (
                                        <p className="mt-1 text-sm text-red-600">{errors.content}</p>
                                    )}
                                </div>

                                {/* Project Images Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Images
                                    </label>
                                    <div 
                                        className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-green-400 transition-colors"
                                        onDrop={handleDrop}
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                    >
                                        <input
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            onChange={handleImageUpload}
                                            disabled={uploading}
                                            className="hidden"
                                            id="image-upload"
                                        />
                                        <label
                                            htmlFor="image-upload"
                                            className="cursor-pointer flex flex-col items-center justify-center text-center"
                                        >
                                            <Upload className="w-8 h-8 text-gray-400 mb-2" />
                                            <span className="text-sm text-gray-600 mb-1">
                                                {uploading ? `Uploading... (${uploadProgress.current}/${uploadProgress.total})` : 'Click to upload images or drag & drop'}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                Supports multiple images (JPG, PNG, GIF, WebP)
                                            </span>
                                            {uploading && uploadProgress.total > 0 && (
                                                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                                    <div 
                                                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                                        style={{ width: `${(uploadProgress.current / uploadProgress.total) * 100}%` }}
                                                    ></div>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                    
                                    {/* Display uploaded images */}
                                    {images.length > 0 && (
                                        <div className="mt-4">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-sm font-medium text-gray-700">
                                                    Uploaded Images ({images.length})
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        if (confirm('Remove all images?')) {
                                                            setImages([])
                                                        }
                                                    }}
                                                    className="text-sm text-red-600 hover:text-red-800"
                                                >
                                                    Clear All
                                                </button>
                                            </div>
                                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                                {images.map((imagePath, index) => (
                                                    <div key={index} className="relative group">
                                                        <img
                                                            src={getImageUrl(imagePath)}
                                                            alt={`Project image ${index + 1}`}
                                                            className="w-full h-24 object-cover rounded-lg border border-gray-200"
                                                            onError={(e) => {
                                                                e.target.src = '/images/placeholder-image.png'
                                                            }}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => removeImage(imagePath)}
                                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                                        >
                                                            <X className="w-3 h-3" />
                                                        </button>
                                                        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                                            Image {index + 1}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                {/* Status */}
                                <div>
                                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <select
                                        id="status"
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="draft">Draft</option>
                                        <option value="published">Published</option>
                                        <option value="archived">Archived</option>
                                    </select>
                                </div>

                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="is_featured"
                                        checked={data.is_featured}
                                        onChange={(e) => setData('is_featured', e.target.checked)}
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="is_featured" className="ml-2 block text-sm text-gray-700">
                                        Featured Project
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
                            <a
                                href={route('admin.portfolio')}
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