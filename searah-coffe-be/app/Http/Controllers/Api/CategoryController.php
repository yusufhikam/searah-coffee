<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Services\CategoryService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CategoryController extends Controller
{
    protected $categoryService;

    public function __construct(CategoryService $categoryService){
        $this->categoryService = $categoryService;

        // untuk mendaftarkan method yang tidak perlu authentikasi
        $this->middleware('auth:api')->except(['index', 'show', 'primaryCategories']);
    }

    

    public function index(Request $request):JsonResponse
    {
        $filters = $request->only([
            'search'
        ]);


        return response()->json([
            'success' => true,
            'message' => 'List Data Categories',
            'data' => $this->categoryService->all($filters)
        ]);
    }

    public function primaryCategories():JsonResponse{
        $categories = $this->categoryService->allPrimaryCategories();

        return response()->json([
            'success' => true,
            'message' => "Successfully get primary categories",
            "data" => $categories
        ]);
    }

    public function store(Request $request){
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'parent_id' => 'nullable|exists:categories,id',
        ]);

        $userId = Auth::id();

        $category = $this->categoryService->create($userId, $data);

        return response()->json([
            'success' => true,
            'message' => 'Category created successfully',
            'data' => $category
        ]);
    }


    public function update(Request $request, Category $category){
        $data = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'parent_id' => 'nullable|exists:categories,id',
        ]);

        $userId = Auth::id();

        $updatedCategory = $this->categoryService->update($userId, $category->id, $data);

        return response()->json([
            'success' => true,
            'message' => 'Category updated successfully',
            'data' => $updatedCategory
        ]);
    }


    public function destroy(Category $category){
        $userId = Auth::id();

        $category = $this->categoryService->delete($userId, $category->id);

        return response()->json([
            'success' => true,
            'message' => 'Category deleted successfully',
            'data' => $category
        ]);
    }
}