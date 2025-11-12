<?php


namespace App\Repositories;

use App\Interfaces\ProductRepositoryInterface;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;

class ProductRepository implements ProductRepositoryInterface{

    public function all(array $filters): LengthAwarePaginator{
        $products = Product::with(['productImages', 'category'])->orderBy('created_at', 'desc');
        
        if(!empty($filters['search'])){
            $products->where('name', 'LIKE', '%'.$filters['search'].'%');
        }

        return $products->paginate(10);
    }


    /**
     * * GET ALL PRODUCTS [menus] FOR PUBLIC
    */

    public function allPublic(array $filters):LengthAwarePaginator{

        $products = Product::with([
                                'productImages:id,product_id,path', 
                                'category:id,name,parent_id,slug', 
                                'category.parent:id,name,slug'
                            ]);

        // todo : filter by search
        if(!empty($filters['search'])){
            $products->where('name', 'LIKE', '%'.$filters['search'].'%')
                     ->orWhereHas('category', function ($query) use ($filters) {
                        $query->where('name', 'LIKE', '%'.$filters['search'].'%');
                     });

        }


        if(!empty($filters['category'])){
            $products->whereHas('category', function ($query) use ($filters) {
                $query->where('slug', 'LIKE', '%'.$filters['category'].'%');
            })->orWhereHas('category.parent', function ($query) use ($filters) {
                $query->where('slug', 'LIKE', '%'.$filters['category'].'%');
            });
        }

        // filter perbandingan harga terendah hingga tertinggi
        if(!empty($filters['min_price']) && !empty($filters['max_price'])){
            $products->whereBetween('price', [$filters['min_price'], $filters['max_price']])
                     ->orderBy('price', 'asc');
        }

        // filter harga terendah
        if(!empty($filters['min_price']) && empty($filters['max_price'])){
            $products->where('price', '>=', $filters['min_price'])
                    ->orderBy('price', 'asc');
        }

        // filter harga tertinggi
        if(empty($filters['min_price']) && !empty($filters['max_price'])){
            $products->where('price', '<=', $filters['max_price'])
                    ->orderBy('price', 'asc');
        }

        return $products->orderBy('created_at', 'desc')->paginate(10);
    }

    public function signature():Collection{

        // get 3 signature products by most sold
        // sementara menggunakan latest
        $signatureProduct = Product::with(['productImages', 'category:id,name,slug'])
                                    ->whereHas('category', function ($query) {
                                        $query->where('name', 'coffee based');
                                                // ->orWhere('name', '')
                                    })
                                    ->orderBy('created_at', 'desc')
                                    ->limit(3)->get();


        return $signatureProduct;
    }


    public function create(array $data):Product{

        $product = Product::create($data);
        
        return $product;
    }


    public function findById(int $id):Product{
        return Product::findOrFail($id);
    }

    // public function show(int $id):Product


    public function update(int $id, array $data):Product{
        $product = Product::findOrFail($id);
        $product->update($data);

        return $product->fresh();
    }


    public function delete(int $id):Product{
        $product = Product::findOrFail($id);
        $product->delete();

        return $product;
    }


}