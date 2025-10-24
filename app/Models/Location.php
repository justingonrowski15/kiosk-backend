<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'address', 'status'];

    public function therapists()
    {
        return $this->hasMany(Therapist::class);
    }

    public function checkIns()
    {
        return $this->hasMany(CheckIn::class);
    }
}