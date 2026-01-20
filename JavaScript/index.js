    // Initialize state variables
    let errorCount = 0;
    let lockoutTime = 0;
    let currentLockoutDuration = 15; // Starting lockout duration
    const MAX_LOCKOUT_DURATION = 60; // Maximum lockout duration in seconds
    let timerInterval;

    // Load saved state from localStorage
    function loadState() {
        const savedErrorCount = localStorage.getItem('errorCount');
        const savedLockoutTime = localStorage.getItem('lockoutTime');
        const savedCurrentLockoutDuration = localStorage.getItem('currentLockoutDuration');

        if (savedErrorCount) errorCount = parseInt(savedErrorCount);
        if (savedLockoutTime) lockoutTime = parseInt(savedLockoutTime);
        if (savedCurrentLockoutDuration) currentLockoutDuration = parseInt(savedCurrentLockoutDuration);

        if (lockoutTime > 0) {
            disableLogin(true);
            document.getElementById('countdown').style.display = 'block';
            startLockoutTimer();
        }
    }

    // Function to validate the form (simplified)
    function validateForm() {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();


                // Check if username and password are at least 2 characters long
        if (username.length < 2) {
            alert("Username must be at least 3 characters long.");
            return false; // Stop form submission
        }
        if (username.length > 20) {
            alert("Username must not exceed 20 characters long.");
            return false; // Stop form submission
        }
        if (password.length < 2) {
            alert("Password must be at least 6 characters long.");
            return false; // Stop form submission
        }


        if (lockoutTime > 0) {
            alert(`Access denied! Please wait ${lockoutTime} seconds.`);
            return false;
        }

        
        // Regular expressions for different combinations
        const onlyLetters = /^[a-zA-Z]+$/;  // Only letters
        const onlyNumbers = /^[0-9]+$/;    // Only numbers
        const lettersAndNumbers = /^[a-zA-Z0-9]+$/;  // Letters and numbers (no symbols)
        const hasSymbols = /[!@#$%^&*(),.?":{}|<>]/;  // Symbols
        const lettersAndSymbols = /^[a-zA-Z!@#$%^&*(),.?":{}|<>]+$/;  // Letters and symbols (no numbers)
        const numbersAndSymbols = /^[0-9!@#$%^&*(),.?":{}|<>]+$/;  // Numbers and symbols (no letters)
        const allCombinations = /^[a-zA-Z0-9!@#$%^&*(),.?":{}|<>]+$/;  // Letters, numbers, and symbols
    
        // Check the username for specific patterns


            if (lockoutTime > 0) {
                alert(`Access denied! Please wait ${lockoutTime} seconds.`);
                return false;
            }
            return true; // Allow all inputs
    }

    // Handle login failure
    function handleLoginFailure() {
        errorCount++;
        localStorage.setItem('errorCount', errorCount);
        console.log(`Error Count: ${errorCount}`); // Debugging
        
        if (errorCount === 1){
            alert("Wrong Username or Password!");
        }

        if (errorCount === 2) {
            alert("You have made 2 consecutive log-in fails. Please check your credentials.");
            document.getElementById('forgot-password').style.display = 'block';
        }

        if (errorCount === 3) {
            alert("You have made 3 consecutive log-in fails. Please try again later.");
            console.log("Lockout initiated."); // Debugging
            lockoutTime = currentLockoutDuration;

            if (lockoutTime > MAX_LOCKOUT_DURATION) {
                lockoutTime = MAX_LOCKOUT_DURATION;
            }
            localStorage.setItem('lockoutTime', lockoutTime);
            disableLogin(true);
            startLockoutTimer();
            disableRegisterLink(true);
            DisableRegisterLink(true);
            disableRegisterLink2(true);
            loginlink(true);
            disablehome(true);
        }
    }

    // Disable the login button
    function disableLogin(isDisabled) {
        const loginBtn = document.getElementById('login-btn');
        loginBtn.disabled = isDisabled;
    }

    // Start the lockout timer
    function startLockoutTimer() {
        const timeLeftElement = document.getElementById('time-left');
        const countdown = document.getElementById('countdown');

        countdown.style.display = 'block'; // Make sure countdown is visible
        timeLeftElement.innerText = lockoutTime;

        timerInterval = setInterval(() => {
            if (lockoutTime > 0) {
                lockoutTime--;
                timeLeftElement.innerText = lockoutTime;
                localStorage.setItem('lockoutTime', lockoutTime);
            } else {
                clearInterval(timerInterval);
                disableLogin(false);
                countdown.style.display = 'none';
                errorCount = 0; // Reset error count
                localStorage.removeItem('errorCount'); // Clear error count from localStorage
                currentLockoutDuration = Math.min(currentLockoutDuration * 2, MAX_LOCKOUT_DURATION); // Update lockout duration for next failure
                localStorage.setItem('currentLockoutDuration', currentLockoutDuration); // Save the new duration
            }
        }, 1000);
    }

    // Load the state when the page loads
    window.onload = function () {
        preventBack(); // Prevent back navigation
        loadState();

        // Handle form submission
        document.querySelector('.LoginForm').addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent the default form submission

            if (!validateForm()) {
                return; // If validation fails, stop here
            }

            // Get the username and password from the form
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Perform AJAX request to PHP script
            const formData = new FormData();
            formData.append('username', username);
            formData.append('pass', password);
            formData.append('sub', ''); // Include the submit button value

            fetch('', { // Assuming the PHP file is the same as the form action
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (!data.success) {
                    handleLoginFailure(); // Call your JavaScript function
                } else {
                    // Handle successful login
                    console.log("Login successful."); // Debugging log
                    errorCount = 0; // Reset error count
                    lockoutTime = 0; // Reset lockout time
                    clearInterval(timerInterval); // Clear any existing timer
                    document.getElementById('countdown').style.display = 'none'; // Hide countdown
                    localStorage.removeItem('lockoutTime'); // Clear lockout time from localStorage
                    localStorage.removeItem('errorCount'); // Clear error count from localStorage
                    currentLockoutDuration = 15; // Reset current lockout duration
                    localStorage.setItem('currentLockoutDuration', currentLockoutDuration); // Save new duration
                    window.location.href = 'home.php'; // Redirect after successful login
                    disableRegisterLink(false);
                    DisableRegisterLink(false);
                    disableRegisterLink2(false);
                    loginlink(false);
                    disablehome(false);
                }
            })
            .catch(error => {
                console.error('Error:', error);
            });
        });
    };




    function DisableRegisterLink(isDisabled) {
        const registerLink = document.getElementById('register-link');
    
        // Set styles and behavior
        registerLink.style.pointerEvents = isDisabled ? 'none' : 'auto'; // Disable or enable click
        registerLink.style.color = isDisabled ? 'gray' : 'brown'; // Change appearance based on state
    
        // Save the state to local storage
        if (isDisabled) {
            localStorage.setItem('registerLinkDisabled', true);
        } else {
            localStorage.removeItem('registerLinkDisabled'); // Remove state when enabling
        }
    }

    function disableRegisterLink(isDisabled) {
        const registerLink = document.getElementById('login-btn');
    
        // Set styles and behavior
        registerLink.style.pointerEvents = isDisabled ? 'none' : 'auto'; // Disable or enable click
        registerLink.style.color = isDisabled ? 'gray' : 'brown'; // Change appearance based on state
    
        // Save the state to local storage
        if (isDisabled) {
            localStorage.setItem('registerLinkDisabled', true);
        } else {
            localStorage.removeItem('registerLinkDisabled'); // Remove state when enabling
        }
    }
    
    // Check and apply the state on page load
    document.addEventListener('DOMContentLoaded', function () {
        const isDisabled = localStorage.getItem('registerLinkDisabled') === 'true'; // Get the saved state
        disableRegisterLink(isDisabled);
        DisableRegisterLink(isDisabled) // Apply the state
    });
    
    function startLockoutTimer() {
        const timeLeftElement = document.getElementById('time-left');
        const countdown = document.getElementById('countdown');
    
        countdown.style.display = 'block'; // Make sure countdown is visible
        timeLeftElement.innerText = lockoutTime;
    
        timerInterval = setInterval(() => {
            if (lockoutTime > 0) {
                lockoutTime--;
                timeLeftElement.innerText = lockoutTime;
                localStorage.setItem('lockoutTime', lockoutTime);
            } else {
                clearInterval(timerInterval);
                disableLogin(false);
                countdown.style.display = 'none';
    
                // Reset error count and lockout state
                errorCount = 0;
                localStorage.removeItem('errorCount');
                currentLockoutDuration = Math.min(currentLockoutDuration * 2, MAX_LOCKOUT_DURATION); // Update lockout duration for next failure
                localStorage.setItem('currentLockoutDuration', currentLockoutDuration); // Save the new duration
    
                // Enable the register link
                disableRegisterLink(false);
                DisableRegisterLink(false);
    
                // Reset lockout state
                lockoutTime = 0;
                localStorage.removeItem('lockoutTime'); // Clear lockout time from localStorage
            }
        }, 1000);
    }
    
    

    function disableRegisterLink2(isDisabled) {
        const registerLink = document.getElementById('register-link2');
        registerLink.style.pointerEvents = isDisabled ? 'none' : 'auto'; // Disable or enable click
        registerLink.style.color = isDisabled ? 'gray' : 'blue'; // Change appearance based on state
    }

    function disablehome(isDisabled) {
        const registerLink = document.getElementById('home-link');
        registerLink.style.pointerEvents = isDisabled ? 'none' : 'auto'; // Disable or enable click
        registerLink.style.color = isDisabled ? 'gray' : 'blue'; // Change appearance based on state
    }


    function preventBack() {
        setInterval(function() {
            window.history.pushState(null, null, window.location.href);
        }, 100);
    }


    function togglePassword() {
        const passwordField = document.getElementById('password');
        const showPasswordCheckbox = document.getElementById('showPassword');
    
        if (showPasswordCheckbox.checked) {
            passwordField.type = "text";
        } else {
            passwordField.type = "password";
        }
    }
    