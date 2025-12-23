<?php

namespace Database\Seeders;

use App\Models\Languages;
use Illuminate\Database\Seeder;

class LanguagesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $languages = [
            ['name' => 'JavaScript', 'code_prefix' => 'js'],
            ['name' => 'PHP', 'code_prefix' => 'php'],
            ['name' => 'Python', 'code_prefix' => 'python'],
            ['name' => 'Bash', 'code_prefix' => 'bash'],
            ['name' => 'jQuery', 'code_prefix' => 'jquery'],
        ];

         Languages::factory()->createMany($languages);

        // foreach ($languages as $language) {
        //     Languages::firstOrCreate($language);
        // }
    }
}
