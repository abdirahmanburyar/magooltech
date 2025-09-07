import React, { useState } from 'react'
import AdminLayout from '../../Layouts/AdminLayout'
import { Link, useForm } from '@inertiajs/react'
import { ArrowLeft, Save, User, Mail, Lock, Eye, EyeOff } from 'lucide-react'

export default function UserForm({ user = null }) {
    const isEditing = !!user
    const [showPassword, setShowPassword] = useState(false)
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false)

    const { data, setData, post, put, processing, errors } = useForm({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        password_confirmation: '',
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if (isEditing) {
            put(route('admin.users.update', user.id))
        } else {
            post(route('admin.users.store'))
        }
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <Link
                            href={route('admin.users')}
                            className="mr-4 p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                                <User className="w-6 h-6 mr-2 text-green-600" />
                                {isEditing ? 'Edit User' : 'Create New User'}
                            </h1>
                            <p className="text-gray-600 mt-1">
                                {isEditing ? 'Update user information' : 'Add a new user to the system'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white rounded-lg shadow-sm border">
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="label-field">
                                    <User className="w-4 h-4 inline mr-1" />
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                                    placeholder="Enter full name"
                                    required
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                )}
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="label-field">
                                    <Mail className="w-4 h-4 inline mr-1" />
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                                    placeholder="Enter email address"
                                    required
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div>
                                <label htmlFor="password" className="label-field">
                                    <Lock className="w-4 h-4 inline mr-1" />
                                    Password
                                    {isEditing && <span className="text-gray-500 text-sm ml-1">(leave blank to keep current)</span>}
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className={`input-field pr-10 ${errors.password ? 'border-red-500' : ''}`}
                                        placeholder={isEditing ? 'Enter new password' : 'Enter password'}
                                        required={!isEditing}
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4 text-gray-400" />
                                        ) : (
                                            <Eye className="h-4 w-4 text-gray-400" />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                                )}
                            </div>

                            {/* Password Confirmation Field */}
                            <div>
                                <label htmlFor="password_confirmation" className="label-field">
                                    <Lock className="w-4 h-4 inline mr-1" />
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password_confirmation"
                                        type={showPasswordConfirmation ? 'text' : 'password'}
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        className={`input-field pr-10 ${errors.password_confirmation ? 'border-red-500' : ''}`}
                                        placeholder="Confirm password"
                                        required={!isEditing}
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                                    >
                                        {showPasswordConfirmation ? (
                                            <EyeOff className="h-4 w-4 text-gray-400" />
                                        ) : (
                                            <Eye className="h-4 w-4 text-gray-400" />
                                        )}
                                    </button>
                                </div>
                                {errors.password_confirmation && (
                                    <p className="mt-1 text-sm text-red-600">{errors.password_confirmation}</p>
                                )}
                            </div>
                        </div>

                        {/* User Info (if editing) */}
                        {isEditing && (
                            <div className="bg-gray-50 rounded-lg p-4">
                                <h3 className="text-sm font-medium text-gray-900 mb-3">User Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="font-medium text-gray-700">User ID:</span>
                                        <span className="ml-2 text-gray-600">{user.id}</span>
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-700">Created:</span>
                                        <span className="ml-2 text-gray-600">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-700">Last Updated:</span>
                                        <span className="ml-2 text-gray-600">
                                            {new Date(user.updated_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-700">Email Verified:</span>
                                        <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${
                                            user.email_verified_at
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {user.email_verified_at ? 'Yes' : 'No'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Form Actions */}
                        <div className="flex justify-end space-x-4 pt-6 border-t">
                            <Link
                                href={route('admin.users')}
                                className="btn-outline"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="btn-primary flex items-center"
                            >
                                <Save className="w-4 h-4 mr-2" />
                                {processing ? 'Saving...' : (isEditing ? 'Update User' : 'Create User')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    )
}
