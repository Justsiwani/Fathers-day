// DATA CONFIGURATION FOR INDIVIDUAL BALLOONS
// REPLACE ME 3: Update your 5 images, specific songs, and unique notes here!
const memoryData = [
    { src: '1.jpeg', audio: 'song1.mp3', note: 'Best time ever!☘️', color: '#e74c3c' },
    { src: '2.jpeg', audio: 'song2.mp3', note: 'Thanks for teaching me how to ride that bike🧿 🌸 .', color: '#3498db' },
    { src: '3.jpeg', audio: 'song3.mp3', note: 'Our HERO❣️🧿✨.', color: '#2ecc71' },
    { src: '4.jpeg', audio: 'song4.mp3', note: 'HI PAPA❤️❤️.', color: '#f1c40f' },
    { src: '5.jpeg', audio: 'song5.mp3', note: 'THANKS TO Ai! 🧿 🌸✨', color: '#9b59b6' }
];

// Document Setup DOM Anchors
const startScreen = document.getElementById('start-screen');
const mainContent = document.getElementById('main-content');
const openCardBtn = document.getElementById('open-card-btn'); // No longer used, but kept in case flow changes
const bgMusic = document.getElementById('bg-music');
const memoryAudio = document.getElementById('memory-audio');

const greetingSection = document.getElementById('greeting-section'); // Text on first page
const seeMemoriesBtn = document.getElementById('see-memories-btn'); // Arrives after 3 sec
const balloonStage = document.getElementById('balloon-stage');

const polaroidOverlay = document.getElementById('polaroid-overlay');
const polaroidImg = document.getElementById('polaroid-img');
const polaroidNote = document.getElementById('polaroid-note');

const navBtnContainer = document.getElementById('nav-btn-container'); // Holds "Read Letter" button

const videoOverlay = document.getElementById('video-overlay');
const dadVideo = document.getElementById('dad-video');

const letterSection = document.getElementById('letter-section');
const readLetterBtn = document.getElementById('read-letter-btn');
const playVideoBtn = document.getElementById('play-video-btn');

// --- Step 1: Open Link & Continuous Confetti ---

let confettiLoop;

// Function to start the CHEERFUL PARTY POPPERS
function startConfettiExplosion() {
    confettiLoop = setInterval(() => {
        // Cheerful Continuous Confetti Cannon bursts from random spots
        confetti({
            particleCount: 8,
            angle: Math.random() * (120 - 60) + 60, // Angle range
            spread: 55,
            origin: { x: Math.random(), y: Math.random() * (0.6 - 0.1) + 0.1 }, // Random origin top half
            colors: ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6', '#ffffff'] // Party mix
        });
    }, 400); // How frequently they pop
}

// Initial state function on load (Instead of waiting for Click)
// --- Step 1: Open Link & Welcome Sequence ---

// Initial setup on page load
window.addEventListener('load', () => {
    // Ensure entry greeting is visible, everything else tucked away safely
    const greetingSection = document.getElementById('greeting-section');
    const startTextContainer = document.getElementById('start-text-container');
    
    if (greetingSection) greetingSection.classList.remove('hidden');
    if (startTextContainer) startTextContainer.classList.add('hidden');
    
    startScreen.classList.remove('hidden');
    mainContent.classList.add('hidden');
});

// Trigger actions when Dad clicks the opening button
document.getElementById('open-card-btn').addEventListener('click', () => {
    const greetingSection = document.getElementById('greeting-section');
    const startTextContainer = document.getElementById('start-text-container');

    // 1. Hide the initial click button
    if (greetingSection) greetingSection.classList.add('hidden');

    // 2. Reveal the Happy Father's Day title text seamlessly
    if (startTextContainer) {
        startTextContainer.classList.remove('hidden');
        startTextContainer.classList.add('fade-in');
    }

    // 3. Play background music instantly (guaranteed by explicit click interaction)
    bgMusic.play().catch(err => console.log("Audio activation error:", err));

    // 4. Start the cheerful background confetti immediately
    startConfettiExplosion();

    // 5. After exactly 3 seconds, slide the next navigation phase button into view
    setTimeout(() => {
        seeMemoriesBtn.classList.remove('hidden');
        seeMemoriesBtn.classList.add('fade-in');
    }, 3000);
});

// --- Step 2: See Memories & Balloon Grid ---

// --- Step 2: See Memories & Balloon Grid ---

