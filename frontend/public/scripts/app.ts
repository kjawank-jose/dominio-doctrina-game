// ===== INTERFACES Y TIPOS BASADOS EN TU BACKEND =====
interface GameResponse {
    gameType: string;
    reference?: string;
    keyPhrase?: string;
    phrase?: string;
    imageUrl?: string;
    calling?: string;
    options: string[];
    correctAnswer: string;
    correctAnswers?: string[];
    shuffledWords?: string[];
    correctOrder?: string[];
    scriptureId?: number;
    authorityId?: number;
}

interface CheckAnswerResponse {
    isCorrect: boolean;
    correctAnswer: string;
    fullText: string;
    message: string;
}

interface User {
    id: number;
    username: string;
    years_in_seminary: number;
    ward: string;
    stake: string;
    teacher_name: string;
    total_score: number;
}

interface GameState {
    currentGame: string | null;
    currentQuestion: GameResponse | null;
    score: number;
    timeLeft: number;
    isPlaying: boolean;
    questionIndex: number;
    totalQuestions: number;
    correctAnswers: number;
    user: User | null;
    token: string | null;
}

// ===== CONFIGURACIÓN DE LA API =====
const API_BASE_URL = 'http://localhost:3001/api'; // Ajusta según tu configuración

// ===== CLASE PRINCIPAL DE LA APLICACIÓN =====
class DoctrineGameApp {
    private gameState: GameState;
    private timer: number | null = null;

    // Elementos del DOM
    private elements: { [key: string]: HTMLElement | null } = {};

    constructor() {
        this.gameState = {
            currentGame: null,
            currentQuestion: null,
            score: 0,
            timeLeft: 30,
            isPlaying: false,
            questionIndex: 0,
            totalQuestions: 5,
            correctAnswers: 0,
            user: null,
            token: localStorage.getItem('token')
        };

        this.initializeElements();
        this.bindEvents();
        this.checkAuthStatus();
        this.showLoadingScreen();
    }

    // ===== INICIALIZACIÓN =====
    private initializeElements(): void {
        this.elements = {
            loading: document.getElementById('loading'),
            app: document.getElementById('app'),
            userName: document.getElementById('userName'),
            userScore: document.getElementById('userScore'),
            gameSelection: document.getElementById('gameSelection'),
            gameContainer: document.getElementById('gameContainer'),
            backButton: document.getElementById('backButton'),
            gameTitle: document.getElementById('gameTitle'),
            timer: document.getElementById('timer'),
            correctSound: document.getElementById('correctSound'),
            wrongSound: document.getElementById('wrongSound'),
            startSound: document.getElementById('startSound')
        };
    }

