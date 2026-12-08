<?php

namespace App\Http\Controllers;

class StudentController extends Controller
{
    public function index()
    {
        // Student details
        $students = [
            [
                'id' => 1,
                'name' => 'Arun',
                'email' => 'arun@gmail.com',
                'age' => 22
            ],
            [
                'id' => 2,
                'name' => 'Eniyan',
                'email' => 'eniyan@gmail.com',
                'age' => 22
            ],
            [
                'id' => 3,
                'name' => 'Priya',
                'email' => 'priya@gmail.com',
                'age' => 21
            ],
            [
                'id' => 4,
                'name' => 'Ravi',
                'email' => 'ravi@gmail.com',
                'age' => 23
            ]
        ];

        // Pass student data to the Blade view
        return view('students', compact('students'));
    }
}
