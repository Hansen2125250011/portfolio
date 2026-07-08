// Hansen's Interactive Ice-themed Portfolio Core Logic

// 1. Dictionaries for English (EN) and Indonesian (ID)
const TRANSLATIONS = {
    EN: {
        "char-class": "Full-Stack & AI Developer",
        "attributes-title": "Attributes",
        "tab-quests": "Quest Log",
        "tab-inventory": "Inventory",
        "tab-achievements": "Badges",
        "quest-type-main": "Main Quest",
        "quest-type-side": "Side Quest",
        "quest-type-guild": "Guild Quest",
        "quest-type-edu": "Academy Milestone",
        "quest-status-complete": "COMPLETED",
        "quest-status-graduated": "GRADUATED",
        "rewards-label": "Rewards:",
        "inv-instruction": "Select an item in your inventory to inspect its details and attributes.",
        "inspect-placeholder": "Click any item above to view attributes.",
        "item-stats-header": "Item Modifiers & Stats:",
        "quest-title-1": "TCM Patient Data Management",
        "quest-desc-1": "Designed and developed a mobile-based patient records management system utilizing Android SDK (Java) and SQLite to enhance clinic administrative workflow efficiency. Engineered a high-speed database, enabling offline data access.",
        "quest-title-2": "Employee Management (DISKOMINFO)",
        "quest-desc-2": "Collaborated in developing a web-based employee management application using PHP (Laravel) and MySQL for DISKOMINFO-SP Banyuasin. Assisted in database design, module features, and system testing.",
        "quest-title-3": "Inventory Management System",
        "quest-desc-3": "Developed a custom inventory management application for Toko Jaya Mahkota Plaju using PHP and MySQL. Built user-friendly dashboards for stock tracking, product entries, and out-flux analysis.",
        "quest-title-4": "Universitas Multi Data Palembang",
        "quest-desc-4": "Bachelor of Computer Science (S.Kom.) with Academic Years: 2021 – 2025. Focused on databases, clean algorithms, software engineering principles, and AI models.",
        "cert-title-1": "Database Administrator Certification",
        "cert-desc-1": "Badan Nasional Sertifikasi Profesi (BNSP). Validates expertise in SQL querying, database normalization, structural engineering, backup recovery, and server optimization.",
        "cert-title-2": "Introduction to SAP S/4HANA & Global Bike",
        "cert-desc-2": "SAP University Alliances. Practical mastery of business logic integration, material flow pipelines, ledger systems, and Fiori interface operation.",
        "cert-title-3": "Coding Camp 2026 – Gen AI Engineer",
        "cert-desc-3": "DBS Foundation 2.0. In-depth course focusing on Generative AI systems, prompt engineering, model tuning, and practical pipeline development."
    },
    ID: {
        "char-class": "Developer Full-Stack & AI",
        "attributes-title": "Atribut",
        "tab-quests": "Daftar Misi",
        "tab-inventory": "Inventaris",
        "tab-achievements": "Lencana",
        "quest-type-main": "Misi Utama",
        "quest-type-side": "Misi Sampingan",
        "quest-type-guild": "Misi Asosiasi",
        "quest-type-edu": "Pencapaian Akademi",
        "quest-status-complete": "SELESAI",
        "quest-status-graduated": "LULUS",
        "rewards-label": "Hadiah:",
        "inv-instruction": "Pilih item di inventaris Anda untuk memeriksa detail dan atribut kekuatannya.",
        "inspect-placeholder": "Klik item di atas untuk menganalisis statistik.",
        "item-stats-header": "Pengubah & Statistik Item:",
        "quest-title-1": "Manajemen Data Pasien TCM",
        "quest-desc-1": "Merancang dan mengembangkan sistem manajemen rekam medis pasien berbasis mobile menggunakan Android SDK (Java) dan SQLite untuk meningkatkan efisiensi alur kerja klinik. Membuat database offline berkecepatan tinggi.",
        "quest-title-2": "Manajemen Karyawan (DISKOMINFO)",
        "quest-desc-2": "Berkolaborasi dalam membangun aplikasi web manajemen pegawai menggunakan PHP (Laravel) dan MySQL di DISKOMINFO-SP Banyuasin. Membantu perancangan database, fitur modul, dan pengujian sistem.",
        "quest-title-3": "Sistem Manajemen Inventaris",
        "quest-desc-3": "Mengembangkan aplikasi manajemen stok pergudangan untuk Toko Jaya Mahkota Plaju menggunakan PHP dan MySQL. Membuat antarmuka pemantauan produk masuk dan keluar yang ramah pengguna.",
        "quest-title-4": "Universitas Multi Data Palembang",
        "quest-desc-4": "Sarjana Ilmu Komputer (S.Kom.) dengan tahun akademik 2021 – 2025. Berfokus pada sistem database, algoritma bersih, rekayasa perangkat lunak, dan AI.",
        "cert-title-1": "Sertifikasi Administrator Database",
        "cert-desc-1": "Badan Nasional Sertifikasi Profesi (BNSP). Memvalidasi keahlian dalam optimasi kueri SQL, normalisasi database, administrasi penyimpanan, dan pemulihan data.",
        "cert-title-2": "Pengenalan SAP S/4HANA & Global Bike",
        "cert-desc-2": "SAP University Alliances. Penguasaan praktis integrasi logika bisnis, alur material perusahaan, sistem pembukuan, dan navigasi antarmuka Fiori.",
        "cert-title-3": "Coding Camp 2026 – Insinyur Gen AI",
        "cert-desc-3": "DBS Foundation 2.0. Kursus mendalam berfokus pada sistem Kecerdasan Buatan Generatif, rekayasa prompt, penyesuaian model, dan pembuatan pipeline AI."
    }
};

