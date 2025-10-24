<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Therapist;

class TherapistController extends Controller
{
    public function byLocation($id)
    {
        $therapists = Therapist::where('location_id', $id)->get();
        return response()->json($therapists);
    }
}