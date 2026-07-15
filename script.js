

// ================= Current Date & Time =================

function updateDateTime() {

    const now = new Date();

    const options = {

        weekday: "long",

        year: "numeric",

        month: "long",

        day: "numeric"

    };

    const date = now.toLocaleDateString("en-US", options);

    const time = now.toLocaleTimeString("en-US");

    const dateTime = document.getElementById("dateTime");

    if(dateTime){

        dateTime.innerHTML = date + "<br>" + time;

    }

}

updateDateTime();

setInterval(updateDateTime,1000);


// ================= Contact Form =================

const form = document.getElementById("contactForm");

if(form){

    form.addEventListener("submit",function(e){

        e.preventDefault();

        alert("Your inquiry has been submitted successfully!");

        form.reset();

    });

}