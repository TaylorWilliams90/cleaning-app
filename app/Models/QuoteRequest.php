<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class QuoteRequest extends Model
{
   use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'name',
        'email',
        'phone',
        'address',
        'details',
        'status',
    ];

    /**
     * Get the user that owns the quote request.
     */
    public function user(): BelongsTo
    {
        // This links the 'user_id' column on the quote_requests table to the 'id' on the users table.
        return $this->belongsTo(User::class);
    }
}
