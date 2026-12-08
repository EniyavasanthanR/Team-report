<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class StudentController extends Controller
{
    public function index()
    {
        return "Student List";
    }

    public function show()
    {
        return "Student Details";
    }

    public function create()
    {
        return "Create Student";
    }
}