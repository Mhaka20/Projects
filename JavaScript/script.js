function validateForm() {
    // Regular expressions
    const capitalAndLowercaseRegex = /^[A-Z][a-z]*(\s+[A-Z][a-z]*)*$/;
    const lettersOnly = /^[A-Za-z\s]+$/;
    const capital = /^(M{0,4}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})(\s*(Sr\.|Jr\.))?)$/;
    const capitalOnlyRegex = /^[A-Z\s]*$/;
    const LetterBeforeNum = /^[a-zA-Z0-9._]+$/;
    const noNumbers = /^[A-Za-z]*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const doubleSpaceRegex = /\s{2,}/;
    const containsSpaceRegex = /\s/;
    const noSymbolsExceptHyphenAndSpaceRegex = /^[A-Za-z0-9-\s]+$/;
    const numbers = /.*\d.*/;



    // Retrieve values from form fields
    const id_main = document.getElementById('id_main').value;
    const fname = document.getElementById('fname').value;
    const lname = document.getElementById('lname').value;
    const pass = document.getElementById('pass').value;
    const repass = document.getElementById('repass').value;
    const email = document.getElementById('email').value;
    const zip = document.getElementById('zip').value;
    const user = document.getElementById('user').value;
    const Purok = document.getElementById('Purok').value;
    const barangay = document.getElementById('Barranggay').value;
    const CM = document.getElementById('CM').value;
    const province = document.getElementById('Province').value;
    const country = document.getElementById('Country').value;
    const ename = document.getElementById('Ename').value;
    const mi = document.getElementById('mi').value;
    const bd = document.getElementById('bd').value;

    if(!user.match(/^[a-zA-Z][a-zA-Z0-9]*$/)) {
        alert("Username must start with letters before numbers and cannot contain symbols");
        return false;
    }

    if(fname.match(numbers)){
        alert("First Name must not contain numbers");
        return false;
    }
    if(lname.match(numbers)){
        alert("last Name must not contain numbers");
        return false;
    }
    const symbols = /[^a-zA-Z\s]/;  // Matches any character that is NOT a letter or space

    if (lname.match(symbols)) {
        alert("Last name must not contain symbols");
        return false;
    }

    if (fname.match(symbols)) {
        alert("First name must not contain symbols");
        return false;
    }


    if(ename.length  > 5 ){
        alert("Extension Name must be less than 5 characters");
        return false;
    }
    if (pass !== repass) {
        alert("Password must match");
        return false;
    }
    if(containsDoubleSpaces(mi)){
        alert("Middle initial Name should not contain multiple spaces.");
        return false;
    }
    if (fname.startsWith(" ")) {
        alert("First Name cannot start with a space.");
        return false;
    }
    if (lname.startsWith(" ")) {
        alert("Last Name cannot start with a space.");
        return false;
    }
    if (mi[0] === ' ') {
        alert("MI cannot start with a space.");
        return false;
    }
    if(!mi.match(noNumbers)){
        alert("middle initial must not contain numbers");
        return false;
    }
    if(!mi.match(capitalOnlyRegex)){
        alert("middle initial must be capital Letters");
        return false;
    }

    if(!ename.match(capital)){
        alert("Please enter a valid Roman numeral (e.g., II, IV, IX). If including a suffix, it must be 'Sr.' or 'Jr.' in uppercase. No lowercase letters, numbers, or special characters are allowed.");
        return false;
    }

    if(!mi.match(noNumbers)){
        alert("middle initial must not contain numbers");
        return false;
    }
    if(mi.length  > 1 ){
        alert("MI must be Single Letter only");
        return false;
    }

    if(id_main.length < 1 ){
        alert("ID must be filled");
        return false;
    }

    if(bd.length < 1 ){
        alert("Birthdate must be filled");
        return false;
    }
    if(fname.length < 1 ){
        alert("First Name must be filled");
        return false;
    }
    if(fname.length < 2 ){
        alert("First Name minimum is 2 letters Only");
        return false;
    }

    if(fname.length > 20 ){
        alert("First Name maximum is 20 letters Only");
        return false;
    }
    if(lname.length < 1 ){
        alert("Last Name must be filled");
        return false;
    }
    if(lname.length < 2 ){
        alert("Last Name minimum is 2 letters Only");
        return false;
    }

    if(lname.length > 20 ){
        alert("last Name maximum is 20 letters Only");
        return false;
    }
    if(fname.length < 1 ){
        alert("First Name must be filled");
        return false;
    }
    if(lname.length < 1 ){
        alert("Last Name must be filled");
        return false;
    }

    if(email.length < 1 ){
        alert("Email must be filled");
        return false;
    }

    if(user.length < 1 ){
        alert("Username must be filled");
        return false;
    }

    if(user.length < 2 ){
        alert("Username Minimum is 2 only");
        return false;
    }



    if(pass.length < 1 ){
        alert("Password must be filled");
        return false;
    }


    if(Purok.length < 1 ){
        alert("Purok must be filled");
        return false;
    }

    if(barangay.length < 1 ){
        alert("Barangay code must be filled");
        return false;
    }

    if(CM.length < 1 ){
        alert("City/Municipality code must be filled");
        return false;
    }

    if(province.length < 1 ){
        alert("Province code must be filled");
        return false;
    }
    if( country.length < 1 ){
        alert("Country code must be filled");
        return false;
    }



    // Check for repeated letters or multiple spaces in first and last names
    if (hasThreeRepeatedLetters(fname)) {
        alert("First Name should not contain repeated letters.");
        return false;
    }

    if(containsDoubleSpaces(fname)){
        alert("First Name should not contain multiple spaces.");
        return false;
    }

    if (hasThreeRepeatedLetters(lname)) {
        alert("Last Name should not contain repeated letters.");
        return false;
    }
    if(containsDoubleSpaces(lname)){
        alert("Last Name should not contain multiple spaces.");
        return false;
    }
    


    // // Check if ID already exists
    console.log('ID Main:', id_main);  // Debugging line
    if (id_main.length !== 9) {
        alert("ID must be exactly 9 characters.");
        return false;
    }

    if (user.length < 3 || user.length > 20) {
        alert("UserName must be between 3 and 20 characters.");
        return false;
    }


    if (zip.length !== 4) {
        alert("ZIP code must be exactly 4 digits.");
        return false;
    }
    
    // Check if ZIP code contains only numbers
    if (isNaN(zip)) {
        alert("ZIP code must not contain letters.");
        return false;
    }
    
    // Check if ZIP code contains any spaces
    if (/\s/.test(zip)) {
        alert("ZIP code must not contain spaces.");
        return false;
    }

    if (!id_main.match(noSymbolsExceptHyphenAndSpaceRegex)){
        alert("ID must not contain symbols, except for hyphen.");
         return false;
    }

    if (id_main.match(containsSpaceRegex)){
        alert("ID must not contain spaces.");
        return false;
    }

    if (!id_main.match(/^\d{4}-\d{4}$/)) {
        alert("ID must be in the format xxxx-xxxx.");
        return false;
    }
    if(!CM.match(lettersOnly)){
        alert("City/Municiplity must only contain letters.");
        return false;  
    }
    if(!country.match(lettersOnly)){
        alert("Country must only contain letters.");
        return false;  
    }

        // Check for repeated letters or multiple spaces in first and last names
    if (hasThreeRepeatedLetters(fname)) {
        alert("First Name should not contain repeated letters.");
        return false;
    }

    if(containsDoubleSpaces(fname)){
        alert("First Name should not contain multiple spaces.");
        return false;
    }
    
    if (hasThreeRepeatedLetters(lname)) {
        alert("Last Name should not contain repeated letters.");
        return false;
    }
    if(containsDoubleSpaces(lname)){
        alert("Last Name should not contain multiple spaces.");
        return false;
    }

    if (hasThreeRepeatedLetters(Purok)) {
        alert("Purok Name should not contain repeated letters.");
        return false;
    }
    if(containsDoubleSpaces(Purok)){
        alert("Purok Name should not contain multiple spaces.");
        return false;
    }

    if (hasThreeRepeatedLetters(barangay)) {
        alert("barangay Name should not contain repeated letters.");
        return false;
    }
    if(containsDoubleSpaces(barangay)){
        alert("barangay Name should not contain multiple spaces.");
        return false;
    }

    if (hasThreeRepeatedLetters(CM)) {
        alert("city/municipality Name should not contain repeated letters.");
        return false;
    }
    if(containsDoubleSpaces(CM)){
        alert("city/municipality Name should not contain multiple spaces.");
        return false;
    }

    if (hasThreeRepeatedLetters(province)) {
        alert("province Name should not contain repeated letters.");
        return false;
    }
    if(containsDoubleSpaces(province)){
        alert("province Name should not contain multiple spaces.");
        return false;
    }

    if (hasThreeRepeatedLetters(country)) {
        alert("country Name should not contain repeated letters.");
        return false;
    }
    if(containsDoubleSpaces(country)){
        alert("country Name should not contain multiple spaces.");
        return false;
    }





    


    function validateName(fname, lname, Purok, barangay, CM, province, country) {
        // Regex for checking if a word starts with a capital letter followed by lowercase letters
        const capitalAndLowercaseRegex = /^[A-Z][a-z]+$/;
        const capitalAndLowercaseRegex2 = /^[A-Z][a-z]*(?:-[a-zA-Z0-9]+)*(\s\d+)?$/;

    
        // Split names into parts (words)
        const fnameParts = fname.trim().split(" ");
        const lnameParts = lname.trim().split(" ");
        const Purokpart = Purok.trim().split(" ");
        const barangaypart = barangay.trim().split(" ");
        const CMpart = CM.trim().split(" ");
        const provincepart = province.trim().split(" ");
        const countrypart = country.trim().split(" ");
    
    
        // === First Name Validation ===
        // Validate each part of the first name
        

        for (let i = 0; i < fnameParts.length; i++) {

            if (/\d/.test(fnameParts[i][0])) {
                alert(`The word "${fnameParts[i]}" in the First Name should not start with a number.`);
                return false;
            }



            if (!fnameParts[i].match(capitalAndLowercaseRegex2)) {
                alert(`The word "${fnameParts[i]}" in the First Name should start with a capital letter followed by lowercase letters.`);
                return false;
            }
        }
    
        // === Last Name Validation ===
        // Validate each part of the last name
        for (let i = 0; i < lnameParts.length; i++) {
            if (/\d/.test(lnameParts[i][0])) {
                alert(`The word "${lnameParts[i]}" in the Last Name should not start with a number.`);
                return false;
            }

            if (!lnameParts[i].match(capitalAndLowercaseRegex2)) {
                alert(`The word "${lnameParts[i]}" in the Last Name should start with a capital letter followed by lowercase letters.`);
                return false;
            }
        }

        for (let i = 0; i < Purokpart.length; i++) {
            // If the first character is a number (0-9)
            if (/\d/.test(Purokpart[i][0])) {
                // If the string has more than 1 character, check that it's all numbers
                if (Purokpart[i].length > 1 && /[a-zA-Z]/.test(Purokpart[i][1])) {
                    alert(`The word "${Purokpart[i]}" in the Purok Name should not start with a number and contain a letter immediately after.`);
                    return false;
                }
            }
            // If the first character is a letter
            else if (/[a-zA-Z]/.test(Purokpart[i][0])) {
                // Check if the first letter is uppercase and the rest of the string is lowercase
                if (!Purokpart[i].match(capitalAndLowercaseRegex2)) {
                    alert(`The word "${Purokpart[i]}" in the Purok should start with a capital letter followed by lowercase letters.`);
                    return false;
                }
            }
        }

        for (let i = 0; i < barangaypart.length; i++) {
            // If the first character is a number (0-9)
            if (/\d/.test(barangaypart[i][0])) {
                // If the string has more than 1 character, check that it's all numbers
                if (barangaypart[i].length > 1 && /[a-zA-Z]/.test(barangaypart[i][1])) {
                    alert(`The word "${barangaypart[i]}" in the Barangay Name should not start with a number and contain a letter immediately after.`);
                    return false;
                }
            }
            // If the first character is a letter
            else if (/[a-zA-Z]/.test(barangaypart[i][0])) {
                // Check if the first letter is uppercase and the rest of the string is lowercase
                if (!barangaypart[i].match(capitalAndLowercaseRegex2)) {
                    alert(`The word "${barangaypart[i]}" in the Barangay should start with a capital letter followed by lowercase letters.`);
                    return false;
                }
            }
        }

        for (let i = 0; i < CMpart.length; i++) {
            if (/\d/.test(CMpart[i][0])) {
                alert(`The word "${CMpart[i]}" in the Citymunicipality Name should not start with a number.`);
                return false;
            }

            if (!CMpart[i].match(capitalAndLowercaseRegex2)) {
                alert(`The word "${CMpart[i]}" in the City/Municipalty should start with a capital letter followed by lowercase letters.`);
                return false;
            }
        }

        for (let i = 0; i < provincepart.length; i++) {

            if (/\d/.test(provincepart[i][0])) {
                alert(`The word "${provincepart[i]}" in the Province Name should not start with a number.`);
                return false;
            }
            if (!provincepart[i].match(capitalAndLowercaseRegex2)) {
                alert(`The word "${provincepart[i]}" in the Province should start with a capital letter followed by lowercase letters.`);
                return false;
            }
        }


        for (let i = 0; i < countrypart.length; i++) {

            if (/\d/.test(countrypart[i][0])) {
                alert(`The word "${countrypart[i]}" in the Country Name should not start with a number.`);
                return false;
            }
            if (!countrypart[i].match(capitalAndLowercaseRegex2)) {
                alert(`The word "${countrypart[i]}" in the Country should start with a capital letter followed by lowercase letters.`);
                return false;
            }
        }

        
    
        return true; // All validations passed
    }
    

    if (!validateName(fname, lname, Purok, barangay, CM, province, country )) {
        return false;
    }


    if (email && !email.match(emailRegex)) {
        alert("Please enter a valid email address.");
        return false;
    }


    // Validate Purok
    if (Purok.length < 1 || Purok.length > 25) {
        alert("Purok must be between 1 and 25 characters.");
        return false;
    }

    // Validate Barangay
    if (barangay.length < 1 || barangay.length > 25) {
        alert("Barangay must be between 1 and 25 characters.");
        return false;
    }

    // Validate City/Municipality (CM)
    if (CM.length < 2 || CM.length > 25) {
        alert("City/Municipality must be between 2 and 25 characters.");
        return false;
    }

    // Validate Province
    if (province.length < 2 || province.length > 25) {
        alert("Province must be between 2 and 25 characters.");
        return false;
    }

    // Validate Country
    if (country.length < 2 || country.length > 25) {
        alert("Country must be between 2 and 25 characters");
        return false;
    }
    if(!country.match(lettersOnly)){
        alert("Country must only contain letters.");
        return false;  
    }

    if(!user.match(LetterBeforeNum)){
        alert("Username must start with letters before numbers.");
        return false;  
    }
    


        // Check password strength
   

            
        // Check password strength
    const passwordStrength = checkPasswordStrength2(pass);
    if (passwordStrength === "weak") {
        alert("Password is too weak. It must be at least 6 characters long.");
        return false;
    } else if (passwordStrength === "medium") {
        alert("Password is medium. It must contain both letters and numbers.");
        return false;
    } else if (passwordStrength === "strong") {
        return true;
    }

    if (pass !== repass) {
        alert("Password must match");
        return false;
    }

    if(!ename.match(capital)){
        alert("Please enter a valid Roman numeral (e.g., II, IV, IX). If including a suffix, it must be 'Sr.' or 'Jr.' in uppercase. No lowercase letters, numbers, or special characters are allowed.");
        return false;
    }
    if (!validateName(fname, lname)) {
        return false;
    }


    alert("Validating User: " + user);
    return true;  // Proceed with form submission if all checks pass
}


