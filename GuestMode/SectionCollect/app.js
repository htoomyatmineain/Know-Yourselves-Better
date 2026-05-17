// Initialize Swiper
const swiper = new Swiper(".swiper", {
  centeredSlides: true,
  loop: false,
  speed: 800,
  grabCursor: true,
  allowTouchMove: true,
  effect: "slide", 
  spaceBetween: 48, 
  slidesPerView: 3,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    0: { slidesPerView: 1, spaceBetween: 24 },
    600: { slidesPerView: 2, spaceBetween: 32 },
    900: { slidesPerView: 3, spaceBetween: 48 },
    1200: { slidesPerView: 4, spaceBetween: 48 },
  },
});

// Flip logic
const swiperEl = document.querySelector("#section-3 .swiper");
swiperEl.addEventListener("click", (e) => {
  const flipBtn = e.target.closest(".flip-btn");
  if (!flipBtn) return;
  e.stopPropagation();
  const slide = flipBtn.closest(".swiper-slide");
  if (slide && slide.classList.contains("swiper-slide-active")) {
    slide.classList.toggle("flipped");
  }
});

// Reset flips when changing slides
swiper.on("slideChangeTransitionStart", () => {
  document
    .querySelectorAll(".swiper-slide.flipped")
    .forEach((s) => s.classList.remove("flipped"));
});

/*email subscription*/
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

document
  .getElementById("subscribeForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    if (validateEmail(email)) {
      message.style.color = "green";
      message.textContent = "Thank you for subscribing!";
      alert("Your Email has successfully Sent!");
      this.reset();
    } else {
      message.style.color = "red";
      message.textContent = "Please enter a valid email address.";
    }
  });

// Contact form validation
function validateForm(event) {
  event.preventDefault(); 

  // Get form values
  const firstName = document
    .querySelector("input[placeholder='Enter your First Name']")
    .value.trim();
  const lastName = document
    .querySelector("input[placeholder='Enter your Last Name']")
    .value.trim();
  const email = document.querySelector("input[type='email']").value.trim();
  const contact = document
    .querySelector("input[placeholder='Enter your Contact Number']")
    .value.trim();
  const message = document.querySelector("textarea").value.trim();

 
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^09[0-9]{9}$/; 

  // Validation checks
  if (!firstName) {
    alert("Please enter your first name.");
    return false;
  }

  if (!lastName) {
    alert("Please enter your last name.");
    return false;
  }

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (!phonePattern.test(contact)) {
    alert("Contact number must start with 09.");
    return false;
  }

  if (!message) {
    alert("Please enter your message.");
    return false;
  }

  
  alert("✅ Your message has been sent successfully!");

  
  const form = document.querySelector("#section-6 .form-section form");
  if (form) {
    form.reset();
  } else {
   
    document
      .querySelectorAll(
        "#section-6 .form-section input, #section-6 .form-section textarea"
      )
      .forEach((el) => (el.value = ""));
  }

  return true;
}

document.addEventListener("DOMContentLoaded", function () {
  const button = document.querySelector("#section-6 button");
  button.addEventListener("click", validateForm);
});
