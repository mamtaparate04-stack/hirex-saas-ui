import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBY3sLC16g61RctmNT5Hi2Q50jycL5pAvQ",
  authDomain: "hirex-e4543.firebaseapp.com",
  projectId: "hirex-e4543",
  storageBucket: "hirex-e4543.firebasestorage.app",
  messagingSenderId: "1023972533987",
  appId: "1:1023972533987:web:427d21e8f2289a1659c7d6",
  measurementId: "G-1R288SKFPK"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const handleGoogleLogin = () => {
    signInWithPopup(auth, provider)
        .then((result) => {
            const user = result.user;
            console.log("Successfully logged in as:", user.displayName);
            alert(`Welcome to HIREX, ${user.displayName || 'User'}!`);
        })
        .catch((error) => {
            console.error("Error during login:", error.message);
            alert("Login failed: " + error.message);
        });
};

document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, observerOptions);

    // Observe all elements with .fade-up class
    const animatedElements = document.querySelectorAll('.fade-up');
    animatedElements.forEach(el => observer.observe(el));

    // Simple mobile menu toggle (for demonstration)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    mobileBtn.addEventListener('click', () => {
        alert('Mobile menu toggle functionality would open a side drawer here.');
    });

    // Micro-interactions for glass panels
    const glassPanels = document.querySelectorAll('.glass-panel');
    
    glassPanels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Subtle glow effect following cursor
            panel.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.08) 0%, rgba(15, 15, 25, 0.4) 50%)`;
        });
        
        panel.addEventListener('mouseleave', () => {
            panel.style.background = 'rgba(15, 15, 25, 0.4)';
        });
    });

    // Auth Modal Logic
    const authModal = document.getElementById('auth-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const googleAuthBtn = document.getElementById('google-auth-btn');
    const emailLoginForm = document.getElementById('email-login-form');

    const openAuthModal = () => { if(authModal) authModal.classList.add('active'); };
    const closeAuthModal = () => { if(authModal) authModal.classList.remove('active'); };

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeAuthModal);
    
    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) closeAuthModal();
        });
    }

    if (emailLoginForm) {
        emailLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Email login is coming soon! Please use Google Sign In for now.");
        });
    }

    if (googleAuthBtn) {
        googleAuthBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleGoogleLogin();
        });
    }

    // Attach Open Modal to specific buttons
    const authBtns = document.querySelectorAll('.login-btn, .btn-primary');
    authBtns.forEach(btn => {
        if (!btn.id || btn.id !== 'logout-btn') {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openAuthModal();
            });
        }
    });

    // Handle Authentication State Changes
    const guestElements = document.querySelectorAll('.guest-only');
    const authElements = document.querySelectorAll('.auth-only');
    const navUserAvatar = document.getElementById('nav-user-avatar');
    const navUserName = document.getElementById('nav-user-name');
    const logoutBtn = document.getElementById('logout-btn');

    onAuthStateChanged(auth, (user) => {
        if (user) {
            guestElements.forEach(el => el.style.display = 'none');
            authElements.forEach(el => el.style.display = 'flex');
            navUserName.textContent = user.displayName ? user.displayName.split(' ')[0] : 'User';
            navUserAvatar.src = user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName || 'User'}&background=3b82f6&color=fff`;
            closeAuthModal(); // Hide modal when logged in
        } else {
            guestElements.forEach(el => el.style.display = ''); // Revert to original
            authElements.forEach(el => el.style.display = 'none');
        }
    });

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            signOut(auth).catch((error) => console.error("Logout error", error));
        });
    }

    // Inquiry Form Handling
    const inquiryForm = document.getElementById('inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = inquiryForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.style.opacity = '0.7';
            
            // Simulate API call
            setTimeout(() => {
                alert("Thank you! Your inquiry has been sent successfully. Our team will contact you shortly.");
                inquiryForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.opacity = '1';
            }, 1000);
        });
    }
});
