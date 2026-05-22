document
.getElementById("bookingForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const bookingData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        service: document.getElementById("service").value,
        date: document.getElementById("date").value
    };

    try{

        const response = await fetch(
            "http://127.0.0.1:5000/book",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(bookingData)
            }
        );

        const result = await response.json();

        if(result.success){
            document.getElementById("message").innerHTML =
            "Booking Saved Successfully!";
        }else{
            document.getElementById("message").innerHTML =
            result.message;
        }

    }catch(error){

        document.getElementById("message").innerHTML =
        "Backend Connection Failed";

        console.log(error);
    }

});