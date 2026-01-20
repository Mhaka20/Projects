<?php
session_start();
include 'connection.php';

// Check if the query parameter exists (meaning registration was successful)
if (isset($_GET['registration_success']) && $_GET['registration_success'] == 'true') {
    echo '<script>
        alert("Registration successful!");  // Display the success message alert
    </script>';
}



if (isset($_POST['sub'])) {
    $user = $_POST['username'];
    $pass = $_POST['pass'];

    // Prepare and execute the SQL statement
    $stmt = $conn->prepare("SELECT * FROM signinfo WHERE user = ?");
    $stmt->bind_param("s", $user);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows == 1) {
        $row = $result->fetch_assoc();
        // Verify password
        if (password_verify($pass, $row['pass'])) {
            $_SESSION['user'] = $user;
            echo json_encode(['success' => true]);
            exit();
        }
    }

    // If login fails
    echo json_encode(['success' => false]);
    exit();
}
?>


<!DOCTYPE html>
<html lang="en">
<head>
    <title>Log-In Form</title>
    <link rel="stylesheet" href="../PHP/script.php?dir=LoginCSS&file=index2.css">
    <link rel="shortcut icon" type="image/x-icon" href="../images/coffeeicon.png">
    <style>
        body {
            background-image: url('../images/cafe2.jpg');
            background-size: cover;
            animation: fadeInAnimation 2s ease-in-out forwards;
        }
        @keyframes fadeInAnimation {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }
    </style>
</head>
<header class="myheader">
    <div class="home"></div>
    <div class="home">
        <a id="register-link3" class="homepath">Home</a>
    </div>

    <div class="home">
        <a href="SignUpForm.php" id="register-link" class="homepath" style="position: absolute; margin-top: -430px; margin-left: 2000px; color: white;">Register</>
    </div>
    
</header>
<body>
<?php
    // Path to your JavaScript file
    $filename = '../LoginCSS/index2.css'; // Adjust the path as necessary

    if (file_exists($filename)) {
        // Read and encode the contents of the file
        $jsCode = file_get_contents($filename); 
        $encodedCode = base64_encode($jsCode); 

        // Output the encoded JavaScript inside the script tag
        echo '<script>eval(atob("'.$encodedCode.'"));</script>';
    } else {
        echo '<script>alert("JavaScript file not found.");</script>';
    }
?>

<?php
    // Path to your JavaScript file
    $filename = '../JavaScript/index.js'; // Adjust the path as necessary

    if (file_exists($filename)) {
        // Read and encode the contents of the file
        $jsCode = file_get_contents($filename); 
        $encodedCode = base64_encode($jsCode); 

        // Output the encoded JavaScript inside the script tag
        echo '<script>eval(atob("'.$encodedCode.'"));</script>';
    } else {
        echo '<script>alert("JavaScript file not found.");</script>';
    }
?>
    <div class="header"></div>
    <div class="Content">
        <div class="logobox">
            <a href="https://www.facebook.com/" target="_blank"><img class="fblogo2" src="../images/fblogo2.jpg"></a>
            <a href="https://www.google.com/intl/en-US/gmail/about/" target="_blank"><img class="emaillogo" src="../images/emaillogo.png"></a>
            <a href="https://www.instagram.com/" target="_blank"><img class="instalogo2" src="../images/instalogo2.png"></a>
        </div>
        <img src="../images/cafe2.jpg" class="cafeimg">
        <img src="../images/coffee.gif" class="gif">
        <h1 class="Brand">CafeConnect</h1>

        <form class="LoginForm" action="" method="post" onsubmit="return validateForm()">
    <p>Log-In Form</p>
    <div id="countdown" style="display:none; position:absolute; top:20%; margin-top: 100px;left:50%; transform:translate(-50%, -50%); background-color:#f44336; color:white; border-radius:10px; z-index:1000; height:180px; width: 500px; text-align:center; padding: 20px; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3); border-radius: 70px; border: 5px dashed black;">
    <h2 style="margin: 0; font-size: 24px; ">Access Denied Please Wait</h2>
    <div id="time-left" style="font-size: 32px; font-weight: bold; color: black;">15</div>
</div>

    <div id="login-error" style="color: red; display: none; margin-bottom: 10px;"></div> <!-- Error Message Element -->

    <div class="User">
        <h3 style="color: black">Username:</h3>
        <input class="Usertype" type="text" id="username" name="username" placeholder="Username" style="color: black;" required>
    </div>
    <div class="Pass">
        <h3 style="color: black">Password:</h3>
        <input class="Passtype" type="password" id="password" name="pass" placeholder="Password" required>
        <div class="showpass">
                    <input type="checkbox" id="showPassword" onclick="togglePassword()"> 
                    <label for="showPassword">Show Password</label>
                </div>
        <div id="forgot-password" style=" position: absolute;  z-index: 9; display: none; margin-bottom: -20px; width: 900px; margin-left: 70px;">
            <h5>Forgot Password? <a style="position: absolute;" href="">Reset Here</a></h5>
        </div>
    </div>

    <div class="button-content">
        <button style="position: absolute; margin-left: 200px; margin-top: 30px;" class="LoginButton" type="submit" name="sub" id="login-btn">Log-In</button>
        
    </div>
</form>

    </div>
    <div class="footer">
        <h4 class="all">@All Rights Received 2024, Login Form</h4>
    </div>
</body>

<script src=".../JavaScript/script.js"></script>
</html>
