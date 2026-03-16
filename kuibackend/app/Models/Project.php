<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'suggested_by',
        'status',
        'selection_period_id'
    ];

    public function selectionPeriod()
    {
        return $this->belongsTo(SelectionPeriod::class);
    }
}