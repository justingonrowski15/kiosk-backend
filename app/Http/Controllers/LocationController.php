<?php

namespace App\Http\Controllers;

use App\Models\Location;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LocationController extends Controller
{
    public function index()
    {
        $locations = Location::all();
        return Inertia::render('Locations/Index', compact('locations'));
    }

    public function create()
    {
        return Inertia::render('Locations/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'address' => 'required',
            'status' => 'required',
        ]);

        Location::create($request->all());
        return Inertia::location(route('locations.index'));
    }

    public function edit(Location $location)
    {
        return Inertia::render('Locations/Edit', compact('location'));
    }

    public function update(Request $request, Location $location)
    {
        $request->validate([
            'name' => 'required',
            'address' => 'required',
            'status' => 'required',
        ]);

        $location->update($request->all());
        return Inertia::location(route('locations.index'));
    }

    public function destroy(Location $location)
    {
        $location->delete();
        return Inertia::location(route('locations.index'));
    }
}