function checkPasswordStrength2(password) {
    if (password.length < 6) {
        return "weak";
    } else if (password.length >= 6 && /\d/.test(password) && /[a-zA-Z]/.test(password) && /[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        return "strong"; // This now checks for symbols
    } else if (password.length >= 6 && /\d/.test(password) && /[a-zA-Z]/.test(password)) {
        return "medium";
    } else {
        return "weak"; // This case is redundant but ensures weak password handling
    }
}





function togglePassword() {
    const passwordField = document.getElementById('pass');
    const repasswordField = document.getElementById('repass');
    const showPasswordCheckbox = document.getElementById('showPassword');

    if (showPasswordCheckbox.checked) {
        passwordField.type = "text";
        repasswordField.type = "text";
    } else {
        passwordField.type = "password";
        repasswordField.type = "password";
    }
}

function checkPasswordStrength() {
    const password = document.getElementById('pass').value;
    const strengthText = document.getElementById('password-strength');
    
    // Regular expressions to check for weak, medium, and strong passwords
    const weakRegex = /^[a-zA-Z]+$/;
    const mediumRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]+$/;
    const strongRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d!@#$%^&*(),.?":{}|<>]*$/;

    // Check for password strength
    if (weakRegex.test(password)) {
        strengthText.textContent = "Weak: Password is weak.";
        strengthText.style.color = "red";
    } else if (mediumRegex.test(password)) {
        strengthText.textContent = "Medium: Password is medium.";
        strengthText.style.color = "orange";
    } else if (strongRegex.test(password)) {
        strengthText.textContent = "Strong: Password is strong.";
        strengthText.style.color = "green";
    } else {
        strengthText.textContent = "Password is too weak.";
        strengthText.style.color = "red";
    }
}


function containsDoubleSpaces(input) {
    const doubleSpacePattern = /[\s]{2,}/;
    return doubleSpacePattern.test(input);
}

function hasThreeRepeatedLetters(str) {
    // Remove spaces before checking
    str = str.replace(/\s+/g, '');  // This will remove all spaces from the string
    
    // Now check for three consecutive repeated letters
    for (var i = 0; i <= str.length - 3; i++) {
        if (str[i] === str[i+1] && str[i] === str[i+2]) {
            return true;
        }
    }
    return false;
}
// Function to calculate age and check if the user is 18 or older
function validateAge() {
    var birthDate = document.getElementById('bd').value;
    if (birthDate) {
        var birthDateObj = new Date(birthDate);
        var today = new Date();
        var age = today.getFullYear() - birthDateObj.getFullYear();
        var m = today.getMonth() - birthDateObj.getMonth();

        if (m < 0 || (m === 0 && today.getDate() < birthDateObj.getDate())) {
            age--;
        }

        if (age < 18) {
            document.getElementById('age-error').innerHTML = ""; alert("Your are " + age + " year/s old, must be 18 and above to register!");
            return false;
        } else {
            document.getElementById('age-error').innerHTML = "";
            return true;
        }
    }
    return false;
}
