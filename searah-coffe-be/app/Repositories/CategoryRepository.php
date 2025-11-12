<?php


namespace App\Repositories;


use App\Interfaces\CategoryRepositoryInterface;
use App\Models\Category;
use Illuminate\Database\Eloquent\Collection;

class CategoryRepository implements CategoryRepositoryInterface{

    public function all(array $filters){

        $categories = Category::with(['parent', 'children']);
        
        if(!empty($filters['search'])){
            $categories->where(
                'name', 
                'LIKE',
                 '%'.$filters['search'].'%');
        }

        return $categories->get();
    }

    public function allPrimaryCategories():Collection{
        $categories = Category::with(['parent', 'children'])->whereNot('parent_id', null)
                                // ->orderBy('name', 'asc')
                                ->orderBy('parent_id', 'asc')
                                ->get();
        return $categories;
    }


    public function create(array $data):Category{

        return Category::create([
            'name' => $data['name'],
            'parent_id' => $data['parent_id'] ?? null,
        ]);
    }

    public function update(int $id, array $data):Category{
        $category = Category::findOrFail($id);
        
        $category->update($data);

        return $category->fresh();
    }

    public function delete(int $id):Category{

        $category = Category::findOrFail($id);
        $category->delete();

        return $category;
    }
}