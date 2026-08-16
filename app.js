/**
 * QuizMaster Application Engine
 * Handles State, Gameplay, Timers, Keyboard Shortcuts, Analytics, and Persistence.
 */

class QuizApp {
  constructor() {
    // Config State
    this.selectedCategory = 'all';
    this.selectedDifficulty = 'all';
    this.timerDuration = 15; // default 15s

    // Game Runtime State
    this.questions = [];
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.userAnswers = []; // { question, selectedIndex, isCorrect, timeSpent }
    this.lifelinesUsed = { '5050': false, 'time': false, 'skip': false };
    
    // Timer State
    this.timerInterval = null;
    this.timeLeft = 0;
    this.questionStartTime = 0;
    this.totalQuizTime = 0;
    this.quizStartTime = 0;

    this.isAnswered = false;

    // Custom Questions stored in LocalStorage
    this.customQuestions = JSON.parse(localStorage.getItem('quiz_custom_questions') || '[]');

    this.initDOM();
    this.initEventListeners();
    this.initThemeAndAudioUI();
    this.renderCategoryCards();
  }

  // --- DOM References ---
  initDOM() {
    this.views = {
      start: document.getElementById('startView'),
      game: document.getElementById('gameView'),
      results: document.getElementById('resultsView')
    };

    // Buttons & Toggles
    this.brandLogo = document.getElementById('brandLogo');
    this.soundToggleBtn = document.getElementById('soundToggleBtn');
    this.themeToggleBtn = document.getElementById('themeToggleBtn');
    this.leaderboardBtn = document.getElementById('leaderboardBtn');
    this.customQuizBtn = document.getElementById('customQuizBtn');

    this.categoryGrid = document.getElementById('categoryGrid');
    this.difficultySelector = document.getElementById('difficultySelector');
    this.timerSelector = document.getElementById('timerSelector');
    this.startQuizBtn = document.getElementById('startQuizBtn');

    // Game Elements
    this.questionCounter = document.getElementById('questionCounter');
    this.liveScoreTag = document.getElementById('liveScoreTag');
    this.timerContainer = document.getElementById('timerContainer');
    this.timerBar = document.getElementById('timerBar');
    this.timerSeconds = document.getElementById('timerSeconds');
    this.progressFill = document.getElementById('progressFill');

    this.lifeline5050 = document.getElementById('lifeline5050');
    this.lifelineTime = document.getElementById('lifelineTime');
    this.lifelineSkip = document.getElementById('lifelineSkip');

    this.questionText = document.getElementById('questionText');
    this.optionsList = document.getElementById('optionsList');
    this.explanationBox = document.getElementById('explanationBox');
    this.explanationText = document.getElementById('explanationText');
    this.nextQuestionBtn = document.getElementById('nextQuestionBtn');

    // Results Elements
    this.rankBadge = document.getElementById('rankBadge');
    this.resultsTitle = document.getElementById('resultsTitle');
    this.finalScoreVal = document.getElementById('finalScoreVal');
    this.accuracyVal = document.getElementById('accuracyVal');
    this.timeVal = document.getElementById('timeVal');
    this.reviewCountTag = document.getElementById('reviewCountTag');
    this.reviewList = document.getElementById('reviewList');
    this.restartQuizBtn = document.getElementById('restartQuizBtn');
    this.changeConfigBtn = document.getElementById('changeConfigBtn');
    this.shareResultBtn = document.getElementById('shareResultBtn');

    // Modals
    this.leaderboardModal = document.getElementById('leaderboardModal');
    this.closeLeaderboardBtn = document.getElementById('closeLeaderboardBtn');
    this.leaderboardList = document.getElementById('leaderboardList');
    this.clearLeaderboardBtn = document.getElementById('clearLeaderboardBtn');

    this.customQuizModal = document.getElementById('customQuizModal');
    this.closeCustomQuizBtn = document.getElementById('closeCustomQuizBtn');
    this.customQuestionForm = document.getElementById('customQuestionForm');
  }

