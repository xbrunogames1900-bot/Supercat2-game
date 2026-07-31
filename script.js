// ==========================================
// 1. SISTEMA DE ÁUDIO SINTETIZADO
// ==========================================
const AudioFX = {
    ctx: null,
    init() {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    },
    playSFX(type) {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        gain.gain.setValueAtTime(0.2, now);

        if (type === "jump") {
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.exponentialRampToValueAtTime(400, now + 0.12);
            osc.start(now); osc.stop(now + 0.12);
        } else if (type === "coin" || type === "door" || type === "powerup" || type === "relic" || type === "ancient_key") {
            osc.frequency.setValueAtTime(900, now);
            osc.frequency.setValueAtTime(1400, now + 0.1);
            osc.start(now); osc.stop(now + 0.18);
        } else if (type === "hit") {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(100, now);
            osc.frequency.linearRampToValueAtTime(30, now + 0.15);
            osc.start(now); osc.stop(now + 0.15);
        } else if (type === "epic") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(300, now);
            osc.frequency.exponentialRampToValueAtTime(800, now + 1.5);
            osc.start(now); osc.stop(now + 1.5);
        }
    }
};

// ==========================================
// 2. BASE DE DADOS COMPLETA (MUNDOS, FASES E BOSSES)
// ==========================================
const gameWorlds = {
    1: {
        name: "🌺 Mundo 1 – Selva Perdida",
        bg: "#1e392a",
        platColor: "#2ecc71",
        subLevels: [
            { id: "1-1", name: "Entrada da Selva", platforms: [{x:0, y:360, w:250, h:40}, {x:280, y:280, w:180, h:20}, {x:500, y:360, w:300, h:40}], enemies: [{x:320, y:255, w:25, h:25, color:"#8d6e63", minX:280, maxX:430, speed:2}], relicId: "relic_1_1", relic: {x:550, y:320}, door: {x:730, y:300, w:35, h:60} },
            { id: "1-2", name: "Ponte de Madeira", platforms: [{x:0, y:360, w:150, h:40}, {x:200, y:260, w:120, h:20}, {x:380, y:180, w:120, h:20}, {x:550, y:360, w:250, h:40}], enemies: [{x:220, y:235, w:25, h:25, color:"#8d6e63", minX:200, maxX:300, speed:2.2}], relicId: "relic_1_2", relic: {x:400, y:140}, door: {x:700, y:300, w:35, h:60} },
            { id: "1-3", name: "Árvores Gigantes", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:300, w:100, h:20}, {x:400, y:240, w:100, h:20}, {x:550, y:180, w:100, h:20}, {x:680, y:360, w:120, h:40}], enemies: [{x:410, y:215, w:25, h:25, color:"#8e44ad", minX:400, maxX:480, speed:1.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "1-4", name: "Templo Escondido", platforms: [{x:0, y:360, w:180, h:40}, {x:220, y:280, w:140, h:20}, {x:400, y:200, w:140, h:20}, {x:580, y:360, w:220, h:40}], enemies: [{x:240, y:255, w:25, h:25, color:"#8e44ad", minX:220, maxX:340, speed:2.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "1-5", name: "Coração da Selva", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:270, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:245, w:25, h:25, color:"#27ae60", minX:250, maxX:350, speed:3}], door: {x:720, y:300, w:35, h:60} },
            { id: "1-Boss", name: "Rei Serpente", platforms: [{x:0, y:360, w:800, h:40}, {x:300, y:240, w:200, h:20}], enemies: [], boss: {name: "Rei Serpente", x:620, y:280, w:80, h:80, color:"#27ae60", hp:4, maxHp:4}, door: {x:730, y:300, w:35, h:60, locked: true}, key: {x:400, y:200, collected:false} }
        ]
    },
    2: {
        name: "🌊 Mundo 2 – Reino Subaquático",
        bg: "#0f3460",
        platColor: "#2980b9",
        icePhysics: true,
        subLevels: [
            { id: "2-1", name: "Praia Perdida", platforms: [{x:0, y:360, w:300, h:40}, {x:350, y:270, w:180, h:20}, {x:580, y:360, w:220, h:40}], enemies: [{x:370, y:245, w:25, h:25, color:"#00d2d3", minX:350, maxX:510, speed:2.5}], relicId: "relic_2_1", relic: {x:400, y:230}, door: {x:720, y:300, w:35, h:60} },
            { id: "2-2", name: "Grutas Marinhas", platforms: [{x:0, y:360, w:180, h:40}, {x:230, y:290, w:130, h:20}, {x:400, y:210, w:130, h:20}, {x:580, y:360, w:220, h:40}], enemies: [{x:250, y:265, w:25, h:25, color:"#00d2d3", minX:230, maxX:340, speed:3}], relicId: "relic_2_2", relic: {x:420, y:170}, door: {x:720, y:300, w:35, h:60} },
            { id: "2-3", name: "Cidade Submersa", platforms: [{x:0, y:360, w:220, h:40}, {x:260, y:280, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:430, y:175, w:25, h:25, color:"#e74c3c", minX:420, maxX:520, speed:2}], door: {x:700, y:300, w:35, h:60} },
            { id: "2-4", name: "Correntes Profundas", platforms: [{x:0, y:360, w:200, h:40}, {x:240, y:260, w:150, h:20}, {x:440, y:180, w:150, h:20}, {x:640, y:360, w:160, h:40}], enemies: [{x:260, y:235, w:25, h:25, color:"#e74c3c", minX:240, maxX:370, speed:3.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "2-5", name: "Abismo Azul", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:270, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:245, w:25, h:25, color:"#2980b9", minX:250, maxX:350, speed:3.2}], door: {x:720, y:300, w:35, h:60} },
            { id: "2-Boss", name: "Kraken das Profundezas", platforms: [{x:0, y:360, w:800, h:40}], enemies: [], boss: {name: "Kraken das Profundezas", x:600, y:280, w:80, h:80, color:"#e74c3c", hp:5, maxHp:5}, door: {x:720, y:300, w:35, h:60, locked: true}, key: {x:400, y:300, collected:false} }
        ]
    },
    3: {
        name: "☁️ Mundo 3 – Ilhas Flutuantes",
        bg: "#2980b9",
        platColor: "#ecf0f1",
        subLevels: [
            { id: "3-1", name: "Ponte das Nuvens", platforms: [{x:0, y:360, w:180, h:40}, {x:220, y:280, w:140, h:20}, {x:400, y:200, w:140, h:20}, {x:580, y:360, w:220, h:40}], enemies: [{x:240, y:255, w:25, h:25, color:"#bdc3c7", minX:220, maxX:340, speed:3}], relicId: "relic_3_1", relic: {x:450, y:160}, door: {x:720, y:300, w:35, h:60} },
            { id: "3-2", name: "Templo Celestial", platforms: [{x:0, y:360, w:150, h:40}, {x:190, y:270, w:110, h:20}, {x:340, y:190, w:110, h:20}, {x:490, y:120, w:110, h:20}, {x:640, y:360, w:160, h:40}], enemies: [{x:200, y:245, w:25, h:25, color:"#bdc3c7", minX:190, maxX:280, speed:3.2}], relicId: "relic_3_2", relic: {x:520, y:80}, door: {x:700, y:300, w:35, h:60} },
            { id: "3-3", name: "Ventos Fortes", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:290, w:120, h:20}, {x:410, y:210, w:120, h:20}, {x:580, y:360, w:220, h:40}], enemies: [{x:270, y:265, w:25, h:25, color:"#f1c40f", minX:250, maxX:350, speed:3.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "3-4", name: "Torre do Céu", platforms: [{x:0, y:360, w:180, h:40}, {x:220, y:270, w:130, h:20}, {x:390, y:190, w:130, h:20}, {x:560, y:360, w:240, h:40}], enemies: [{x:410, y:165, w:25, h:25, color:"#f1c40f", minX:390, maxX:500, speed:4}], door: {x:720, y:300, w:35, h:60} },
            { id: "3-5", name: "Palácio das Nuvens", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:270, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:245, w:25, h:25, color:"#ecf0f1", minX:250, maxX:350, speed:3.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "3-Boss", name: "Guardião Celestial", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:280, w:300, h:20}, {x:600, y:360, w:200, h:40}], enemies: [], boss: {name: "Guardião Celestial", x:650, y:290, w:70, h:70, color:"#f1c40f", hp:5, maxHp:5}, door: {x:720, y:300, w:35, h:60, locked: true}, key: {x:380, y:230, collected:false} }
        ]
    },
    4: {
        name: "🌌 Mundo 4 – Dimensão Estelar",
        bg: "#130f40",
        platColor: "#a855f7",
        subLevels: [
            { id: "4-1", name: "Portal Cósmico", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:270, w:150, h:20}, {x:450, y:200, w:150, h:20}, {x:630, y:360, w:170, h:40}], enemies: [{x:260, y:245, w:25, h:25, color:"#95a5a6", minX:250, maxX:380, speed:3}], relicId: "relic_4_1", relic: {x:500, y:160}, door: {x:720, y:300, w:35, h:60} },
            { id: "4-2", name: "Campo de Meteoros", platforms: [{x:0, y:360, w:180, h:40}, {x:220, y:280, w:130, h:20}, {x:390, y:190, w:130, h:20}, {x:570, y:360, w:230, h:40}], enemies: [{x:230, y:255, w:25, h:25, color:"#95a5a6", minX:220, maxX:330, speed:3.3}], relicId: "relic_4_2", relic: {x:420, y:150}, door: {x:720, y:300, w:35, h:60} },
            { id: "4-3", name: "Estação Espacial", platforms: [{x:0, y:360, w:220, h:40}, {x:270, y:260, w:120, h:20}, {x:430, y:180, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:440, y:155, w:25, h:25, color:"#d35400", minX:430, maxX:530, speed:3.5}], door: {x:700, y:300, w:35, h:60} },
            { id: "4-4", name: "Galáxia Perdida", platforms: [{x:0, y:360, w:190, h:40}, {x:230, y:270, w:140, h:20}, {x:410, y:190, w:140, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:250, y:245, w:25, h:25, color:"#d35400", minX:230, maxX:350, speed:4}], door: {x:720, y:300, w:35, h:60} },
            { id: "4-5", name: "Núcleo Estelar", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:270, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:245, w:25, h:25, color:"#a855f7", minX:250, maxX:350, speed:3.8}], door: {x:720, y:300, w:35, h:60} },
            { id: "4-Boss", name: "Dragão Cósmico", platforms: [{x:0, y:360, w:800, h:40}], enemies: [], boss: {name: "Dragão Cósmico", x:620, y:280, w:80, h:80, color:"#8e44ad", hp:6, maxHp:6}, door: {x:730, y:300, w:35, h:60, locked: true}, key: {x:400, y:300, collected:false} }
        ]
    },
    5: {
        name: "🔥 Mundo 5 – Fortaleza do Caos",
        bg: "#190628",
        platColor: "#e74c3c",
        subLevels: [
            { id: "5-1", name: "Entrada da Fortaleza", platforms: [{x:0, y:360, w:220, h:40}, {x:260, y:280, w:130, h:20}, {x:430, y:200, w:130, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:255, w:25, h:25, color:"#2c3e50", minX:260, maxX:370, speed:3.5}], relicId: "relic_5_1", relic: {x:480, y:160}, door: {x:720, y:300, w:35, h:60} },
            { id: "5-2", name: "Prisão Sombria", platforms: [{x:0, y:360, w:180, h:40}, {x:220, y:270, w:120, h:20}, {x:380, y:180, w:120, h:20}, {x:540, y:360, w:260, h:40}], enemies: [{x:230, y:245, w:25, h:25, color:"#2c3e50", minX:220, maxX:320, speed:4}], relicId: "relic_5_2", relic: {x:420, y:140}, door: {x:700, y:300, w:35, h:60} },
            { id: "5-3", name: "Sala das Armadilhas", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:290, w:110, h:20}, {x:400, y:210, w:110, h:20}, {x:550, y:130, w:110, h:20}, {x:700, y:360, w:100, h:40}], enemies: [{x:410, y:185, w:25, h:25, color:"#e67e22", minX:400, maxX:490, speed:3.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "5-4", name: "Corredor Infernal", platforms: [{x:0, y:360, w:180, h:40}, {x:220, y:270, w:130, h:20}, {x:390, y:180, w:130, h:20}, {x:560, y:360, w:240, h:40}], enemies: [{x:400, y:155, w:25, h:25, color:"#e67e22", minX:390, maxX:500, speed:4.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "5-5", name: "Trono do Caos", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:270, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:245, w:25, h:25, color:"#c0392b", minX:250, maxX:350, speed:4}], door: {x:720, y:300, w:35, h:60} },
            { id: "5-Boss", name: "Imperador do Caos", platforms: [{x:0, y:360, w:800, h:40}], enemies: [], boss: {name: "Imperador do Caos", x:600, y:270, w:90, h:90, color:"#c0392b", hp:7, maxHp:7}, door: {x:720, y:300, w:35, h:60, locked: true}, key: {x:400, y:300, collected:false} }
        ]
    },
    6: {
        name: "🏺 Continente Perdido",
        bg: "#2C1810",
        platColor: "#D35400",
        secret: true,
        requiresAllRelics: true,
        subLevels: [
            { id: "CP-1", name: "Ruínas Perdidas", platforms: [{x:0, y:360, w:150, h:40}, {x:200, y:270, w:120, h:20}, {x:370, y:190, w:120, h:20}, {x:540, y:360, w:260, h:40}], enemies: [{x:220, y:245, w:25, h:25, color:"#E67E22", minX:200, maxX:300, speed:4}], door: {x:700, y:300, w:35, h:60} },
            { id: "CP-2", name: "Vale das Relíquias", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:270, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:245, w:25, h:25, color:"#E67E22", minX:250, maxX:350, speed:4.2}], door: {x:720, y:300, w:35, h:60} },
            { id: "CP-3", name: "Templo Antigo", platforms: [{x:0, y:360, w:180, h:40}, {x:230, y:280, w:130, h:20}, {x:390, y:190, w:130, h:20}, {x:570, y:360, w:230, h:40}], enemies: [{x:240, y:255, w:25, h:25, color:"#D35400", minX:230, maxX:330, speed:4.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "CP-4", name: "Caminho dos Guardiões", platforms: [{x:0, y:360, w:220, h:40}, {x:270, y:260, w:120, h:20}, {x:430, y:180, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:440, y:155, w:25, h:25, color:"#D35400", minX:430, maxX:530, speed:4.8}], door: {x:700, y:300, w:35, h:60} },
            { id: "CP-5", name: "Santuário das Relíquias", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:270, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:245, w:25, h:25, color:"#F1C40F", minX:250, maxX:350, speed:5}], door: {x:720, y:300, w:35, h:60} },
            { id: "CP-Boss", name: "Titan Relic", platforms: [{x:0, y:360, w:800, h:40}, {x:250, y:240, w:300, h:20}], enemies: [], boss: {name: "👑 Titan Relic", x:580, y:250, w:100, h:100, color:"#F1C40F", hp:10, maxHp:10}, door: {x:720, y:300, w:35, h:60, locked: true} }
        ]
    },
    "portal_vulkan": { name: "🌋 Sub-Mundo do Vulcão", bg: "#4a0000", platColor: "#e74c3c", subLevels: [{ id: "V-1", name: "Fase Vulcânica", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:280, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:255, w:25, h:25, color:"#ff4757", minX:250, maxX:350, speed:4}], door: {x:720, y:300, w:35, h:60} }] },
    "portal_ice": { name: "❄️ Sub-Mundo Congelado", bg: "#002d62", platColor: "#70a1ff", icePhysics: true, subLevels: [{ id: "I-1", name: "Fase Congelada", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:280, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:255, w:25, h:25, color:"#1e90ff", minX:250, maxX:350, speed:3}], door: {x:720, y:300, w:35, h:60} }] },
    "portal_moon": { name: "🌙 Sub-Mundo da Lua", bg: "#0c0c1e", platColor: "#7d5fff", lowGravity: true, subLevels: [{ id: "M-1", name: "Fase Lunar", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:280, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:255, w:25, h:25, color:"#a29bfe", minX:250, maxX:350, speed:3}], door: {x:720, y:300, w:35, h:60} }] },
    "portal_storm": { name: "⚡ Sub-Mundo da Tempestade", bg: "#1e1e2f", platColor: "#ffa502", subLevels: [{ id: "S-1", name: "Fase da Tempestade", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:280, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:255, w:25, h:25, color:"#fffa65", minX:250, maxX:350, speed:4.5}], door: {x:720, y:300, w:35, h:60} }] },
    "portal_forest": { name: "🍄 Floresta Mágica", bg: "#1b4d3e", platColor: "#2ed573", subLevels: [{ id: "F-1", name: "Fase Mágica", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:280, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:255, w:25, h:25, color:"#26de81", minX:250, maxX:350, speed:3}], door: {x:720, y:300, w:35, h:60} }] },
    "portal_temple": { name: "🏛️ Templo Antigo", bg: "#3d2817", platColor: "#e1b12c", subLevels: [{ id: "T-1", name: "Fase do Templo", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:280, w:120, h:20}, {x:420, y:200, w:120, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:270, y:255, w:25, h:25, color:"#fbc531", minX:250, maxX:350, speed:3.5}], door: {x:720, y:300, w:35, h:60} }] },
    "world_forgotten": {
        name: "🌑 Mundo Esquecido",
        bg: "#0a030f",
        platColor: "#4a154b",
        secret: true,
        requiresAncientKeys: true,
        subLevels: [
            { id: "EF-1", name: "Abismo Sombrio", platforms: [{x:0, y:360, w:180, h:40}, {x:230, y:270, w:120, h:20}, {x:390, y:180, w:120, h:20}, {x:560, y:360, w:240, h:40}], enemies: [{x:240, y:245, w:25, h:25, color:"#2c2c54", minX:230, maxX:330, speed:3.5}], door: {x:720, y:300, w:35, h:60} },
            { id: "EF-2", name: "Labirinto Espectral", platforms: [{x:0, y:360, w:150, h:40}, {x:190, y:260, w:110, h:20}, {x:340, y:180, w:110, h:20}, {x:490, y:110, w:110, h:20}, {x:640, y:360, w:160, h:40}], enemies: [{x:200, y:235, w:25, h:25, color:"#40407a", minX:190, maxX:270, speed:3.8}], door: {x:700, y:300, w:35, h:60} },
            { id: "EF-3", name: "Torre das Ilusões", platforms: [{x:0, y:360, w:200, h:40}, {x:250, y:280, w:130, h:20}, {x:420, y:190, w:130, h:20}, {x:600, y:360, w:200, h:40}], enemies: [{x:430, y:165, w:25, h:25, color:"#706fd3", minX:420, maxX:520, speed:3.7}], door: {x:720, y:300, w:35, h:60} },
            { id: "EF-4", name: "Caminho do Eclipse", platforms: [{x:0, y:360, w:180, h:40}, {x:220, y:270, w:140, h:20}, {x:400, y:180, w:140, h:20}, {x:580, y:360, w:220, h:40}], enemies: [{x:240, y:245, w:25, h:25, color:"#341f97", minX:220, maxX:340, speed:4.0}], door: {x:720, y:300, w:35, h:60} },
            { id: "EF-Boss", name: "Eclipse Prime", platforms: [{x:0, y:360, w:800, h:40}, {x:220, y:250, w:360, h:20}], enemies: [], boss: {name: "👑 Eclipse Prime", x:580, y:240, w:100, h:100, color:"#ff5252", hp:15, maxHp:15}, door: {x:720, y:300, w:35, h:60, locked: true} }
        ]
    }
};

