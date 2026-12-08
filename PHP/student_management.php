
<?php

$file = "students.json";

// Load students from JSON file
function loadStudents($file)
{
    $data = file_get_contents($file);
    return json_decode($data, true); }

// Save students to JSON file
function saveStudents($file, $students)
{
    $data = json_encode($students);
    file_put_contents($file, $data); }

// Add student
function addStudent(&$students, $file)
{   echo "enter-ID: ";
    $id = (int) trim(fgets(STDIN));

    echo "enter name: ";
    $name = trim(fgets(STDIN));

    echo "enter age: ";
    $age = (int) trim(fgets(STDIN));

    echo "enter Grade: ";
    $grade = trim(fgets(STDIN));

    $students[] = [
        "id" => $id,
        "name" => $name,
        "age" => $age,
        "grade" => $grade
    ];

    saveStudents($file, $students);

    echo "Student added successfully\n";
}

// Display students
function displayStudents($students)
{ print_r($students); }

// Search student
function searchStudent($students)
{   echo "enter student id: ";
    $id = (int) trim(fgets(STDIN));

    foreach ($students as $student) {
        if ($student["id"] == $id) {
            print_r($student);
            return;
        }
    }
    echo "Student not found\n";
}

// Update student
function updateStudent(&$students, $file)
{
    echo "Enter ID to update: ";
    $id = (int) trim(fgets(STDIN));

    foreach ($students as &$student) {
        if ($student["id"] == $id) {

            echo "enter name: ";
            $student["name"] = trim(fgets(STDIN));

            echo "ebter age: ";
            $student["age"] = (int) trim(fgets(STDIN));

            echo "enter new Grade: ";
            $student["grade"] = trim(fgets(STDIN));

            saveStudents($file, $students);

            echo "Student updated successfully\n";
            unset($student);
            return;
        }
    }

    unset($student);
    echo "Student not found\n";
}

// Delete student
function deleteStudent(&$students, $file)
{
    echo "Enter ID to delete: ";
    $id = (int) trim(fgets(STDIN));

    foreach ($students as $index => $student) {
        if ($student["id"] == $id) {

            unset($students[$index]);

            $students = array_values($students);

            saveStudents($file, $students);

            echo "Student deleted successfully\n";
            return;
        }
    }

    echo "Student not found\n";
}


$students = loadStudents($file);

while (true) {
    echo "\n";
    echo "1. add Student\n";
    echo "2. display Students\n";
    echo "3. Search Student\n";
    echo "4. update Student\n";
    echo "5. delete Student\n";
    echo "6. exit\n";

    echo "Enter:";
    $choice = trim(fgets(STDIN));

    switch ($choice) {

        case 1:
            addStudent($students, $file);
            break;

        case 2:
            displayStudents($students);
            break;

        case 3:
            searchStudent($students);
            break;

        case 4:
            updateStudent($students, $file);
            break;

        case 5:
            deleteStudent($students, $file);
            break;

        case 6:
            exit("Exited\n");

        default:
            echo "Invalid choice\n";
    }
}

?>
