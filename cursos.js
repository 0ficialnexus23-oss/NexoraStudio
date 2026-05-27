/* ===========================
   SISTEMA DE CURSOS GAMIFICADO
   =========================== */

class CursoGamificado {
    constructor(cursoId) {
        this.cursoId = cursoId;
        this.vidas = 7;
        this.xp = 0;
        this.nivel = 1;
        this.nivelActual = 1;
        this.vitasAgotadasTimer = null;
        this.cargarProgreso();
        this.inicializar();
    }

    cargarProgreso() {
        const datos = localStorage.getItem(`curso_${this.cursoId}`);
        if (datos) {
            const estado = JSON.parse(datos);
            this.vidas = estado.vidas;
            this.xp = estado.xp;
            this.nivel = estado.nivel;
            this.nivelActual = estado.nivelActual;
            this.tiempoAgotadas = estado.tiempoAgotadas || null;
        }
    }

    guardarProgreso() {
        const estado = {
            vidas: this.vidas,
            xp: this.xp,
            nivel: this.nivel,
            nivelActual: this.nivelActual,
            tiempoAgotadas: this.tiempoAgotadas
        };
        localStorage.setItem(`curso_${this.cursoId}`, JSON.stringify(estado));
    }

    inicializar() {
        this.actualizarHeader();
        this.verificarVidasAgotadas();
        this.mostrarNivelActual();
    }

    actualizarHeader() {
        const vidasEl = document.getElementById('vidas');
        const xpEl = document.getElementById('xp');
        const levelEl = document.getElementById('nivel');
        const progresoEl = document.getElementById('progreso');

        if (vidasEl) vidasEl.textContent = this.vidas;
        if (xpEl) xpEl.textContent = this.xp;
        if (levelEl) levelEl.textContent = this.nivel;

        if (progresoEl) {
            const progresoPercent = (this.nivelActual - 1) / 6 * 100;
            progresoEl.textContent = Math.round(progresoPercent) + '%';
            document.querySelector('.progress-bar-fill').style.width = progresoPercent + '%';
        }
    }

    verificarVidasAgotadas() {
        const tiempoGuardado = localStorage.getItem(`vidas_timer_${this.cursoId}`);
        if (tiempoGuardado) {
            const ahora = Date.now();
            const tiempoRecuperacion = 30 * 60 * 1000; // 30 minutos
            const tiempoTranscurrido = ahora - parseInt(tiempoGuardado);

            if (tiempoTranscurrido < tiempoRecuperacion) {
                this.mostrarModalVidasAgotadas(tiempoRecuperacion - tiempoTranscurrido);
            } else {
                this.recuperarVidas();
            }
        }
    }

    restarVida() {
        if (this.vidas > 0) {
            this.vidas--;
            this.guardarProgreso();
            this.actualizarHeader();
            this.reproducirSonido('error');

            if (this.vidas === 0) {
                this.agotarVidas();
            }
        }
    }

    agotarVidas() {
        localStorage.setItem(`vidas_timer_${this.cursoId}`, Date.now().toString());
        this.mostrarModalVidasAgotadas(30 * 60 * 1000);
    }

    mostrarModalVidasAgotadas(tiempoMs) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'modal-vidas-agotadas';