// ==========================================
// 3. PERSISTÊNCIA E DADOS DE JOGO
// ==========================================
let gameData = {
    coins: 0,
    keys: 0,
    collectedRelics: [],
    medals: 0,
    lives: 3,
    maxLives: 3,
    unlockedWorlds: [1],
    completedWorlds: [],
    villageLevel: 1,
    portalUnlocked: false,
    titanDefeated: false,
    doubleJumpUnlocked: false,
    achievementHunter: false,
    completedPortals: [],
    explorationMaster: false,
    catSkinExclusive: false,
    supremeLegendDefeated: false,
    ancientKeysCollected: 0,
    forgottenWorldUnlocked: false,
    legendAchievementUnlocked: false,
    ultimateCrownUnlocked: false
};

function loadSave() {
    const raw = localStorage.getItem("superCat2_reino_perdido_save");
    if (raw) {
        gameData = { ...gameData, ...JSON.parse(raw) };
    }
    if (!gameData.unlockedWorlds.includes(1)) {
        gameData.unlockedWorlds.push(1);
    }
    updateHUD();
}

function writeSave() {
    localStorage.setItem("superCat2_reino_perdido_save", JSON.stringify(gameData));
    updateHUD();
}

function updateHUD() {
    const keysDisp = document.getElementById("keys-display");
    const relicsDisp = document.getElementById("relics-display");
    const medalsDisp = document.getElementById("medals-display");
    const coinsDisp = document.getElementById("coins-display");
    const livesDisp = document.getElementById("lives-display");
    const villageText = document.getElementById("village-level-text");

    if (keysDisp) keysDisp.textContent = `${gameData.ancientKeysCollected}/5`;
    if (relicsDisp) relicsDisp.textContent = `${gameData.collectedRelics.length}/10`;
    if (medalsDisp) medalsDisp.textContent = `${gameData.medals}/36`;
    if (coinsDisp) coinsDisp.textContent = gameData.coins;
    if (livesDisp) livesDisp.textContent = `${gameData.lives}`;
    if (villageText) villageText.textContent = `(Nível ${gameData.villageLevel})`;
}

