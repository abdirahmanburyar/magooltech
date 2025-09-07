import { Head, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { ArrowLeft, Save, X, Plus, Trash2, Star } from 'lucide-react'
import { useState } from 'react'

export default function PortfolioForm({ portfolio = null }) {
    const isEdit = !!portfolio
    const title = isEdit ? 'Edit Portfolio Item' : 'Create Portfolio Item'

    const [tags, setTags] = useState(portfolio?.tags || [])
    const [results, setResults] = useState(portfolio?.results || [])
    const [newTag, setNewTag] = useState('')
    const [newResult, setNewResult] = useState('')

    const { data, setData, post: submit, put, processing, errors, reset } = useForm({
        title: portfolio?.title || '',
        excerpt: portfolio?.excerpt || '',
        content: portfolio?.content || '',
        image: portfolio?.image || '',
        client_name: portfolio?.client_name || '',
        category: portfolio?.category || '',
        duration: portfolio?.duration || '',
        team_size: portfolio?.team_size || '',
        tags: tags,
        results: results,
        project_date: portfolio?.project_date || '',
        is_featured: portfolio?.is_featured || false,
        status: portfolio?.status || 'draft',
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if (isEdit) {
            put(route('admin.portfolio.update', portfolio.id))
        } else {
            submit(route('admin.portfolio.store'))
        }
    }

    const addTag = () => {
        if (newTag.trim() && !tags.includes(newTag.trim())) {
            const updatedTags = [...tags, newTag.trim()]
            setTags(updatedTags)
            setData('tags', updatedTags)
            setNewTag('')
        }
    }

    const removeTag = (tagToRemove) => {
        const updatedTags = tags.filter(tag => tag !== tagToRemove)
        setTags(updatedTags)
        setData('tags', updatedTags)
    }

    const addResult = () => {
        if (newResult.trim() && !results.includes(newResult.trim())) {
            const updatedResults = [...results, newResult.trim()]
            setResults(updatedResults)
            setData('results', updatedResults)
            setNewResult('')
        }
    }

    const removeResult = (resultToRemove) => {
        const updatedResults = results.filter(result => result !== resultToRemove)
        setResults(updatedResults)
        setData('results', updatedResults)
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

                                {/* Excerpt */}
                                <div>
                                    <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Summary
                                    </label>
                                    <textarea
                                        id="excerpt"
                                        rows={3}
                                        value={data.excerpt}
                                        onChange={(e) => setData('excerpt', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Brief description of the project"
                                    />
                                    {errors.excerpt && (
                                        <p className="mt-1 text-sm text-red-600">{errors.excerpt}</p>
                                    )}
                                </div>

                                {/* Content */}
                                <div>
                                    <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Details *
                                    </label>
                                    <textarea
                                        id="content"
                                        rows={8}
                                        value={data.content}
                                        onChange={(e) => setData('content', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Describe the project in detail..."
                                    />
                                    {errors.content && (
                                        <p className="mt-1 text-sm text-red-600">{errors.content}</p>
                                    )}
                                </div>

                                {/* Image URL */}
                                <div>
                                    <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Image URL *
                                    </label>
                                    <input
                                        type="url"
                                        id="image"
                                        value={data.image}
                                        onChange={(e) => setData('image', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="https://example.com/project-image.jpg"
                                    />
                                    {errors.image && (
                                        <p className="mt-1 text-sm text-red-600">{errors.image}</p>
                                    )}
                                </div>
                            </div>

                            {/* Sidebar */}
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
                                                alt="Preview"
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

                                {/* Status */}
                                <div>
                                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                                        Status *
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
                                    {errors.status && (
                                        <p className="mt-1 text-sm text-red-600">{errors.status}</p>
                                    )}
                                </div>

                                {/* Project Date */}
                                <div>
                                    <label htmlFor="project_date" className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Date
                                    </label>
                                    <input
                                        type="date"
                                        id="project_date"
                                        value={data.project_date}
                                        onChange={(e) => setData('project_date', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    {errors.project_date && (
                                        <p className="mt-1 text-sm text-red-600">{errors.project_date}</p>
                                    )}
                                </div>

                                {/* Category */}
                                <div>
                                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                                        Category
                                    </label>
                                    <input
                                        type="text"
                                        id="category"
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="e.g., Web Development, Mobile App"
                                    />
                                    {errors.category && (
                                        <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                                    )}
                                </div>

                                {/* Duration */}
                                <div>
                                    <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
                                        Duration
                                    </label>
                                    <input
                                        type="text"
                                        id="duration"
                                        value={data.duration}
                                        onChange={(e) => setData('duration', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="e.g., 3 months, 6 weeks"
                                    />
                                    {errors.duration && (
                                        <p className="mt-1 text-sm text-red-600">{errors.duration}</p>
                                    )}
                                </div>

                                {/* Team Size */}
                                <div>
                                    <label htmlFor="team_size" className="block text-sm font-medium text-gray-700 mb-2">
                                        Team Size
                                    </label>
                                    <input
                                        type="text"
                                        id="team_size"
                                        value={data.team_size}
                                        onChange={(e) => setData('team_size', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="e.g., 5 members, 3 developers"
                                    />
                                    {errors.team_size && (
                                        <p className="mt-1 text-sm text-red-600">{errors.team_size}</p>
                                    )}
                                </div>

                                {/* Featured */}
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="is_featured"
                                        checked={data.is_featured}
                                        onChange={(e) => setData('is_featured', e.target.checked)}
                                        className="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="is_featured" className="ml-2 block text-sm text-gray-900 flex items-center gap-1">
                                        <Star className="w-4 h-4" />
                                        Featured Project
                                    </label>
                                </div>

                                {/* Tags */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Technologies Used
                                    </label>
                                    <div className="space-y-2">
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={newTag}
                                                onChange={(e) => setNewTag(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="Add technology"
                                            />
                                            <button
                                                type="button"
                                                onClick={addTag}
                                                className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                >
                                                    {tag}
                                                    <button
                                                        type="button"
                                                        onClick={() => removeTag(tag)}
                                                        className="text-blue-600 hover:text-blue-800"
                                                    >
                                                        <X className="w-3 h-3" />
                                                    </button>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    {errors.tags && (
                                        <p className="mt-1 text-sm text-red-600">{errors.tags}</p>
                                    )}
                                </div>

                                {/* Results */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Results
                                    </label>
                                    <div className="space-y-2">
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={newResult}
                                                onChange={(e) => setNewResult(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addResult())}
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="Add result"
                                            />
                                            <button
                                                type="button"
                                                onClick={addResult}
                                                className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="space-y-1">
                                            {results.map((result, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between px-3 py-2 bg-green-100 text-green-800 text-sm rounded"
                                                >
                                                    <span>{result}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeResult(result)}
                                                        className="text-green-600 hover:text-green-800"
                                                    >
                                                        <X className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {errors.results && (
                                        <p className="mt-1 text-sm text-red-600">{errors.results}</p>
                                    )}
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
