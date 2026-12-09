<!DOCTYPE html>
<html>
<head>
    <title>Add Student</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: 40px auto;
        }

        input, select {
            display: block;
            width: 100%;
            padding: 10px;
            margin: 8px 0 15px;
            box-sizing: border-box;
        }

        button {
            padding: 10px 20px;
            cursor: pointer;
        }

        .error {
            color: red;
        }
    </style>
</head>
<body>

    <h1>Add Student</h1>

    <a href="{{ route('students.index') }}">Back to Students</a>

    <form action="{{ route('students.store') }}" method="POST">
        @csrf

        @include('students._form', [
            'student' => null,
            'buttonText' => 'Create Student'
        ])
    </form>

</body>
</html>