<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Portfolio;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $portfolios = [
            [
                'title' => 'Manufacturing Company ERP Implementation',
                'description' => 'Complete Odoo implementation for a mid-size manufacturing company, resulting in 40% efficiency improvement and streamlined operations.',
                'client_name' => 'TechManufacturing Inc.',
                'project_date' => now()->subMonths(3),
                'technologies' => ['Odoo ERP', 'Python', 'PostgreSQL', 'Docker'],
                'images' => ['/assets/images/1.jpg'],
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 1
            ],
            [
                'title' => 'E-commerce Digital Marketing Campaign',
                'description' => 'Strategic digital marketing campaign that increased online sales by 150% within 6 months through targeted SEO and PPC strategies.',
                'client_name' => 'FashionForward Store',
                'project_date' => now()->subMonths(6),
                'technologies' => ['Google Ads', 'Facebook Marketing', 'SEO', 'Analytics'],
                'images' => ['/assets/images/2.jpg'],
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 2
            ],
            [
                'title' => 'Educational Institution Security System',
                'description' => 'Biometric access control system implementation for enhanced security and attendance management across multiple campuses.',
                'client_name' => 'Metro University',
                'project_date' => now()->subMonths(9),
                'technologies' => ['Biometric Devices', 'Access Control', 'Database Management', 'Mobile App'],
                'images' => ['/assets/images/1.jpg'],
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 3
            ],
            [
                'title' => 'Healthcare Management System',
                'description' => 'Custom healthcare management solution with patient records, appointment scheduling, and billing integration.',
                'client_name' => 'City Medical Center',
                'project_date' => now()->subMonths(12),
                'technologies' => ['Laravel', 'Vue.js', 'MySQL', 'API Integration'],
                'images' => ['/assets/images/2.jpg'],
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 4
            ]
        ];

        foreach ($portfolios as $portfolio) {
            Portfolio::create($portfolio);
        }
    }
}
