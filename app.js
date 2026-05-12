/**
 * NEXORA WATCHES - Open Ecosystem [No Login Barrier]
 */

// Persistence Layer
let PRODUCTS = JSON.parse(localStorage.getItem('NEXORA_PRODUCTS')) || [];
let SELLERS = JSON.parse(localStorage.getItem('NEXORA_SELLERS')) || [];
let ORDERS = JSON.parse(localStorage.getItem('NEXORA_ORDERS')) || [];

const STATE = {
    view: 'home',
    cart: [],
    selectedProduct: null,
    tempImageData: null,
    isAdmin: false,
    isSellerLoggedIn: false,
    currentSeller: null,
    currentAtmosphere: 0
};

// --- HANGAR ATMOSPHERES (The 3D Background System) ---
const HANGAR_ATMOSPHERES = [
    {
        name: "VELOCE PHANTOM",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L4 5V11C4 16.07 7.41 20.84 12 22C16.59 20.84 20 16.07 20 11V5L12 2Z"/></svg>`,
        video: "https://player.vimeo.com/external/290637114.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "120, 0, 255", // Deep Purple
        mode: "MAJESTY",
        value: "ULTIMATE LUXURY"
    },
    {
        name: "APEX HYPERION",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M13 10V3L4 14H11V21L20 10H13Z"/></svg>`,
        video: "https://player.vimeo.com/external/406141315.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "0, 100, 255", // Electric Blue
        mode: "V-MAX",
        value: "W16 POWER"
    },
    {
        name: "BAVARIAN SPIRIT",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>`,
        video: "https://player.vimeo.com/external/290637114.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "0, 242, 255", // Neon Blue
        mode: "PRECISION",
        value: "TRACK READY"
    },
    {
        name: "STELLAR COUPE",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`,
        video: "https://player.vimeo.com/external/290637114.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "0, 255, 100", // Racing Green
        mode: "ELEGANCE",
        value: "BI-TURBO"
    },
    {
        name: "NIGHT STALKER",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z"/></svg>`,
        video: "https://player.vimeo.com/external/406141315.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "255, 100, 0", // Sunset Orange
        mode: "DOMINANCE",
        value: "STREET KING"
    },
    {
        name: "LEGEND DRIFT",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M21 16.5C21 16.88 20.79 17.21 20.47 17.38L12.57 21.82C12.41 21.94 12.21 22 12 22C11.79 22 11.59 21.94 11.43 21.82L3.53 17.38C3.21 17.21 3 16.88 3 16.5V7.5C3 7.12 3.21 6.79 3.53 6.62L11.43 2.18C11.59 2.06 11.79 2 12 2C12.21 2 12.41 2.06 12.57 2.18L20.47 6.62C20.79 6.79 21 7.12 21 7.5V16.5Z"/></svg>`,
        video: "https://player.vimeo.com/external/290637114.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "255, 0, 200", // Neon Pink
        mode: "LEGEND",
        value: "DRIFT READY"
    },
    {
        name: "V12 INTERCEPTOR",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L1 21H23L12 2ZM12 6L19.53 19H4.47L12 6Z"/></svg>`,
        video: "https://player.vimeo.com/external/406141315.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "255, 255, 0", // Yellow
        mode: "INTERCEPT",
        value: "APEX PERFORMANCE"
    },
    {
        name: "EXOTIC APEX",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L4 5V11C4 16.07 7.41 20.84 12 22C16.59 20.84 20 16.07 20 11V5L12 2Z"/></svg>`,
        video: "https://player.vimeo.com/external/406141315.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "255, 150, 0", // Exotic Orange
        mode: "APEX",
        value: "V12"
    },
    {
        name: "CIRCUIT MASTER",
        logo: `<svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/></svg>`,
        video: "https://player.vimeo.com/external/290637114.sd.mp4?s=7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e7b3f9b9f9e&profile_id=164",
        color: "255, 0, 0", // Neon Red
        mode: "CIRCUIT",
        value: "900 HP"
    }
];

const HangarEngine = {
    init: () => {
        HangarEngine.createSpeedLines();
        HangarEngine.initParallax();
        HangarEngine.cycle();
        setInterval(HangarEngine.cycle, 6000); // Fast cycle every 6 seconds
    },

    initParallax: () => {
        window.addEventListener('mousemove', (e) => {
            if (STATE.view !== 'home') return;
            const x = (window.innerWidth / 2 - e.pageX) / 25;
            const y = (window.innerHeight / 2 - e.pageY) / 25;

            const layer = document.querySelector('.hangar-layer');
            const content = document.querySelector('.hero-content');

            if (layer) {
                layer.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) translateZ(0)`;
            }
            if (content) {
                content.style.transform = `translateX(${x * 1.5}px) translateY(${y * 1.5}px) translateZ(100px)`;
            }
        });
    },

    cycle: () => {
        STATE.currentAtmosphere = (STATE.currentAtmosphere + 1) % HANGAR_ATMOSPHERES.length;
        HangarEngine.apply(HANGAR_ATMOSPHERES[STATE.currentAtmosphere]);
    },

    apply: (atm) => {
        const viewport = document.querySelector('.hangar-viewport');
        if (!viewport) return;

        document.body.classList.add('bg-transitioning');

        setTimeout(() => {
            const video = document.getElementById('hangar-video');
            const spotlight = document.querySelector('.rim-spotlight');
            const hud = document.querySelector('.drift-hud');

            if (video) video.src = atm.video;
            if (spotlight) {
                spotlight.style.setProperty('--spotlight-color', atm.color);
                spotlight.classList.add('active');
            }
            if (hud) {
                const logoContainer = hud.querySelector('.drift-logo-container');
                if (logoContainer) logoContainer.innerHTML = atm.logo;
                hud.querySelector('.drift-label').innerText = atm.mode;
                hud.querySelector('.drift-value').innerText = atm.name;
                hud.querySelector('.drift-specs').innerText = atm.value;
                hud.classList.add('active');
            }

            // Speed mode lines
            const speedLines = document.querySelector('.speed-lines');
            if (speedLines) {
                if (atm.mode === 'SPEEDING' || atm.mode === 'DRIFTING') {
                    speedLines.classList.add('active');
                } else {
                    speedLines.classList.remove('active');
                }
            }

            document.body.classList.remove('bg-transitioning');
        }, 800);
    },

    createSpeedLines: () => {
        const container = document.querySelector('.speed-lines');
        if (!container) return;
        for (let i = 0; i < 30; i++) {
            const line = document.createElement('div');
            line.className = 'speed-line';
            line.style.top = Math.random() * 100 + '%';
            line.style.left = Math.random() * 100 + '%';
            line.style.animation = `speedFlow ${0.5 + Math.random() * 1}s linear infinite`;
            line.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(line);
        }
    }
};
window.HangarEngine = HangarEngine;

// --- PRIMENOTIFY UTILITY ---
const PrimeNotify = {
    show: (message, type = 'success') => {
        let container = document.getElementById('prime-notify-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'prime-notify-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = `prime-toast ${type}`;
        toast.innerHTML = `<div class="prime-icon">${type === 'error' ? '⚠️' : '✓'}</div><div class="prime-msg">${message}</div>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 400);
        }, 5000);
    }
};

