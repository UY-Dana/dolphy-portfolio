// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#' || !document.querySelector(targetId)) return;
        
        const targetElement = document.querySelector(targetId);
        const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });
});

// Project Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        // Show/hide projects based on filter
        projectItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Project Modal Functionality
const projectImages = document.querySelectorAll('.project-img');
const modal = document.getElementById('project-modal');
const modalImg = document.querySelector('#project-modal img');
const closeModal = document.querySelector('.close');
const projectTitle = document.querySelector('.project-detail h2');
const projectDescription = document.querySelector('.project-description');
const projectCategory = document.querySelector('.category-tag');
const projectTech = document.querySelector('.tech-list');
const projectDate = document.querySelector('.project-date');

projectImages.forEach(img => {
    img.addEventListener('click', () => {
        // Get the project details from the clicked project
        const projectOverlay = img.querySelector('.project-overlay');
        const title = projectOverlay.querySelector('h4').textContent;
        const description = projectOverlay.querySelector('p').textContent;
        
        // Set modal content
        projectTitle.textContent = title;
        projectDescription.textContent = description;
        
        // Set random category and tech for demo purposes
        const categories = ['Graphics', 'Web/Apps', 'Media'];
        const techStacks = ['Figma, Adobe Creative Suite', 'React, Node.js, MongoDB', 'After Effects, Premiere Pro'];
        const dates = ['January 2026', 'February 2026', 'March 2026', 'April 2026'];
        
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        const randomTech = techStacks[Math.floor(Math.random() * techStacks.length)];
        const randomDate = dates[Math.floor(Math.random() * dates.length)];
        
        projectCategory.textContent = randomCategory;
        projectTech.textContent = randomTech;
        projectDate.textContent = randomDate;
        
        // Set image source
        const imgSrc = img.querySelector('img').src;
        modalImg.src = imgSrc;
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
});

// Close modal when clicking on close button
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
});

// Close modal when clicking outside the content
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
});

// Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const category = contactForm.querySelector('select').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Basic validation
        if (name && email && category && message) {
            // In a real implementation, you would send the data to a server here
            alert(`Thank you ${name}! Your message has been received. We'll contact you at ${email} soon.`);
            
            // Reset form
            contactForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.category-card, .project-item, .stat, .about-text, .contact-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// Add scroll effect for navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
});