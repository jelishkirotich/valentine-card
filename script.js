// Canvas for falling flowers
const canvas = document.getElementById('flowerCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
let flowersFalling = false;

function initCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

// Create falling flowers
function createFlowers() {
    particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height - height,
            size: 15 + Math.random() * 30,
            speedY: 2 + Math.random() * 4,
            speedX: 0.3 - Math.random() * 0.6,
            opacity: 0.7 + Math.random() * 0.3,
            type: Math.floor(Math.random() * 3),
            rotation: Math.random() * 360
        });
    }
}

function drawFlowers() {
    if (!flowersFalling) return;
    
    ctx.clearRect(0, 0, width, height);
    
    for (let p of particles) {
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        
        // Draw different flower types
        if (p.type === 0) {
            // Flower 🌸
            ctx.font = `${p.size}px 'Segoe UI'`;
            ctx.fillStyle = `hsl(${320 + Math.random() * 40}, 80%, 70%)`;
            ctx.fillText('🌸', -p.size/2, -p.size/2);
        } else if (p.type === 1) {
            // Heart ❤️
            ctx.font = `${p.size}px 'Segoe UI'`;
            ctx.fillStyle = `hsl(${340 + Math.random() * 20}, 90%, 70%)`;
            ctx.fillText('❤️', -p.size/2, -p.size/2);
        } else {
            // Rose 🌹
            ctx.font = `${p.size}px 'Segoe UI'`;
            ctx.fillStyle = `hsl(${350 + Math.random() * 20}, 90%, 65%)`;
            ctx.fillText('🌹', -p.size/2, -p.size/2);
        }
        
        ctx.restore();
        
        // Move particles
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += 1;
        
        // Reset when off screen
        if (p.y > height + 50) {
            p.y = -50;
            p.x = Math.random() * width;
        }
        if (p.x > width + 50) p.x = -50;
        if (p.x < -50) p.x = width + 50;
    }
    
    requestAnimationFrame(drawFlowers);
}

// ===== INTERACTIONS =====
const cardFront = document.getElementById('cardFront');
const cardInside = document.getElementById('cardInside');
const openBtn = document.getElementById('openBtn');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const returnBtn = document.getElementById('returnBtn');
const celebrationMsg = document.getElementById('celebrationMsg');
const sisterImage = document.getElementById('sisterImage');

let noClickCount = 0;
let yesClicked = false;

// OPEN BUTTON - reveals card inside + starts flowers
openBtn.addEventListener('click', () => {
    // Hide front, show inside
    cardFront.classList.add('hidden');
    cardInside.classList.remove('hidden');
    
    // Start falling flowers
    flowersFalling = true;
    createFlowers();
    drawFlowers();
    
    // Add more flowers burst
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            for (let j = 0; j < 3; j++) {
                particles.push({
                    x: width/2 + (Math.random() - 0.5) * 300,
                    y: height/2 + (Math.random() - 0.5) * 200,
                    size: 20 + Math.random() * 40,
                    speedY: 2 + Math.random() * 5,
                    speedX: 0.5 - Math.random() * 1,
                    opacity: 0.9,
                    type: Math.floor(Math.random() * 3),
                    rotation: Math.random() * 360
                });
            }
        }, i * 100);
    }
});

// NO BUTTON - runs away
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (yesClicked) return;
    
    noClickCount++;
    
    // Move NO button randomly
    const moveX = (Math.random() * 200) - 100;
    const moveY = (Math.random() * 150) - 75;
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px) scale(${Math.max(0.5, 1 - noClickCount * 0.03)})`;
    
    // Make YES button bigger
    yesBtn.style.transform = `scale(${1 + Math.min(0.3, noClickCount * 0.04)})`;
    
    // Add pleading messages
    if (noClickCount === 3) {
        document.querySelector('.valentine-question').innerHTML += '<br><span style="color: #f5c2f5;">please? 🥺</span>';
    }
    if (noClickCount === 5) {
        document.querySelector('.big-question').innerHTML = 'So… will you be my Valentine? 🥺💫';
    }
    if (noClickCount >= 7) {
        noBtn.style.opacity = '0.3';
        noBtn.style.pointerEvents = 'none';
    }
});

// YES BUTTON - shows celebration
yesBtn.addEventListener('click', () => {
    if (yesClicked) return;
    yesClicked = true;
    
    celebrationMsg.classList.remove('hidden');
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    returnBtn.classList.remove('hidden');
    
    // Extra flower burst
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            for (let j = 0; j < 5; j++) {
                particles.push({
                    x: width/2 + (Math.random() - 0.5) * 400,
                    y: height/2 + (Math.random() - 0.5) * 300,
                    size: 15 + Math.random() * 35,
                    speedY: 2 + Math.random() * 4,
                    speedX: 0.5 - Math.random() * 1,
                    opacity: 0.9,
                    type: Math.floor(Math.random() * 3),
                    rotation: Math.random() * 360
                });
            }
        }, i * 50);
    }
});

// RETURN BUTTON - reset everything
returnBtn.addEventListener('click', () => {
    // Reset to front
    cardInside.classList.add('hidden');
    cardFront.classList.remove('hidden');
    
    // Reset states
    yesClicked = false;
    noClickCount = 0;
    
    // Reset buttons
    yesBtn.style.display = 'block';
    noBtn.style.display = 'block';
    noBtn.style.transform = 'translate(0,0) scale(1)';
    noBtn.style.opacity = '1';
    noBtn.style.pointerEvents = 'auto';
    yesBtn.style.transform = 'scale(1)';
    
    // Hide celebration
    celebrationMsg.classList.add('hidden');
    returnBtn.classList.add('hidden');
    
    // Reset question text
    document.querySelector('.valentine-question').innerHTML = `
        Since nobody rich, tall, dark and handsome has applied yet…<br>
        I've decided to volunteer myself.<br>
        My unpaid therapist. My lifetime roommate. My sister.<br>
        <span class="big-question">So… will you be my Valentine?</span>
        <span class="emoji">😭😂</span>
    `;
    
    // Stop flowers (optional)
    // flowersFalling = false;
    // ctx.clearRect(0, 0, width, height);
});

// Initialize
initCanvas();
window.addEventListener('resize', initCanvas);

// Preload sister image for background
window.addEventListener('load', () => {
    // The image is already referenced in CSS background
});