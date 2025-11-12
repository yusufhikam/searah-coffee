<?php

namespace App\Models;

use Cviebrock\EloquentSluggable\Sluggable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{

    use Sluggable;

    
    protected $fillable = [
        'name',
        'parent_id',
        'slug'
    ];


    public function sluggable(): array
    {
        return [
            'slug' => [
                'source' => 'name',
                'onUpdate' => true
            ]
        ];
    }


    public function children():HasMany{
        return $this->hasMany(Category::class, 'parent_id');
    }

    public function parent():BelongsTo{
        return $this->belongsTo(Category::class, 'parent_id');
    }

    public function products():HasMany{
        return $this->hasMany(Product::class);
    }
}