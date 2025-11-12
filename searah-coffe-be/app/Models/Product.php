<?php

namespace App\Models;

use Cviebrock\EloquentSluggable\Sluggable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
     use Sluggable, HasFactory;
    protected $fillable = [
        'name',
        'slug',
        'category_id',
        'description',
        'price',
        'thumbnail'
    ];

    public function sluggable(): array{
        return [
                'slug' => [
                    'source' => 'name',
                    'onUpdate' => true // Update slug while on update data
                ]
            ];
    }

    // Customizing the primary key 
    public function getRouteKeyName(){
        return 'slug';
    }


    public function category(): BelongsTo{
        return $this->belongsTo(Category::class);
    }

    public function productImages(): HasMany{
        return $this->hasMany(ProductImage::class);
    }
}