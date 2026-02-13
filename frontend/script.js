// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.innerHTML = navMenu.classList.contains('active') 
      ? '<i class="fas fa-times"></i>' 
      : '<i class="fas fa-bars"></i>';
  });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Contact Form Handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = this.querySelector('input[type="text"]').value;
  const email = this.querySelector('input[type="email"]').value;
  const subject = this.querySelectorAll('input[type="text"]')[1].value;
  const message = this.querySelector('textarea').value;
  const msgElement = document.getElementById('msg');
  
  // Simple validation
  if(name && email && subject && message) {
    // In a real application, you would send this data to a server
    msgElement.textContent = `Thank you, ${name}! Your message has been sent. We'll respond to ${email} shortly.`;
    msgElement.className = 'success';
    msgElement.style.display = 'block';
    
    // Reset the form
    this.reset();
    
    // Hide the message after 5 seconds
    setTimeout(() => {
      msgElement.style.display = 'none';
    }, 5000);
  } else {
    msgElement.textContent = 'Please fill in all required fields.';
    msgElement.className = 'error';
    msgElement.style.display = 'block';
    
    setTimeout(() => {
      msgElement.style.display = 'none';
    }, 5000);
  }
});

// Testimonial Slider Auto-scroll
const testimonialSlider = document.querySelector('.testimonial-slider');
let isScrolling = false;

if (testimonialSlider) {
  function autoScrollTestimonials() {
    if (!isScrolling && testimonialSlider.scrollLeft + testimonialSlider.offsetWidth >= testimonialSlider.scrollWidth - 10) {
      // If at the end, scroll back to start
      testimonialSlider.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (!isScrolling) {
      // Scroll to next testimonial
      testimonialSlider.scrollBy({ left: 380, behavior: 'smooth' });
    }
  }

  // Auto-scroll every 5 seconds
  let scrollInterval = setInterval(autoScrollTestimonials, 5000);

  // Pause auto-scroll on hover
  testimonialSlider.addEventListener('mouseenter', () => {
    isScrolling = true;
    clearInterval(scrollInterval);
  });

  testimonialSlider.addEventListener('mouseleave', () => {
    isScrolling = false;
    scrollInterval = setInterval(autoScrollTestimonials, 5000);
  });

  // Pause auto-scroll when manually scrolling
  testimonialSlider.addEventListener('scroll', () => {
    isScrolling = true;
    clearInterval(scrollInterval);
    
    // Restart auto-scroll after 3 seconds of inactivity
    setTimeout(() => {
      isScrolling = false;
      scrollInterval = setInterval(autoScrollTestimonials, 5000);
    }, 3000);
  });
}

// Add active class to current section in navigation
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

function highlightNavLink() {
  let scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNavLink);

// Menu item animation on scroll
const menuItems = document.querySelectorAll('.menu-item');
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

menuItems.forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(20px)';
  item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(item);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  // Add active class to first nav link
  if (navLinks.length > 0) {
    navLinks[0].classList.add('active');
  }
  
  // Trigger initial animation for menu items in view
  menuItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }
  });
});
