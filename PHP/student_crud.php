
<?php

$host = "localhost";
$port = "5432";
$dbname = "mydatabase";
$username = "postgres";
$password = "postgres";

try {

    // CONNECT TO POSTGRESQL
    $conn = new PDO(
        "pgsql:host=$host;port=$port;dbname=$dbname",
        $username,
        $password
    );

    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    echo "Database connected successfully\n\n";


    // TO DISPLAY ALL STUDENTS
    function displayStudents(PDO $conn): void
    {
        $sql = "SELECT * FROM student";

        $stmt = $conn->prepare($sql);
        $stmt->execute();

        $students = $stmt->fetchAll(PDO::FETCH_ASSOC);

        if (count($students) > 0) {

            foreach ($students as $student) {
                echo "ID: " . $student["id"] . "\n";
                echo "Name: " . $student["name"] . "\n";
                echo "Email: " . $student["email"] . "\n";
                echo "Age: " . $student["age"] . "\n";
                echo "\n";
            }

        } else {
            echo "No student records found.\n";
        }

        echo "\n";
    }


    // CREATE TABLE
    $sql = "CREATE TABLE IF NOT EXISTS student (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        age INT NOT NULL
    )";

    $conn->exec($sql);

    echo "Student table created successfully\n";
    displayStudents($conn);


    // INSERT USER 1
    $sql = "INSERT INTO student (name, email, age)
            VALUES (:name, :email, :age)
            RETURNING id";

    $stmt = $conn->prepare($sql);

    $stmt->execute([
        "name" => "Arun",
        "email" => "arun@gmail.com",
        "age" => 22
    ]);

    $arunId = $stmt->fetchColumn();

    echo "Arun inserted successfully\n";
    displayStudents($conn);


    // INSERT USER 2
    $sql = "INSERT INTO student (name, email, age)
            VALUES (:name, :email, :age)
            RETURNING id";

    $stmt = $conn->prepare($sql);

    $stmt->execute([
        "name" => "Eniyan",
        "email" => "eniyan@gmail.com",
        "age" => 22
    ]);

    $eniyanId = $stmt->fetchColumn();

    echo "Eniyan inserted successfully\n";
    displayStudents($conn);


    // UPDATE ARUN
    $sql = "UPDATE student
            SET name = :name,
                email = :email,
                age = :age
            WHERE id = :id";

    $stmt = $conn->prepare($sql);

    $stmt->execute([
        "name" => "Arun Kumar",
        "email" => "arunkumar@gmail.com",
        "age" => 23,
        "id" => $arunId
    ]);

    echo "Arun updated successfully\n";
    displayStudents($conn);


    // DELETE ARUN
    $sql = "DELETE FROM student WHERE id = :id";

    $stmt = $conn->prepare($sql);

    $stmt->execute([
        "id" => $arunId
    ]);

    echo "Arun deleted successfully\n";
    displayStudents($conn);


} catch (PDOException $e) {

    echo "Database Error: " . $e->getMessage() . "\n";

}

?>
