const sidebar =document.querySelector('.sidebar');
const show_sidebar = document.getElementById('show_sidebar');
const close_sidebar = document.getElementById('close_sidebar');

show_sidebar.addEventListener('click', function(){
    sidebar.classList.add('active');
})

close_sidebar.addEventListener('click', function(){
    sidebar.classList.remove('active');
});

function sendMail() {

        emailjs.init("C1skhuU3HOXGmTh0X");
        // Prevent form submission from refreshing the page
        event.preventDefault();

        let parms = {
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value
        };

        emailjs.send("service_8aa7x1z", "template_f2xa67y", parms)
            .then(() => {
                alert("Email Sent!");
                document.getElementById("contactForm").reset(); // Clear the form
            })
            .catch((error) => {
                console.error("Email sending failed:", error);
                alert("Failed to send email. Please try again later.");
            });
    }
