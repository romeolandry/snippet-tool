<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\Languages;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        User::firstOrCreate(
            ['email' => 'kamgoche@yahoo.com'],
            [
                'name' => 'Romeo Kamgo',
                'password' => Hash::make('kamgoche@yahoo.com'),
                'email_verified_at' => now(),
            ]
        );

        $languages = [
            ['name' => 'JavaScript', 'code_prefix' => 'js'],
            ['name' => 'PHP', 'code_prefix' => 'php'],
            ['name' => 'Python', 'code_prefix' => 'python'],
            ['name' => 'Bash', 'code_prefix' => 'bash'],
            ['name' => 'jQuery', 'code_prefix' => 'jquery'],
        ];

         Languages::factory()->createMany($languages);
    }
}
