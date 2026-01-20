






<!DOCTYPE html>
    <html lang="en">
    <head>
        <title>Log-In Form</title>
        <link rel="stylesheet" href="../LoginCSS/reset.css">
        <link rel="shot icon" type="x-icon" href="../images/coffeeicon.png">
        <script src="../script.js"></script>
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



            <form class="main-form" id="forgot-password-form" action="validate.php" method="POST">
                <div class="form-group">
                    <label for="user">Username:</label>
                    <input class="user" type="text" id="user" name="user" required>
                </div>

                <div class="form-group2">
                    <label for="sk">Name of your Favorate color (Secret Key):</label>
                    <input class="user" type="text" id="sk" name="sk" required>
                </div>

                <input class="sub-bot" type="submit" value="Verify Secret Key">
            </form>
             <p class="login-link">
             Already have an account? <a href="../php/index.php">Login</a>
            </p>


    </body>
    </html>