        const minutos = Math.floor(tiempoMs / 60000);
        const segundos = Math.floor((tiempoMs % 60000) / 1000);

        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-titulo">❌ ¡Vidas Agotadas!</div>
                <p class="modal-mensaje">Has agotado todas tus vidas. Espera a que se recuperen para continuar aprendiendo.</p>
                <div class="timer-display" id="timer">${minutos}:${segundos.toString().padStart(2, '0')}</div>
                <p class="modal-mensaje" style="font-size: 0.9rem; margin-top: 1rem;">Las vidas se recuperarán en:</p>
            </div>
        `;

        document.body.appendChild(modal);

        // Bloquear interfaz
        document.querySelector('.nivel-container').style.opacity = '0.5';
        document.querySelector('.nivel-container').style.pointerEvents = 'none';

        // Temporizador
        let tiempoRestante = tiempoMs;
        const interval = setInterval(() => {
            tiempoRestante -= 1000;
            const mins = Math.floor(tiempoRestante / 60000);
            const segs = Math.floor((tiempoRestante % 60000) / 1000);
            document.getElementById('timer').textContent = `${mins}:${segs.toString().padStart(2, '0')}`;

            if (tiempoRestante <= 0) {
                clearInterval(interval);
                this.recuperarVidas();
                modal.remove();
                document.querySelector('.nivel-container').style.opacity = '1';
                document.querySelector('.nivel-container').style.pointerEvents = 'auto';
            }
        }, 1000);
    }

    recuperarVidas() {
        this.vidas = 7;
        localStorage.removeItem(`vidas_timer_${this.cursoId}`);
        this.guardarProgreso();
        this.actualizarHeader();
    }

    agregarXP(cantidad) {
        this.xp += cantidad;
        this.reproducirSonido('xp');
        this.mostrarAnimacionXP(cantidad);
        this.guardarProgreso();
        this.actualizarHeader();
    }

    subirNivel() {
        this.nivel++;
        this.reproducirSonido('nivel-up');
        this.mostrarConfetti();
        this.guardarProgreso();
        this.actualizarHeader();
    }

    avanzarNivel() {
        if (this.nivelActual < 6) {
            this.nivelActual++;
            this.subirNivel();
            this.guardarProgreso();
            this.actualizarHeader();
            this.mostrarNivelActual();
        }
    }

    mostrarNivelActual() {
        const nivelContainer = document.getElementById('nivel-container');
        if (nivelContainer) {
            // Aquí se cargaría el contenido del nivel
        }
    }

    verificarRespuesta(respuestaUsuario, respuestaCorrecta, esMultiple = false) {
        const esCorrecta = esMultiple ?
            respuestaUsuario === respuestaCorrecta :
            respuestaUsuario.trim().toLowerCase() === respuestaCorrecta.trim().toLowerCase();

        if (esCorrecta) {
            this.agregarXP(50);
            this.mostrarMensaje('¡Correcto! Excelente trabajo.', 'correcto');
            return true;
        } else {
            this.restarVida();
            this.mostrarMensaje('Incorrecto. Intenta de nuevo.', 'incorrecto');
            return false;
        }
    }

    mostrarMensaje(texto, tipo) {
        const mensaje = document.createElement('div');
        mensaje.className = `mensaje mensaje-${tipo}`;
        mensaje.textContent = texto;

        const container = document.querySelector('.nivel-container');
        if (container) {
            container.insertBefore(mensaje, container.firstChild);
            setTimeout(() => mensaje.remove(), 3000);
        }
    }

    mostrarPista(pista) {
        const mensaje = document.createElement('div');
        mensaje.className = 'mensaje mensaje-pista';
        mensaje.innerHTML = `<strong>💡 Pista:</strong> ${pista}`;

        const container = document.querySelector('.nivel-container');
        if (container) {
            container.insertBefore(mensaje, container.firstChild);
            setTimeout(() => mensaje.remove(), 4000);
        }
    }

    mostrarAnimacionXP(cantidad) {
        const animacion = document.createElement('div');
        animacion.style.cssText = `
            position: fixed;
            right: 20px;
            top: 120px;
            color: #00d4ff;
            font-weight: 700;
            font-size: 1.5rem;
            animation: floatUp 1s ease-out;
            pointer-events: none;
        `;
        animacion.textContent = `+${cantidad} XP`;
        document.body.appendChild(animacion);
        setTimeout(() => animacion.remove(), 1000);
    }

    mostrarConfetti() {
        for (let i = 0; i < 30; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animation = `fall ${2 + Math.random() * 1}s linear`;
            confetti.innerHTML = ['🎉', '🌟', '⭐', '🚀', '💫'][Math.floor(Math.random() * 5)];
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }
    }

    reproducirSonido(tipo) {
        // Sonidos opcionales - se pueden agregar después
        // Por ahora solo genera feedback visual
        const sonidos = {
            'correcto': 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3',
            'error': 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3',
            'xp': 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3',
            'nivel-up': 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'
        };
    }

    desbloquearNivel(numeroNivel) {
        const niveles = localStorage.getItem(`niveles_${this.cursoId}`);
        const nivelesData = niveles ? JSON.parse(niveles) : {};
        nivelesData[numeroNivel] = true;
        localStorage.setItem(`niveles_${this.cursoId}`, JSON.stringify(nivelesData));
    }
}

// Animaciones CSS adicionales
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-50px);
        }
    }

    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }

    .resultado-animacion {
        animation: scaleUp 0.5s ease;
    }

    @keyframes scaleUp {
        0% {
            transform: scale(0.5);
            opacity: 0;
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Función para volver al inicio
function volverAlInicio() {
    window.location.href = 'index.html#cursos';
}
