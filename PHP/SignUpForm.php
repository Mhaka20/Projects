<?php
include 'connection.php'; // Make sure connection.php has your PDO setup

try {
    $db = new PDO('mysql:host=localhost;dbname=coffeeuser', 'coffeeuser', 'password');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    // Handle connection errors
    echo 'Connection failed: ' . $e->getMessage();
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Sign-In Form</title>
    <link rel="stylesheet" href="../PHP/script.php?dir=LoginCSS&file=SignUpcopy.css">
    <link rel="shortcut icon" type="image/x-icon" href="../images/coffeeicon.png">


</head>
<body>


    <div class="header">
        <h1 style="color: white; text-shadow: 1px 1px black; font-size:50px; margin-top: -5px;">Register to CafeConnect</h1>
        <div class="home"></div>
        <div class="login">
            <a href="index.php" class="loginpath">Login</a>
        </div>
        <div class="home">
            <a  class="homepath">Home</a>
        </div>
    </div>
    
    
    <form class="Content" method="post" action="" onsubmit="return validateForm() && validateAge()">
        <img src="../images/line.png" class="line">
        <img src="../images/cafe2.jpg" class="cafeimg">
        <h2 class="signname" style="color: brown;">Registration Form</h2>    
        <div class="SignUpForm">
            <h3 class="personal" style="position: absolute; margin-top: -380px; color: brown;">Personal Info. ------------------------------------------------------------------------------------------------------------------------------------------------------------------</h3>
            <h3 class="personal" style="position: absolute; margin-top: -120px; color: brown;">Contact Info. ---------------------------------------------------------------------------------------------------------------------------------------------------------------------</h3>
            <h3 class="personal" style="position: absolute; margin-top:  120px; color: brown;">Address --------------------------------------------------------------------------------------------------------------------------------------------------------------------------</h3>
            <h4 class="idl">ID Number:</h4>
            <h4 class="fl">First Name:</h4>
            <h4 class="ll">Last Name:</h4>
            <h4 class="ml">Middle Initial</h4><h5 class="ml" style="color: red; margin-left: 780px;">(Optional)</h5>
            <h4 class="eml">Email Add:</h4>
            <h4 class="ul">Username:</h4>
            <h4 class="pl">Password:</h4>
            <h4 class="rpl">Re-Type password:</h4>
            <h4 class="zl">ZipCode:</h4>
            <h4 class="Pul">Purok:</h4>
            <h4 class="bl">Barangay:</h4>
            <h4 class="cml">City/Municipality:</h4>
            <h4 class="Prol">Province:</h4>
            <h4 class="cl">Country:</h4>

            <div class="div1">
                <input id="id_main" class="id_main" name="id_main" placeholder="xxxx-xxxx" value="<?php echo isset($_POST['id_main']) ? $_POST['id_main'] : ''; ?>" >
                <input  id="fname" class="fname" name="fname" placeholder="" value="<?php echo isset($_POST['fname']) ? $_POST['fname'] : ''; ?>" >
                <input  id="lname" class="lname" name="lname" placeholder=""value="<?php echo isset($_POST['lname']) ? $_POST['lname'] : ''; ?>" >
                <input  id="mi" class="mi" name="mi" placeholder=""value="<?php echo isset($_POST['mi']) ? $_POST['mi'] : ''; ?>">
                <h5 class="El">Extension Name</h5><label class="exname">(optional)</label>
                <input id="Ename" class="Ename" name="Ename" placeholder="eg. Jr. Sr. II,III,IV, etc." value="<?php echo isset($_POST['Ename']) ? $_POST['Ename'] : ''; ?>">


            </div>
                <script>
                            // Set a timer to remove the error message after a few seconds
                            setTimeout(function() {
                                var errorMessage = document.getElementById('error-message');
                                if (errorMessage) {
                                    errorMessage.classList.remove('show-error');
                                }
                            }, 10000); // Message will disappear after 5 seconds
                            </script>
                            <script>// JavaScript function to close the error message when the OK button is clicked
                        function closeError() {
                            var errorMessage = document.querySelector('.error-message');
                            if (errorMessage) {
                                errorMessage.classList.remove('show-error');
                            }
                        }
                 </script>

            <div class="div2">
                <input  id="email" class="email" name="email" placeholder="" value="<?php echo isset($_POST['email']) ? $_POST['email'] : ''; ?>" >
                <input  id="user" class="user" name="user" placeholder="" value="<?php echo isset($_POST['user']) ? $_POST['user'] : ''; ?>" >
                <?php
    // Path to your JavaScript file
    $filename = '../JavaScript/script.js'; // Adjust the path as necessary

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
                <input  type="password" id="pass" class="pass" name="pass"  value="<?php echo isset($_POST['pass']) ? $_POST['pass'] : ''; ?>"onkeyup="checkPasswordStrength()">
                <div class="displayget" style=" position: absolute; margin-top: 40px; font-weight: 100;"  >
                    <div id="password-strength" style="font-size: 14px; color: red;"></div>
                </div>
                <input  type="password" id="repass" class="repass" name="repass" value="<?php echo isset($_POST['repass']) ? $_POST['repass'] : ''; ?>">
                <div id="is-valid-confirmpassword" style="color: red;"></div> <!-- Move this for better visibility -->

               <div class="zipbox" style="position: absolute;"><input  id="zip" class="zip" name="zip" placeholder="" value="<?php echo isset($_POST['zip']) ? $_POST['zip'] : ''; ?>" ></div> <input   class="zip" style="display: none;" placeholder="" value="<?php echo isset($_POST['zip']) ? $_POST['zip'] : ''; ?>" >

                <div class="showpass">
                    <input type="checkbox" id="showPassword" onclick="togglePassword()"> 
                    <label for="showPassword">Show Password</label>
                </div>
            </div>






            <div class="div3">
                <input  id="Purok" class="Purok" name="Purok" placeholder="" value="<?php echo isset($_POST['Purok']) ? $_POST['Purok'] : ''; ?>" >
                <input  id="Barranggay" class="Barranggay" name="Barranggay" placeholder="" value="<?php echo isset($_POST['Barranggay']) ? $_POST['Barranggay'] : ''; ?>" >
                <input  id="CM" class="CM" name="CM" placeholder="" value="<?php echo isset($_POST['CM']) ? $_POST['CM'] : ''; ?>" >
                <input  id="Province" class="Province" name="Province" placeholder="" value="<?php echo isset($_POST['Province']) ? $_POST['Province'] : ''; ?>" >
                <input  id="Country" class="Country" name="Country" placeholder="" value="<?php echo isset($_POST['Country']) ? $_POST['Country'] : ''; ?>" >
            </div>
            <style>
                        body {
            background-image: url('../images/cafe2.jpg');
            background-size: cover;
            animation: fadeInAnimation 2s ease-in-out forwards;
            margin: 0;
            padding: 0;
        }

        @keyframes fadeInAnimation {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }

        /* Styling for the error message box */
        .error-message {
        position: fixed;
        margin-top: -20px;
        top: 20px;                  /* Slightly lower from top */
        left: 50%;
        transform: translateX(-50%);
        background-color: white;  /* Light red background (alert-like) */
        border: 1px solid gray;  /* Light red border */
        color: black;             /* Dark red text (error color) */
        padding: 20px;              /* Increased padding for a larger message */
        font-size: 15px;
        height: 100px;
        justify-content: center;
        border-radius: 5px;
        width: 400px;
        z-index: 9999;
        display: none;              /* Initially hidden */
        box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1); /* Slight shadow to make it pop */
        }

        .local{
        font-weight: bold;
        }

        /* Show the error message */
        .show-error {
        display: block;
        animation: slideDown 0.5s ease-out; /* Slide down and fade out */
        }
        @keyframes slideDown {
        0% { top: -50px; }
        100% { top: 0; }
        }

        /* Styling for the "OK" button */
        .close-btn {
        background-color: blue;  /* Green background */
        color: white;               /* White text */
        border: none;
        padding: 5px 15px;
        text-align: center;
        text-decoration: none;
        margin-top: 20px;
        display: inline-block;
        font-size: 14px;
        cursor: pointer;
        border-radius: 5px;
        margin-left: 325px;
        width: 70px;
        height: 30px
        }

        /* Hover effect for the button */
        .close-btn:hover {
        background-color: rgb(5, 5, 144);
        }


        @keyframes fadeOut {
            0% { opacity: 1; }
            100% { opacity: 0; top: -50px; }
        }
                    </style>
            <div class="div4">
                <div class="sexobx">
                    <label style="font-weight: bold;" for="">Sex:</label>
                    <select id="sex" class="sex" name="sex" value="<?php echo isset($_POST['sex']) ? $_POST['sex'] : ''; ?>" >
                     <option>Male</option>
                       <option>Female</option>
                   </select>
                   <label for=""style="font-weight: bold;">Birth Date:</label>
                   <input style="height: 30px; border-radius: 20px;" type="date" id="bd" name="bd" class="bd" value="<?php echo isset($_POST['bd']) ? $_POST['bd'] : ''; ?>" >
                   <div id="age-error" style="color: red; font-weight: bold;"></div>
                </div> 
                <input id="sk" class="sk" name="sk" placeholder="Favorate Color(Secret Key)" value="<?php echo isset($_POST['sk']) ? $_POST['sk'] : ''; ?>" style="display: none;">
            </div>

        </div>

        <div class="SignUp">
            <button class="RegisterBB" type="submit" name="Sign">Register</button>
        </div>
    </form>