// 2. Inventory Items Databases (Items inside RPG Grid)
const INVENTORY_ITEMS = {
    android: {
        title: "Android SDK & Kotlin/Java",
        rarity: "LEGENDARY",
        rarityClass: "legendary",
        icon: '<i class="fa-brands fa-android"></i>',
        desc: {
            EN: "A powerful toolbelt used to forge high-performance mobile applications with seamless offline database sync capabilities.",
            ID: "Alat tangguh yang digunakan untuk menempa aplikasi mobile berperforma tinggi dengan kemampuan sinkronisasi database offline yang mulus."
        },
        stats: [
            "Offline Database Sync: +25% Speed",
            "Mobile UI Responsiveness: +15%",
            "Android Core Lifecycle Mastery: Max Level"
        ]
    },
    laravel: {
        title: "Laravel Framework",
        rarity: "RARE",
        rarityClass: "rare",
        icon: '<i class="fa-brands fa-laravel"></i>',
        desc: {
            EN: "An elegant web artisan blade. Employs MVC patterns to slash code repetition and accelerate backend system deployment.",
            ID: "Pedang pengrajin web yang elegan. Menggunakan pola MVC untuk memangkas duplikasi kode dan mempercepat deployment sistem backend."
        },
        stats: [
            "Routing Speed: +20%",
            "Security Middleware Protection: +15%",
            "Eloquent ORM Magic: Level 8"
        ]
    },
    php: {
        title: "PHP Core (Hypertext Preprocessor)",
        rarity: "COMMON",
        rarityClass: "common",
        icon: '<i class="fa-brands fa-php"></i>',
        desc: {
            EN: "The fundamental foundation element of dynamic web environments. Reliable, robust, and compatible with almost all database structures.",
            ID: "Elemen dasar dari lingkungan web dinamis. Andal, tangguh, dan kompatibel dengan hampir semua struktur database."
        },
        stats: [
            "Server-Side Execution Speed: +12%",
            "Legacy System Compatibility: +30%",
            "Database Connectivity: Level 9"
        ]
    },
    yolo: {
        title: "YOLO (You Only Look Once)",
        rarity: "LEGENDARY",
        rarityClass: "legendary",
        icon: '<i class="fa-solid fa-eye"></i>',
        desc: {
            EN: "A powerful optical core element providing immediate real-time object detection and spatial awareness capabilities to software systems.",
            ID: "Elemen inti optik berkekuatan tinggi yang memberikan deteksi objek real-time dan kesadaran spasial instan ke sistem perangkat lunak."
        },
        stats: [
            "Object Tracking Precision: +22%",
            "Frame-by-Frame Processing: < 30ms latency",
            "Computer Vision IQ: +18"
        ]
    },
    database: {
        title: "MySQL & SQLite Core",
        rarity: "RARE",
        rarityClass: "rare",
        icon: '<i class="fa-solid fa-database"></i>',
        desc: {
            EN: "An ancient relational scroll containing the secrets of structured indexing, optimized transactions, and flawless storage queries.",
            ID: "Gulungan relasional kuno yang menyimpan rahasia pengindeksan terstruktur, transaksi teroptimasi, dan kueri penyimpanan yang sempurna."
        },
        stats: [
            "Query Indexing Efficiency: +35%",
            "Offline Sync Stability: +20%",
            "N+1 Query Prevention Shield: Active"
        ]
    },
    csharp: {
        title: "C# (.NET & Unity Core)",
        rarity: "COMMON",
        rarityClass: "common",
        icon: '<i class="fa-solid fa-hashtag"></i>',
        desc: {
            EN: "A versatile weapon. Capable of creating desktop application grids or crafting interactive game mechanics inside multi-dimensional engines.",
            ID: "Senjata serbaguna. Mampu membuat kisi aplikasi desktop atau menyusun mekanik game interaktif di dalam mesin multi-dimensi."
        },
        stats: [
            "Object-Oriented Integrity: +15%",
            "Type Safety compiler protection: +20%",
            "Game Logic Threading: Level 6"
        ]
    },
    js: {
        title: "JavaScript Core (ES6+)",
        rarity: "COMMON",
        rarityClass: "common",
        icon: '<i class="fa-brands fa-js"></i>',
        desc: {
            EN: "The energy catalyst that brings static DOM nodes to life with smooth animations, events, and dynamic calculations.",
            ID: "Katalis energi yang menghidupkan node DOM statis dengan animasi halus, event, dan perhitungan dinamis."
        },
        stats: [
            "UI Element Manipulation: +25%",
            "Event Loop Orchestration: +10%",
            "Async Call/Response Speed: +15%"
        ]
    },
    ai: {
        title: "Generative AI & Prompt Engineering",
        rarity: "LEGENDARY",
        rarityClass: "legendary",
        icon: '<i class="fa-solid fa-robot"></i>',
        desc: {
            EN: "A futuristic AI neural circuit used to command LLMs, structure prompt queries, and build agentic workflows.",
            ID: "Sirkuit saraf AI futuristik yang digunakan untuk memimpin LLM, menyusun kueri prompt, dan membangun alur kerja agen cerdas."
        },
        stats: [
            "Workflow Automation: +30%",
            "Prompt Injection Immunity: +15%",
            "Logic Assistance: Level 10"
        ]
    }
};

