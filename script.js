// Wedding Invitation Interactivity

// Countdown Timer
function updateCountdown() {
    const weddingDate = new Date('2026-06-15T08:00:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// RSVP Form Handler
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        attendance: document.querySelector('input[name="attendance"]:checked').value,
        guests: document.getElementById('guests').value,
        message: document.getElementById('message').value
    };
    
    // Save to localStorage (in production, this would be sent to a server)
    const rsvps = JSON.parse(localStorage.getItem('rsvps') || '[]');
    rsvps.push({
        ...formData,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('rsvps', JSON.stringify(rsvps));
    
    // Show success message
    document.getElementById('rsvpForm').style.display = 'none';
    document.getElementById('rsvpSuccess').style.display = 'block';
    
    // Add to messages list
    addMessageToList(formData);
    
    // Reset form after 3 seconds
    setTimeout(() => {
        document.getElementById('rsvpForm').reset();
        document.getElementById('rsvpForm').style.display = 'block';
        document.getElementById('rsvpSuccess').style.display = 'none';
    }, 5000);
});

// Add message to list
function addMessageToList(data) {
    const messagesList = document.getElementById('messagesList');
    const messageItem = document.createElement('div');
    messageItem.className = 'message-item';
    messageItem.innerHTML = `
        <div class="message-header">
            <strong>${data.name}</strong>
            <span class="badge ${data.attendance === 'hadir' ? 'hadir' : 'tidak'}">
                ${data.attendance === 'hadir' ? 'Hadir' : 'Tidak Hadir'}
            </span>
        </div>
        <p>${data.message || 'Tidak ada ucapan'}</p>
    `;
    messagesList.insertBefore(messageItem, messagesList.firstChild);
}

// Copy to Clipboard
function copyToClipboard(element) {
    const text = element.textContent.replace('📋 Salin', '').trim();
    navigator.clipboard.writeText(text).then(() => {
        const original = element.innerHTML;
        element.innerHTML = text + ' <span class="copy">✓ Tersalin!</span>';
        setTimeout(() => {
            element.innerHTML = original;
        }, 2000);
    });
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Audio Control (simulated)
const btnAudio = document.getElementById('btnAudio');
let isPlaying = false;

btnAudio.addEventListener('click', () => {
    isPlaying = !isPlaying;
    btnAudio.classList.toggle('muted', !isPlaying);
    btnAudio.textContent = isPlaying ? '🔊' : '🎵';
    
    // In production, this would control actual audio
    if (isPlaying) {
        console.log('Music playing...');
    } else {
        console.log('Music paused');
    }
});

// Load saved RSVPs on page load
window.addEventListener('load', () => {
    const rsvps = JSON.parse(localStorage.getItem('rsvps') || '[]');
    rsvps.slice().reverse().forEach(rsvp => {
        if (rsvp.name) addMessageToList(rsvp);
    });
});

// Gallery Lightbox (simple implementation)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        // In production, this would open a lightbox
        // For now, just add a subtle scale effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Navbar on scroll (if added later)
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Could add navbar hide/show logic here
    
    lastScroll = currentScroll;
});

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});
