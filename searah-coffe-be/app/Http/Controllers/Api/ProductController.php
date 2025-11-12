<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductRequest;
use App\Http\Requests\ProductUpdateRequest;
use App\Models\Product;
use App\Services\ProductService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProductController extends Controller
{
    public function __construct(protected ProductService $productService){}

    public function index(Request $request) {
        $filters = $request->only([
            'search'
        ]);
        
        $products = $this->productService->all($filters);


        return response()->json([
            'success' => true,
            'message' => 'List Data Products',
            'data' => $products
        ], 200);
    }


    public function menus(Request $request): JsonResponse{
        $filters = $request->only([
            'search',
            'category',
            'min_price',
            'max_price',
        ]);


        $products = $this->productService->allPublic($filters);

        return response()->json([
            'success' => true,
            'message' => 'List Data Products Menu',
            'data' => $products
        ]);
    }


    public function signature():JsonResponse{
        return response()->json([
            'success' => true,
            'message' => 'Successfully get signature drinks',
            'data' => $this->productService->signature()
        ]);
    }

    public function store(ProductRequest $request, Product $product){
        $data = $request->validated();

        $images = $request->hasFile('product_images') ? $request->file('product_images') : [];

        $userId = Auth::id();
        
        $product= $this->productService->store($data, $images,  $userId);

        return response()->json([
            'success' => true,
            'message' => 'Product Created Successfully',
            'data' => $product
        ], 201); 
    }


   

    public function show(Product $product){
        $detailProduct = $product->load(['category', 'productImages']);

        return response()->json([
            'success' => true,
            'message' => 'Detail Product',
            'data' => $detailProduct
        ], 200);
    }


    public function update(ProductUpdateRequest $request, int $productId){
        $data = $request->validated();
    
        $images = $request->hasFile('product_images') ? $request->file('product_images') : [];

        $userId = Auth::id();

        $product = $this->productService->update($productId, $data, $images, $userId);

        return response()->json([
            'success' => true,
            'message' => 'Product Updated Successfully',
            'data' => $product
        ], 200);
    }

    public function destroy(int $productId){
        $userId = Auth::id();

        $this->productService->delete($productId, $userId);
        
        return response()->json([
            'success' => true,
            'message' => 'Product Deleted Successfully',
        ], 200);
    }
}