    private bindEvents(): void {
        // Event listeners para las tarjetas de juego
        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const gameType = (e.currentTarget as HTMLElement).dataset.game;
                if (gameType) {
                    this.startGame(gameType);
                }
            });
        });

        // Botón de volver
        this.elements.backButton?.addEventListener('click', () => {
            this.backToSelection();
        });

        // Eventos de teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.gameState.isPlaying) {
                this.backToSelection();
            }
        });
    }

    private showLoadingScreen(): void {
        setTimeout(() => {
            this.elements.loading?.classList.add('hidden');
            this.elements.app?.classList.remove('hidden');
            this.elements.app?.classList.add('fade-in');
        }, 2000);
    }

    private async checkAuthStatus(): Promise<void> {
        if (this.gameState.token) {
            try {
                // Aquí podrías validar el token con el backend si tuvieras un endpoint
                const userData = localStorage.getItem('userData');
                if (userData) {
                    this.gameState.user = JSON.parse(userData);
                    this.updateUI();
                }
            } catch (error) {
                console.error('Error validating token:', error);
                localStorage.removeItem('token');
                localStorage.removeItem('userData');
            }
        }
    }

    private updateUI(): void {
        if (this.elements.userName) {
            this.elements.userName.textContent = this.gameState.user?.username || 'Invitado';
        }
        if (this.elements.userScore) {
            this.elements.userScore.textContent = (this.gameState.user?.total_score || 0).toString();
        }
    }

    // ===== GESTIÓN DE JUEGOS =====
    private async startGame(gameType: string): Promise<void> {
        this.playSound('start');
        this.gameState.currentGame = gameType;
        this.gameState.isPlaying = true;
        this.gameState.questionIndex = 0;
        this.gameState.correctAnswers = 0;
        this.gameState.score = 0;

        this.showGameContainer(gameType);
        await this.loadNextQuestion();
        this.startTimer();
    }

    private showGameContainer(gameType: string): void {
        this.elements.gameSelection?.classList.add('hidden');
        this.elements.gameContainer?.classList.remove('hidden');
        this.elements.gameContainer?.classList.add('slide-in-up');
        
        const gameTitle = this.getGameTitle(gameType);
        if (this.elements.gameTitle) {
            this.elements.gameTitle.textContent = gameTitle;
        }
    }

    private getGameTitle(gameType: string): string {
        const titles: { [key: string]: string } = {
            choose_key_phrase: 'Elige la Frase Clave',
            choose_reference: 'Encuentra la Referencia',
            complete_phrase: 'Completa la Frase',
            order_phrase: 'Ordena la Frase',
            identify_authority: 'Identifica al Líder'
        };
        return titles[gameType] || 'Juego';
    }

    // ===== API CALLS =====
    private async fetchQuestion(gameType: string): Promise<GameResponse> {
        const endpoints: { [key: string]: string } = {
            choose_key_phrase: '/api/games/choose-key-phrase',
            choose_reference: '/api/games/choose-reference', 
            complete_phrase: '/api/games/complete-phrase',
            order_phrase: '/api/games/order-phrase',
            identify_authority: '/api/games/identify-authority'
        };

        const response = await fetch(`${API_BASE_URL}${endpoints[gameType]}`, {
            headers: {
                'Content-Type': 'application/json',
                ...(this.gameState.token && { 'Authorization': `Bearer ${this.gameState.token}` })
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    }

    private async checkAnswer(userAnswer: string | string[], gameResponse: GameResponse): Promise<CheckAnswerResponse> {
        const response = await fetch(`${API_BASE_URL}/game/check-answer`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(this.gameState.token && { 'Authorization': `Bearer ${this.gameState.token}` })
            },
            body: JSON.stringify({
                scriptureId: gameResponse.scriptureId,
                authorityId: gameResponse.authorityId,
                userAnswer: userAnswer,
                gameType: gameResponse.gameType
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    }

    // ===== GESTIÓN DE PREGUNTAS =====
    private async loadNextQuestion(): Promise<void> {
        if (this.gameState.questionIndex >= this.gameState.totalQuestions) {
            this.endGame();
            return;
        }

        try {
            this.gameState.currentQuestion = await this.fetchQuestion(this.gameState.currentGame!);
            this.renderQuestion();
            this.resetTimer();
        } catch (error) {
            console.error('Error loading question:', error);
            this.showError('Error cargando pregunta. Intenta de nuevo.');
        }
    }

    private renderQuestion(): void {
        const gameContent = document.querySelector('.game-content');
        if (!gameContent || !this.gameState.currentQuestion) return;

        const question = this.gameState.currentQuestion;
        let html = '';

        switch (question.gameType) {
            case 'choose_key_phrase':
            case 'choose_reference':
            case 'identify_authority':
                html = this.renderMultipleChoice(question);
                break;
            case 'complete_phrase':
                html = this.renderCompletePhrase(question);
                break;
            case 'order_phrase':
                html = this.renderOrderPhrase(question);
                break;
        }

        gameContent.innerHTML = html;
        this.bindQuestionEvents();
    }

    private renderMultipleChoice(question: GameResponse): string {
        let questionText = '';
        let description = '';

        switch (question.gameType) {
            case 'choose_key_phrase':
                questionText = '¿Cuál es la frase clave correcta?';
                description = `<p><strong>Referencia:</strong> ${question.reference}</p>`;
                break;
            case 'choose_reference':
                questionText = '¿Cuál es la referencia correcta?';
                description = `<p><strong>Frase clave:</strong> "${question.keyPhrase}"</p>`;
                break;
            case 'identify_authority':
                questionText = '¿Quién es esta persona?';
                description = `
                    <div class="authority-image">
                        <img src="${question.imageUrl}" alt="Autoridad" style="max-width: 200px; border-radius: 10px; margin-bottom: 1rem;">
                    </div>
                    <p><strong>Llamamiento:</strong> ${question.calling}</p>
                `;
                break;
        }

        return `
            <div class="question">
                <h3>${questionText}</h3>
                ${description}
            </div>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option" data-index="${index}">
                        ${option}
                    </div>
                `).join('')}
            </div>
        `;
    }

    private renderCompletePhrase(question: GameResponse): string {
        return `
            <div class="question">
                <h3>Completa la frase:</h3>
                <p><strong>Referencia:</strong> ${question.reference}</p>
            </div>
            <div class="complete-phrase">
                ${this.createPhraseWithInputs(question.phrase || '')}
            </div>
            <div class="action-buttons">
                <button class="btn btn-primary" onclick="window.gameApp.checkCompleteAnswer()">
                    <i class="fas fa-check"></i> Verificar
                </button>
            </div>
        `;
    }

    private createPhraseWithInputs(phrase: string): string {
        return phrase.replace(/_{8}/g, '<input type="text" class="blank-input" placeholder="...">');
    }

    private renderOrderPhrase(question: GameResponse): string {
        return `
            <div class="question">
                <h3>Ordena las palabras para formar la frase correcta:</h3>
                <p><strong>Referencia:</strong> ${question.reference}</p>
            </div>
            <div class="word-bank">
                ${question.shuffledWords?.map((word, index) => `
                    <div class="word-item" data-word="${word}" onclick="window.gameApp.selectWord(this)">
                        ${word}
                    </div>
                `).join('') || ''}
            </div>
            <div class="phrase-builder empty" id="phraseBuilder"></div>
            <div class="action-buttons">
                <button class="btn btn-secondary" onclick="window.gameApp.clearPhrase()">
                    <i class="fas fa-trash"></i> Limpiar
                </button>
                <button class="btn btn-primary" onclick="window.gameApp.checkOrderAnswer()">
                    <i class="fas fa-check"></i> Verificar
                </button>
            </div>
        `;
    }

    // ===== MÉTODOS PÚBLICOS PARA EL DOM =====
    public selectWord(element: HTMLElement): void {
        const word = element.dataset.word;
        if (!word) return;

        const phraseBuilder = document.getElementById('phraseBuilder');
        if (!phraseBuilder) return;

        const wordElement = document.createElement('div');
        wordElement.className = 'word-item selected';
        wordElement.textContent = word;
        wordElement.onclick = () => this.removeWord(wordElement, element);

        phraseBuilder.appendChild(wordElement);
        element.style.opacity = '0.5';
        element.style.pointerEvents = 'none';
        phraseBuilder.classList.remove('empty');
    }

    public removeWord(wordElement: HTMLElement, originalElement: HTMLElement): void {
        wordElement.remove();
        originalElement.style.opacity = '1';
        originalElement.style.pointerEvents = 'auto';

        const phraseBuilder = document.getElementById('phraseBuilder');
        if (phraseBuilder && phraseBuilder.children.length === 0) {
            phraseBuilder.classList.add('empty');
        }
    }

    public clearPhrase(): void {
        const phraseBuilder = document.getElementById('phraseBuilder');
        const wordBank = document.querySelector('.word-bank');
        
        if (phraseBuilder) {
            phraseBuilder.innerHTML = '';
            phraseBuilder.classList.add('empty');
        }

        if (wordBank) {
            wordBank.querySelectorAll('.word-item').forEach(item => {
                const element = item as HTMLElement;
                element.style.opacity = '1';
                element.style.pointerEvents = 'auto';
            });
        }
    }

    public async checkCompleteAnswer(): Promise<void> {
        const inputs = document.querySelectorAll('.blank-input') as NodeListOf<HTMLInputElement>;
        const answers = Array.from(inputs).map(input => input.value.trim());

        await this.submitAnswer(answers);
    }

    public async checkOrderAnswer(): Promise<void> {
        const phraseBuilder = document.getElementById('phraseBuilder');
        if (!phraseBuilder) return;

        const userAnswer = Array.from(phraseBuilder.children)
            .map(child => child.textContent)
            .join(' ');

        await this.submitAnswer([userAnswer]);
    }

    private bindQuestionEvents(): void {
        document.querySelectorAll('.option').forEach(option => {
            option.addEventListener('click', async (e) => {
                const selectedIndex = parseInt((e.currentTarget as HTMLElement).dataset.index || '0');
                const selectedAnswer = this.gameState.currentQuestion?.options[selectedIndex] || '';
                await this.handleMultipleChoiceAnswer(selectedIndex, selectedAnswer);
            });
        });

        document.querySelectorAll('.blank-input').forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.checkCompleteAnswer();
                }
            });
        });
    }

    private async handleMultipleChoiceAnswer(selectedIndex: number, selectedAnswer: string): Promise<void> {
        const options = document.querySelectorAll('.option');
        options.forEach(option => option.classList.add('disabled'));

        await this.submitAnswer(selectedAnswer);
    }

    private async submitAnswer(userAnswer: string | string[]): Promise<void> {
        if (!this.gameState.currentQuestion) return;

        try {
            const result = await this.checkAnswer(userAnswer, this.gameState.currentQuestion);
            this.handleAnswerResult(result);
        } catch (error) {
            console.error('Error checking answer:', error);
            this.showError('Error verificando respuesta. Intenta de nuevo.');
        }
    }

    private handleAnswerResult(result: CheckAnswerResponse): void {
        if (result.isCorrect) {
            this.gameState.correctAnswers++;
            this.gameState.score += 20; // Puntos por respuesta correcta
            this.playSound('correct');
            this.showFeedback(result.message, 'correct');
            this.highlightCorrectAnswer(true);
        } else {
            this.playSound('wrong');
            this.showFeedback(result.message, 'incorrect');
            this.highlightCorrectAnswer(false, result.correctAnswer);
        }

        this.stopTimer();
        
        // Mostrar texto completo si está disponible
        if (result.fullText) {
            setTimeout(() => {
                this.showExplanation(result.fullText);
            }, 1000);
        }

        // Siguiente pregunta
        setTimeout(() => {
            this.gameState.questionIndex++;
            this.loadNextQuestion();
        }, 3000);
    }

    private highlightCorrectAnswer(isCorrect: boolean, correctAnswer?: string): void {
        if (this.gameState.currentQuestion?.gameType === 'complete_phrase') {
            const inputs = document.querySelectorAll('.blank-input') as NodeListOf<HTMLInputElement>;
            inputs.forEach(input => {
                input.classList.add(isCorrect ? 'correct' : 'incorrect');
                input.disabled = true;
            });
        } else if (['choose_key_phrase', 'choose_reference', 'identify_authority'].includes(this.gameState.currentQuestion?.gameType || '')) {
            const options = document.querySelectorAll('.option');
            options.forEach(option => {
                if (option.textContent === correctAnswer) {
                    option.classList.add('correct');
                } else if (!isCorrect && option.classList.contains('disabled')) {
                    option.classList.add('incorrect');
                }
            });
        }
    }

    private showFeedback(message: string, type: 'correct' | 'incorrect'): void {
        const gameContent = document.querySelector('.game-content');
        if (!gameContent) return;

        const feedback = document.createElement('div');
        feedback.className = `feedback ${type}`;
        feedback.textContent = message;
        
        gameContent.appendChild(feedback);
        feedback.classList.add('bounce-in');

        setTimeout(() => {
            feedback.remove();
        }, 2500);
    }

    private showExplanation(text: string): void {
        const gameContent = document.querySelector('.game-content');
        if (!gameContent) return;

        const explanationDiv = document.createElement('div');
        explanationDiv.className = 'explanation';
        explanationDiv.innerHTML = `
            <p><strong>📖 Texto completo:</strong></p>
            <p>"${text}"</p>
        `;
        
        gameContent.appendChild(explanationDiv);
    }

    private showError(message: string): void {
        const gameContent = document.querySelector('.game-content');
        if (!gameContent) return;

        const errorDiv = document.createElement('div');
        errorDiv.className = 'feedback incorrect';
        errorDiv.textContent = message;
        
        gameContent.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 3000);
    }

    // ===== GESTIÓN DE TIEMPO =====
    private startTimer(): void {
        this.gameState.timeLeft = 30;
        this.updateTimerDisplay();
        
        this.timer = window.setInterval(() => {
            this.gameState.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.gameState.timeLeft <= 10) {
                this.elements.timer?.parentElement?.classList.add('danger');
            }
            
            if (this.gameState.timeLeft <= 0) {
                this.handleTimeOut();
            }
        }, 1000);
    }

    private stopTimer(): void {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    private resetTimer(): void {
        this.stopTimer();
        this.elements.timer?.parentElement?.classList.remove('danger');
        this.startTimer();
    }

    private updateTimerDisplay(): void {
        if (this.elements.timer) {
            this.elements.timer.textContent = this.gameState.timeLeft.toString();
        }
    }

    private handleTimeOut(): void {
        this.stopTimer();
        this.showFeedback('¡Se acabó el tiempo! ⏰', 'incorrect');
        setTimeout(() => {
            this.gameState.questionIndex++;
            this.loadNextQuestion();
        }, 2000);
    }

    // ===== FINALIZACIÓN DEL JUEGO =====
    private endGame(): void {
        this.gameState.isPlaying = false;
        this.stopTimer();
        
        this.showGameResults();
        this.updateUserScore();
    }

    private async updateUserScore(): Promise<void> {
        if (this.gameState.user && this.gameState.token) {
            try {
                // Actualizar puntuación en el backend
                const response = await fetch(`${API_BASE_URL}/users/${this.gameState.user.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.gameState.token}`
                    },
                    body: JSON.stringify({
                        total_score: this.gameState.user.total_score + this.gameState.score
                    })
                });

                if (response.ok) {
                    this.gameState.user.total_score += this.gameState.score;
                    localStorage.setItem('userData', JSON.stringify(this.gameState.user));
                    this.updateUI();
                }
            } catch (error) {
                console.error('Error updating user score:', error);
            }
        }
    }

    private showGameResults(): void {
        const gameContent = document.querySelector('.game-content');
        if (!gameContent) return;

        const percentage = Math.round((this.gameState.correctAnswers / this.gameState.totalQuestions) * 100);
        let performance = '';
        
        if (percentage >= 90) performance = '¡Excelente! 🏆';
        else if (percentage >= 70) performance = '¡Muy bien! 🎉';
        else if (percentage >= 50) performance = '¡Bien! 👍';
        else performance = 'Sigue practicando 📖';

        gameContent.innerHTML = `
            <div class="score-display celebrating">
                <h3>¡Juego Completado!</h3>
                <div class="final-score">${this.gameState.score} puntos</div>
                <p class="performance">${performance}</p>
                <p>Respuestas correctas: ${this.gameState.correctAnswers}/${this.gameState.totalQuestions}</p>
                <p>Porcentaje: ${percentage}%</p>
                <div class="action-buttons">
                    <button class="btn btn-primary" onclick="window.gameApp.playAgain()">
                        <i class="fas fa-redo"></i> Jugar de nuevo
                    </button>
                    <button class="btn btn-secondary" onclick="window.gameApp.backToSelection()">
                        <i class="fas fa-home"></i> Menú principal
                    </button>
                </div>
            </div>
        `;
    }

    // ===== NAVEGACIÓN =====
    private backToSelection(): void {
        this.gameState.isPlaying = false;
        this.stopTimer();
        
        this.elements.gameContainer?.classList.add('hidden');
        this.elements.gameSelection?.classList.remove('hidden');
        this.elements.gameSelection?.classList.add('fade-in');
    }

    public playAgain(): void {
        if (this.gameState.currentGame) {
            this.startGame(this.gameState.currentGame);
        }
    }

    // ===== AUDIO =====
    private playSound(type: 'correct' | 'wrong' | 'start'): void {
        const audio = this.elements[`${type}Sound`] as HTMLAudioElement;
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {
                // Ignore audio errors
            });
        }
    }

    // ===== MÉTODOS PÚBLICOS ADICIONALES =====
    public async login(username: string, password: string): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/users/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            if (response.ok) {
                const result = await response.json();
                this.gameState.token = result.token;
                this.gameState.user = result.user;
                
                localStorage.setItem('token', result.token);
                localStorage.setItem('userData', JSON.stringify(result.user));
                
                this.updateUI();
                return true;
            }
            return false;
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
    }

    public logout(): void {
        this.gameState.token = null;
        this.gameState.user = null;
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
        this.updateUI();
    }
}

// ===== INICIALIZACIÓN GLOBAL =====
declare global {
    interface Window {
        gameApp: DoctrineGameApp;
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.gameApp = new DoctrineGameApp();
});

// Exportar para uso en módulos
export default DoctrineGameApp;