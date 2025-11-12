<?php

namespace App\Interfaces;

use App\Models\Category;
use Illuminate\Database\Eloquent\Collection;

interface CategoryRepositoryInterface
{
    public function all(array $filters);

    public function allPrimaryCategories():Collection;

    public function create(array $data):Category;

    public function update(int $id, array $data):Category;

    public function delete(int $id):Category;
}