  // --- Theme & Sound UI Setup ---
  initThemeAndAudioUI() {
    // Theme
    const savedTheme = localStorage.getItem('quiz_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.themeToggleBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    // Sound
    this.soundToggleBtn.textContent = soundEngine.isMuted() ? '🔇' : '🔊';
  }

  // --- Event Listeners ---
  initEventListeners() {
    // Logo Click -> Return to Start View
    this.brandLogo.addEventListener('click', () => {
      soundEngine.playClick();
      this.resetTimer();
      this.showView('start');
    });

    // Theme Toggle
    this.themeToggleBtn.addEventListener('click', () => {
      soundEngine.playClick();
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('quiz_theme', nextTheme);
      this.themeToggleBtn.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
    });

    // Sound Toggle
    this.soundToggleBtn.addEventListener('click', () => {
      const isMuted = soundEngine.toggleMute();
      this.soundToggleBtn.textContent = isMuted ? '🔇' : '🔊';
      if (!isMuted) soundEngine.playClick();
    });

    // Segmented Controls (Difficulty & Timer)
    this.difficultySelector.querySelectorAll('.segment-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        soundEngine.playClick();
        this.difficultySelector.querySelectorAll('.segment-btn').forEach(b => b.classList.remove('selected'));
        e.target.classList.add('selected');
        this.selectedDifficulty = e.target.getAttribute('data-value');
      });
    });

    this.timerSelector.querySelectorAll('.segment-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        soundEngine.playClick();
        this.timerSelector.querySelectorAll('.segment-btn').forEach(b => b.classList.remove('selected'));
        e.target.classList.add('selected');
        this.timerDuration = parseInt(e.target.getAttribute('data-value'), 10);
      });
    });

    // Start Quiz Button
    this.startQuizBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.startQuiz();
    });

    // Next Question Button
    this.nextQuestionBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.nextQuestion();
    });

    // Lifeline Buttons
    this.lifeline5050.addEventListener('click', () => this.use5050());
    this.lifelineTime.addEventListener('click', () => this.useExtraTime());
    this.lifelineSkip.addEventListener('click', () => this.useSkip());

    // Results CTAs
    this.restartQuizBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.startQuiz();
    });

    this.changeConfigBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.showView('start');
    });

    this.shareResultBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.shareResult();
    });

    // Leaderboard Modal
    this.leaderboardBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.openLeaderboard();
    });
    this.closeLeaderboardBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.leaderboardModal.classList.remove('active');
    });
    this.clearLeaderboardBtn.addEventListener('click', () => {
      soundEngine.playClick();
      localStorage.removeItem('quiz_leaderboard');
      this.renderLeaderboard();
    });

    // Custom Quiz Modal
    this.customQuizBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.customQuizModal.classList.add('active');
    });
    this.closeCustomQuizBtn.addEventListener('click', () => {
      soundEngine.playClick();
      this.customQuizModal.classList.remove('active');
    });

    this.customQuestionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveCustomQuestion();
    });

    // Global Keyboard Shortcuts (1-4, A-D, Enter, Space)
    window.addEventListener('keydown', (e) => {
      if (this.views.game.classList.contains('active')) {
        if (!this.isAnswered) {
          const keyMap = {
            '1': 0, 'a': 0, 'A': 0,
            '2': 1, 'b': 1, 'B': 1,
            '3': 2, 'c': 2, 'C': 2,
            '4': 3, 'd': 3, 'D': 3
          };
          if (keyMap[e.key] !== undefined) {
            const optionCards = this.optionsList.querySelectorAll('.option-card');
            if (optionCards[keyMap[e.key]] && !optionCards[keyMap[e.key]].classList.contains('pruned')) {
              this.selectOption(keyMap[e.key]);
            }
          }
        } else {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.nextQuestion();
          }
        }
      }
    });
  }

  // --- Views Navigation ---
  showView(viewName) {
    Object.keys(this.views).forEach(key => {
      this.views[key].classList.remove('active');
    });
    if (this.views[viewName]) {
      this.views[viewName].classList.add('active');
    }
  }

  // --- Start View Rendering ---
  renderCategoryCards() {
    this.categoryGrid.innerHTML = '';
    QUIZ_CATEGORIES.forEach(cat => {
      const card = document.createElement('div');
      card.className = `category-card ${cat.id === this.selectedCategory ? 'selected' : ''}`;
      card.setAttribute('data-id', cat.id);
      card.innerHTML = `
        <div class="category-icon">${cat.icon}</div>
        <div class="category-name">${cat.name}</div>
        <div class="category-desc">${cat.description}</div>
      `;
      card.addEventListener('click', () => {
        soundEngine.playClick();
        this.categoryGrid.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedCategory = cat.id;
      });
      this.categoryGrid.appendChild(card);
    });
  }

  // --- Start Quiz Setup ---
  startQuiz() {
    // Combine DEFAULT_QUESTIONS + customQuestions
    const allAvailable = [...DEFAULT_QUESTIONS, ...this.customQuestions];

    // Filter by Category
    let filtered = allAvailable;
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(q => q.category === this.selectedCategory);
    }

    // Filter by Difficulty
    if (this.selectedDifficulty !== 'all') {
      filtered = filtered.filter(q => q.difficulty === this.selectedDifficulty);
    }

    if (filtered.length === 0) {
      alert('No questions match your category and difficulty filter! Showing mixed questions instead.');
      filtered = allAvailable;
    }

    // Shuffle questions
    this.questions = this.shuffleArray([...filtered]);

    // Reset Engine State
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.userAnswers = [];
    this.lifelinesUsed = { '5050': false, 'time': false, 'skip': false };
    this.totalQuizTime = 0;
    this.quizStartTime = Date.now();

    // Reset Lifeline Button UI
    this.lifeline5050.disabled = false;
    this.lifelineTime.disabled = false;
    this.lifelineSkip.disabled = false;
    this.lifeline5050.style.opacity = '1';
    this.lifelineTime.style.opacity = '1';
    this.lifelineSkip.style.opacity = '1';

    this.showView('game');
    this.loadQuestion();
  }

  // --- Load Current Question ---
  loadQuestion() {
    this.resetTimer();
    this.isAnswered = false;
    this.nextQuestionBtn.style.display = 'none';
    this.explanationBox.classList.remove('active');

    const q = this.questions[this.currentQuestionIndex];
    const totalQ = this.questions.length;

    // Top Bar UI
    this.questionCounter.textContent = `Question ${this.currentQuestionIndex + 1} of ${totalQ}`;
    this.liveScoreTag.textContent = `Score: ${this.score} pts`;
    this.progressFill.style.width = `${((this.currentQuestionIndex) / totalQ) * 100}%`;

    // Question & Options Text
    this.questionText.textContent = q.question;
    this.optionsList.innerHTML = '';

    const optionBadges = ['A', 'B', 'C', 'D'];
    q.options.forEach((optText, index) => {
      const optCard = document.createElement('div');
      optCard.className = 'option-card';
      optCard.setAttribute('data-index', index);
      optCard.innerHTML = `
        <div class="option-badge">${optionBadges[index]}</div>
        <div class="option-text">${this.escapeHTML(optText)}</div>
      `;

      optCard.addEventListener('click', () => {
        if (!this.isAnswered && !optCard.classList.contains('pruned')) {
          this.selectOption(index);
        }
      });

      this.optionsList.appendChild(optCard);
    });

    // Start Timer if enabled
    this.questionStartTime = Date.now();
    if (this.timerDuration > 0) {
      this.timerContainer.style.display = 'flex';
      this.startTimer(this.timerDuration);
    } else {
      this.timerContainer.style.display = 'none';
    }
  }

  // --- Timer Operations ---
  startTimer(seconds) {
    this.timeLeft = seconds;
    this.updateTimerUI();

    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      this.updateTimerUI();

      if (this.timeLeft <= 5 && this.timeLeft > 0) {
        soundEngine.playTick();
      }

      if (this.timeLeft <= 0) {
        this.resetTimer();
        this.handleTimeout();
      }
    }, 1000);
  }

  updateTimerUI() {
    this.timerSeconds.textContent = this.timeLeft;
    const max = this.timerDuration;
    const offset = 138 * (1 - (this.timeLeft / max));
    this.timerBar.style.strokeDashoffset = Math.max(0, offset);

    this.timerContainer.classList.remove('warning', 'danger');
    if (this.timeLeft <= 5) {
      this.timerContainer.classList.add('danger');
    } else if (this.timeLeft <= 8) {
      this.timerContainer.classList.add('warning');
    }
  }

  resetTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.timerBar.style.strokeDashoffset = 0;
    this.timerContainer.classList.remove('warning', 'danger');
  }

  // --- Option Selection ---
  selectOption(selectedIndex) {
    if (this.isAnswered) return;
    this.isAnswered = true;
    this.resetTimer();

    const timeSpent = Math.round((Date.now() - this.questionStartTime) / 1000);
    this.totalQuizTime += timeSpent;

    const q = this.questions[this.currentQuestionIndex];
    const isCorrect = (selectedIndex === q.correct);

    const optionCards = this.optionsList.querySelectorAll('.option-card');

    if (isCorrect) {
      soundEngine.playCorrect();
      this.streak++;
      // Score calculation: Base 100 pts + Time Bonus + Streak Multiplier
      const timeBonus = this.timerDuration > 0 ? Math.max(10, this.timeLeft * 5) : 10;
      const streakBonus = (this.streak - 1) * 20;
      const pointsGained = 100 + timeBonus + streakBonus;
      this.score += pointsGained;

      if (optionCards[selectedIndex]) {
        optionCards[selectedIndex].classList.add('correct');
      }
    } else {
      soundEngine.playIncorrect();
      this.streak = 0;

      if (selectedIndex !== null && optionCards[selectedIndex]) {
        optionCards[selectedIndex].classList.add('incorrect');
      }
      // Highlight actual correct answer
      if (optionCards[q.correct]) {
        optionCards[q.correct].classList.add('correct');
      }
    }

    // Disable all options
    optionCards.forEach(card => card.classList.add('disabled'));

    // Record user answer
    this.userAnswers.push({
      question: q,
      selectedIndex: selectedIndex,
      isCorrect: isCorrect,
      timeSpent: timeSpent
    });

    // Show Explanation
    if (q.explanation) {
      this.explanationText.textContent = q.explanation;
      this.explanationBox.classList.add('active');
    }

    // Update Score Tag & Show Next Button
    this.liveScoreTag.textContent = `Score: ${this.score} pts`;
    this.nextQuestionBtn.style.display = 'inline-flex';
    this.nextQuestionBtn.querySelector('span').textContent = 
      (this.currentQuestionIndex === this.questions.length - 1) ? 'See Results' : 'Next Question';
  }

  // --- Timeout Handling ---
  handleTimeout() {
    if (this.isAnswered) return;
    this.selectOption(null); // null indicates ran out of time
  }

  // --- Lifelines ---
  use5050() {
    if (this.lifelinesUsed['5050'] || this.isAnswered) return;
    soundEngine.playLifeline();
    this.lifelinesUsed['5050'] = true;
    this.lifeline5050.disabled = true;

    const q = this.questions[this.currentQuestionIndex];
    const optionCards = Array.from(this.optionsList.querySelectorAll('.option-card'));

    // Collect indices of incorrect options
    const wrongIndices = [];
    q.options.forEach((_, idx) => {
      if (idx !== q.correct) wrongIndices.push(idx);
    });

    // Randomly prune 2 incorrect choices
    const shuffledWrong = this.shuffleArray(wrongIndices);
    const toPrune = shuffledWrong.slice(0, 2);

    toPrune.forEach(idx => {
      if (optionCards[idx]) {
        optionCards[idx].classList.add('pruned');
      }
    });
  }

  useExtraTime() {
    if (this.lifelinesUsed['time'] || this.isAnswered || this.timerDuration === 0) return;
    soundEngine.playLifeline();
    this.lifelinesUsed['time'] = true;
    this.lifelineTime.disabled = true;

    this.timeLeft += 10;
    this.updateTimerUI();
  }

  useSkip() {
    if (this.lifelinesUsed['skip'] || this.isAnswered) return;
    soundEngine.playLifeline();
    this.lifelinesUsed['skip'] = true;
    this.lifelineSkip.disabled = true;

    this.resetTimer();
    this.nextQuestion();
  }

  // --- Next Question / Finish ---
  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.loadQuestion();
    } else {
      this.finishQuiz();
    }
  }

  // --- Finish Quiz & Render Results ---
  finishQuiz() {
    this.resetTimer();
    soundEngine.playVictory();

    const totalQuestions = this.questions.length;
    const correctCount = this.userAnswers.filter(a => a.isCorrect).length;
    const accuracyPct = Math.round((correctCount / totalQuestions) * 100);

    // Dynamic Rank Badge
    let rankText = '🌱 Apprentice';
    if (accuracyPct >= 90) rankText = '🏆 Grandmaster';
    else if (accuracyPct >= 75) rankText = '🌟 Quiz Master';
    else if (accuracyPct >= 50) rankText = '🎓 Scholar';

    this.rankBadge.textContent = rankText;
    this.resultsTitle.textContent = accuracyPct >= 70 ? 'Outstanding Work!' : 'Quiz Complete!';

    this.finalScoreVal.textContent = this.score;
    this.accuracyVal.textContent = `${accuracyPct}%`;
    this.timeVal.textContent = `${this.totalQuizTime}s`;
    this.reviewCountTag.textContent = `${correctCount} / ${totalQuestions} correct`;

    // Render Review List
    this.reviewList.innerHTML = '';
    const optionBadges = ['A', 'B', 'C', 'D'];

    this.userAnswers.forEach((ans, index) => {
      const q = ans.question;
      const reviewItem = document.createElement('div');
      reviewItem.className = `review-item ${ans.isCorrect ? 'is-correct' : 'is-incorrect'}`;

      const userChoiceStr = ans.selectedIndex !== null 
        ? `${optionBadges[ans.selectedIndex]}: ${q.options[ans.selectedIndex]}` 
        : 'Timed Out / Skipped';

      const correctStr = `${optionBadges[q.correct]}: ${q.options[q.correct]}`;

      reviewItem.innerHTML = `
        <div class="review-q-text">Q${index + 1}. ${this.escapeHTML(q.question)}</div>
        <div class="review-ans-row">
          <span class="review-ans-user ${ans.isCorrect ? '' : 'wrong'}">
            Your Choice: ${this.escapeHTML(userChoiceStr)}
          </span>
          ${!ans.isCorrect ? `<span class="review-ans-correct">Correct: ${this.escapeHTML(correctStr)}</span>` : ''}
        </div>
      `;
      this.reviewList.appendChild(reviewItem);
    });

    // Save to Leaderboard
    this.saveScoreToLeaderboard(this.score, accuracyPct);

    this.showView('results');
  }

  // --- Share Results ---
  shareResult() {
    const text = `🎮 QuizMaster Results!\n🏆 Score: ${this.score} pts\n🎯 Accuracy: ${this.accuracyVal.textContent}\n⏱️ Time: ${this.timeVal.textContent}\nCan you beat my score?`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        alert('Result card copied to clipboard!');
      });
    } else {
      alert(text);
    }
  }

  // --- Leaderboard Operations ---
  saveScoreToLeaderboard(score, accuracy) {
    const leaderboard = JSON.parse(localStorage.getItem('quiz_leaderboard') || '[]');
    const dateStr = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    
    leaderboard.push({
      name: 'Player',
      score: score,
      accuracy: accuracy,
      date: dateStr
    });

    // Sort descending by score & keep top 10
    leaderboard.sort((a, b) => b.score - a.score);
    localStorage.setItem('quiz_leaderboard', JSON.stringify(leaderboard.slice(0, 10)));
  }

  openLeaderboard() {
    this.renderLeaderboard();
    this.leaderboardModal.classList.add('active');
  }

  renderLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('quiz_leaderboard') || '[]');
    this.leaderboardList.innerHTML = '';

    if (leaderboard.length === 0) {
      this.leaderboardList.innerHTML = '<div style="text-align: center; color: var(--text-muted); padding: 20px;">No high scores recorded yet. Be the first!</div>';
      return;
    }

    leaderboard.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'leaderboard-item';
      row.innerHTML = `
        <span class="leaderboard-rank">#${index + 1}</span>
        <span class="leaderboard-name">${item.name} (${item.date})</span>
        <span class="leaderboard-score">${item.score} pts (${item.accuracy}%)</span>
      `;
      this.leaderboardList.appendChild(row);
    });
  }

  // --- Custom Questions Management ---
  saveCustomQuestion() {
    const qText = document.getElementById('customQText').value.trim();
    const category = document.getElementById('customQCategory').value;
    const opt0 = document.getElementById('customOpt0').value.trim();
    const opt1 = document.getElementById('customOpt1').value.trim();
    const opt2 = document.getElementById('customOpt2').value.trim();
    const opt3 = document.getElementById('customOpt3').value.trim();
    const correctIdx = parseInt(document.getElementById('customCorrectIndex').value, 10);
    const explanation = document.getElementById('customExplanation').value.trim();

    if (!qText || !opt0 || !opt1 || !opt2 || !opt3) {
      alert('Please fill out all required fields.');
      return;
    }

    const newQ = {
      id: Date.now(),
      category: category,
      difficulty: 'medium',
      question: qText,
      options: [opt0, opt1, opt2, opt3],
      correct: correctIdx,
      explanation: explanation || 'Custom user question.'
    };

    this.customQuestions.push(newQ);
    localStorage.setItem('quiz_custom_questions', JSON.stringify(this.customQuestions));

    alert('Custom question added successfully!');
    this.customQuestionForm.reset();
    this.customQuizModal.classList.remove('active');
  }

  // --- Helper Functions ---
  shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  escapeHTML(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

// Initialize Application once DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
  window.quizApp = new QuizApp();
});
