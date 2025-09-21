// Variables globales
let mouseX = 0;
let mouseY = 0;
let flowerCount = 0;
const maxFlowers = 120; // Límite de flores en pantalla (aumentado aún más)
let isCreatingFlowers = false;
let flowerCreationInterval;
let automaticFlowerInterval;
let isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

// Función para crear una flor realista
function createFlower(x, y) {
    // Crear elemento de flor
    const flower = document.createElement('div');
    flower.className = 'flower';
    
    // Posicionar la flor en las coordenadas del cursor
    flower.style.left = (x - 30) + 'px'; // Centrar la flor
    flower.style.top = (y - 40) + 'px';
    
    // Crear el centro de la flor
    const center = document.createElement('div');
    center.className = 'center';
    flower.appendChild(center);
    
    // Crear las hojas
    for (let i = 0; i < 2; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        flower.appendChild(leaf);
    }
    
    // Crear los pétalos (8 pétalos para una flor completa)
    for (let i = 0; i < 8; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.setProperty('--rotation', (i * 45) + 'deg');
        petal.style.animationDelay = (0.5 + (i * 0.03)) + 's';
        flower.appendChild(petal);
    }
    
    // Crear partículas de polen
    for (let i = 0; i < 3; i++) {
        const pollen = document.createElement('div');
        pollen.className = 'pollen';
        flower.appendChild(pollen);
    }
    
    // Agregar la flor al body
    document.body.appendChild(flower);
    
    // Incrementar contador
    flowerCount++;
    
    // Remover la flor después de la animación (3 segundos - aún más rápido)
    setTimeout(() => {
        if (flower.parentNode) {
            flower.parentNode.removeChild(flower);
            flowerCount--;
        }
    }, 3000);
    
    // Limpiar flores excedentes si hay demasiadas
    if (flowerCount > maxFlowers) {
        const flowers = document.querySelectorAll('.flower');
        if (flowers.length > 0) {
            const oldestFlower = flowers[0];
            if (oldestFlower.parentNode) {
                oldestFlower.parentNode.removeChild(oldestFlower);
                flowerCount--;
            }
        }
    }
}

// Función para crear flores aleatoriamente en toda la pantalla
function createRandomFlower() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    createFlower(x, y);
}

// Función para manejar movimiento del mouse (solo para coordenadas)
function handleMouseMove(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
}

// Función para crear flores al hacer clic
function handleMouseClick(event) {
    // Crear múltiples flores en el clic con variación
    const numFlowers = Math.floor(Math.random() * 4) + 2; // 2-5 flores por clic
    
    for (let i = 0; i < numFlowers; i++) {
        // Agregar variación aleatoria a la posición
        const offsetX = (Math.random() - 0.5) * 100;
        const offsetY = (Math.random() - 0.5) * 100;
        
        setTimeout(() => {
            createFlower(mouseX + offsetX, mouseY + offsetY);
        }, i * 150); // Espaciar la creación de flores
    }
}

// Función para crear flores automáticas periódicas
function startAutomaticFlowers() {
    const interval = isMobile ? 100 : 150; // Extremadamente frecuente
    const probability = isMobile ? 0.95 : 0.9; // Máxima probabilidad
    
    flowerCreationInterval = setInterval(() => {
        // Crear flores aleatorias en la pantalla
        if (Math.random() < probability && flowerCount < maxFlowers) {
            createRandomFlower();
        }
    }, interval);
}

// Función para crear flores en patrones especiales
function createFlowerPattern() {
    const patterns = [
        // Patrón circular
        () => {
            for (let i = 0; i < 12; i++) {
                const angle = (i / 12) * Math.PI * 2;
                const radius = 120;
                const x = mouseX + Math.cos(angle) * radius;
                const y = mouseY + Math.sin(angle) * radius;
                
                setTimeout(() => {
                    createFlower(x, y);
                }, i * 100);
            }
        },
        // Patrón en espiral
        () => {
            for (let i = 0; i < 8; i++) {
                const angle = i * 0.8;
                const radius = i * 20;
                const x = mouseX + Math.cos(angle) * radius;
                const y = mouseY + Math.sin(angle) * radius;
                
                setTimeout(() => {
                    createFlower(x, y);
                }, i * 200);
            }
        },
        // Patrón en línea
        () => {
            for (let i = 0; i < 6; i++) {
                const x = mouseX + (i - 3) * 40;
                const y = mouseY + Math.sin(i * 0.5) * 30;
                
                setTimeout(() => {
                    createFlower(x, y);
                }, i * 150);
            }
        }
    ];
    
    const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];
    randomPattern();
}

