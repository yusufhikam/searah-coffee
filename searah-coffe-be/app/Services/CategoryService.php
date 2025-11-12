<?php


namespace App\Services;

use App\Interfaces\CategoryRepositoryInterface;
use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class CategoryService{

    protected $categoryRepositoy;

    public function __construct(CategoryRepositoryInterface $categoryRepository){
        $this->categoryRepositoy = $categoryRepository;
    }
    

    public function all(array $filters){
        return $this->categoryRepositoy->all($filters);
    }


    public function allPrimaryCategories():Collection{
        return $this->categoryRepositoy->allPrimaryCategories();
    }

    public function create(int $userId, array $data):Category{

        $user = User::findOrFail($userId);
        
        if($user->role !== 'admin'){
            throw new \Exception('Unauthorized');
        }

        return $this->categoryRepositoy->create($data);
    }


    public function update(int $userId,int $categoryId, array $data):Category{
        $user = User::findOrFail($userId);

        if($user->role !== 'admin'){
            throw new \Exception('Unauthorized');
        }

        return $this->categoryRepositoy->update($categoryId, $data);
    }


    public function delete(int $userId, int $categoryId): Category{
        $user = User::findOrFail($userId);

        if(!$user ||$user->role !== 'admin'){
            throw new \Exception('Unauthorized');
        }

        return $this->categoryRepositoy->delete($categoryId);
    }
}