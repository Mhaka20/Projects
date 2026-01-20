<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Forgot Password</title>
    <link rel="stylesheet" href="../LoginCSS/forgot.css">
</head>

<body>
    <!-- <video autoplay muted loop class="background-video">
        <source src="../images/cback.mp4" type="video/mp4">
    </video> -->

    <div class="container">
        <form id="forgot-password-form" action="validate.php" method="POST">
            <div class="form-group">
                <label for="user">Username:</label>
                <input type="text" id="user" name="user" required>
            </div>

            <div class="form-group">
                <label for="secret_key">Name of your first pet (Secret Key):</label>
                <input type="text" id="secret_key" name="secret_key" required>
            </div>

            <input type="submit" value="Verify Secret Key">
        </form>
        <p class="login-link">
            Already have an account? <a href="../php/index.php">Login</a>
        </p>
    </div>

    <div class="footer">
        <h4>&copy; All Rights Reserved 2024, SANJARCO</h4>
    </div>
</body>

</html>
