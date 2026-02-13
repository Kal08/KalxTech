// Initialize EmailJS
emailjs.init("KmGkCPAN_WN6mGobd");

// Select form
const form = document.getElementById("contact-form");
const statu = document.getElementById("form-status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_rm1oclb",
    "template_hg8br58",
    this
  ).then(
    function () {
      statu.style.color = "green";
      statu.textContent = "Message sent successfully!";
      form.reset();
    },
    function (error) {
      statu.style.color = "red";
      statu.textContent = "Failed to send message.";
      console.error("EmailJS Error:", error);
    }
  );
});