// ==========================================
// 4. INTERFACE E MAPA DO OVERWORLD
// ==========================================
const titleScreen = document.getElementById("title-screen");
const mapScreen = document.getElementById("map-screen");
const villageScreen = document.getElementById("village-screen");
const settingsScreen = document.getElementById("settings-screen");
const gameScreen = document.getElementById("game-screen");

function triggerPortalCutscene() {
    gameData.portalUnlocked = true;
    writeSave();

    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0"; overlay.style.left = "0"; overlay.style.width = "100%"; overlay.style.height = "100%";
    overlay.style.backgroundColor = "black";
    overlay.style.zIndex = "9999";
    overlay.style.display = "flex";
    overlay.style.flexDirection = "column";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.color = "gold";
    overlay.style.fontFamily = "sans-serif";
    overlay.style.textAlign = "center";
    overlay.innerHTML = `
        <h1 style="font-size: 26px; text-shadow: 0 0 10px gold;">✨ As 10 Relíquias Perdidas foram reunidas... ✨</h1>
        <p style="font-size: 15px; margin-top: 15px; color: #fff;">Um antigo poder foi despertado no Continente Perdido...</p>
    `;
    document.body.appendChild(overlay);
    AudioFX.playSFX("epic");

    setTimeout(() => {
        overlay.remove();
        renderMap();
        alert("🏺 O Continente Perdido foi desbloqueado no mapa!");
    }, 4500);
}

