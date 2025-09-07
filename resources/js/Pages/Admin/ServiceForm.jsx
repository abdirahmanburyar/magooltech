import React, { useState } from 'react'
import AdminLayout from '../../Layouts/AdminLayout'
import { Link, useForm } from '@inertiajs/react'
import { ArrowLeft, Save, X } from 'lucide-react'

export default function ServiceForm({ service = null }) {
    const isEditing = !!service

    const { data, setData, post, put, processing, errors } = useForm({
        title: service?.title || '',
        slug: service?.slug || '',
        description: service?.description || '',
        short_description: service?.short_description || '',
        content: service?.content || '',
        category: service?.category || '',
        features: service?.features || [],
        is_active: service?.is_active ?? true,
        sort_order: service?.sort_order || 0,
    })

    const [newFeature, setNewFeature] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (isEditing) {
            put(`/admin/services/${service.id}`)
        } else {
            post('/admin/services')
        }
    }

    const addFeature = () => {
        if (newFeature.trim()) {
            setData('features', [...data.features, newFeature.trim()])
            setNewFeature('')
        }
    }

    const removeFeature = (index) => {
        setData('features', data.features.filter((_, i) => i !== index))
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="sm:flex sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center">
                            <Link
                                href="/admin/services"
                                className="mr-4 text-gray-400 hover:text-gray-600"
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">
                                    {isEditing ? 'Edit Service' : 'Create Service'}
                                </h1>
                                <p className="mt-1 text-sm text-gray-500">
                                    {isEditing ? 'Update service details' : 'Add a new service to your website'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-white shadow sm:rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <div className="grid grid-cols-1 gap-6">
                                {/* Basic Information */}
                                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                                    <div>
                                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                                            Title *
                                        </label>
                                        <input
                                            type="text"
                                            id="title"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                            placeholder="Service title"
                                        />
                                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
                                            Slug *
                                        </label>
                                        <input
                                            type="text"
                                            id="slug"
                                            value={data.slug}
                                            onChange={(e) => setData('slug', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                            placeholder="service-slug"
                                        />
                                        {errors.slug && <p className="mt-1 text-sm text-red-600">{errors.slug}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                                    <div>
                                        <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                                            Category
                                        </label>
                                        <select
                                            id="category"
                                            value={data.category}
                                            onChange={(e) => setData('category', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                        >
                                            <option value="">Select category</option>
                                            <option value="odoo-erp">Odoo ERP</option>
                                            <option value="digital-marketing">Digital Marketing</option>
                                            <option value="biometric-devices">Biometric Devices</option>
                                            <option value="it-consulting">IT Consulting</option>
                                            <option value="web-development">Web Development</option>
                                            <option value="mobile-apps">Mobile Apps</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="sort_order" className="block text-sm font-medium text-gray-700">
                                            Sort Order
                                        </label>
                                        <input
                                            type="number"
                                            id="sort_order"
                                            value={data.sort_order}
                                            onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="short_description" className="block text-sm font-medium text-gray-700">
                                        Short Description
                                    </label>
                                    <textarea
                                        id="short_description"
                                        rows={3}
                                        value={data.short_description}
                                        onChange={(e) => setData('short_description', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                        placeholder="Brief description for cards and listings"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                                        Description *
                                    </label>
                                    <textarea
                                        id="description"
                                        rows={4}
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                        placeholder="Detailed service description"
                                    />
                                    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                                </div>

                                <div>
                                    <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                                        Full Content
                                    </label>
                                    <textarea
                                        id="content"
                                        rows={8}
                                        value={data.content}
                                        onChange={(e) => setData('content', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                        placeholder="Full service content (HTML supported)"
                                    />
                                </div>

                                {/* Features */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Features
                                    </label>
                                    <div className="mt-1 space-y-2">
                                        {data.features.map((feature, index) => (
                                            <div key={index} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                                                <span className="text-sm text-gray-900">{feature}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeFeature(index)}
                                                    className="text-red-400 hover:text-red-600"
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                        <div className="flex">
                                            <input
                                                type="text"
                                                value={newFeature}
                                                onChange={(e) => setNewFeature(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                                                className="flex-1 border-gray-300 rounded-l-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                                placeholder="Add a feature"
                                            />
                                            <button
                                                type="button"
                                                onClick={addFeature}
                                                className="px-3 py-2 border border-l-0 border-gray-300 rounded-r-md bg-gray-50 text-gray-700 hover:bg-gray-100"
                                            >
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="flex items-center">
                                    <input
                                        id="is_active"
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                                        Active (visible on website)
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end space-x-3">
                        <Link
                            href="/admin/services"
                            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            {processing ? 'Saving...' : (isEditing ? 'Update Service' : 'Create Service')}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    )
}
