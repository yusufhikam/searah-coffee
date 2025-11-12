<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $batch = 10000;

        for($i = 0; $i < 100; $i++){
            $product = Product::factory()->count($batch)->make()->toArray();

            DB::table('products')->insert($product);
        }
    }
}