function triggerForgottenWorldCutscene() {
    gameData.forgottenWorldUnlocked = true;
    writeSave();

    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0"; overlay.style.left = "0"; overlay.style.width = "100%"; overlay.style.height = "100%";
    overlay.style.backgroundColor = "black";
    overlay.style.zIndex = "9999";
    overlay.style.display = "flex";
    overlay.style.flexDirection = "column";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.color = "#ff5252";
    overlay.style.fontFamily = "sans-serif";
    overlay.style.textAlign = "center";
    overlay.innerHTML = `
        <h1 style="font-size: 26px; text-shadow: 0 0 10px #ff5252;">As Cinco Chaves Antigas foram reunidas...</h1>
        <p style="font-size: 16px; margin-top: 15px; color: #fff;">O Mundo Esquecido foi desbloqueado!</p>
    `;
    document.body.appendChild(overlay);
    AudioFX.playSFX("epic");

    setTimeout(() => {
        overlay.remove();
        renderMap();
        alert("🌑 O Mundo Esquecido está agora disponível no mapa principal!");
    }, 4500);
}

function renderMap() {
    const container = document.getElementById("overworld-map");
    if (!container) return;
    container.innerHTML = "";

    // Mundos principais (1 a 5 e Continente Perdido ID 6)
    [1, 2, 3, 4, 5, 6].forEach(id => {
        const world = gameWorlds[id];
        if (!world) return;
        
        let isUnlocked = gameData.unlockedWorlds.includes(id);

        if (world.requiresAllRelics) {
            if (gameData.collectedRelics.length >= 10) {
                isUnlocked = true;
                if (!gameData.unlockedWorlds.includes(id)) {
                    gameData.unlockedWorlds.push(id);
                    writeSave();
                }
            } else {
                isUnlocked = false;
            }
        }

        const node = document.createElement("div");
        node.className = `map-node ${isUnlocked ? "" : "locked"} ${world.requiresAllRelics ? "portal-node" : ""}`;
        node.innerHTML = `<div style="font-size:15px;">${world.name.split(" ")[0]}</div><div style="font-size:8px;">${world.name.split("–")[1] || world.name}</div>`;
        
        if (isUnlocked) {
            node.addEventListener("click", () => startWorld(id));
        } else if (world.requiresAllRelics) {
            node.addEventListener("click", () => {
                alert(`🔒 Continente Perdido Fechado! Precisas de recolher todas as 10 Relíquias (Tens ${gameData.collectedRelics.length}/10).`);
            });
        } else {
            node.addEventListener("click", () => {
                alert(`🔒 Este mundo ainda está bloqueado! Completa o mundo anterior.`);
            });
        }
        container.appendChild(node);
    });

    // Sub-Mundos de Portais Secretos (aparecem APÓS derrotar o Titan Relic)
    if (gameData.titanDefeated) {
        const portalKeys = ["portal_vulkan", "portal_ice", "portal_moon", "portal_storm", "portal_forest", "portal_temple"];
        portalKeys.forEach(pkey => {
            const pworld = gameWorlds[pkey];
            const pnode = document.createElement("div");
            const isCompleted = gameData.completedPortals.includes(pkey);
            pnode.className = `map-node ${isCompleted ? "completed-portal" : ""}`;
            pnode.style.borderColor = "#ffd700";
            pnode.innerHTML = `<div style="font-size:14px;">🌀</div><div style="font-size:8px;">${pworld.name}</div>`;
            pnode.addEventListener("click", () => startWorld(pkey));
            container.appendChild(pnode);
        });
    }

    // Mundo Esquecido (desbloqueado ao juntar as 5 Chaves Antigas)
    if (gameData.forgottenWorldUnlocked) {
        const fworld = gameWorlds["world_forgotten"];
        const fnode = document.createElement("div");
        const isForgottenCompleted = gameData.supremeLegendDefeated;
        fnode.className = `map-node ${isForgottenCompleted ? "completed-portal" : ""}`;
        fnode.style.borderColor = "#ff5252";
        fnode.style.boxShadow = "0 0 15px #ff5252";
        fnode.innerHTML = `<div style="font-size:14px;">🌑</div><div style="font-size:8px;">${fworld.name}</div>`;
        fnode.addEventListener("click", () => startWorld("world_forgotten"));
        container.appendChild(fnode);
    }
}

