document.getElementById("voterForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const dob = new Date(document.getElementById("dob").value);
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    const result = document.getElementById("result");
    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const email = document.getElementById("email").value;
    
    // Clear previous result message
    result.textContent = "";

    if (age >= 18) {
        result.style.color = "green";
        result.innerHTML = `✅ **${name}**, you are eligible to vote! <br><br>We have received the following information:<br>• **Age**: ${age}<br>• **Address**: ${address}<br>• **Email**: ${email}`;
        
        console.log("Form Data Submitted:", {
            name: name,
            dob: document.getElementById("dob").value,
            address: address,
            email: email,
            age: age
        });
        
    } else {
        result.style.color = "red";
        result.textContent = "❌ You are not eligible to vote. Must be at least 18 years old.";
    }
});