// Función para limpiar todas las flores
function clearAllFlowers() {
    const flowers = document.querySelectorAll('.flower');
    flowers.forEach(flower => {
        if (flower.parentNode) {
            flower.parentNode.removeChild(flower);
        }
    });
    flowerCount = 0;
}

// Función para crear flores automáticas continuas
function startContinuousFlowers() {
    automaticFlowerInterval = setInterval(() => {
        if (flowerCount < maxFlowers) {
            createRandomFlower();
        }
    }, isMobile ? 80 : 120); // Extremadamente frecuente
}

// Función de inicialización
function init() {
    // Agregar event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleMouseClick);
    
    // Crear flores iniciales aleatorias para decoración
    setTimeout(() => {
        const initialFlowers = isMobile ? 40 : 35;
        for (let i = 0; i < initialFlowers; i++) {
            createRandomFlower();
        }
    }, 100);
    
    // Iniciar creación automática de flores
    setTimeout(() => {
        startAutomaticFlowers();
        startContinuousFlowers(); // Flores continuas en todas las plataformas
    }, 200);
    
    // Crear patrones especiales ocasionalmente
    setInterval(() => {
        const patternProbability = isMobile ? 0.3 : 0.2; // Más frecuente
        if (Math.random() < patternProbability) {
            createFlowerPattern();
        }
    }, isMobile ? 3000 : 5000);
    
    // Agregar mensaje de bienvenida
    const welcomeMessage = document.createElement('div');
    welcomeMessage.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.7);
        padding: 15px 25px;
        border-radius: 25px;
        font-size: 0.9rem;
        color: #e8f4f8;
        z-index: 20;
        pointer-events: none;
        border: 1px solid rgba(255, 215, 0, 0.3);
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.2);
    `;
    welcomeMessage.innerHTML = isMobile ? 
        '🌸 Las flores crecen aleatoriamente por toda la pantalla • Toca para crear más • ¡Feliz primavera! 🌸' :
        '🌸 Las flores crecen aleatoriamente por toda la pantalla • Haz clic para crear más • ¡Feliz primavera! 🌸';
    document.body.appendChild(welcomeMessage);
    
    // Ocultar mensaje después de 8 segundos
    setTimeout(() => {
        welcomeMessage.style.opacity = '0';
        welcomeMessage.style.transition = 'opacity 2s ease-out';
        setTimeout(() => {
            if (welcomeMessage.parentNode) {
                welcomeMessage.parentNode.removeChild(welcomeMessage);
            }
        }, 2000);
    }, 8000);
    
    console.log('🌸 ¡Feliz Día de la Primavera! Las flores están creciendo... 🌸');
}

// Función para pausar/reanudar creación automática de flores
function toggleAutomaticFlowers() {
    if (flowerCreationInterval) {
        clearInterval(flowerCreationInterval);
        flowerCreationInterval = null;
        if (automaticFlowerInterval) {
            clearInterval(automaticFlowerInterval);
            automaticFlowerInterval = null;
        }
        console.log('Flores automáticas pausadas');
    } else {
        startAutomaticFlowers();
        startContinuousFlowers();
        console.log('Flores automáticas reanudadas');
    }
}

// Agregar atajo de teclado para pausar flores automáticas (tecla P)
document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'p') {
        toggleAutomaticFlowers();
    }
    if (event.key.toLowerCase() === 'c') {
        clearAllFlowers();
    }
});

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Función para crear efecto de lluvia de pétalos
function createPetalRain() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.style.cssText = `
                position: fixed;
                width: 15px;
                height: 15px;
                background: linear-gradient(135deg, #ffd700, #ffed4e);
                border-radius: 50% 0;
                top: -20px;
                left: ${Math.random() * window.innerWidth}px;
                z-index: 1;
                animation: petalFall 8s linear forwards;
                pointer-events: none;
            `;
            
            // Agregar CSS para animación de caída
            const style = document.createElement('style');
            style.textContent = `
                @keyframes petalFall {
                    0% {
                        transform: translateY(0px) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(${window.innerHeight + 50}px) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
            
            document.body.appendChild(petal);
            
            // Remover el pétalo después de la animación
            setTimeout(() => {
                if (petal.parentNode) {
                    petal.parentNode.removeChild(petal);
                }
            }, 8000);
        }, i * 200);
    }
}

// Crear lluvia de pétalos ocasionalmente
setInterval(() => {
    if (Math.random() < 0.05) { // 5% de probabilidad
        createPetalRain();
    }
}, 15000);