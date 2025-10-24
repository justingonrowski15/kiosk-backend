<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <title>New Check-In</title>
</head>

<body
    style="margin:0; padding:0; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color:#f3f4f6;">

    <div
        style="max-width:600px; margin:40px auto; background-color:#ffffff; border-radius:12px; padding:24px; box-shadow:0 4px 6px rgba(0,0,0,0.1); color:#1f2937;">

        <!-- Header with Icon -->
        <div style="display:flex; align-items:center; margin-bottom:24px;">
            <img src="{{ asset('images/checkin-icon.png') }}" alt="Check-In Icon"
                style="width:60px; height:60px; margin-right:16px;">
            <h1 style="font-size:24px; font-weight:700; margin:0;">New Check-In Alert</h1>
        </div>

        <!-- Greeting -->
        <p style="margin-bottom:16px;">Hello <strong>{{ $checkin->therapist->name }}</strong>,</p>

        <p style="margin-bottom:24px;">
            A new check-in has been recorded details:
        </p>

        <!-- Details Box -->
        <div style="background-color:#e5e7eb; padding:16px; border-radius:8px; margin-bottom:24px;">
            <p style="margin:4px 0;"><strong>Location:</strong> {{ $checkin->location->name }}</p>
            <p style="margin:4px 0;"><strong>Status:</strong> {{ $checkin->status }}</p>
            <p style="margin:4px 0;"><strong>Time:</strong> {{ $checkin->created_at->format('d M Y, H:i') }}</p>
        </div>

        <p style="margin-top:0;">Thanks,<br>{{ config('app.name') }}</p>

    </div>

</body>

</html>
