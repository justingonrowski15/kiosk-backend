<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use App\Models\CheckIn;

class CheckInNotification extends Mailable
{
    use Queueable, SerializesModels;

    public $checkin;

    public function __construct(CheckIn $checkin)
    {
        $this->checkin = $checkin;
    }

    public function build()
    {
        return $this->subject('New Check-In Notification')
            ->markdown('emails.checkin'); // Use your Blade template
    }
}