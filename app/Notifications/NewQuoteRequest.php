<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\DatabaseMessage;
use App\Models\QuoteRequest;

class NewQuoteRequest extends Notification
{
    use Queueable;

    protected $quoteRequest;

    /**
     * Create a new notification instance.
     */
    public function __construct(QuoteRequest $quoteRequest)
    {
        $this->quoteRequest = $quoteRequest;
    }

    /**
     * Get the notification's delivery channels.
     */
    public function via(object $notifiable): array
    {
        // We will store this notification in the database
        return ['database'];
    }

    /**
     * Get the array representation of the notification.
     */
    public function toDatabase(object $notifiable): array
    {
        return [
            'quote_id' => $this->quoteRequest->id,
            'customer_name' => $this->quoteRequest->name,
            'message' => "New quote request submitted by {$this->quoteRequest->name}!",
            'link' => route('admin.quotes.show', $this->quoteRequest->id),
        ];
    }
}