const startBtn = document.getElementById("start-btn");
if (startBtn) {
    startBtn.addEventListener("click", () => {
        AudioFX.init();
        titleScreen.classList.add("hidden");
        mapScreen.classList.remove("hidden");
        renderMap();
    });
}

const villageBtn = document.getElementById("village-btn");
if (villageBtn) {
    villageBtn.addEventListener("click", () => {
        titleScreen.classList.add("hidden");
        villageScreen.classList.remove("hidden");
        updateVillage();
    });
}

const closeVillageBtn = document.getElementById("close-village-btn");
if (closeVillageBtn) {
    closeVillageBtn.addEventListener("click", () => {
        villageScreen.classList.add("hidden");
        mapScreen.classList.remove("hidden");
    });
}

const mapMenuBtn = document.getElementById("map-menu-btn");
if (mapMenuBtn) {
    mapMenuBtn.addEventListener("click", () => {
        mapScreen.classList.add("hidden");
        titleScreen.classList.remove("hidden");
    });
}

const settingsBtn = document.getElementById("settings-btn");
if (settingsBtn) {
    settingsBtn.addEventListener("click", () => {
        titleScreen.classList.add("hidden");
        settingsScreen.classList.remove("hidden");
    });
}

const closeSettingsBtn = document.getElementById("close-settings-btn");
if (closeSettingsBtn) {
    closeSettingsBtn.addEventListener("click", () => {
        settingsScreen.classList.add("hidden");
        titleScreen.classList.remove("hidden");
    });
}

