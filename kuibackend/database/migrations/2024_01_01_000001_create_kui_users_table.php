<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('kui_users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('reg_no')->unique();
            $table->string('year_of_study');
            $table->string('email')->unique();
            $table->string('category');
            $table->timestamp('email_verified_at')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('kui_users');
    }
};