const saveProducts = () => {
    try {
        localStorage.setItem('NEXORA_PRODUCTS', JSON.stringify(PRODUCTS));
    } catch (e) {
        PrimeNotify.show("STORAGE FULL: Please use a smaller image", "error");
    }
};
const saveSellers = () => {
    try {
        localStorage.setItem('NEXORA_SELLERS', JSON.stringify(SELLERS));
    } catch (e) {
        PrimeNotify.show("System Save Error", "error");
    }
};
const saveOrders = () => localStorage.setItem('NEXORA_ORDERS', JSON.stringify(ORDERS));

// --- View Rendering Engines ---

const Views = {
    layout: (content) => `
        <nav class="hud">
            <div class="nav-container">
                <div class="logo-hud" onclick="navigate('home')">NEXORA</div>
                <div class="nav-links">
                    <span class="nav-link ${STATE.view === 'home' ? 'active' : ''}" onclick="navigate('home')">HOME</span>
                    <span class="nav-link ${STATE.view === 'shop' ? 'active' : ''}" onclick="navigate('shop')">SHOWROOM</span>
                    <span class="nav-link ${STATE.view === 'cart' ? 'active' : ''}" onclick="navigate('cart')">CART (${STATE.cart.length})</span>
                    <span class="nav-link ${STATE.view === 'seller-dash' ? 'active' : ''}" onclick="navigate('seller-dash')">SELLER GARAGE</span>
                    ${STATE.isSellerLoggedIn ? `<span class="nav-link" onclick="logoutSeller()" style="color: var(--neon-red);">LOGOUT (${STATE.currentSeller.firstName})</span>` : ''}
                </div>
                <div class="menu-toggle" onclick="toggleMobileMenu()">☰</div>
            </div>
            <div id="mobile-menu" class="mobile-menu">
                <div class="close-menu" onclick="toggleMobileMenu()">✕</div>
                <div class="mobile-links">
                    <span class="nav-link" onclick="navigate('home'); toggleMobileMenu()">HOME</span>
                    <span class="nav-link" onclick="navigate('shop'); toggleMobileMenu()">SHOWROOM</span>
                    <span class="nav-link" onclick="navigate('cart'); toggleMobileMenu()">CART (${STATE.cart.length})</span>
                    <span class="nav-link" onclick="navigate('seller-dash'); toggleMobileMenu()">SELLER GARAGE</span>
                </div>
            </div>
        </nav>
        <main>${content}</main>
        <footer>
            <div class="container">
                <p>&copy; 2026 NEXORA WATCHES. Engineered for Excellence.</p>
                <p>PAN INDIA • OPEN ACCESS • COD ONLY</p>
            </div>
        </footer>
    `,

    home: () => `
        <div class="hangar-viewport">
            <div class="bg-transition-overlay"></div>
            <div class="speed-lines"></div>
            <div class="hangar-layer">
                <video autoplay muted loop playsinline id="hangar-video" class="hero-bg"></video>
                <div class="video-overlay carbon-texture"></div>
                <div class="rim-spotlight"></div>
                <div class="scanner-line"></div>
            </div>
            <div class="drift-hud">
                <div class="drift-logo-container" style="width: 50px; height: 50px; margin-bottom: 15px; filter: drop-shadow(0 0 10px rgba(255,255,255,0.5)); display: flex; align-items: center; justify-content: center;"></div>
                <div class="drift-label">ATMOSPHERE</div>
                <div class="drift-value">GARAGE INITIALIZING</div>
                <div class="drift-specs" style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 5px; letter-spacing: 2px;">SECURE CONNECTION...</div>
            </div>
        </div>

        <div class="hero-section" style="background: transparent;">
            <div class="hero-content container">
                <h1 class="logo-animation">NEXORA</h1>
                <p class="slogan">TIMELESS FOR CAR LOVERS</p>
                <div class="cta-group">
                    <button class="neon-btn" onclick="navigate('shop')">ENTER SHOWROOM</button>
                    <button class="neon-btn blue" onclick="navigate('seller-dash')" style="margin-left: 20px;">SELL ON NEXORA</button>
                </div>
            </div>
        </div>
        <section class="featured-section container">
            <h2 class="section-title">Showroom Highlights</h2>
            <div class="product-grid">
                ${PRODUCTS.length ? renderProducts('All') : `<div class="glass" style="padding: 60px; text-align: center; grid-column: 1/-1;">No listings available. Sellers, ignite your garage.</div>`}
            </div>
        </section>
    `,

    'seller-dash': () => {
        if (!STATE.isSellerLoggedIn) return Views['seller-gate']();
        const s = STATE.currentSeller;
        const isSuspended = s.status === 'suspended';

        return `
            <div class="container" style="padding-top: 120px;">
                <div class="flex justify-between items-center" style="margin-bottom: 40px;">
                    <h1 class="section-title">GARAGE CONTROL</h1>
                    <div class="flex gap-20">
                        <span style="color: var(--neon-blue); font-size: 0.8rem; align-self: center;">S-ID: ${s.id}</span>
                        <button class="neon-btn blue" onclick="logoutSeller()">DISCONNECT</button>
                    </div>
                </div>

                ${s.warnings && s.warnings.length ? `
                    <div class="glass carbon-texture" style="padding: 20px; border-left: 4px solid var(--neon-red); margin-bottom: 40px;">
                        <h3 style="color: var(--neon-red); font-size: 0.9rem; margin-bottom: 10px;">⚠️ ADMINISTRATIVE WARNINGS</h3>
                        <ul style="list-style: none; font-size: 0.85rem;">
                            ${s.warnings.map(w => `<li style="margin-bottom: 5px;">• ${w}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}

                <div class="grid" style="grid-template-columns: 1fr 2fr; gap: 40px;">
                    <div class="glass carbon-texture" style="padding: 30px; position: relative;">
                        ${isSuspended ? `
                            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 10; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; border-radius: 12px; padding: 20px;">
                                <h2 style="color: var(--neon-red);">GARAGE SUSPENDED</h2>
                                <p style="font-size: 0.8rem; margin-top: 10px;">Your ability to publish new listings has been restricted by Admin.</p>
                            </div>
                        ` : ''}
                        <h2 style="margin-bottom: 20px; color: var(--neon-red);">+ NEW LISTING</h2>
                        <input type="text" id="p-name" placeholder="WATCH NAME" class="glass" style="width: 100%; padding: 12px; margin-bottom: 15px; color: white;">
                        <input type="number" id="p-price" placeholder="PRICE (₹)" class="glass" style="width: 100%; padding: 12px; margin-bottom: 15px; color: white;">
                        <input type="file" class="glass" style="width: 100%; padding: 10px; color: white; margin-bottom: 15px;" onchange="handleImageUpload(event)">
                        <div id="image-preview" style="display: none; height: 100px; margin-bottom: 15px;"></div>
                        <textarea id="p-desc" placeholder="DESCRIPTION" class="glass" style="width: 100%; padding: 12px; margin-bottom: 20px; color: white; height: 80px;"></textarea>
                        <button class="neon-btn" style="width: 100%;" onclick="addProduct()">PUBLISH</button>
                    </div>
                    <div class="glass" style="padding: 30px;">
                        <h2>CURRENT INVENTORY</h2>
                        <div class="seller-inventory" style="margin-top: 20px;">
                            ${PRODUCTS.filter(p => p.sellerId === s.id).map(p => `
                                <div class="flex justify-between items-center glass" style="padding: 15px; margin-bottom: 10px;">
                                    <div class="flex items-center">
                                        <img src="${p.image}" style="width: 40px; height: 40px; border-radius: 4px; object-fit: cover; margin-right: 15px;">
                                        <span>${p.name} - ₹${p.price.toLocaleString()}</span>
                                    </div>
                                    <button class="nav-link" style="color: var(--neon-red);" onclick="deleteProduct('${p.id}')">EJECT</button>
                                </div>
                            `).join('') || '<p style="color: var(--text-secondary);">No active listings in this garage.</p>'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    'seller-gate': () => `
        <div class="container" style="padding-top: 150px; display: flex; justify-content: center;">
            <div class="glass carbon-texture" style="padding: 50px; width: 100%; max-width: 500px; text-align: center;">
                <h1 style="margin-bottom: 30px;">SELLER PORTAL</h1>
                <p style="margin-bottom: 40px; color: var(--text-secondary);">Ignite your business. Join the Nexora ecosystem.</p>
                <div style="display: grid; gap: 20px;">
                    <button class="neon-btn" onclick="navigate('seller-login')">EXISTING SELLER LOGIN</button>
                    <button class="neon-btn blue" onclick="navigate('seller-register')">APPLY FOR GARAGE ACCESS</button>
                </div>
            </div>
        </div>
    `,

    'seller-register': () => `
        <div class="container" style="padding-top: 100px; display: flex; justify-content: center; padding-bottom: 100px;">
            <div class="glass carbon-texture" style="padding: 40px; width: 100%; max-width: 600px;">
                <h1 style="margin-bottom: 25px; text-align: center;">SELLER APPLICATION</h1>
                <div class="flex gap-20" style="margin-bottom: 15px;">
                    <input type="text" id="reg-fname" placeholder="FIRST NAME" class="glass" style="flex: 1; padding: 12px; color: white;">
                    <input type="text" id="reg-sname" placeholder="SURNAME" class="glass" style="flex: 1; padding: 12px; color: white;">
                </div>
                <input type="tel" id="reg-phone" placeholder="PHONE NUMBER" class="glass" style="width: 100%; padding: 12px; margin-bottom: 15px; color: white;">
                <input type="text" id="reg-aadhaar" placeholder="AADHAAR NUMBER" class="glass" style="width: 100%; padding: 12px; margin-bottom: 15px; color: white;">
                <div class="input-group" style="margin-bottom: 15px;">
                    <label style="font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 5px; display: block;">AADHAR CARD (IMAGE/PDF)</label>
                    <input type="file" id="reg-aadhar-file" class="glass" style="width: 100%; padding: 10px; color: white;" onchange="handleAadharUpload(event)">
                </div>
                <div id="aadhar-preview" style="display: none; height: 60px; margin-bottom: 15px; background-size: contain; background-repeat: no-repeat; background-position: center;"></div>
                <input type="number" id="reg-birth" placeholder="BIRTH YEAR (e.g. 1995)" class="glass" style="width: 100%; padding: 12px; margin-bottom: 30px; color: white;">
                
                <button class="neon-btn blue" style="width: 100%;" onclick="submitSellerApplication()">SUBMIT FOR APPROVAL</button>
                <p style="margin-top: 20px; font-size: 0.8rem; text-align: center; color: var(--text-secondary);">
                    Password will be generated as: Firstname@BirthYear
                </p>
            </div>
        </div>
    `,

    'seller-login': () => `
        <div class="container" style="padding-top: 150px; display: flex; justify-content: center;">
            <div class="glass carbon-texture" style="padding: 40px; width: 100%; max-width: 400px;">
                <h1 style="margin-bottom: 25px; text-align: center;">SELLER LOGIN</h1>
                <input type="tel" id="login-phone" placeholder="PHONE NUMBER" class="glass" style="width: 100%; padding: 12px; margin-bottom: 15px; color: white;">
                <input type="password" id="login-pass" placeholder="PASSWORD" class="glass" style="width: 100%; padding: 12px; margin-bottom: 20px; color: white;">
                
                <div class="flex items-center" style="margin-bottom: 25px; gap: 10px; cursor: pointer;" onclick="document.getElementById('remember-me').click()">
                    <input type="checkbox" id="remember-me" style="cursor: pointer; accent-color: var(--neon-blue);">
                    <label style="font-size: 0.8rem; color: var(--text-secondary); cursor: pointer;">REMEMBER ME</label>
                </div>

                <button class="neon-btn" style="width: 100%;" onclick="executeSellerLogin()">SIGN IN</button>
                                <p style="margin-top: 20px; font-size: 0.8rem; text-align: center; color: var(--neon-blue);">
                                    Hint: Password is Firstname@BirthYear
                                </p>
                                <button class="cat-btn" style="width: 100%; margin-top: 20px;" onclick="navigate('seller-register')">NEED AN ACCOUNT?</button>
                            </div>
                        </div>
                    `,

    'admin-dash': () => {
        if (!STATE.isAdmin) return Views.home();
        return `
            <div class="container" style="padding-top: 120px;">
                <div class="flex justify-between items-center" style="margin-bottom: 40px;">
                    <h1 class="section-title">ADMIN HUB</h1>
                    <button class="neon-btn red" onclick="logoutAdmin()">LOCK TERMINAL</button>
                </div>
                <div class="stats-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin: 40px 0;">
                    <div class="dashboard-card"><div class="stat-label">LISTINGS</div><div class="stat-value">${PRODUCTS.length}</div></div>
                    <div class="dashboard-card"><div class="stat-label">ACTIVE SELLERS</div><div class="stat-value">${SELLERS.filter(s => s.status === 'approved').length}</div></div>
                    <div class="dashboard-card"><div class="stat-label">PENDING APPS</div><div class="stat-value">${SELLERS.filter(s => s.status === 'pending').length}</div></div>
                </div>

                <div class="grid" style="grid-template-columns: 1fr; gap: 40px;">
                    <!-- Order Log -->
                    <div class="glass carbon-texture" style="padding: 30px;">
                        <h2 style="color: var(--neon-blue); margin-bottom: 20px;">COMMAND CENTER - ORDER LOG</h2>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem;">
                                <thead>
                                    <tr style="text-align: left; border-bottom: 1px solid var(--glass-border);">
                                        <th style="padding: 10px;">ORDER ID / DATE</th>
                                        <th style="padding: 10px;">CUSTOMER</th>
                                        <th style="padding: 10px;">ITEMS</th>
                                        <th style="padding: 10px;">TOTAL</th>
                                        <th style="padding: 10px;">ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${ORDERS.map(o => `
                                        <tr style="border-bottom: 1px solid var(--glass-border);">
                                            <td style="padding: 15px;">
                                                <div style="font-weight: bold;">${o.id}</div>
                                                <div style="font-size: 0.7rem; color: var(--text-secondary);">${o.date}</div>
                                            </td>
                                            <td style="padding: 15px;">
                                                <div>📞 ${o.customerPhone}</div>
                                                <div style="font-size: 0.7rem; color: var(--text-secondary); max-width: 200px;">🏠 ${o.address}</div>
                                            </td>
                                            <td style="padding: 15px;">
                                                ${o.items.map(i => `<div style="font-size: 0.75rem;">• ${i.name}</div>`).join('')}
                                            </td>
                                            <td style="padding: 15px;">
                                                <div style="font-weight: bold; color: var(--neon-blue);">₹${o.total.toLocaleString()}</div>
                                                <div class="status-badge" style="color: ${o.status === 'accepted' ? 'var(--neon-blue)' : o.status === 'cancelled' ? 'var(--neon-red)' : '#ff9900'}; margin-top: 5px;">
                                                    ${(o.status || 'pending').toUpperCase()}
                                                </div>
                                            </td>
                                            <td style="padding: 15px;">
                                                <div class="flex gap-10">
                                                    ${o.status === 'pending' ? `
                                                        <button class="cat-btn" style="color: var(--neon-blue);" onclick="acceptOrder('${o.id}')">ACCEPT</button>
                                                        <button class="cat-btn" style="color: var(--neon-red);" onclick="cancelOrder('${o.id}')">CANCEL</button>
                                                    ` : ''}
                                                    <button class="cat-btn" style="color: var(--text-secondary); opacity: 0.5;" onclick="deleteOrder('${o.id}')">PURGE</button>
                                                </div>
                                            </td>
                                        </tr>
                                    `).reverse().join('') || '<tr><td colspan="5" style="padding: 20px; text-align: center; color: var(--text-secondary);">No orders transmitted yet.</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Pending Applications -->
                    <div class="glass carbon-texture" style="padding: 30px;">
                        <h2 style="color: var(--neon-blue); margin-bottom: 20px;">PENDING APPLICATIONS</h2>
                        <div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">
                            ${SELLERS.filter(s => s.status === 'pending').map(s => `
                                <div class="glass" style="padding: 20px;">
                                    <h3 style="font-size: 1rem;">${s.firstName} ${s.surname}</h3>
                                    <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 10px 0;">
                                        Phone: ${s.phone}<br>
                                        Aadhaar: ${s.aadhaar}
                                    </p>
                                    <button class="cat-btn" style="width: 100%; margin-bottom: 15px; color: var(--neon-blue);" onclick="openAadharFile('${s.id}')">🔍 VIEW AADHAR</button>
                                    <div class="flex gap-10">
                                        <button class="neon-btn blue" style="font-size: 0.7rem; flex: 1;" onclick="updateSellerStatus('${s.id}', 'approved')">APPROVE</button>
                                        <button class="neon-btn red" style="font-size: 0.7rem; flex: 1;" onclick="updateSellerStatus('${s.id}', 'rejected')">REJECT</button>
                                    </div>
                                </div>
                            `).join('') || '<p style="color: var(--text-secondary);">No pending applications.</p>'}
                        </div>
                    </div>

                    <!-- Seller Directory -->
                    <div class="glass carbon-texture" style="padding: 30px;">
                        <h2 style="color: var(--neon-red); margin-bottom: 20px;">SELLER DIRECTORY</h2>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem;">
                                <thead>
                                    <tr style="text-align: left; border-bottom: 1px solid var(--glass-border);">
                                        <th style="padding: 10px;">SELLER</th>
                                        <th style="padding: 10px;">DETAILS</th>
                                        <th style="padding: 10px;">STATUS/PASS</th>
                                        <th style="padding: 10px;">ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${SELLERS.filter(s => s.status !== 'pending' && s.status !== 'rejected').map(s => `
                                        <tr style="border-bottom: 1px solid var(--glass-border);">
                                            <td style="padding: 15px;">
                                                <div style="font-weight: bold;">${s.firstName} ${s.surname}</div>
                                                <div style="font-size: 0.7rem; color: var(--text-secondary);">ID: ${s.id}</div>
                                            </td>
                                            <td style="padding: 15px;">
                                                <div>📞 ${s.phone}</div>
                                                <div>🆔 ${s.aadhaar}</div>
                                                <button class="cat-btn" style="font-size: 0.7rem; margin-top: 5px; color: var(--neon-blue);" onclick="openAadharFile('${s.id}')">🔍 VIEW AADHAR</button>
                                            </td>
                                            <td style="padding: 15px;">
                                                <div class="status-badge" style="color: ${s.status === 'suspended' ? 'var(--neon-red)' : 'var(--neon-blue)'}; margin-bottom: 5px;">
                                                    ${s.status.toUpperCase()}
                                                </div>
                                                <div style="font-size: 0.7rem; color: var(--text-secondary); font-family: monospace;">
                                                    🔑 ${s.password}
                                                </div>
                                            </td>
                                            <td style="padding: 15px;">
                                                <div class="flex gap-10">
                                                    <button class="cat-btn" onclick="sendSellerWarning('${s.id}')">WARN</button>
                                                    <button class="cat-btn" onclick="toggleSellerSuspension('${s.id}')">
                                                        ${s.status === 'suspended' ? 'START' : 'SUSPEND'}
                                                    </button>
                                                    <button class="cat-btn" style="color: var(--neon-red);" onclick="terminateSeller('${s.id}')">TERMINATE</button>
                                                </div>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Global Moderation -->
                    <div class="glass" style="padding: 30px;">
                        <h2>GLOBAL MODERATION (PRODUCTS)</h2>
                        <div style="margin-top: 20px;">
                            ${PRODUCTS.map(p => `
                                <div class="flex justify-between items-center glass" style="padding: 15px; margin-bottom: 10px;">
                                    <div class="flex items-center">
                                        <img src="${p.image}" style="width: 40px; height: 40px; border-radius: 4px; object-fit: cover; margin-right: 15px;">
                                        <span>${p.name}</span>
                                    </div>
                                    <button class="neon-btn blue" style="font-size: 0.7rem;" onclick="deleteProduct('${p.id}')">EJECT</button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    shop: () => `
        <div class="container" style="padding-top: 120px;">
            <h1 class="section-title">The Showroom</h1>
            <div class="product-grid">
                ${PRODUCTS.length ? renderProducts('All') : '<div class="glass" style="padding: 40px; text-align: center; grid-column: 1/-1;">Collection Empty.</div>'}
            </div>
        </div>
    `,

    product: () => {
        const p = STATE.selectedProduct;
        if (!p) return Views.shop();
        return `
            <div class="container" style="padding-top: 150px;">
                <div class="product-detail-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 60px;">
                    <img src="${p.image}" class="glass" style="width: 100%;">
                    <div>
                        <h1>${p.name}</h1>
                        <p style="color: var(--neon-blue); margin: 20px 0;">${p.description}</p>
                        <div class="price">₹${p.price.toLocaleString()}</div>
                        <button class="neon-btn" style="width: 100%; margin-top: 40px;" onclick="addToCart('${p.id}')">ADD TO HANGAR</button>
                    </div>
                </div>
            </div>
        `;
    },

    cart: () => `
        <div class="container" style="padding-top: 120px;">
            <h1 class="section-title">Your Hangar</h1>
            <div class="cart-layout" style="display: grid; grid-template-columns: 2fr 1fr; gap: 40px; margin-top: 40px;">
                <div class="cart-items">
                    ${STATE.cart.map((item, idx) => `
                        <div class="cart-item glass flex justify-between" style="padding: 20px; margin-bottom: 20px;">
                            <div><h3>${item.name}</h3><p>₹${item.price.toLocaleString()}</p></div>
                            <button class="neon-btn blue" onclick="removeFromCart(${idx})">REMOVE</button>
                        </div>
                    `).join('')}
                </div>
                ${STATE.cart.length ? `<button class="neon-btn" style="width: 100%;" onclick="navigate('checkout')">CHECKOUT</button>` : ''}
            </div>
        </div>
    `,

    checkout: () => `
        <div class="container" style="padding-top: 150px; display: flex; justify-content: center; padding-bottom: 50px;">
            <div class="glass carbon-texture" style="padding: 40px; width: 100%; max-width: 600px;">
                <h1 style="margin-bottom: 25px; text-align: center;">FINALIZE ORDER</h1>
                
                <div class="cod-banner">
                    <h3>⚠️ COD ONLY</h3>
                    <p>All deliveries will strictly be Cash On Delivery only in India. No online payments accepted.</p>
                </div>

                <div class="input-group">
                    <label class="input-label">Phone Number</label>
                    <input type="tel" id="cust-phone" class="glass" style="width: 100%; padding: 12px; color: white;" placeholder="e.g. +91 98765 43210">
                </div>

                <div class="checkout-grid">
                    <div class="input-group">
                        <label class="input-label">Email ID</label>
                        <input type="email" id="cust-email" class="glass" style="width: 100%; padding: 12px; color: white;" placeholder="e.g. alex@example.com">
                    </div>
                    <div class="input-group">
                        <label class="input-label">Pincode</label>
                        <input type="number" id="cust-pincode" class="glass" style="width: 100%; padding: 12px; color: white;" placeholder="e.g. 110001">
                    </div>
                </div>

                <div class="input-group">
                    <label class="input-label">Delivery Address</label>
                    <textarea id="cust-address" class="glass" style="width: 100%; padding: 12px; color: white; height: 100px;" placeholder="Full Address, City, State"></textarea>
                </div>

                <button class="neon-btn" style="width: 100%; margin-top: 10px;" onclick="confirmOrder()">PLACE ORDER (COD)</button>
            </div>
        </div>
    `
};

// --- CORE FUNCTIONS ---

window.addProduct = () => {
    if (!STATE.currentSeller || STATE.currentSeller.status === 'suspended') {
        return PrimeNotify.show("Garage Access Restricted", "error");
    }

    const nameEl = document.getElementById('p-name');
    const priceEl = document.getElementById('p-price');
    const descEl = document.getElementById('p-desc');

    const name = nameEl.value.trim();
    const price = parseInt(priceEl.value);
    const image = STATE.tempImageData || 'https://via.placeholder.com/400';
    const desc = descEl.value.trim();

    if (!name || isNaN(price)) {
        return PrimeNotify.show("Name and valid Price required", "error");
    }

    const newProduct = {
        id: 'P' + Date.now(),
        name,
        price,
        image,
        description: desc,
        sellerId: STATE.currentSeller.id,
        sellerName: `${STATE.currentSeller.firstName} ${STATE.currentSeller.surname}`
    };

    PRODUCTS.push(newProduct);
    saveProducts();

    // Explicitly update local variable to ensure sync
    PRODUCTS = JSON.parse(localStorage.getItem('NEXORA_PRODUCTS')) || [];

    // Clear inputs
    nameEl.value = '';
    priceEl.value = '';
    descEl.value = '';
    STATE.tempImageData = null;
    if (document.getElementById('image-preview')) {
        document.getElementById('image-preview').style.display = 'none';
        document.getElementById('image-preview').style.backgroundImage = 'none';
    }

    PrimeNotify.show(`SUCCESS: ${name} is now Live!`);
    render();
};

window.confirmOrder = () => {
    const phone = document.getElementById('cust-phone').value;
    const email = document.getElementById('cust-email').value;
    const pincode = document.getElementById('cust-pincode').value;
    const address = document.getElementById('cust-address').value;

    if (!phone || !email || !pincode || !address) {
        return PrimeNotify.show("All Delivery Details Required", "error");
    }

    const newOrder = {
        id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: new Date().toLocaleString(),
        customerPhone: phone,
        customerEmail: email,
        pincode: pincode,
        address: address,
        items: [...STATE.cart],
        total: STATE.cart.reduce((s, i) => s + i.price, 0),
        status: 'pending'
    };

    ORDERS.push(newOrder);
    saveOrders();

    PrimeNotify.show("Order Transmitted to Nexora Command");
    STATE.cart = [];
    navigate('home');
};



window.viewProductByName = (name) => {
    const product = PRODUCTS.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (product) {
        STATE.selectedProduct = product;
        navigate('product');
    } else {
        PrimeNotify.show("Product not found in showroom", "error");
    }
};

window.verifyAdminAccess = () => {
    if (STATE.isAdmin) return navigate('admin-dash');

    // Check Session Count
    let sessionCount = parseInt(localStorage.getItem('NEXORA_ADMIN_SESSIONS') || '0');
    if (sessionCount >= 2) {
        return PrimeNotify.show("TERMINAL FULL: Max 2 Commanders active.", "error");
    }

    const code = prompt("ENTER NEXORA COMMAND KEY:");
    const secretKey = "Nexora@1202127977693567";

    if (code === secretKey) {
        STATE.isAdmin = true;
        sessionCount++;
        localStorage.setItem('NEXORA_ADMIN_SESSIONS', sessionCount.toString());
        PrimeNotify.show(`Terminal Decrypted. Active Sessions: ${sessionCount}/2`);
        navigate('admin-dash');
    } else if (code !== null) {
        PrimeNotify.show("Unauthorized Access Detected", "error");
    }
};

window.logoutAdmin = () => {
    STATE.isAdmin = false;
    let sessionCount = parseInt(localStorage.getItem('NEXORA_ADMIN_SESSIONS') || '0');
    sessionCount = Math.max(0, sessionCount - 1);
    localStorage.setItem('NEXORA_ADMIN_SESSIONS', sessionCount.toString());
    PrimeNotify.show("Terminal Locked. Session Released.");
    navigate('home');
};

window.deleteOrder = (id) => {
    if (!confirm("Purge this order from the system?")) return;
    ORDERS = ORDERS.filter(o => o.id !== id);
    saveOrders();
    render();
    PrimeNotify.show("Order Purged");
};

window.acceptOrder = (id) => {
    const order = ORDERS.find(o => o.id === id);
    if (order) {
        order.status = 'accepted';
        saveOrders();
        render();
        PrimeNotify.show("Order Accepted - Processing Transmission");
    }
};

window.cancelOrder = (id) => {
    const order = ORDERS.find(o => o.id === id);
    if (order) {
        order.status = 'cancelled';
        saveOrders();
        render();
        PrimeNotify.show("Order Cancelled", "error");
    }
};

window.submitSellerApplication = () => {
    const firstName = document.getElementById('reg-fname').value;
    const surname = document.getElementById('reg-sname').value;
    const phone = document.getElementById('reg-phone').value;
    const aadhaar = document.getElementById('reg-aadhaar').value;
    const birthYear = document.getElementById('reg-birth').value;
    const aadharFile = STATE.tempAadharData;

    if (!firstName || !surname || !phone || !aadhaar || !aadharFile || !birthYear) {
        return PrimeNotify.show("All fields (including Aadhar file) are mandatory", "error");
    }

    const newSeller = {
        id: 'S' + Date.now(),
        firstName, surname, phone, aadhaar, aadharFile, birthYear,
        status: 'pending',
        warnings: [],
        password: `${firstName}@${birthYear}`
    };

    SELLERS.push(newSeller);
    saveSellers();
    PrimeNotify.show("Application Transmitted to Command Hub");
    navigate('home');
};

window.executeSellerLogin = () => {
    const phone = document.getElementById('login-phone').value;
    const pass = document.getElementById('login-pass').value;

    // Secret Admin Login
    if (phone === "NEXORA_ADMIN@834002" && pass === "Nexora@1202127977693567") {
        let sessionCount = parseInt(localStorage.getItem('NEXORA_ADMIN_SESSIONS') || '0');
        if (sessionCount >= 2) {
            return PrimeNotify.show("TERMINAL FULL: Max 2 Commanders active.", "error");
        }
        STATE.isAdmin = true;
        sessionCount++;
        localStorage.setItem('NEXORA_ADMIN_SESSIONS', sessionCount.toString());
        PrimeNotify.show(`Terminal Decrypted. Active Sessions: ${sessionCount}/2`);
        navigate('admin-dash');
        return;
    }

    const seller = SELLERS.find(s => s.phone === phone);
    if (!seller) return PrimeNotify.show("Seller record not found", "error");

    if (seller.status === 'pending') return PrimeNotify.show("Application Still Under Review", "error");
    if (seller.status === 'rejected') return PrimeNotify.show("Application Denied by Command", "error");
    if (seller.status === 'terminated') return PrimeNotify.show("Access Terminated by Command", "error");

    if (seller.password === pass) {
        STATE.isSellerLoggedIn = true;
        STATE.currentSeller = seller;

        // Remember Me Logic
        if (document.getElementById('remember-me').checked) {
            localStorage.setItem('NEXORA_REMEMBERED_PHONE', phone);
        } else {
            localStorage.removeItem('NEXORA_REMEMBERED_PHONE');
        }

        PrimeNotify.show(`Welcome back, ${seller.firstName}`);
        navigate('seller-dash');
    } else {
        PrimeNotify.show("Invalid Credentials", "error");
    }
};

window.updateSellerStatus = (id, status) => {
    const seller = SELLERS.find(s => s.id === id);
    if (seller) {
        seller.status = status;
        if (!seller.warnings) seller.warnings = []; // Migration for old records
        saveSellers();
        PrimeNotify.show(`Seller ${status === 'approved' ? 'Activated' : 'Rejected'}`);
        render();
    }
};

window.sendSellerWarning = (id) => {
    const msg = prompt("ENTER WARNING MESSAGE:");
    if (!msg) return;
    const seller = SELLERS.find(s => s.id === id);
    if (seller) {
        if (!seller.warnings) seller.warnings = [];
        seller.warnings.push(msg);
        saveSellers();
        PrimeNotify.show("Warning Dispatched");
        render();
    }
};

window.toggleSellerSuspension = (id) => {
    const seller = SELLERS.find(s => s.id === id);
    if (seller) {
        seller.status = seller.status === 'suspended' ? 'approved' : 'suspended';
        saveSellers();
        PrimeNotify.show(`Seller ${seller.status === 'suspended' ? 'Suspended' : 'Resumed'}`);
        render();
    }
};

window.terminateSeller = (id) => {
    if (!confirm("PERMANENTLY TERMINATE THIS SELLER? All data and listings will be DELETED.")) return;
    const seller = SELLERS.find(s => s.id === id);
    if (seller) {
        // Remove seller data
        SELLERS = SELLERS.filter(s => s.id !== id);
        // Remove their products
        PRODUCTS = PRODUCTS.filter(p => p.sellerId !== id);
        saveProducts();
        saveSellers();
        PrimeNotify.show("Seller Expunged & Inventory Purged");
        render();
    }
};

window.toggleMobileMenu = () => {
    const menu = document.getElementById('mobile-menu');
    if (menu) menu.classList.toggle('active');
};

window.logoutSeller = () => {
    STATE.isSellerLoggedIn = false;
    STATE.currentSeller = null;
    STATE.view = 'home';
    localStorage.removeItem('NEXORA_REMEMBERED_PHONE');
    PrimeNotify.show("Disconnected from Garage");
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.navigate = (view) => {
    if (view === 'admin-dash' && !STATE.isAdmin) return verifyAdminAccess();
    if (view === 'seller-dash' && !STATE.isSellerLoggedIn) return navigate('seller-gate');
    STATE.view = view;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
window.handleImageUpload = (e) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
        STATE.tempImageData = ev.target.result;
        document.getElementById('image-preview').style.display = 'block';
        document.getElementById('image-preview').style.backgroundImage = `url(${ev.target.result})`;
        PrimeNotify.show("Image Ready");
    };
    reader.readAsDataURL(e.target.files[0]);
};

window.handleAadharUpload = (e) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
        STATE.tempAadharData = ev.target.result;
        const preview = document.getElementById('aadhar-preview');
        if (preview) {
            preview.style.display = 'block';
            preview.style.backgroundImage = `url(${ev.target.result})`;
        }
        PrimeNotify.show("Aadhar File Loaded");
    };
    reader.readAsDataURL(e.target.files[0]);
};

window.openAadharFile = (sellerId) => {
    const seller = SELLERS.find(s => s.id === sellerId);
    if (!seller || !seller.aadharFile) return PrimeNotify.show("Aadhar file not found", "error");

    const win = window.open();
    win.document.write(`<title>AADHAR - ${seller.firstName}</title><body style="margin:0; background:#0a0a0b; display:flex; align-items:center; justify-content:center;"><img src="${seller.aadharFile}" style="max-width:100%; max-height:100vh;"></body>`);
};

function renderProducts(cat) {
    return PRODUCTS.map(p => `
        <div class="product-card glass">
            <img src="${p.image}" onclick="viewProduct('${p.id}')" style="cursor: pointer;">
            <h3>${p.name}</h3>
            <div class="price">₹${p.price.toLocaleString()}</div>
            <button class="neon-btn blue" onclick="addToCart('${p.id}')">ADD TO HANGAR</button>
        </div>
    `).join('');
}

window.viewProduct = (id) => { STATE.selectedProduct = PRODUCTS.find(p => p.id === id); navigate('product'); };
window.addToCart = (id) => { STATE.cart.push(PRODUCTS.find(i => i.id === id)); PrimeNotify.show("Added to Hangar"); render(); };
window.removeFromCart = (idx) => { STATE.cart.splice(idx, 1); PrimeNotify.show("Removed"); render(); };
window.deleteProduct = (id) => { PRODUCTS = PRODUCTS.filter(p => p.id !== id); saveProducts(); render(); PrimeNotify.show("Ejected"); };

function render() {
    const app = document.getElementById('app');
    const viewFn = Views[STATE.view] || Views.home;
    app.innerHTML = Views.layout(viewFn());

    // Ensure Hangar is active if on Home
    if (STATE.view === 'home' && typeof HangarEngine !== 'undefined') {
        HangarEngine.apply(HANGAR_ATMOSPHERES[STATE.currentAtmosphere]);
    }
}
function init() {
    // Data Migration: Ensure legacy sellers have IDs and required fields
    let migrationNeeded = false;
    SELLERS.forEach(s => {
        if (!s.id) { s.id = 'S' + Math.random().toString(36).substr(2, 9); migrationNeeded = true; }
        if (!s.warnings) { s.warnings = []; migrationNeeded = true; }
    });
    ORDERS.forEach(o => {
        if (!o.status) { o.status = 'pending'; migrationNeeded = true; }
    });
    if (migrationNeeded) { saveSellers(); saveOrders(); }

    // Auto-Login Remembered Seller
    const rememberedPhone = localStorage.getItem('NEXORA_REMEMBERED_PHONE');
    if (rememberedPhone) {
        const seller = SELLERS.find(s => s.phone === rememberedPhone);
        if (seller && seller.status !== 'terminated' && seller.status !== 'rejected') {
            STATE.isSellerLoggedIn = true;
            STATE.currentSeller = seller;
        }
    }

    render();
    HangarEngine.init();

    // Data Migration
    setTimeout(() => {
        const video = document.getElementById('hero-video');
        if (video) {
            console.log("NEXORA: Checking video status...");
            video.play().then(() => {
                console.log("NEXORA: Background video playing perfectly.");
            }).catch(err => {
                console.error("NEXORA: Playback blocked or file missing:", err);
                console.log("NEXORA: Attempting fallback animation...");
                video.src = "/videos/nexora.mp4";
                video.play().catch(e => console.error("NEXORA: Fallback also failed.", e));
            });
        }
        if (document.getElementById('ignition-loader')) document.getElementById('ignition-loader').classList.add('fade-out');
    }, 2500);
}

if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
