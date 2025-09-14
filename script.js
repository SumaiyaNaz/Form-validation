document.getElementById("myForm").addEventListener("submit", function (event) {
            event.preventDefault(); // Prevent the form from submitting

            // Get the values from the form
            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let phone = document.getElementById("phone").value;
            let password = document.getElementById("password").value;

            // Regular Expressions for validation
            let nameRegex = /^[A-Za-z\s]+$/;
            let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            let phoneRegex = /^\d{11}$/;
            let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/;

            // Validate name
            if (!nameRegex.test(name)) {
                alert("Invalid name!");
                return;
            }

            // Validate email
            if (!emailRegex.test(email)) {
                alert("Invalid email address!");
                return;
            }

            // Validate phone number
            if (!phoneRegex.test(phone)) {
                alert("Invalid phone number. Must be 11 digits.");
                return;
            }

            // Validate password
            if (!passwordRegex.test(password)) {
                alert("Password must be at least 8 characters, including uppercase, lowercase, a number, and a symbol.");
                return;
            }

            // If all validations pass
            alert("Form submitted successfully!");

            // Clear the form after successful submission
            document.getElementById("myForm").reset();
        });