<?php

namespace App\Http\Controllers;

use App\Models\CheckIn;
use App\Models\Therapist;
use App\Models\Location;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CheckInController extends Controller
{
    public function index()
    {
        $checkIns = CheckIn::with('therapist', 'location')->get();
        return Inertia::render('CheckIns/Index', compact('checkIns'));
    }

    public function create()
    {
        $therapists = Therapist::all();
        $locations = Location::all();
        return Inertia::render('CheckIns/Create', compact('therapists', 'locations'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'therapist_id' => 'required|exists:therapists,id',
            'location_id' => 'required|exists:locations,id',
            'status' => 'required|in:present,absent',
        ]);

        CheckIn::create($request->all());
        return Inertia::location(route('check-ins.index'));
    }

    public function edit(CheckIn $checkIn)
    {
        $therapists = Therapist::all();
        $locations = Location::all();
        return Inertia::render('CheckIns/Edit', compact('checkIn', 'therapists', 'locations'));
    }

    public function update(Request $request, CheckIn $checkIn)
    {
        $request->validate([
            'therapist_id' => 'required|exists:therapists,id',
            'location_id' => 'required|exists:locations,id',
            'status' => 'required|in:present,absent',
        ]);

        $checkIn->update($request->all());
        return Inertia::location(route('check-ins.index'));
    }

    public function destroy(CheckIn $checkIn)
    {
        $checkIn->delete();
        return Inertia::location(route('check-ins.index'));
    }
}