let currentScene = 0;
const scenes = ['scene-initial', 'scene-cyberpunk', 'scene-medieval', 'scene-space'];

function showScene(sceneIndex) {
    // Esconde todas as cenas
    scenes.forEach(sceneId => {
        const scene = document.getElementById(sceneId);
        scene.classList.remove('active');
    });
    
    // Mostra a cena atual
    const currentSceneElement = document.getElementById(scenes[sceneIndex]);
    currentSceneElement.classList.add('active');
    
    // Reinicia animações do texto na cena final
    if (scenes[sceneIndex] === 'scene-space') {
        const finalText = currentSceneElement.querySelector('.final-text');
        if (finalText) {
            const paragraphs = finalText.querySelectorAll('p');
            paragraphs.forEach(p => {
                p.style.animation = 'none';
                p.offsetHeight; // Força reflow
                p.style.animation = null;
            });
        }
    }
}

function nextScene() {
    currentScene++;
    
    if (currentScene < scenes.length) {
        showScene(currentScene);
    }
}

// Inicia com a primeira cena
document.addEventListener('DOMContentLoaded', () => {
    showScene(0);
});

// Previne zoom em mobile
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
});

// Suporte a navegação por teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nextScene();
    }
});