// 3. State Management
let currentLanguage = "EN";
let isMuted = false;
let radarChart = null;

// Audio Synthesizer (Web Audio API) - No external file needed
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    if (isMuted) return;
    
    // Resume context if suspended (browser security autoplay policies)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    if (type === 'hover') {
        // High, short soft ping
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
        gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'click') {
        // Classic retro select blip
        osc.type = 'square';
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5 note
        osc.frequency.setValueAtTime(1174.66, audioCtx.currentTime + 0.05); // D6 note (quick pitch jump)
        gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
    } else if (type === 'toggle') {
        // Futuristic double pulse
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
    }
}

// 4. Initialize Radar Chart (Chart.js)
function initRadarChart() {
    const ctx = document.getElementById('skills-radar').getContext('2d');
    
    const data = {
        labels: ['PHP & Laravel', 'Android Java/Kotlin', 'SQL Database', 'AI / YOLO', 'JavaScript / Frontend', 'C# Development'],
        datasets: [{
            label: 'Hansen Attributes',
            data: [85, 80, 85, 78, 70, 65],
            backgroundColor: 'rgba(3, 105, 161, 0.15)',
            borderColor: 'rgba(3, 105, 161, 0.7)',
            pointBackgroundColor: '#0369a1',
            pointBorderColor: '#ffffff',
            pointHoverBackgroundColor: '#ffffff',
            pointHoverBorderColor: '#0369a1',
            borderWidth: 2
        }]
    };
    
    const config = {
        type: 'radar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(3, 105, 161, 0.15)'
                    },
                    grid: {
                        color: 'rgba(3, 105, 161, 0.1)'
                    },
                    pointLabels: {
                        font: {
                            family: 'Outfit',
                            size: 10,
                            weight: 'bold'
                        },
                        color: '#0f172a'
                    },
                    ticks: {
                        display: false,
                        maxTicksLimit: 5
                    },
                    suggestedMin: 30,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    };
    
    radarChart = new Chart(ctx, config);
}

// 5. Falling Snow/Ice particles Animation
function initSnowEffect() {
    const canvas = document.getElementById('snow-canvas');
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    const flakeCount = 45;
    const flakes = [];
    
    for (let i = 0; i < flakeCount; i++) {
        flakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 2.5 + 0.5, // sizes
            d: Math.random() * flakeCount, // density
            speed: Math.random() * 0.8 + 0.2,
            opacity: Math.random() * 0.4 + 0.1
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = "rgba(165, 243, 252, 0.8)";
        ctx.beginPath();
        
        for (let i = 0; i < flakeCount; i++) {
            const f = flakes[i];
            ctx.fillStyle = `rgba(165, 243, 252, ${f.opacity})`;
            ctx.moveTo(f.x, f.y);
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
            
            // Update coordinates
            f.y += f.speed;
            f.x += Math.sin(f.y / 30) * 0.5; // slight horizontal wave
            
            // Loop reset
            if (f.y > height) {
                flakes[i] = {
                    x: Math.random() * width,
                    y: -10,
                    r: f.r,
                    d: f.d,
                    speed: f.speed,
                    opacity: f.opacity
                };
            }
        }
        ctx.fill();
        requestAnimationFrame(draw);
    }
    
    draw();
}

