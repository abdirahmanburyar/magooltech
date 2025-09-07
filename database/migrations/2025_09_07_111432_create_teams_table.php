<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('teams', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('position');
            $table->text('bio')->nullable();
            $table->string('avatar')->nullable(); // Changed to nullable for file upload
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->json('social_links')->nullable(); // LinkedIn, Twitter, etc.
            
            // Professional fields
            $table->text('qualifications')->nullable(); // Educational background
            $table->json('certifications')->nullable(); // Array of certifications
            $table->json('skills')->nullable(); // Array of skills
            $table->integer('experience_years')->nullable(); // Years of experience
            $table->string('department')->nullable(); // Department/Division
            $table->string('location')->nullable(); // Office location
            $table->date('join_date')->nullable(); // Date joined company
            $table->text('achievements')->nullable(); // Notable achievements
            $table->json('languages')->nullable(); // Languages spoken
            $table->text('interests')->nullable(); // Personal interests
            
            $table->boolean('is_active')->default(true);
            $table->boolean('is_featured')->default(false); // Featured team member
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('teams');
    }
};