const exitLevelBtn = document.getElementById("exit-level-btn");
if (exitLevelBtn) {
    exitLevelBtn.addEventListener("click", () => {
        gameScreen.classList.add("hidden");
        mapScreen.classList.remove("hidden");
        renderMap();
    });
}

function updateVillage() {
    const box = document.getElementById("village-content");
    if (!box) return;
    box.innerHTML = `
        <h3>🏠 Vila dos Gatos</h3>
        <p>🐾 <strong>Ancião Felino:</strong> "O Reino Perdido aguarda o teu triunfo final!"</p>
        <p>🔮 <strong>Relíquias:</strong> ${gameData.collectedRelics.length} / 10</p>
        <p>🔑 <strong>Chaves Antigas:</strong> ${gameData.ancientKeysCollected} / 5</p>
        <p>🌀 <strong>Portais Concluídos:</strong> ${gameData.completedPortals.length} / 6</p>
        <p>🏆 <strong>Mestre da Exploração:</strong> ${gameData.explorationMaster ? "Sim ✅" : "Não ❌"}</p>
        <p>👑 <strong>Coroa Exclusiva:</strong> ${gameData.ultimateCrownUnlocked ? "Adquirida 👑" : "Bloqueada 🔒"}</p>
        <p>💯 <strong>Selo de 100%:</strong> ${gameData.supremeLegendDefeated ? "Completo 💯" : "Em Progresso..."}</p>
    `;
}

