import React from 'react'
import { Head } from '@inertiajs/react'
import Header from '@/Components/Layout/Header'
import Footer from '@/Components/Layout/Footer'

export default function Layout({ children, title }) {
    return (
        <>
            <Head title={title} />
            <div className="min-h-screen bg-gray-50">
                <Header />
                <main>
                    {children}
                </main>
                <Footer />
            </div>
        </>
    )
}
