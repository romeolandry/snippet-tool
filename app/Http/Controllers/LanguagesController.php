<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Languages;
use App\Http\Resources\LanguageResource;
use App\Http\Requests\StorelanguagesRequest;
use App\Http\Requests\UpdatelanguagesRequest;

class LanguagesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        return Inertia::render('languages/index',[
            'collection' => LanguageResource::collection(Languages::paginate(10))
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorelanguagesRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(languages $languages)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(languages $languages)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatelanguagesRequest $request, languages $languages)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(languages $languages)
    {
        //
    }
}
