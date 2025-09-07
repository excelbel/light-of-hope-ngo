// Dynamic year in footer
document.querySelectorAll('#year').forEach(el=>{
  el.textContent = new Date().getFullYear();
});

// Donation form
const donateForm = document.getElementById('donateForm');
if(donateForm){
  donateForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thank you for your generous donation!');
    window.location.href = "donation-success.html";
  });
}

// Volunteer form
const volunteerForm = document.getElementById('volunteerForm');
if(volunteerForm){
  volunteerForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thank you for joining as a volunteer!');
    window.location.href = "volunteer-success.html";
    
  });
}

// Contact form
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Your message has been sent successfully!');
    // Option 1: Keep user on same page after alert
    // Do nothing more here

    // Option 2 (if you want a dedicated success page for contact)
    // window.location.href = "contact-success.html";
  });
}