// 6. Navigation Control (RPG Tabs)
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            playSound('click');
            
            // Deactivate all
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // Activate selected
            tab.classList.add('active');
            const targetTab = tab.getAttribute('data-tab');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
        
        tab.addEventListener('mouseenter', () => playSound('hover'));
    });
}

// 7. Inventory Inspection Engine
function initInventoryInspection() {
    const slots = document.querySelectorAll('.inv-slot.active');
    const placeholder = document.querySelector('.inspect-placeholder');
    const inspectDetail = document.getElementById('inspect-detail');
    const iconContainer = document.getElementById('inspect-icon');
    const titleEl = document.getElementById('inspect-title');
    const rarityEl = document.getElementById('inspect-rarity');
    const descEl = document.getElementById('inspect-desc');
    const modifiersList = document.getElementById('inspect-modifiers');
    
    slots.forEach(slot => {
        slot.addEventListener('click', () => {
            playSound('click');
            
            // Remove selection state from other slots
            document.querySelectorAll('.inv-slot').forEach(s => s.classList.remove('selected-slot'));
            slot.classList.add('selected-slot');
            
            const itemId = slot.getAttribute('data-item');
            const item = INVENTORY_ITEMS[itemId];
            
            if (item) {
                // Hide placeholder, show inspect panels
                placeholder.classList.add('hidden');
                inspectDetail.classList.remove('hidden');
                
                // Populate inspect panel
                iconContainer.innerHTML = item.icon;
                titleEl.textContent = item.title;
                rarityEl.textContent = item.rarity;
                
                // Rarity color classification
                rarityEl.className = `item-rarity ${item.rarityClass}`;
                
                // Translated text
                descEl.textContent = item.desc[currentLanguage];
                
                // Dynamic modifiers list
                modifiersList.innerHTML = '';
                item.stats.forEach(stat => {
                    const li = document.createElement('li');
                    li.innerHTML = `<i class="fa-solid fa-plus" style="color: var(--ice-cyan); margin-right: 8px;"></i> ${stat}`;
                    modifiersList.appendChild(li);
                });
            }
        });
        
        slot.addEventListener('mouseenter', () => playSound('hover'));
    });
}

// 8. Translation Engine Execution
function updateLanguageUI() {
    const dict = TRANSLATIONS[currentLanguage];
    
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });
    
    // Re-translate current active inspected item if any
    const selectedSlot = document.querySelector('.inv-slot.selected-slot');
    if (selectedSlot) {
        const itemId = selectedSlot.getAttribute('data-item');
        const item = INVENTORY_ITEMS[itemId];
        if (item) {
            document.getElementById('inspect-desc').textContent = item.desc[currentLanguage];
        }
    }
}

function initLanguageToggle() {
    const langBtn = document.getElementById('lang-btn');
    langBtn.addEventListener('click', () => {
        playSound('toggle');
        currentLanguage = currentLanguage === 'EN' ? 'ID' : 'EN';
        
        if (currentLanguage === 'EN') {
            langBtn.querySelector('.active-lang').textContent = 'EN';
            langBtn.querySelector('.inactive-lang').textContent = 'ID';
        } else {
            langBtn.querySelector('.active-lang').textContent = 'ID';
            langBtn.querySelector('.inactive-lang').textContent = 'EN';
        }
        
        updateLanguageUI();
    });
    langBtn.addEventListener('mouseenter', () => playSound('hover'));
}

// 9. Sound FX Volume Controller
function initSoundToggle() {
    const soundBtn = document.getElementById('sound-btn');
    soundBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        if (isMuted) {
            soundBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            soundBtn.style.color = 'var(--text-secondary)';
        } else {
            soundBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
            soundBtn.style.color = 'var(--ice-blue)';
            playSound('toggle');
        }
    });
    soundBtn.addEventListener('mouseenter', () => playSound('hover'));
}

// 10. Document Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initSnowEffect();
    initRadarChart();
    initTabs();
    initInventoryInspection();
    initLanguageToggle();
    initSoundToggle();
    
    // Button Hover Effects globally for premium feel
    document.querySelectorAll('.glass-btn, .quest-card').forEach(item => {
        item.addEventListener('mouseenter', () => {
            playSound('hover');
        });
    });
});
