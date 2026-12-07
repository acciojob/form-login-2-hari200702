//your JS code here. If required.

const form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const firstName = form.elements["First Name"].value;
    const lastName = form.elements["Last Name"].value;
    const phoneNumber = form.elements["Phone Number"].value;
    const email = form.elements["Email ID"].value;

    alert(
        "First Name: " + firstName +
        " Last Name: " + lastName +
        " Phone Number: " + phoneNumber +
        " Email ID: " + email
    );

});
