<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreStudentRequest;
use App\Http\Requests\UpdateStudentRequest;
use App\Models\Student;
use Illuminate\Http\JsonResponse;
use OpenApi\Attributes as OA;
use App\Models\Course;
class StudentController extends Controller
{
    /**
     * List all students.
     */
    #[OA\Get(
    path: '/api/students',
    tags: ['Students'],
    summary: 'Get all students',
    description: 'Retrieves all students along with their associated course.',
    security: [['bearerAuth' => []]],
    responses: [
        new OA\Response(
            response: 200,
            description: 'Students retrieved successfully'
        ),
        new OA\Response(
            response: 401,
            description: 'Unauthenticated. Invalid or missing token.'
        )
    ]
)]
    public function index(): JsonResponse
    {
        $students = Student::with('course')->latest()->get();

        return response()->json([
            'message' => 'Students retrieved successfully.',
            'data' => $students,
        ], 200);
    }

    /**
     * Create a new student.
     */
    public function store(StoreStudentRequest $request): JsonResponse
    {
        $student = Student::create($request->validated());

        $student->load('course');

        return response()->json([
            'message' => 'Student created successfully.',
            'data' => $student,
        ], 201);
    }

    /**
     * View a single student.
     */
    public function show(Student $student): JsonResponse
    {
        $student->load('course');

        return response()->json([
            'message' => 'Student retrieved successfully.',
            'data' => $student,
        ], 200);
    }

    /**
     * Update an existing student.
     */
    public function update(
        UpdateStudentRequest $request,
        Student $student
    ): JsonResponse {
        $student->update($request->validated());

        $student->load('course');

        return response()->json([
            'message' => 'Student updated successfully.',
            'data' => $student,
        ], 200);
    }

    /**
     * Delete a student.
     */
    public function destroy(Student $student): JsonResponse
    {
        $student->delete();

        return response()->json([
            'message' => 'Student deleted successfully.',
        ], 200);
    }
    /**
 * Get all available courses.
 */
    public function courses(): JsonResponse
    {
        $courses = Course::all();

        return response()->json([
            'data' => $courses,
        ], 200);
    }
}

