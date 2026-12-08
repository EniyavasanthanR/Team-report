<?php

class Student
{
    public string $name;
    public int $rollNumber;
    public int $marks;

    public function __construct(string $name, int $rollNumber, int $marks)
    {
        $this->name = $name;
        $this->rollNumber = $rollNumber;
        $this->marks = $marks;
    }

    public function registerStudent()
    {
        echo "Student registered \n";
    }

    public function calculateGrade()
    {
        if ($this->marks >= 90) {
            return "A";
        } elseif ($this->marks >= 75) {
            return "B";
        } elseif ($this->marks >= 60) {
            return "C";
        } elseif ($this->marks >= 40) {
            return "D";
        } else {
            return "Fail";
        }
    }

    public function displayDetails()
    {
        echo "name:" . $this->name . "\n";
        echo "roll.no:" . $this->rollNumber . "\n";
        echo "marks:" . $this->marks . "\n";
        echo "grade:" . $this->calculateGrade() . "\n";
    }
}

$student1 = new Student("Ravi", 101, 85);
$student2 = new Student("eniyan", 102, 92);

$student1->registerStudent();
$student1->displayDetails();
echo "\n";
$student2->registerStudent();
$student2->displayDetails();

?>