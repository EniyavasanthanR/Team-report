<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateStudentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $student = $this->route('student');

        return [
            'name' => 'required|string|max:100',

            'email' => [
                'required',
                'email',
                'max:150',
                Rule::unique('students', 'email')->ignore($student),
            ],

            'age' => 'required|integer|min:1|max:25',

            'phone_number' => [
                Rule::requiredIf(
                    fn () => (int) $this->input('age') >= 18
                ),
                'nullable',
                'string',
                'max:20',
            ],

            'course_id' => 'required|exists:courses,id',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Student name is required.',

            'email.required' => 'Email address is required.',
            'email.email' => 'Enter a valid email address.',
            'email.unique' => 'This email is already registered.',

            'age.required' => 'Student age is required.',
            'age.min' => 'Age must be at least 1.',
            'age.max' => 'Students above 25 years are not allowed.',

            'phone_number.required' => 'Phone number is required for students aged 18 or above.',
            'phone_number.max' => 'Phone number cannot exceed 20 characters.',

            'course_id.required' => 'Please select a course.',
            'course_id.exists' => 'The selected course does not exist.',
        ];
    }
}