// ==========================================
// 5. MOTOR DO JOGO E MECÂNICAS DE PLATAFORMA
// ==========================================
const canvas = document.getElementById("gameCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const GRAVITY = 0.5;

let activeWorldId = 1;
let subLevelIndex = 0;
let currentWorldData = null;
let currentSubLevel = null;
let enemiesInstance = [];
let bossInstance = null;
const keys = { right: false, left: false, up: false };

class Player {
    constructor() {
        this.x = 50; this.y = 300; this.w = 30; this.h = 30;
        this.vx = 0; this.vy = 0;
        this.speed = 4.5; this.jumpForce = -11;
        this.grounded = false;
        this.canDoubleJump = false;
        this.hasDoubleJumped = false;
    }
    reset() {
        this.x = 50; this.y = 300; this.vx = 0; this.vy = 0;
        this.hasDoubleJumped = false;
    }
    update(platforms, isIce, lowGrav) {
        let currentSpeed = gameData.doubleJumpUnlocked ? 5.5 : this.speed;
        let activeGravity = lowGrav ? 0.25 : GRAVITY;
        let activeJump = lowGrav ? -9 : this.jumpForce;

        if (keys.right) {
            if (isIce) this.vx += 0.3;
            else this.vx = currentSpeed;
        } else if (keys.left) {
            if (isIce) this.vx -= 0.3;
            else this.vx = -currentSpeed;
        } else {
            if (isIce) this.vx *= 0.92;
            else this.vx = 0;
        }

        if (isIce) {
            if (this.vx > currentSpeed) this.vx = currentSpeed;
            if (this.vx < -currentSpeed) this.vx = -currentSpeed;
        }

        if (keys.up) {
            if (this.grounded) {
                this.vy = activeJump;
                this.grounded = false;
                this.canDoubleJump = true;
                this.hasDoubleJumped = false;
                AudioFX.playSFX("jump");
            } else if (gameData.doubleJumpUnlocked && this.canDoubleJump && !this.hasDoubleJumped) {
                this.vy = activeJump * 0.9;
                this.hasDoubleJumped = true;
                this.canDoubleJump = false;
                AudioFX.playSFX("jump");
            }
        }
        this.vy += activeGravity;

        this.x += this.vx;
        this.y += this.vy;

        this.grounded = false;
        if (platforms) {
            platforms.forEach(p => {
                if (this.x < p.x + p.w && this.x + this.w > p.x &&
                    this.y + this.h >= p.y && this.y + this.h <= p.y + p.h + 10 &&
                    this.vy >= 0) {
                    this.y = p.y - this.h;
                    this.vy = 0;
                    this.grounded = true;
                    this.hasDoubleJumped = false;
                }
            });
        }

        if (canvas && this.y > canvas.height) {
            AudioFX.playSFX("hit");
            gameData.lives -= 1;
            updateHUD();
            writeSave();

            if (gameData.lives <= 0) {
                alert("💀 Game Over! Ficaste sem vidas.");
                gameData.lives = gameData.maxLives;
                writeSave();
                gameScreen.classList.add("hidden");
                mapScreen.classList.remove("hidden");
                renderMap();
            } else {
                this.reset();
            }
        }
    }
    draw() {
        if (!ctx) return;
        ctx.fillStyle = gameData.catSkinExclusive ? "#FFD700" : (gameData.doubleJumpUnlocked ? "#F1C40F" : "#FF9F43");
        ctx.fillRect(this.x, this.y, this.w, this.h);
        ctx.fillStyle = gameData.ultimateCrownUnlocked ? "#ff5252" : "#EE5253";
        ctx.fillRect(this.x + 2, this.y - 6, 8, 6);
        ctx.fillRect(this.x + 20, this.y - 6, 8, 6);
    }
}

const player = new Player();

function startWorld(worldId) {
    activeWorldId = worldId;
    subLevelIndex = 0;
    currentWorldData = gameWorlds[worldId];
    loadSubLevel();
}

function loadSubLevel() {
    currentSubLevel = JSON.parse(JSON.stringify(currentWorldData.subLevels[subLevelIndex]));

    mapScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    const worldTitle = document.getElementById("world-title");
    if (worldTitle) worldTitle.textContent = `${currentWorldData.name} - Fase ${currentSubLevel.id} (${currentSubLevel.name})`;

    player.reset();

    enemiesInstance = currentSubLevel.enemies ? currentSubLevel.enemies.map(e => ({ ...e, dir: 1 })) : [];
    bossInstance = currentSubLevel.boss ? { ...currentSubLevel.boss, dir: -1 } : null;

    requestAnimationFrame(gameLoop);
}

function gameLoop() {
    if (!gameScreen || gameScreen.classList.contains("hidden") || !ctx || !canvas) return;

    ctx.fillStyle = currentWorldData.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const isIce = currentWorldData.icePhysics || false;
    const isLowGrav = currentWorldData.lowGravity || false;
    player.update(currentSubLevel.platforms, isIce, isLowGrav);

    ctx.fillStyle = currentWorldData.platColor;
    if (currentSubLevel.platforms) {
        currentSubLevel.platforms.forEach(p => ctx.fillRect(p.x, p.y, p.w, p.h));
    }

    // Recolha de Relíquia
    if (currentSubLevel.relicId && currentSubLevel.relic) {
        const isAlreadyCollected = gameData.collectedRelics.includes(currentSubLevel.relicId);
        
        if (!isAlreadyCollected) {
            const r = currentSubLevel.relic;
            ctx.fillStyle = "#9b59b6";
            ctx.fillRect(r.x, r.y, 22, 22);

            if (player.x < r.x + 22 && player.x + player.w > r.x &&
                player.y < r.y + 22 && player.y + player.h > r.y) {
                
                gameData.collectedRelics.push(currentSubLevel.relicId);
                AudioFX.playSFX("relic");
                writeSave();

                if (gameData.collectedRelics.length === 10 && !gameData.portalUnlocked) {
                    triggerPortalCutscene();
                }
            }
        }
    }

    // Porta de Saída
    const door = currentSubLevel.door;
    if (door) {
        ctx.fillStyle = door.locked ? "#7f8c8d" : "#f39c12";
        ctx.fillRect(door.x, door.y, door.w, door.h);
        ctx.fillStyle = "#000";
        ctx.fillRect(door.x + 5, door.y + 10, door.w - 10, door.h - 10);

        if (!door.locked && player.x < door.x + door.w && player.x + player.w > door.x &&
            player.y < door.y + door.h && player.y + player.h > door.y) {
            
            AudioFX.playSFX("door");
            subLevelIndex++;
            if (subLevelIndex < currentWorldData.subLevels.length) {
                loadSubLevel();
                return;
            } else {
                completeWorld();
                return;
            }
        }
    }

    // Inimigos
    enemiesInstance.forEach((e, idx) => {
        e.x += e.speed * e.dir;
        if (e.x <= e.minX || e.x + e.w >= e.maxX) e.dir *= -1;

        ctx.fillStyle = e.color;
        ctx.fillRect(e.x, e.y, e.w, e.h);

        if (player.x < e.x + e.w && player.x + player.w > e.x &&
            player.y < e.y + e.h && player.y + player.h > e.y) {
            if (player.vy > 0 && player.y + player.h - player.vy <= e.y + 10) {
                AudioFX.playSFX("hit");
                player.vy = player.jumpForce * 0.7;
                enemiesInstance.splice(idx, 1);
            } else {
                AudioFX.playSFX("hit");
                gameData.lives -= 1;
                updateHUD();
                writeSave();
                if (gameData.lives <= 0) {
                    alert("💀 Game Over!");
                    gameData.lives = gameData.maxLives;
                    writeSave();
                    gameScreen.classList.add("hidden");
                    mapScreen.classList.remove("hidden");
                    renderMap();
                } else {
                    player.reset();
                }
            }
        }
    });

    // Boss & Titan Relic / Eclipse Prime
    if (bossInstance) {
        bossInstance.x += 1.5 * bossInstance.dir;
        if (bossInstance.x <= 450 || bossInstance.x + bossInstance.w >= 750) bossInstance.dir *= -1;

        ctx.fillStyle = bossInstance.color;
        ctx.fillRect(bossInstance.x, bossInstance.y, bossInstance.w, bossInstance.h);

        ctx.fillStyle = "#000";
        ctx.fillRect(550, 15, 200, 12);
        ctx.fillStyle = "#e74c3c";
        ctx.fillRect(550, 15, (bossInstance.hp / bossInstance.maxHp) * 200, 12);

        if (player.x < bossInstance.x + bossInstance.w && player.x + player.w > bossInstance.x &&
            player.y < bossInstance.y + bossInstance.h && player.y + player.h > bossInstance.y) {
            if (player.vy > 0 && player.y + player.h - player.vy <= bossInstance.y + 15) {
                AudioFX.playSFX("hit");
                player.vy = player.jumpForce;
                bossInstance.hp -= 1;

                if (bossInstance.hp <= 0) {
                    const bossName = bossInstance.name;
                    bossInstance = null;
                    if (currentSubLevel.door) currentSubLevel.door.locked = false;

                    if (bossName.includes("Titan")) {
                        gameData.titanDefeated = true;
                        gameData.maxLives = 5;
                        gameData.lives = 5;
                        gameData.doubleJumpUnlocked = true;
                        gameData.achievementHunter = true;
                        writeSave();

                        alert("🏆 Conquista Desbloqueada: Caçador de Relíquias!\n❤️ Vidas máximas aumentadas para 5!\n⭐ Salto Duplo Desbloqueado!\n🌀 Portais Secretos desbloqueados no mapa!");
                    } else if (bossName.includes("Eclipse")) {
                        gameData.supremeLegendDefeated = true;
                        gameData.legendAchievementUnlocked = true;
                        gameData.ultimateCrownUnlocked = true;
                        gameData.catSkinExclusive = true;
                        gameData.medals = Math.max(gameData.medals, 36);
                        writeSave();

                        alert("🏆 Conquista \"Lenda de Super Cat\" Desbloqueada!\n👑 Coroa exclusiva obtida!\n🐱 Nova aparência exclusiva desbloqueada!\n💯 Selo de 100% Completo obtido!\n🎬 Cena secreta extra reproduzida!");
                    }
                }
            } else {
                AudioFX.playSFX("hit");
                player.reset();
            }
        }
    }

    // Chave
    const keyItem = currentSubLevel.key;
    if (keyItem && !keyItem.collected) {
        ctx.fillStyle = "#f1c40f";
        ctx.fillRect(keyItem.x, keyItem.y, 20, 20);

        if (player.x < keyItem.x + 20 && player.x + player.w > keyItem.x &&
            player.y < keyItem.y + 20 && player.y + player.h > keyItem.y) {
            keyItem.collected = true;
            gameData.keys += 1;
            AudioFX.playSFX("relic");
            writeSave();
        }
    }

    player.draw();
    requestAnimationFrame(gameLoop);
}

function completeWorld() {
    // 1. Caso seja um Sub-Mundo de Portal
    if (typeof activeWorldId === "string" && activeWorldId.startsWith("portal_")) {
        if (!gameData.completedPortals.includes(activeWorldId)) {
            gameData.completedPortals.push(activeWorldId);
            gameData.medals += 1;
            
            // Sistema das 5 Chaves Antigas: ao completar um sub-mundo secreto pela 1ª vez
            if (gameData.ancientKeysCollected < 5) {
                gameData.ancientKeysCollected += 1;
                writeSave();
                alert("Uma Chave Antiga apareceu algures no mapa...");
                
                if (gameData.ancientKeysCollected === 5 && !gameData.forgottenWorldUnlocked) {
                    triggerForgottenWorldCutscene();
                }
            }
        }

        if (gameData.completedPortals.length === 6 && !gameData.explorationMaster) {
            gameData.explorationMaster = true;
            gameData.catSkinExclusive = true;
            alert("🏆 Conquista Desbloqueada: Mestre da Exploração!\n🐱 Aparência Exclusiva Dourada Desbloqueada!");
        }

        writeSave();
        alert(`🎉 Sub-Mundo ${currentWorldData.name} concluído com sucesso!`);
        gameScreen.classList.add("hidden");
        mapScreen.classList.remove("hidden");
        renderMap();
        return;
    }

    // 2. Caso seja o Mundo Esquecido
    if (activeWorldId === "world_forgotten") {
        writeSave();
        alert("🌑 Mundo Esquecido concluído! Venceste o desafio supremo!");
        gameScreen.classList.add("hidden");
        mapScreen.classList.remove("hidden");
        renderMap();
        return;
    }

    // 3. Caso seja um Mundo Numérico padrão (1 a 6)
    const numericId = parseInt(activeWorldId);
    
    if (!gameData.completedWorlds.includes(numericId)) {
        gameData.completedWorlds.push(numericId);
        gameData.medals += 1;
    }

    const nextWorld = numericId + 1;
    if (gameWorlds[nextWorld] && !gameData.unlockedWorlds.includes(nextWorld)) {
        gameData.unlockedWorlds.push(nextWorld);
    }

    writeSave();
    alert(`🎉 Parabéns! Completaste o mundo ${currentWorldData.name}! Próximo mundo desbloqueado no mapa.`);
    
    gameScreen.classList.add("hidden");
    mapScreen.classList.remove("hidden");
    renderMap();
}

// ==========================================
// 6. CONTROLOS DE TECLADO BLINDADOS
// ==========================================
window.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "d") keys.right = true;
    if (e.key === "ArrowLeft" || e.key === "a") keys.left = true;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === " ") keys.up = true;
});

window.addEventListener("keyup", e => {
    if (e.key === "ArrowRight" || e.key === "d") keys.right = false;
    if (e.key === "ArrowLeft" || e.key === "a") keys.left = false;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === " ") keys.up = false;
});

window.addEventListener("blur", () => {
    keys.right = false;
    keys.left = false;
    keys.up = false;
});

loadSave();