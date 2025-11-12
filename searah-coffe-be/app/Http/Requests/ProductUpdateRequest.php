<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductUpdateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
   public function rules(): array
    {            
        return [
            'name' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'price' => 'required|integer',
            'thumbnail' => "nullable|image|mimes:jpeg,png,jpg|max:2048",
            'description' => 'required|string',
            'product_images.*' => 'nullable|image|mimes:jpeg,png,jpg|max:2048'
        ];
    }

    public function messages():array{
        return [
            'name.required' => 'Name is required',
            'category_id.required' => 'Category is required',
            'price.required' => 'Price is required',
            'thumbnail.required' => 'Thumbnail is required',
            'thumbnail.image' => 'The file must be an image',
            'thumbnail.mimes' => 'The file allowed is only JPEG, PNG, JPG',
            'thumbnail.max' => 'The file size must be less than 2MB',
            'product_images.*.image' => 'The file must be an image',
            'product_images.*.mimes' => 'The file allowed is only JPEG, PNG, JPG',
            'product_images.*.max' => 'The file size must be less than 2MB',
            'description.required' => 'Description is required',
        ];
    }
}