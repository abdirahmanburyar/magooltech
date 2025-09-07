<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Post;
use App\Models\User;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        // Create a user if none exists
        $user = User::firstOrCreate(
            ['email' => 'admin@magooltech.com'],
            [
                'name' => 'Admin User',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );

        $posts = [
            [
                'title' => 'The Future of ERP Systems in 2025',
                'excerpt' => 'Exploring emerging trends and technologies that will shape ERP systems in the coming year.',
                'content' => 'The enterprise resource planning (ERP) landscape is evolving rapidly, with new technologies and approaches reshaping how businesses manage their operations. In 2025, we can expect to see significant advancements in AI integration, cloud-native solutions, and user experience design that will make ERP systems more intuitive and powerful than ever before.',
                'status' => 'published',
                'is_featured' => true,
                'published_at' => now()->subDays(5),
                'user_id' => $user->id
            ],
            [
                'title' => 'Digital Marketing Strategies for Small Businesses',
                'excerpt' => 'Essential digital marketing tactics that small businesses can implement to grow their online presence.',
                'content' => 'Small businesses often struggle with limited resources when it comes to digital marketing. However, with the right strategies and tools, even small businesses can compete effectively in the digital space. This comprehensive guide covers everything from SEO basics to social media marketing and paid advertising.',
                'status' => 'published',
                'is_featured' => true,
                'published_at' => now()->subDays(10),
                'user_id' => $user->id
            ],
            [
                'title' => 'Biometric Security: Beyond Fingerprints',
                'excerpt' => 'An overview of advanced biometric technologies and their applications in modern security systems.',
                'content' => 'Biometric security has come a long way from simple fingerprint recognition. Today\'s systems incorporate facial recognition, iris scanning, voice authentication, and even behavioral biometrics to provide multi-layered security solutions. This article explores the latest developments in biometric technology.',
                'status' => 'published',
                'is_featured' => true,
                'published_at' => now()->subDays(15),
                'user_id' => $user->id
            ]
        ];

        foreach ($posts as $post) {
            Post::create($post);
        }
    }
}
