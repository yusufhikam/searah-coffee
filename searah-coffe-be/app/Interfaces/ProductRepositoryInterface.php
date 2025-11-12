<?php

namespace App\Interfaces;

use App\Models\Product;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;

interface ProductRepositoryInterface
{
    public function all(array $filters):LengthAwarePaginator;

    /**
     * * GET ALL PRODUCTS [menus] FOR PUBLIC 
    */
    public function allPublic(array $filters):LengthAwarePaginator;

    public function signature():Collection;

    public function create(array $data):Product;

    public function findById(int $id):Product;


    public function update(int $id, array $data):Product;

    public function delete(int $id):Product;
}