<?php

// Check if the required POST variables are set
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['Sign'])) {
    // Collect and sanitize form data
    $id_main = $_POST['id_main'];  // Remove any extra whitespace
    $fname = $_POST['fname'];
    $lname = $_POST['lname'];
    $mi = $_POST['mi'];
    $Ename = $_POST['Ename'];
    $user = $_POST['user'];
    $pass = $_POST['pass'];
    $email = $_POST['email'];
    $zip = $_POST['zip'];
    $Purok = $_POST['Purok'];
    $Barranggay = $_POST['Barranggay'];
    $CM = $_POST['CM'];
    $Province = $_POST['Province'];
    $Country = $_POST['Country'];
    $sex = $_POST['sex'];
    $bd = $_POST['bd']; // Birthday
    $sk = $_POST['sk'];

    // Check if the username already exists
    $sql = "SELECT COUNT(*) FROM signinfo WHERE user = :user";
    $stmt = $db->prepare($sql);
    $stmt->bindValue(':user', $user);
    $stmt->execute();
    $userExists = $stmt->fetchColumn();

    // Check if the ID already exists
    $sql = "SELECT COUNT(*) FROM signinfo WHERE id_main = :id_main";
    $stmt = $db->prepare($sql);
    $stmt->bindValue(':id_main', $id_main);
    $stmt->execute();
    $idExists = $stmt->fetchColumn();

        // Check if the email already exists
        $sql = "SELECT COUNT(*) FROM signinfo WHERE email = :email";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(':email', $email);
        $stmt->execute();
        $emailexist = $stmt->fetchColumn();

    // Output response based on checks
    if ($idExists > 0) {
        echo '<div class="error-message show-error"><div class="local" >Localhost says</div><br>ID Number Already Exist <button class="close-btn" onclick="closeError()">OK</button></div>';
    } else if ($userExists > 0) {
        echo '<div class="error-message show-error"><div class="local" >Localhost says</div><br>Username Already Exist <button class="close-btn" onclick="closeError()">OK</button></div>';
    }  else if ($emailexist > 0) {
        echo '<div class="error-message show-error"><div class="local" >Localhost says</div><br>Email Address Already Exist <button class="close-btn" onclick="closeError()">OK</button></div>';
    }
    else {
        // Hash the password for storage
        $hashedPassword = password_hash($pass, PASSWORD_DEFAULT);

        // Prepare the SQL query for insertion
        $sql = "INSERT INTO signinfo (id_main, fname, lname, mi, Ename, user, pass, email, zip, Purok, Barranggay, CM, Province, Country, sex, bd, sk) 
                VALUES (:id_main, :fname, :lname, :mi, :Ename, :user, :pass, :email, :zip, :Purok, :Barranggay, :CM, :Province, :Country, :sex, :bd, :sk)";
        try {
            $stmt = $db->prepare($sql);

            // Bind parameters
            $stmt->bindValue(':id_main', $id_main);
            $stmt->bindValue(':fname', $fname);
            $stmt->bindValue(':lname', $lname);
            $stmt->bindValue(':mi', $mi);
            $stmt->bindValue(':Ename', $Ename);
            $stmt->bindValue(':user', $user);
            $stmt->bindValue(':pass', $hashedPassword);
            $stmt->bindValue(':email', $email);
            $stmt->bindValue(':zip', $zip);
            $stmt->bindValue(':Purok', $Purok);
            $stmt->bindValue(':Barranggay', $Barranggay);
            $stmt->bindValue(':CM', $CM);
            $stmt->bindValue(':Province', $Province);
            $stmt->bindValue(':Country', $Country);
            $stmt->bindValue(':sex', $sex);
            $stmt->bindValue(':bd', $bd);
            $stmt->bindValue(':sk', $sk);

            // Execute the statement
            $stmt->execute();

               // After successful registration
            
            echo '<script>
                window.location.href = "index.php?registration_success=true"; // Redirect to index with a query string
            </script>';


        } catch (PDOException $e) {
            echo 'Error: ' . $e->getMessage();
        }
    }
}
?>




            <div class="footer">

<h4 class="all">@All Rights Recieved 2024, Registration Form</h4>



</body>

<script src=".../JavaScript/Script.js"></script>
</html>


