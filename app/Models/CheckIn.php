<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CheckIn extends Model
{
    use HasFactory;

    protected $fillable = ['therapist_id', 'location_id', 'status'];

    public function therapist()
    {
        return $this->belongsTo(Therapist::class);
    }

    public function location()
    {
        return $this->belongsTo(Location::class);
    }
}