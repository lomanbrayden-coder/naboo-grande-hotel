const form = document.getElementById("bookingForm");
const message = document.getElementById("message");
 
const today = new Date();
 
const todayString = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];
 
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
 
checkin.min = todayString;
checkout.min = todayString;
 
checkin.addEventListener("change", function() {
    checkout.min = this.value || todayString;
 
    if (checkout.value && checkout.value <= this.value) {
        checkout.value = "";
    }
});
 
form.addEventListener("submit", function(event) {
 
    event.preventDefault();
 
    
    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const room = document.getElementById("room").value;
    const guests = Number(document.getElementById("guests").value);
    const arrival = checkin.value;
    const departure = checkout.value;
 

    message.className = "";
    message.innerHTML = "";
 

    if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
        message.className = "error";
        message.textContent =
            "Please enter a number of guests between 1 and 8.";
        return;
    }
 
    
    if (arrival < todayString) {
        message.className = "error";
        message.textContent =
            "Check-in date cannot be in the past. Please choose another date.";
        return;
    }
 

    if (departure <= arrival) {
        message.className = "error";
        message.textContent =
            "Check-out date must be later than check-in date. Please correct your dates.";
        return;
    }
 

    message.className = "success";
 
    message.innerHTML = `
        <h3>Booking Request Submitted!</h3>
 
        <p>Thank you, <strong>${escapeHTML(name)}</strong>!</p>
 
        <p>Your reservation request has been received.</p>
 
        <br>
 
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Contact:</strong> ${escapeHTML(phone)}</p>
        <p><strong>Room Type:</strong> ${escapeHTML(room)}</p>
        <p><strong>Guests:</strong> ${guests}</p>
        <p><strong>Check-in:</strong> ${arrival}</p>
        <p><strong>Check-out:</strong> ${departure}</p>
 
        <br>
 
        <p>We look forward to welcoming you to Naboo Grande Hotel!</p>
    `;
});
 

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
 
        return entities[character];
    });
}
 