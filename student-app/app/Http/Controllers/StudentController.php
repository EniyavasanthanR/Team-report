<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStudentRequest;
use App\Http\Requests\UpdateStudentRequest;
use App\Models\Course;
use App\Models\Student;
use Illuminate\Http\RedirectResponse;
use Illuminate\View\View;

class StudentController extends Controller
{
    // Display all students
    public function index(): View
    {
        $students = Student::with('course')
            ->latest()
            ->get();

        return view('students.index', compact('students'));
    }

    // Display student creation form
    public function create(): View
    {
        $courses = Course::orderBy('course_name')->get();

        return view('students.create', compact('courses'));
    }

    // Store a new student
    public function store(StoreStudentRequest $request): RedirectResponse
    {
        Student::create($request->validated());

        return redirect()
            ->route('students.index')
            ->with('success', 'Student created successfully.');
    }

    // Display a single student
    public function show(Student $student): View
    {
        $student->load('course');

        return view('students.show', compact('student'));
    }

    // Display edit form
    public function edit(Student $student): View
    {
        $courses = Course::orderBy('course_name')->get();

        return view('students.edit', compact('student', 'courses'));
    }

    // Update student
    public function update(
        UpdateStudentRequest $request,
        Student $student
    ): RedirectResponse {
        $student->update($request->validated());

        return redirect()
            ->route('students.index')
            ->with('success', 'Student updated successfully.');
    }

    // Delete student
    public function destroy(Student $student): RedirectResponse
    {
        $student->delete();

        return redirect()
            ->route('students.index')
            ->with('success', 'Student deleted successfully.');
    }
    public function courses(): JsonResponse
    {
        $courses = Course::all();

        return response()->json([
            'data' => $courses
        ]);
    }

}