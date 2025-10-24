<?php

namespace App\Http\Controllers;

use App\Models\Therapist;
use App\Models\Location;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TherapistController extends Controller
{
    public function index()
    {
        $therapists = Therapist::with('location')->get();
        return Inertia::render('Therapists/Index', compact('therapists'));
    }

    public function create()
    {
        $locations = Location::all();
        return Inertia::render('Therapists/Create', compact('locations'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'location_id' => 'required|exists:locations,id',
            'email' => 'required|email|unique:therapists,email',
            'status' => 'required|in:Active,Inactive',
        ]);

        Therapist::create($request->all());
        return Inertia::location(route('therapists.index'));
    }

    public function edit(Therapist $therapist)
    {
        $locations = Location::all();
        return Inertia::render('Therapists/Edit', compact('therapist', 'locations'));
    }

    public function update(Request $request, Therapist $therapist)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'location_id' => 'required|exists:locations,id',
            'email' => 'required|email|unique:therapists,email,' . $therapist->id,
            'status' => 'required|in:Active,Inactive',
        ]);

        $therapist->update($request->all());
        return Inertia::location(route('therapists.index'));
    }

    public function destroy(Therapist $therapist)
    {
        $therapist->delete();
        return Inertia::location(route('therapists.index'));
    }
}