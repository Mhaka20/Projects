<?php
session_start();
include('connection.php');  // Include your DB connection script

// Check if the session is active
if (!isset($_SESSION['username'])) {
    // If no session exists, redirect to the forgot password page
    header('Location: forgot.php');
    exit();
}

// Process the password update
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $new_password = $_POST['new-pass'];
    $confirm_password = $_POST['confirm-pass'];
    $username = $_SESSION['username'];

    // Check if passwords match
    if ($new_password === $confirm_password) {
        // Hash the new password (use password_hash() for better security)
        $hashed_password = password_hash($new_password, PASSWORD_BCRYPT);

        // Prepare the SQL query using mysqli
        $query = "UPDATE signinfo SET pass = ? WHERE user = ?";
        $stmt = $conn->prepare($query);
        $stmt->bind_param("ss", $hashed_password, $username);

        // Execute the query
        if ($stmt->execute()) {
            // Successfully updated password
            // Display success message using JavaScript
            echo "<script>
                    alert('Password has been updated successfully.');
                    window.location.href = '../php/index.php'; // Redirect to login page after 2 seconds
                  </script>";
            exit();
        } else {
            echo '<div style="background-color: white; color: red; padding: 10px; border: 1px solid red;">Error updating password: ' . $stmt->error . '</div>';
        }
    } else {
        echo '<div style="background-color: white; color: red; padding: 10px; border: 1px solid red;">Passwords do not match. Please try again.</div>';
    }
}
?>




<!DOCTYPE html>
    <html lang="en">
    <head>
        <title>Log-In Form</title>
        <link rel="stylesheet" href="../LoginCSS/update.css">
        <link rel="shot icon" type="x-icon" href="../images/coffeeicon.png">
        <script src="../JavaScript/validate-password.js"></script>
        <style>
            body {
                background-image: url('../images/cafe2.jpg');
                background-size: cover;
                animation: fadeInAnimation 2s ease-in-out forwards;
            }
    
            @keyframes fadeInAnimation {
                0% { opacity: 0; }
                100% { opacity: 5; }
            }
        </style>
    </head>
    <body style="height: 300px;">


            <form class="main-form" action="update-password.php" method="POST" onsubmit="return validatePassword()">
                <div class="form-group">
                    <label for="new-pass">New Password:</label>
                    <input class="user" type="password" id="new-pass" name="new-pass" required>
                </div>

                <div class="form-group2">
                    <label for="confirm-pass">Confirm Password:</label>
                    <input class="user" type="password" id="confirm-pass" name="confirm-pass" required>
                </div>

                <input class="sub-bot" type="submit" value="Update Password">


    </body>
    </html>