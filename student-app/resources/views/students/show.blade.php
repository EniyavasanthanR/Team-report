<!DOCTYPE html>
<html>
<head>
    <title>Student Details</title>
</head>
<body>

    <h1>Student Details</h1>

    <p><strong>ID:</strong> {{ $student->id }}</p>
    <p><strong>Name:</strong> {{ $student->name }}</p>
    <p><strong>Email:</strong> {{ $student->email }}</p>
    <p><strong>Age:</strong> {{ $student->age }}</p>
    <p><strong>Phone Number:</strong> {{ $student->phone_number ?? 'Not provided' }}</p>
    <p><strong>Course:</strong> {{ $student->course->course_name }}</p>
    

    <a href="{{ route('students.index') }}">Back to Students</a>

    <a href="{{ route('students.edit', $student) }}">Edit Student</a>

</body>
</html>