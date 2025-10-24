<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Therapist extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'location_id', 'email', 'status'];

    public function location()
    {
        return $this->belongsTo(Location::class);
    }

    public function checkIns()
    {
        return $this->hasMany(CheckIn::class);
    }
}