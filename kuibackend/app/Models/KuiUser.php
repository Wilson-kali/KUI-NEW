<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class KuiUser extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'reg_no',
        'year_of_study',
        'email',
        'category',
        'email_verified_at',
        'is_active'
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'is_active' => 'boolean'
    ];
}