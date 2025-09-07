import { Head } from '@inertiajs/react'
import Layout from '@/Layouts/Layout'
import { useState, useEffect } from 'react'
import { X, Filter, Grid, List, Star, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'

export default function Gallery({ galleries, categories }) {
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedAlbum, setSelectedAlbum] = useState(null)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)
    const [viewMode, setViewMode] = useState('grid')
    const [isPlaying, setIsPlaying] = useState(false)

    const filteredGalleries = selectedCategory === 'all' 
        ? galleries 
        : galleries.filter(gallery => gallery.category === selectedCategory)

    const openAlbum = (gallery, imageIndex = 0) => {
        setSelectedAlbum(gallery)
        setCurrentImageIndex(imageIndex)
    }

    const closeAlbum = () => {
        setSelectedAlbum(null)
        setCurrentImageIndex(0)
        setIsPlaying(false)
    }

    const nextImage = () => {
        if (selectedAlbum && selectedAlbum.images) {
            setCurrentImageIndex((prev) => 
                prev < selectedAlbum.images.length - 1 ? prev + 1 : 0
            )
        }
    }

    const prevImage = () => {
        if (selectedAlbum && selectedAlbum.images) {
            setCurrentImageIndex((prev) => 
                prev > 0 ? prev - 1 : selectedAlbum.images.length - 1
            )
        }
    }

    const toggleSlideshow = () => {
        setIsPlaying(!isPlaying)
    }

    // Keyboard navigation
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (!selectedAlbum) return

            switch (e.key) {
                case 'ArrowLeft':
                    e.preventDefault()
                    prevImage()
                    break
                case 'ArrowRight':
                    e.preventDefault()
                    nextImage()
                    break
                case 'Escape':
                    e.preventDefault()
                    closeAlbum()
                    break
                case ' ':
                    e.preventDefault()
                    toggleSlideshow()
                    break
            }
        }

        if (selectedAlbum) {
            document.addEventListener('keydown', handleKeyPress)
            return () => document.removeEventListener('keydown', handleKeyPress)
        }
    }, [selectedAlbum, currentImageIndex])

    // Slideshow auto-play
    useEffect(() => {
        if (isPlaying && selectedAlbum && selectedAlbum.images) {
            const interval = setInterval(() => {
                setCurrentImageIndex((prev) => 
                    prev < selectedAlbum.images.length - 1 ? prev + 1 : 0
                )
            }, 3000) // 3 seconds per image

            return () => clearInterval(interval)
        }
    }, [isPlaying, selectedAlbum])

    return (
        <Layout>
            <Head title="Gallery - Magool Tech Solutions" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
                    <div className="container mx-auto px-4">
                        <div className="text-center">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4">
                                Our Gallery
                            </h1>
                            <p className="text-xl text-green-100 max-w-2xl mx-auto">
                                Explore our portfolio of projects, events, and achievements
                            </p>
                        </div>
                    </div>
                </section>

                {/* Filters and Controls */}
                <section className="py-8 bg-white border-b">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            {/* Category Filter */}
                            <div className="flex items-center gap-4">
                                <Filter className="w-5 h-5 text-gray-600" />
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => setSelectedCategory('all')}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                            selectedCategory === 'all'
                                                ? 'bg-green-600 text-white'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                    >
                                        All
                                    </button>
                                    {categories.map((category) => (
                                        <button
                                            key={category}
                                            onClick={() => setSelectedCategory(category)}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                                selectedCategory === category
                                                    ? 'bg-green-600 text-white'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* View Mode Toggle */}
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded ${
                                        viewMode === 'grid'
                                            ? 'bg-green-600 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                                >
                                    <Grid className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded ${
                                        viewMode === 'list'
                                            ? 'bg-green-600 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                                >
                                    <List className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Gallery Grid */}
                <section className="py-12">
                    <div className="container mx-auto px-4">
                        {filteredGalleries.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="text-gray-400 mb-4">
                                    <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">No images found</h3>
                                <p className="text-gray-600">Try selecting a different category.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                                {filteredGalleries.map((gallery) => {
                                    const mainImage = gallery.images && gallery.images.length > 0 ? gallery.images[0] : null;
                                    const imageSrc = mainImage ? (mainImage.startsWith('http') ? mainImage : `/storage/${mainImage}`) : null;
                                    
                                    return (
                                        <div 
                                            key={gallery.id} 
                                            className="group relative bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
                                            onClick={() => openAlbum(gallery)}
                                        >
                                            {/* Album Cover Image */}
                                            <div className="aspect-square relative overflow-hidden">
                                                {imageSrc ? (
                                                    <img
                                                        src={imageSrc}
                                                        alt={gallery.title}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                            e.target.nextSibling.style.display = 'flex';
                                                        }}
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                                        <div className="text-center text-gray-400">
                                                            <Star className="w-12 h-12 mx-auto mb-2" />
                                                            <p className="text-sm">No images</p>
                                                        </div>
                                                    </div>
                                                )}
                                                
                                                {/* Fallback for broken images */}
                                                <div className="hidden w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 items-center justify-center">
                                                    <div className="text-center text-gray-400">
                                                        <Star className="w-12 h-12 mx-auto mb-2" />
                                                        <p className="text-sm">Image not found</p>
                                                    </div>
                                                </div>

                                                {/* Album Info Overlay */}
                                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-end">
                                                    <div className="p-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                        <h3 className="font-semibold text-lg mb-1">{gallery.title}</h3>
                                                        <p className="text-sm opacity-90">
                                                            {gallery.images ? gallery.images.length : 0} photos
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Image Count Badge */}
                                                {gallery.images && gallery.images.length > 1 && (
                                                    <div className="absolute top-3 right-3 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full">
                                                        {gallery.images.length}
                                                    </div>
                                                )}

                                                {/* Category Badge */}
                                                {gallery.category && (
                                                    <div className="absolute top-3 left-3 bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                                                        {gallery.category}
                                                    </div>
                                                )}

                                                {/* Featured Badge */}
                                                {gallery.is_featured && (
                                                    <div className="absolute bottom-3 right-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                                        <Star className="w-3 h-3" />
                                                        Featured
                                                    </div>
                                                )}
                                            </div>

                                            {/* Album Description */}
                                            {gallery.description && (
                                                <div className="p-3">
                                                    <p className="text-sm text-gray-600 line-clamp-2">{gallery.description}</p>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </section>
            </div>

            {/* Album Modal - Google Photos Style */}
            {selectedAlbum && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
                    <div className="relative w-full h-full flex flex-col">
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 bg-black bg-opacity-50 text-white">
                            <div>
                                <h3 className="text-xl font-semibold">{selectedAlbum.title}</h3>
                                <p className="text-sm opacity-75">
                                    {currentImageIndex + 1} of {selectedAlbum.images.length}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={toggleSlideshow}
                                    className="p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-75 transition-colors"
                                >
                                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                                </button>
                                <button
                                    onClick={closeAlbum}
                                    className="p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-75 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Main Image */}
                        <div className="flex-1 flex items-center justify-center relative">
                            {selectedAlbum.images && selectedAlbum.images[currentImageIndex] && (
                                <img
                                    src={selectedAlbum.images[currentImageIndex].startsWith('http') 
                                        ? selectedAlbum.images[currentImageIndex] 
                                        : `/storage/${selectedAlbum.images[currentImageIndex]}`}
                                    alt={`${selectedAlbum.title} - Image ${currentImageIndex + 1}`}
                                    className="max-w-full max-h-full object-contain"
                                />
                            )}

                            {/* Navigation Arrows */}
                            {selectedAlbum.images && selectedAlbum.images.length > 1 && (
                                <>
                                    <button
                                        onClick={prevImage}
                                        className="absolute left-4 p-3 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-colors"
                                    >
                                        <ChevronLeft className="w-6 h-6" />
                                    </button>
                                    <button
                                        onClick={nextImage}
                                        className="absolute right-4 p-3 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-colors"
                                    >
                                        <ChevronRight className="w-6 h-6" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Thumbnail Strip */}
                        {selectedAlbum.images && selectedAlbum.images.length > 1 && (
                            <div className="p-4 bg-black bg-opacity-50">
                                <div className="flex gap-2 overflow-x-auto">
                                    {selectedAlbum.images.map((imagePath, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentImageIndex(index)}
                                            className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                                                index === currentImageIndex
                                                    ? 'border-white'
                                                    : 'border-transparent hover:border-gray-400'
                                            }`}
                                        >
                                            <img
                                                src={imagePath.startsWith('http') ? imagePath : `/storage/${imagePath}`}
                                                alt={`Thumbnail ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Album Info */}
                        {selectedAlbum.description && (
                            <div className="p-4 bg-black bg-opacity-50 text-white">
                                <p className="text-sm opacity-90">{selectedAlbum.description}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </Layout>
    )
}
