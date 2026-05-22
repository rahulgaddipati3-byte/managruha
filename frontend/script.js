document.getElementById("bookingForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const message = document.getElementById("message");

    const bookingData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        service: document.getElementById("service").value,
        date: document.getElementById("date").value
    };

    try {

        message.innerHTML = "Submitting booking...";
        message.style.color = "blue";

        const response = await fetch(
            "https://managruha.onrender.com/book",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            }
        );

        const result = await response.json();

        if (result.success) {

            message.innerHTML =
                "✅ Booking Confirmed Successfully! Our team will contact you shortly.";
            message.style.color = "green";

            alert("🎉 Booking Confirmed Successfully!");

            document.getElementById("bookingForm").reset();

        } else {

            message.innerHTML =
                "❌ " + result.message;
            message.style.color = "red";
        }

    } catch (error) {

        console.error(error);

        message.innerHTML =
            "❌ Backend Connection Failed";
        message.style.color = "red";
    }

});