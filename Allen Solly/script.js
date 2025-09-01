// Simple routing and navigation functionality

document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation functionality
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        const dropdowns = document.querySelectorAll('.dropdown');
        
        dropdowns.forEach(dropdown => {
            const navItem = dropdown.querySelector('.nav-item');
            
            navItem.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Close all other dropdowns
                dropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        otherDropdown.classList.remove('active');
                    }
                });
                
                // Toggle current dropdown
                dropdown.classList.toggle('active');
            });
        });
    }
    
    // Navigation hover effects for desktop
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const navItem = dropdown.querySelector('.nav-item');
        
        dropdown.addEventListener('mouseenter', function() {
            navItem.classList.add('active');
        });
        
        dropdown.addEventListener('mouseleave', function() {
            navItem.classList.remove('active');
        });
    });

    // Prevent default navigation for main nav items with dropdowns
    const navItems = document.querySelectorAll('.dropdown .nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (!isMobile) {
                e.preventDefault();
            }
        });
    });

    // Shopping cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    let cartItems = localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [];
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const product = this.closest('.product-card');
            const productName = product.querySelector('h3').innerText;
            const productPrice = product.querySelector('.price').innerText;
            const productImage = product.querySelector('img').src;
            
            cartItems.push({
                name: productName,
                price: productPrice,
                image: productImage
            });
            
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            
            // Visual feedback for adding to cart
            button.textContent = "Added to Cart!";
            button.style.backgroundColor = "#4CAF50";
            
            setTimeout(() => {
                button.textContent = "Add to Cart";
                button.style.backgroundColor = "";
            }, 1500);
        });
    });

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    const searchIcon = document.querySelector('.search-box .icon');
    
    if (searchIcon) {
        searchIcon.addEventListener('click', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value;
            if (searchTerm) {
                alert(`Searching for: ${searchTerm}`);
                // In a real application, this would redirect to search results
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const searchTerm = searchInput.value;
                if (searchTerm) {
                    alert(`Searching for: ${searchTerm}`);
                    // In a real application, this would redirect to search results
                }
            }
        });
    }

    // User account functionality
    const userIcon = document.querySelector('.fa-user');
    if (userIcon) {
        userIcon.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Login/Register functionality would appear here');
        });
    }

    // Shopping bag functionality
    const bagIcon = document.querySelector('.fa-shopping-bag');
    if (bagIcon) {
        bagIcon.addEventListener('click', function(e) {
            e.preventDefault();
            if (cartItems.length === 0) {
                alert('Your cart is empty');
            } else {
                let cartMessage = 'Items in your cart:\n';
                cartItems.forEach(item => {
                    cartMessage += `${item.name} - ${item.price}\n`;
                });
                alert(cartMessage);
            }
        });
    }
    
    // Image gallery hover effects
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.querySelector('img').style.transform = 'scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.querySelector('img').style.transform = 'scale(1)';
        });
    });
    
    // Enhanced dropdown positioning and behavior
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const navItem = dropdown.querySelector('.nav-item');
        const dropdownContent = dropdown.querySelector('.dropdown-content');
        
        dropdown.addEventListener('mouseenter', function() {
            navItem.classList.add('active');
            
            // Ensure proper positioning on smaller screens
            if (window.innerWidth <= 992) {
                dropdownContent.style.top = navItem.offsetTop + navItem.offsetHeight + 'px';
            } else {
                dropdownContent.style.top = '85px'; // Default height of header
            }
        });
        
        dropdown.addEventListener('mouseleave', function() {
            navItem.classList.remove('active');
        });
    });
});