seeMemoriesBtn.addEventListener('click', () => {
    // Mute/Unmute toggle for mobile music policy safety
    if (bgMusic.paused) {
        bgMusic.play().catch(err => console.log("Unlock audio failed:", err));
    }
    
    // PROGRESS THE SCREEN - Hide the start screen container and reveal main content
    startScreen.classList.add('hidden');
    mainContent.classList.remove('hidden');

    // Make the balloon canvas visible
    balloonStage.classList.remove('hidden');

    // Generate 5 Fixed, Non-Overlapping Balloons
    generateFixedBalloons();

    // Navigation progression arrives 3 sec later
    setTimeout(() => {
        navBtnContainer.classList.remove('hidden');
        navBtnContainer.classList.add('fade-in');
    }, 3000); 
});

// Helper: Securely build non-overlapping floating balloons with threads
function generateFixedBalloons() {
    memoryData.forEach((memory, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'balloon-wrapper pulse';
        wrapper.style.setProperty('--balloon-color', memory.color);

        // Click interaction triggers specific music
        wrapper.setAttribute('onclick', `showPolaroid(${index + 1})`);

        // Build HTML sphere and trailing string
        wrapper.innerHTML = `
            <div class="balloon"></div>
            <div class="balloon-thread"></div>
        `;

        balloonStage.appendChild(wrapper);
    });
}

// --- Step 3: Balloon Click (Specific Music/Image) ---

function showPolaroid(memoryIndex) {
    const data = memoryData[memoryIndex - 1];

    if (data) {
        // Toggle Musics Tightly: Pause background soundtrack loops
        bgMusic.pause();

        // Mute cheeful party confetti immediately
        clearInterval(confettiLoop);

        // Explicitly load and play specific balloon track
        memoryAudio.src = data.audio;
        memoryAudio.load();
        memoryAudio.play().catch(err => console.log("Balloon track play fail:", err));

        // Present current picture data (Full size Contain)
        polaroidImg.src = data.src;
        polaroidNote.textContent = data.note;
        
        // Show Popup Presentational View Frame
        polaroidOverlay.classList.remove('hidden');
    }
}

// --- Step 4: X-Button Close (Resume Background Music) ---

function hidePolaroid() {
    // Hide Presentation Frame popup modal overlay
    polaroidOverlay.classList.add('hidden');

    // Tight Musics Toggle: Mute balloon track instantly
    memoryAudio.pause();
    memoryAudio.src = "";

    // Cheerful Continual Confetti CANNON pops back to life
    startConfettiExplosion();

    // Tightly Toggle BG Music: Resume primary backing audio theme looping soundtrack
    bgMusic.play().catch(err => console.log("Ambient resume failed:", err));
}

// --- Step 5: "Letter For You" & Text revelations ---
// --- Step 5: "Letter For You" & Text revelations ---

readLetterBtn.addEventListener('click', () => {
    // 1. Hide the navigation button container completely
    navBtnContainer.classList.add('hidden'); 
    
    // 2. Hide the balloon playground container completely
    balloonStage.classList.add('hidden'); 
    
    // 3. NEW FIX: Hide the "Pop the Balloon!" stage heading container
    const dynamicHeading = document.getElementById('dynamic-heading');
    if (dynamicHeading) {
        dynamicHeading.classList.add('hidden');
    }

    // 4. Reveal the text letter container seamlessly
    letterSection.classList.remove('hidden');
    letterSection.classList.add('fade-in');
});
// --- Step 6: Full Screen Video presentation ---

playVideoBtn.addEventListener('click', () => {
    // Toggle Musics: Background music theme theme loops muted instantly
    bgMusic.pause(); 
    
    // Stop continuous party confetti immediately
    clearInterval(confettiLoop);

    videoOverlay.classList.remove('hidden');
    dadVideo.load();
    dadVideo.play().catch(err => console.log("Video block active:", err));
});

// --- Step 7: Close Video & Resume Text letter ---

function hideVideo() {
    // progressions back to text screen document details page
    dadVideo.pause();
    videoOverlay.classList.add('hidden');
    
    // Tightly Toggle BG Music: Resume primary ambient card theme loops track soundtracks
    bgMusic.play().catch(err => console.log("Ambient resume failed loop play:", err));

    // Cheerful Party Poppers Cannon pops back to life
    startConfettiExplosion();
}