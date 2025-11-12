<?php

namespace App\Services;

use App\Interfaces\ProductRepositoryInterface;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class ProductService {
    public function __construct(protected ProductRepositoryInterface $productRepository){}

    public function all(array $filters){
        return $this->productRepository->all($filters);
    }

    /**
     * * GET ALL PRODUCTS [menus] FOR PUBLIC
    */

    public function allPublic(array $filters){
        return $this->productRepository->allPublic($filters);
    }

    public function signature():Collection{
        return $this->productRepository->signature();
    }


    public function store(array $data, array $images,  int $userId ){

        return DB::transaction(function () use($data, $images,  $userId){

            $user = User::findOrFail($userId);

            if($user->role !== 'admin'){
                return response()->json(['message' => 'Forbidden'], 403);
            }

            if(isset($data['thumbnail'])){
               $data['thumbnail'] =  $data['thumbnail']->store('products/thumbnails', 'public');
            }

            $product = $this->productRepository->create($data);

            if(!empty($images)){
                foreach($images as $image){
                    $path = $image->store('products/images', 'public');
    
                    ProductImage::create([
                        'product_id' => $product->id,
                        'path' => $path 
                    ]);
                }
            }

            return $product->load('productImages');
        });
    }

    


    public function update(int $id, array $data, array $images, int $userId){
        $user = User::findOrFail($userId);

        if($user->role !== 'admin'){
            throw new \Exception('Forbidden', 403);
        }

        $product = $this->productRepository->findById($id);
        
        if(isset($data['thumbnail']) && $data['thumbnail'] instanceof UploadedFile){
            // hapus thumbnail lama
            if($product->thumbnail && Storage::disk('public')->exists($product->thumbnail)){
                Storage::disk('public')->delete($product->thumbnail);
            }
            
            // upload thumbnail
            $data['thumbnail'] =  $data['thumbnail']->store('products/thumbnails', 'public');
        } else {
            // agar ketika FE kirim string (thumbnail lama) tidak diupdate
            unset($data['thumbnail']);
        }
        
        $product = $this->productRepository->update($id, $data);
        
        if(!empty($images)){


            // hapus file dari storage
            foreach($product->productImages as $oldImage){
                if(Storage::disk('public')->exists($oldImage->path)){
                    Storage::disk('public')->delete($oldImage->path);
                }
            }

            // hapus data dari database
            $product->productImages()->delete();

            // upload images baru
            $newImages = collect($images)->map(function ($image) use ($product) {
                $path = $image->store('products/images', 'public');
                return [
                    'product_id' => $product->id,
                    'path' => $path
                ];
            });

            ProductImage::query()->insert($newImages->toArray());
        }

        return $product->load('productImages');
    }



    public function delete(int $productId, int $userId){
        $user = User::findOrFail($userId);

        if($user->role !== 'admin'){
            throw new \Exception('Forbidden', 403);
        }

        $product = $this->productRepository->findById($productId);

        if($product->thumbnail && Storage::disk('public')->exists($product->thumbnail)){
            Storage::disk('public')->delete($product->thumbnail);
        }

        foreach($product->productImages as $image){
            if(Storage::disk('public')->exists($image->path)){
                Storage::disk('public')->delete($image->path);
            }
        }        

        return $this->productRepository->delete($productId);
    }
}