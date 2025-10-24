<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\CheckIn;
use App\Models\Therapist;
use App\Mail\CheckInNotification;
use Illuminate\Support\Facades\Mail;

class CheckInController extends Controller
{

    public function store(Request $request)
    {
        $request->validate([
            'therapist_id' => 'required|exists:therapists,id',
            'location_id' => 'required|exists:locations,id',
        ]);

        // Get therapist
        $therapist = Therapist::find($request->therapist_id);

        // Set email (use default if therapist has no email)
        $email = $therapist->email ?? 'default_email@example.com';

        // Create check-in
        $checkIn = CheckIn::create([
            'therapist_id' => $request->therapist_id,
            'location_id' => $request->location_id,
            'status' => 'Checked In',
        ]);

        // Load relationships for email template
        $checkIn->load('therapist', 'location');

        // Send styled email
        Mail::to($email)->send(new CheckInNotification($checkIn));

        // Update therapist status
        $therapist->update(['status' => 'Inactive']);

        return response()->json([
            'message' => 'Check-in created and email sent successfully',
            'checkin' => $checkIn
        ]);
    }
}