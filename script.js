// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize portfolio items
    generatePortfolioItems();
    
    // Initialize skill bars animation
    animateSkillBars();
    
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', function() {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        if (navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'var(--darker-bg)';
            navLinks.style.padding = '20px';
            navLinks.style.gap = '20px';
            navLinks.style.borderTop = '1px solid var(--border-color)';
        }
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        });
    });
    
    // Portfolio filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Show/hide portfolio items based on filter
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Load more projects button
    const loadMoreBtn = document.querySelector('.load-more');
    loadMoreBtn.addEventListener('click', function() {
        // In a real application, this would load more projects from a server
        // For demo, we'll just show an alert
        alert('In a real application, this would load more projects from a database. Currently showing 12 of 50+ projects.');
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // In a real application, you would send this data to a server
        // For demo, we'll just show a success message
        alert(`Thank you ${name}! Your message has been sent successfully. I will get back to you at ${email} as soon as possible.`);
        
        // Reset form
        this.reset();
    });
    
    // Smooth scrolling for navigation links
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
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(15, 15, 35, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(15, 15, 35, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
});

// Generate portfolio items dynamically
function generatePortfolioItems() {
    const portfolioContainer = document.querySelector('.portfolio-container');
    
    // Clear existing content
    portfolioContainer.innerHTML = '';
    
    // Sample portfolio data
    const portfolioData = [
        { id: 1, title: "E-Commerce Website", description: "Full-featured online store with payment integration", category: "web", client: "John Smith" },
        { id: 2, title: "Social Media Campaign", description: "Meta Ads campaign increasing sales by 300%", category: "marketing", client: "Fashion Brand" },
        { id: 3, title: "Brand Identity Design", description: "Complete logo and brand guidelines package", category: "graphics", client: "Startup Tech" },
        { id: 4, title: "Corporate Website", description: "Modern responsive website for a law firm", category: "web", client: "Legal Associates" },
        { id: 5, title: "Google Ads Strategy", description: "PPC campaign with 500% ROI increase", category: "marketing", client: "Local Restaurant" },
        { id: 6, title: "Product Packaging", description: "Creative packaging design for new product line", category: "graphics", client: "Consumer Goods" },
        { id: 7, title: "Portfolio Website", description: "Artist portfolio with gallery and e-commerce", category: "web", client: "Photographer" },
        { id: 8, title: "Influencer Marketing", description: "Campaign with micro-influencers for brand awareness", category: "marketing", client: "Beauty Brand" },
        { id: 9, title: "Book Cover Design", description: "Award-winning cover design for bestselling author", category: "graphics", client: "Publishing House" },
        { id: 10, title: "Educational Platform", description: "LMS with interactive courses and quizzes", category: "web", client: "Online Academy" },
        { id: 11, title: "Email Marketing", description: "Automated sequence with 40% open rate", category: "marketing", client: "SaaS Company" },
        { id: 12, title: "Event Poster Design", description: "Eye-catching posters for major conference", category: "graphics", client: "Tech Conference" }
    ];
    
    // Generate portfolio items
    portfolioData.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.setAttribute('data-category', item.category);
        
        // Set image based on category
        let imageUrl;
        switch(item.category) {
            case 'web':
                imageUrl = `https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80`;
                break;
            case 'marketing':
                imageUrl = `https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80`;
                break;
            case 'graphics':
                imageUrl = `https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80`;
                break;
        }
        
        // Set category label
        let categoryLabel;
        switch(item.category) {
            case 'web':
                categoryLabel = "Web Design";
                break;
            case 'marketing':
                categoryLabel = "Digital Marketing";
                break;
            case 'graphics':
                categoryLabel = "Graphics Design";
                break;
        }
        
        portfolioItem.innerHTML = `
            <img src="${imageUrl}" alt="${item.title}" class="portfolio-img">
            <div class="portfolio-content">
                <h3 class="portfolio-title">${item.title}</h3>
                <p class="portfolio-description">${item.description}</p>
                <div class="portfolio-category">${categoryLabel}</