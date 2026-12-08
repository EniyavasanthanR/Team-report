<?php
// student details and grade calculation

$std_name = readline("Enter student name: ");
$std_age = (int)readline("Enter student age: ");

function calculateGrade($std_mark) {
if ($std_mark >= 90) {
    echo "Grade: A\n";
} elseif ($std_mark >= 80) {
    echo "Grade: B\n";
} elseif ($std_mark >= 70) {
    echo "Grade: C\n";
} elseif ($std_mark >= 60) {
    echo "Grade: D\n";
} else {
    echo "Grade: F\n";
}

}
for ($i = 0; $i < 5; $i++) {
    $std_mark = (int)readline("Enter the mark:");

    calculateGrade($std_mark);
    
}