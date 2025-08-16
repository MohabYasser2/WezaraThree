// Ask Egypt - Kids Edition - Main Application JavaScript

class AskEgyptApp {
  constructor() {
    this.currentLanguage = 'ar';
    this.isDarkMode = false;
    this.currentScreen = 'home';
    this.chatHistory = [];
    this.characters = [
      {
        id: 'saladin',
        name: 'صلاح الدين الأيوبي',
        nameEn: 'Saladin',
        era: 'العصر الإسلامي',
        eraEn: 'Islamic Era',
        bio: 'قائد مسلم عظيم حرر القدس من الصليبيين',
        bioEn: 'Great Muslim leader who liberated Jerusalem from the Crusaders',
        avatar: '⚔️'
      },
      {
        id: 'cleopatra',
        name: 'كليوباترا',
        nameEn: 'Cleopatra',
        era: 'العصر الفرعوني',
        eraEn: 'Pharaonic Era',
        bio: 'آخر ملكات مصر الفرعونية',
        bioEn: 'Last pharaoh of Ancient Egypt',
        avatar: '👑'
      },
      {
        id: 'nasser',
        name: 'جمال عبد الناصر',
        nameEn: 'Gamal Abdel Nasser',
        era: 'العصر الحديث',
        eraEn: 'Modern Era',
        bio: 'رئيس مصر والزعيم العربي',
        bioEn: 'President of Egypt and Arab leader',
        avatar: '🎖️'
      },
      {
        id: 'tutankhamun',
        name: 'توت عنخ آمون',
        nameEn: 'Tutankhamun',
        era: 'العصر الفرعوني',
        eraEn: 'Pharaonic Era',
        bio: 'الفرعون الذهبي الصغير',
        bioEn: 'The young golden pharaoh',
        avatar: '🏺'
      }
    ];
    this.achievements = [
      { id: 'first-chat', name: 'أول محادثة', nameEn: 'First Chat', icon: '💬', unlocked: false },
      { id: 'quiz-master', name: 'خبير الأسئلة', nameEn: 'Quiz Master', icon: '🧠', unlocked: false },
      { id: 'historian', name: 'مؤرخ صغير', nameEn: 'Little Historian', icon: '📚', unlocked: false },
      { id: 'explorer', name: 'مستكشف', nameEn: 'Explorer', icon: '🗺️', unlocked: false }
    ];
    this.userProfile = {
      name: 'طالب مصري',
      nameEn: 'Egyptian Student',
      avatar: '👤',
      level: 1,
      experience: 0
    };
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadUserPreferences();
    this.showSplashScreen();
  }

  setupEventListeners() {
    // Navigation
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-navigate]')) {
        e.preventDefault();
        const screen = e.target.getAttribute('data-navigate');
        this.navigateToScreen(screen);
      }
    });

    // Language toggle
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-toggle-language]')) {
        this.toggleLanguage();
      }
    });

    // Dark mode toggle
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-toggle-dark-mode]')) {
        this.toggleDarkMode();
      }
    });

    // Character selection
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-character-id]') || e.target.closest('[data-character-id]')) {
        const characterElement = e.target.closest('[data-character-id]') || e.target;
        const characterId = characterElement.getAttribute('data-character-id');
        this.showCharacterDetail(characterId);
      }
    });

    // Chat functionality
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-start-chat]')) {
        const characterId = e.target.getAttribute('data-start-chat');
        this.startChat(characterId);
      }
    });

    // Quiz functionality
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-start-quiz]')) {
        const characterId = e.target.getAttribute('data-start-quiz');
        this.startQuiz(characterId);
      }
    });

    // Answer selection
    document.addEventListener('click', (e) => {
      if (e.target.matches('.answer-option')) {
        this.selectAnswer(e.target);
      }
    });

    // Chat input
    document.addEventListener('keypress', (e) => {
      if (e.target.matches('#chat-input') && e.key === 'Enter') {
        this.sendMessage();
      }
    });

    document.addEventListener('click', (e) => {
      if (e.target.matches('#send-btn')) {
        this.sendMessage();
      }
    });

    // Search functionality
    document.addEventListener('input', (e) => {
      if (e.target.matches('#search-input')) {
        this.performSearch(e.target.value);
      }
    });

    // Settings toggles
    document.addEventListener('click', (e) => {
      if (e.target.matches('.toggle-switch')) {
        e.target.classList.toggle('active');
      }
    });
  }

  showSplashScreen() {
    const body = document.body;
    const splashHTML = `
      <div id="splash-screen" class="splash-screen">
        <div class="splash-content">
          <div class="logo-container">
            <div class="app-logo">🏛️</div>
            <h1 class="app-title-splash">اسأل مصر - نسخة الأطفال</h1>
            <p class="app-subtitle">Ask Egypt - Kids Edition</p>
          </div>
        </div>
      </div>
    `;
    
    body.insertAdjacentHTML('afterbegin', splashHTML);
    
    // Add splash screen styles
    const splashStyles = `
      <style>
        .splash-screen {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--sky-blue), var(--ivory-white));
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeIn 0.5s ease;
        }
        
        .splash-content {
          text-align: center;
          animation: scaleIn 1s ease;
        }
        
        .app-logo {
          font-size: 80px;
          margin-bottom: 20px;
          animation: pulse 2s infinite;
        }
        
        .app-title-splash {
          font-size: 28px;
          font-weight: 700;
          color: white;
          margin-bottom: 8px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .app-subtitle {
          font-size: 18px;
          color: rgba(255,255,255,0.9);
          font-weight: 400;
        }
      </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', splashStyles);
    
    // Remove splash screen after 2 seconds
    setTimeout(() => {
      const splash = document.getElementById('splash-screen');
      splash.style.animation = 'fadeOut 0.5s ease';
      setTimeout(() => {
        splash.remove();
        this.navigateToScreen('home');
      }, 500);
    }, 2000);
  }

  navigateToScreen(screenName) {
    this.currentScreen = screenName;
    
    // Update active navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    
    const activeNav = document.querySelector(`[data-navigate="${screenName}"]`);
    if (activeNav && activeNav.classList.contains('nav-item')) {
      activeNav.classList.add('active');
    }
    
    // Show the appropriate screen
    this.showScreen(screenName);
  }

  showScreen(screenName) {
    const screens = {
      home: () => this.renderHomeScreen(),
      thoth: () => this.renderThothScreen(),
      chat: () => this.renderChatScreen(),
      games: () => this.renderGamesScreen(),
      search: () => this.renderSearchScreen(),
      achievements: () => this.renderAchievementsScreen(),
      settings: () => this.renderSettingsScreen()
    };

    const renderFunction = screens[screenName];
    if (renderFunction) {
      renderFunction();
    }
  }

  renderHomeScreen() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    
    mainContent.innerHTML = `
      <div class="container">
        <div class="welcome-section text-center mb-3">
          <h2 class="mb-2">${isArabic ? 'مرحباً بك في رحلة التاريخ المصري!' : 'Welcome to Egyptian History Journey!'}</h2>
          <p class="text-light">${isArabic ? 'اكتشف تاريخ مصر العظيم مع أصدقائك التاريخيين' : 'Discover the great history of Egypt with your historical friends'}</p>
        </div>
        
        <div class="action-buttons grid grid-2 mb-3">
          <button class="btn btn-primary btn-large" data-navigate="thoth">
            <span class="btn-icon">🧙‍♂️</span>
            ${isArabic ? 'اسأل تحوت' : 'Ask Thoth'}
          </button>
          <button class="btn btn-secondary btn-large" data-navigate="games">
            <span class="btn-icon">🎮</span>
            ${isArabic ? 'الألعاب' : 'Games'}
          </button>
        </div>
        
        <div class="random-character-section mb-3">
          <button class="btn btn-primary btn-large" style="width: 100%;" onclick="app.showRandomCharacter()">
            <span class="btn-icon">🎲</span>
            ${isArabic ? 'شخصية عشوائية' : 'Random Character'}
          </button>
        </div>
        
        <div class="featured-characters">
          <h3 class="mb-2">${isArabic ? 'شخصيات مميزة' : 'Featured Characters'}</h3>
          <div class="carousel">
            ${this.characters.slice(0, 3).map(character => `
              <div class="carousel-item">
                <div class="character-card" data-character-id="${character.id}">
                  <div class="character-avatar">${character.avatar}</div>
                  <h4 class="character-name">${isArabic ? character.name : character.nameEn}</h4>
                  <p class="character-era">${isArabic ? character.era : character.eraEn}</p>
                  <p class="character-bio">${isArabic ? character.bio : character.bioEn}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        
        <div class="progress-section mt-3">
          <h3 class="mb-2">${isArabic ? 'تقدمك' : 'Your Progress'}</h3>
          <div class="card">
            <div class="progress-info mb-2">
              <span>${isArabic ? 'المستوى' : 'Level'} ${this.userProfile.level}</span>
              <span>${this.userProfile.experience}/100 ${isArabic ? 'نقطة' : 'XP'}</span>
            </div>
            <div class="progress-container">
              <div class="progress-bar" style="width: ${this.userProfile.experience}%"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderThothScreen() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    
    mainContent.innerHTML = `
      <div class="container">
        <div class="thoth-header text-center mb-3">
          <div class="character-avatar" style="width: 100px; height: 100px; margin: 0 auto 16px;">🧙‍♂️</div>
          <h2 class="mb-2">${isArabic ? 'اسأل تحوت - إله الحكمة' : 'Ask Thoth - God of Wisdom'}</h2>
          <p class="text-light">${isArabic ? 'اختر عصراً تاريخياً واكتشف شخصياته المميزة' : 'Choose a historical era and discover its remarkable characters'}</p>
        </div>
        
        <div class="era-categories mb-3">
          <h3 class="mb-2">${isArabic ? 'العصور التاريخية' : 'Historical Eras'}</h3>
          <div class="grid grid-2 grid-mobile-2">
            <div class="card era-card" data-era="pharaonic">
              <div class="era-icon">🏺</div>
              <h4>${isArabic ? 'العصر الفرعوني' : 'Pharaonic Era'}</h4>
              <p class="text-light">${isArabic ? 'الحضارة المصرية القديمة' : 'Ancient Egyptian Civilization'}</p>
            </div>
            <div class="card era-card" data-era="islamic">
              <div class="era-icon">🕌</div>
              <h4>${isArabic ? 'العصر الإسلامي' : 'Islamic Era'}</h4>
              <p class="text-light">${isArabic ? 'الفتح الإسلامي والدولة الإسلامية' : 'Islamic Conquest and State'}</p>
            </div>
            <div class="card era-card" data-era="modern">
              <div class="era-icon">🏛️</div>
              <h4>${isArabic ? 'العصر الحديث' : 'Modern Era'}</h4>
              <p class="text-light">${isArabic ? 'مصر الحديثة والمعاصرة' : 'Modern and Contemporary Egypt'}</p>
            </div>
            <div class="card era-card" data-era="all">
              <div class="era-icon">🌟</div>
              <h4>${isArabic ? 'جميع العصور' : 'All Eras'}</h4>
              <p class="text-light">${isArabic ? 'استكشف كل الشخصيات' : 'Explore all characters'}</p>
            </div>
          </div>
        </div>
        
        <div class="characters-grid">
          <h3 class="mb-2">${isArabic ? 'الشخصيات التاريخية' : 'Historical Characters'}</h3>
          <div class="grid grid-2" id="characters-container">
            ${this.characters.map(character => `
              <div class="character-card" data-character-id="${character.id}">
                <div class="character-avatar">${character.avatar}</div>
                <h4 class="character-name">${isArabic ? character.name : character.nameEn}</h4>
                <p class="character-era">${isArabic ? character.era : character.eraEn}</p>
                <p class="character-bio">${isArabic ? character.bio : character.bioEn}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Add era card click handlers
    document.querySelectorAll('.era-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const era = e.currentTarget.getAttribute('data-era');
        this.filterCharactersByEra(era);
      });
    });
  }

  showCharacterDetail(characterId) {
    const character = this.characters.find(c => c.id === characterId);
    if (!character) return;

    const isArabic = this.currentLanguage === 'ar';
    const mainContent = document.querySelector('.main-content');
    
    mainContent.innerHTML = `
      <div class="container">
        <div class="character-detail">
          <div class="text-center mb-3">
            <div class="character-avatar" style="width: 120px; height: 120px; margin: 0 auto 16px; font-size: 48px;">
              ${character.avatar}
            </div>
            <h2 class="mb-1">${isArabic ? character.name : character.nameEn}</h2>
            <p class="character-era text-light">${isArabic ? character.era : character.eraEn}</p>
          </div>
          
          <div class="card mb-3">
            <h3 class="card-title">${isArabic ? 'نبذة تاريخية' : 'Historical Background'}</h3>
            <p>${isArabic ? character.bio : character.bioEn}</p>
            <button class="btn btn-secondary mt-2" onclick="app.speakText('${isArabic ? character.bio : character.bioEn}')">
              <span class="btn-icon">🔊</span>
              ${isArabic ? 'استمع للنص' : 'Listen to Text'}
            </button>
          </div>
          
          <div class="action-buttons grid grid-2">
            <button class="btn btn-primary btn-large" data-start-chat="${character.id}">
              <span class="btn-icon">💬</span>
              ${isArabic ? 'ابدأ محادثة' : 'Start Chat'}
            </button>
            <button class="btn btn-danger btn-large" data-start-quiz="${character.id}">
              <span class="btn-icon">🧠</span>
              ${isArabic ? 'اختبر معلوماتك' : 'Take Quiz'}
            </button>
          </div>
          
          <button class="btn btn-secondary mt-2" style="width: 100%;" data-navigate="thoth">
            <span class="btn-icon">←</span>
            ${isArabic ? 'العودة للشخصيات' : 'Back to Characters'}
          </button>
        </div>
      </div>
    `;
  }

  startChat(characterId) {
    const character = this.characters.find(c => c.id === characterId);
    this.currentChatCharacter = character;
    this.chatHistory = [{
      type: 'ai',
      message: this.currentLanguage === 'ar' 
        ? `مرحباً! أنا ${character.name}. اسألني أي سؤال عن حياتي أو عصري!`
        : `Hello! I am ${character.nameEn}. Ask me anything about my life or era!`,
      timestamp: new Date()
    }];
    
    // Unlock first chat achievement
    this.unlockAchievement('first-chat');
    
    this.navigateToScreen('chat');
  }

  renderChatScreen() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    const character = this.currentChatCharacter || this.characters[0];
    
    mainContent.innerHTML = `
      <div class="chat-header text-center mb-2" style="background: var(--sky-blue); color: white; padding: 16px; border-radius: var(--border-radius); margin: 16px;">
        <div class="character-avatar" style="width: 60px; height: 60px; margin: 0 auto 8px; font-size: 24px;">
          ${character.avatar}
        </div>
        <h3>${isArabic ? character.name : character.nameEn}</h3>
        <p style="font-size: 14px; opacity: 0.9;">${isArabic ? character.era : character.eraEn}</p>
      </div>
      
      <div class="chat-container" id="chat-container">
        ${this.chatHistory.map(msg => `
          <div class="chat-message ${msg.type}">
            <div class="chat-bubble ${msg.type}">
              ${msg.message}
            </div>
          </div>
        `).join('')}
      </div>
      
      <div class="chat-input-container">
        <input type="text" class="chat-input" id="chat-input" 
               placeholder="${isArabic ? 'اكتب رسالتك هنا...' : 'Type your message here...'}" 
               ${isArabic ? 'dir="rtl"' : 'dir="ltr"'}>
        <button class="send-btn" id="send-btn">
          <span style="font-size: 20px;">📤</span>
        </button>
      </div>
    `;
    
    // Scroll to bottom
    setTimeout(() => {
      const chatContainer = document.getElementById('chat-container');
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 100);
  }

  sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    this.chatHistory.push({
      type: 'user',
      message: message,
      timestamp: new Date()
    });
    
    // Clear input
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = this.generateAIResponse(message);
      this.chatHistory.push({
        type: 'ai',
        message: aiResponse,
        timestamp: new Date()
      });
      
      this.renderChatScreen();
    }, 1000);
    
    // Re-render chat
    this.renderChatScreen();
  }

  generateAIResponse(userMessage) {
    const character = this.currentChatCharacter || this.characters[0];
    const isArabic = this.currentLanguage === 'ar';
    
    // Simple AI response simulation
    const responses = isArabic ? [
      `هذا سؤال رائع! في عصري...`,
      `من خبرتي كـ${character.name}، أستطيع أن أخبرك...`,
      `كما تعلم، في زمني كان...`,
      `هذا يذكرني بقصة من حياتي...`,
      `بصفتي ${character.name}، أعتقد أن...`
    ] : [
      `That's a great question! In my era...`,
      `From my experience as ${character.nameEn}, I can tell you...`,
      `As you know, in my time it was...`,
      `This reminds me of a story from my life...`,
      `As ${character.nameEn}, I believe that...`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  }

  startQuiz(characterId) {
    const character = this.characters.find(c => c.id === characterId);
    this.currentQuizCharacter = character;
    this.currentQuizQuestions = this.generateQuizQuestions(character);
    this.currentQuestionIndex = 0;
    this.quizScore = 0;
    
    this.navigateToScreen('games');
  }

  generateQuizQuestions(character) {
    const isArabic = this.currentLanguage === 'ar';
    
    // Sample quiz questions (in a real app, these would come from a database)
    return [
      {
        question: isArabic ? `في أي عصر عاش ${character.name}؟` : `In which era did ${character.nameEn} live?`,
        options: isArabic ? 
          ['العصر الفرعوني', 'العصر الإسلامي', 'العصر الحديث', 'عصر ما قبل التاريخ'] :
          ['Pharaonic Era', 'Islamic Era', 'Modern Era', 'Prehistoric Era'],
        correct: isArabic ? character.era : character.eraEn
      },
      {
        question: isArabic ? `ما هي أهم إنجازات ${character.name}؟` : `What are the main achievements of ${character.nameEn}?`,
        options: isArabic ? 
          ['بناء الأهرامات', 'تحرير القدس', 'بناء السد العالي', 'اكتشاف أمريكا'] :
          ['Building Pyramids', 'Liberating Jerusalem', 'Building High Dam', 'Discovering America'],
        correct: isArabic ? 'تحرير القدس' : 'Liberating Jerusalem'
      }
    ];
  }

  renderGamesScreen() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    
    if (this.currentQuizQuestions && this.currentQuestionIndex < this.currentQuizQuestions.length) {
      this.renderQuizQuestion();
    } else {
      // Show games menu
      mainContent.innerHTML = `
        <div class="container">
          <div class="games-header text-center mb-3">
            <div style="font-size: 60px; margin-bottom: 16px;">🎮</div>
            <h2 class="mb-2">${isArabic ? 'الألعاب التعليمية' : 'Educational Games'}</h2>
            <p class="text-light">${isArabic ? 'اختبر معلوماتك واكسب النقاط والشارات' : 'Test your knowledge and earn points and badges'}</p>
          </div>
          
          <div class="game-categories grid grid-2">
            <div class="card game-card">
              <div class="game-icon">🧠</div>
              <h4>${isArabic ? 'اختبارات سريعة' : 'Quick Quizzes'}</h4>
              <p class="text-light">${isArabic ? 'أسئلة متنوعة عن التاريخ المصري' : 'Various questions about Egyptian history'}</p>
              <button class="btn btn-primary mt-2" onclick="app.startRandomQuiz()">
                ${isArabic ? 'ابدأ الآن' : 'Start Now'}
              </button>
            </div>
            
            <div class="card game-card">
              <div class="game-icon">🎯</div>
              <h4>${isArabic ? 'التحدي اليومي' : 'Daily Challenge'}</h4>
              <p class="text-light">${isArabic ? 'تحدي جديد كل يوم' : 'New challenge every day'}</p>
              <button class="btn btn-secondary mt-2" onclick="app.startDailyChallenge()">
                ${isArabic ? 'تحدى نفسك' : 'Challenge Yourself'}
              </button>
            </div>
            
            <div class="card game-card">
              <div class="game-icon">🏆</div>
              <h4>${isArabic ? 'البطولات' : 'Tournaments'}</h4>
              <p class="text-light">${isArabic ? 'تنافس مع الآخرين' : 'Compete with others'}</p>
              <button class="btn btn-success mt-2" onclick="app.showTournaments()">
                ${isArabic ? 'انضم الآن' : 'Join Now'}
              </button>
            </div>
            
            <div class="card game-card">
              <div class="game-icon">🎨</div>
              <h4>${isArabic ? 'الألعاب الفنية' : 'Art Games'}</h4>
              <p class="text-light">${isArabic ? 'لون وارسم الشخصيات التاريخية' : 'Color and draw historical characters'}</p>
              <button class="btn btn-danger mt-2" onclick="app.showArtGames()">
                ${isArabic ? 'ابدع الآن' : 'Create Now'}
              </button>
            </div>
          </div>
          
          <div class="recent-scores mt-3">
            <h3 class="mb-2">${isArabic ? 'نتائجك الأخيرة' : 'Your Recent Scores'}</h3>
            <div class="card">
              <div class="score-item">
                <span>${isArabic ? 'اختبار سريع' : 'Quick Quiz'}</span>
                <span class="score">85/100</span>
              </div>
              <div class="score-item">
                <span>${isArabic ? 'التحدي اليومي' : 'Daily Challenge'}</span>
                <span class="score">92/100</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  renderQuizQuestion() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    const question = this.currentQuizQuestions[this.currentQuestionIndex];
    const progress = ((this.currentQuestionIndex + 1) / this.currentQuizQuestions.length) * 100;
    
    mainContent.innerHTML = `
      <div class="container">
        <div class="quiz-header mb-3">
          <div class="quiz-progress">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span>${isArabic ? 'السؤال' : 'Question'} ${this.currentQuestionIndex + 1}/${this.currentQuizQuestions.length}</span>
              <span>${isArabic ? 'النقاط' : 'Score'}: ${this.quizScore}</span>
            </div>
            <div class="progress-container">
              <div class="progress-bar" style="width: ${progress}%"></div>
            </div>
          </div>
        </div>
        
        <div class="quiz-timer">
          <div class="timer-bar" id="timer-bar" style="width: 100%"></div>
        </div>
        
        <div class="quiz-question">
          <h3 class="question-text">${question.question}</h3>
          <div class="answers-container">
            ${question.options.map((option, index) => `
              <button class="answer-option" data-answer="${option}">
                ${option}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    
    // Start timer
    this.startQuizTimer();
  }

  startQuizTimer() {
    let timeLeft = 100;
    const timerBar = document.getElementById('timer-bar');
    
    const timer = setInterval(() => {
      timeLeft -= 2;
      if (timerBar) {
        timerBar.style.width = timeLeft + '%';
      }
      
      if (timeLeft <= 0) {
        clearInterval(timer);
        this.selectAnswer(null, true); // Auto-submit when time runs out
      }
    }, 200);
    
    this.currentTimer = timer;
  }

  selectAnswer(answerElement, timeUp = false) {
    if (this.currentTimer) {
      clearInterval(this.currentTimer);
    }
    
    const question = this.currentQuizQuestions[this.currentQuestionIndex];
    const selectedAnswer = timeUp ? null : answerElement.getAttribute('data-answer');
    const isCorrect = selectedAnswer === question.correct;
    
    // Update score
    if (isCorrect) {
      this.quizScore += 10;
    }
    
    // Show feedback
    document.querySelectorAll('.answer-option').forEach(option => {
      option.disabled = true;
      if (option.getAttribute('data-answer') === question.correct) {
        option.classList.add('correct');
      } else if (option === answerElement && !isCorrect) {
        option.classList.add('incorrect');
      }
    });
    
    // Move to next question after delay
    setTimeout(() => {
      this.currentQuestionIndex++;
      if (this.currentQuestionIndex < this.currentQuizQuestions.length) {
        this.renderQuizQuestion();
      } else {
        this.showQuizResults();
      }
    }, 2000);
  }

  showQuizResults() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    const totalQuestions = this.currentQuizQuestions.length;
    const percentage = Math.round((this.quizScore / (totalQuestions * 10)) * 100);
    
    // Unlock achievements
    if (percentage >= 80) {
      this.unlockAchievement('quiz-master');
    }
    
    mainContent.innerHTML = `
      <div class="container text-center">
        <div class="quiz-results">
          <div style="font-size: 80px; margin-bottom: 20px;">
            ${percentage >= 80 ? '🏆' : percentage >= 60 ? '🥉' : '📚'}
          </div>
          <h2 class="mb-2">${isArabic ? 'انتهى الاختبار!' : 'Quiz Complete!'}</h2>
          <div class="score-display card mb-3">
            <h3>${isArabic ? 'نتيجتك' : 'Your Score'}</h3>
            <div style="font-size: 36px; font-weight: bold; color: var(--sunshine-gold);">
              ${this.quizScore}/${totalQuestions * 10}
            </div>
            <p>${percentage}%</p>
          </div>
          
          <div class="performance-message mb-3">
            <p style="font-size: 18px;">
              ${percentage >= 80 ? 
                (isArabic ? 'ممتاز! أنت خبير في التاريخ المصري!' : 'Excellent! You are an expert in Egyptian history!') :
                percentage >= 60 ?
                (isArabic ? 'جيد جداً! واصل التعلم!' : 'Very good! Keep learning!') :
                (isArabic ? 'حاول مرة أخرى، يمكنك أن تكون أفضل!' : 'Try again, you can do better!')
              }
            </p>
          </div>
          
          <div class="quiz-actions grid grid-2">
            <button class="btn btn-primary btn-large" onclick="app.startRandomQuiz()">
              <span class="btn-icon">🔄</span>
              ${isArabic ? 'اختبار جديد' : 'New Quiz'}
            </button>
            <button class="btn btn-secondary btn-large" data-navigate="thoth">
              <span class="btn-icon">🧙‍♂️</span>
              ${isArabic ? 'عودة لتحوت' : 'Back to Thoth'}
            </button>
          </div>
        </div>
      </div>
    `;
    
    // Update user experience
    this.userProfile.experience += Math.min(this.quizScore, 20);
    if (this.userProfile.experience >= 100) {
      this.userProfile.level++;
      this.userProfile.experience -= 100;
    }
  }

  renderSearchScreen() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    
    mainContent.innerHTML = `
      <div class="container">
        <div class="search-container">
          <div class="search-header text-center mb-3">
            <div style="font-size: 60px; margin-bottom: 16px;">🔍</div>
            <h2 class="mb-2">${isArabic ? 'البحث في التاريخ المصري' : 'Search Egyptian History'}</h2>
          </div>
          
          <input type="text" class="search-input" id="search-input" 
                 placeholder="${isArabic ? 'ابحث عن شخصية أو عصر تاريخي...' : 'Search for a character or historical era...'}"
                 ${isArabic ? 'dir="rtl"' : 'dir="ltr"'}>
          
          <div class="search-results" id="search-results">
            <div class="no-results text-center" style="padding: 40px;">
              <div style="font-size: 60px; margin-bottom: 16px;">📚</div>
              <p class="text-light">${isArabic ? 'ابدأ بالبحث لاكتشاف الشخصيات التاريخية' : 'Start searching to discover historical characters'}</p>
            </div>
          </div>
          
          <div class="search-suggestions mt-3">
            <h3 class="mb-2">${isArabic ? 'اقتراحات البحث' : 'Search Suggestions'}</h3>
            <div class="grid grid-2">
              ${['صلاح الدين', 'كليوباترا', 'العصر الفرعوني', 'الأهرامات'].map(suggestion => `
                <button class="card search-suggestion" onclick="app.performSearch('${suggestion}')">
                  ${suggestion}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  performSearch(query) {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    const isArabic = this.currentLanguage === 'ar';
    
    if (searchInput) {
      searchInput.value = query;
    }
    
    if (!query.trim()) {
      searchResults.innerHTML = `
        <div class="no-results text-center" style="padding: 40px;">
          <div style="font-size: 60px; margin-bottom: 16px;">📚</div>
          <p class="text-light">${isArabic ? 'ابدأ بالبحث لاكتشاف الشخصيات التاريخية' : 'Start searching to discover historical characters'}</p>
        </div>
      `;
      return;
    }
    
    // Filter characters based on search query
    const results = this.characters.filter(character => {
      const searchTerm = query.toLowerCase();
      return (isArabic ? character.name : character.nameEn).toLowerCase().includes(searchTerm) ||
             (isArabic ? character.era : character.eraEn).toLowerCase().includes(searchTerm) ||
             (isArabic ? character.bio : character.bioEn).toLowerCase().includes(searchTerm);
    });
    
    if (results.length === 0) {
      searchResults.innerHTML = `
        <div class="no-results text-center" style="padding: 40px;">
          <div style="font-size: 60px; margin-bottom: 16px;">😔</div>
          <p class="text-light">${isArabic ? 'لم نجد نتائج لبحثك' : 'No results found for your search'}</p>
          <p class="text-light">${isArabic ? 'جرب كلمات أخرى' : 'Try different keywords'}</p>
        </div>
      `;
    } else {
      searchResults.innerHTML = results.map(character => `
        <div class="search-result" data-character-id="${character.id}">
          <div class="result-avatar">${character.avatar}</div>
          <div class="result-info">
            <h4 class="result-name">${isArabic ? character.name : character.nameEn}</h4>
            <p class="result-era">${isArabic ? character.era : character.eraEn}</p>
          </div>
        </div>
      `).join('');
    }
  }

  renderAchievementsScreen() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    const unlockedCount = this.achievements.filter(a => a.unlocked).length;
    const progress = (unlockedCount / this.achievements.length) * 100;
    
    mainContent.innerHTML = `
      <div class="container">
        <div class="achievements-header text-center mb-3">
          <div style="font-size: 60px; margin-bottom: 16px;">🏆</div>
          <h2 class="mb-2">${isArabic ? 'الإنجازات والشارات' : 'Achievements & Badges'}</h2>
          <p class="text-light">${isArabic ? 'اجمع الشارات واحتفل بإنجازاتك' : 'Collect badges and celebrate your achievements'}</p>
        </div>
        
        <div class="progress-section mb-3">
          <div class="card">
            <h3 class="mb-2">${isArabic ? 'تقدم الإنجازات' : 'Achievement Progress'}</h3>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span>${unlockedCount}/${this.achievements.length} ${isArabic ? 'مكتملة' : 'completed'}</span>
              <span>${Math.round(progress)}%</span>
            </div>
            <div class="progress-container">
              <div class="progress-bar" style="width: ${progress}%"></div>
            </div>
          </div>
        </div>
        
        <div class="achievements-grid">
          <div class="badge-grid">
            ${this.achievements.map(achievement => `
              <div class="achievement-badge ${achievement.unlocked ? 'unlocked' : 'locked'}">
                <div class="badge-icon">${achievement.icon}</div>
                <div class="badge-name">${isArabic ? achievement.name : achievement.nameEn}</div>
              </div>
            `).join('')}
          </div>
        </div>
        
        <div class="achievement-details mt-3">
          <h3 class="mb-2">${isArabic ? 'كيفية الحصول على الشارات' : 'How to Earn Badges'}</h3>
          <div class="card">
            <ul style="list-style: none; padding: 0;">
              <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
                💬 ${isArabic ? 'أول محادثة: ابدأ محادثة مع أي شخصية تاريخية' : 'First Chat: Start a conversation with any historical character'}
              </li>
              <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
                🧠 ${isArabic ? 'خبير الأسئلة: احصل على 80% أو أكثر في اختبار' : 'Quiz Master: Score 80% or more in a quiz'}
              </li>
              <li style="padding: 8px 0; border-bottom: 1px solid #eee;">
                📚 ${isArabic ? 'مؤرخ صغير: تعلم عن 5 شخصيات مختلفة' : 'Little Historian: Learn about 5 different characters'}
              </li>
              <li style="padding: 8px 0;">
                🗺️ ${isArabic ? 'مستكشف: اكتشف جميع العصور التاريخية' : 'Explorer: Discover all historical eras'}
              </li>
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  renderSettingsScreen() {
    const mainContent = document.querySelector('.main-content');
    const isArabic = this.currentLanguage === 'ar';
    
    mainContent.innerHTML = `
      <div class="container">
        <div class="settings-header text-center mb-3">
          <div style="font-size: 60px; margin-bottom: 16px;">⚙️</div>
          <h2 class="mb-2">${isArabic ? 'الإعدادات' : 'Settings'}</h2>
        </div>
        
        <div class="profile-section settings-section">
          <h3 class="settings-title">${isArabic ? 'الملف الشخصي' : 'Profile'}</h3>
          <div class="card">
            <div style="display: flex; align-items: center; margin-bottom: 16px;">
              <div class="character-avatar" style="width: 60px; height: 60px; margin-right: 16px;">
                ${this.userProfile.avatar}
              </div>
              <div>
                <h4>${isArabic ? this.userProfile.name : this.userProfile.nameEn}</h4>
                <p class="text-light">${isArabic ? 'المستوى' : 'Level'} ${this.userProfile.level}</p>
              </div>
            </div>
            <button class="btn btn-secondary">
              <span class="btn-icon">✏️</span>
              ${isArabic ? 'تعديل الملف الشخصي' : 'Edit Profile'}
            </button>
          </div>
        </div>
        
        <div class="app-settings settings-section">
          <h3 class="settings-title">${isArabic ? 'إعدادات التطبيق' : 'App Settings'}</h3>
          
          <div class="setting-item">
            <span class="setting-label">${isArabic ? 'اللغة' : 'Language'}</span>
            <button class="btn btn-secondary" data-toggle-language>
              ${isArabic ? 'English' : 'العربية'}
            </button>
          </div>
          
          <div class="setting-item">
            <span class="setting-label">${isArabic ? 'الوضع الليلي' : 'Dark Mode'}</span>
            <div class="toggle-switch ${this.isDarkMode ? 'active' : ''}" data-toggle-dark-mode></div>
          </div>
          
          <div class="setting-item">
            <span class="setting-label">${isArabic ? 'الأصوات' : 'Sounds'}</span>
            <div class="toggle-switch active"></div>
          </div>
          
          <div class="setting-item">
            <span class="setting-label">${isArabic ? 'الإشعارات' : 'Notifications'}</span>
            <div class="toggle-switch active"></div>
          </div>
        </div>
        
        <div class="app-info settings-section">
          <h3 class="settings-title">${isArabic ? 'معلومات التطبيق' : 'App Information'}</h3>
          
          <div class="setting-item">
            <span class="setting-label">${isArabic ? 'الإصدار' : 'Version'}</span>
            <span>1.0.0</span>
          </div>
          
          <div class="setting-item">
            <span class="setting-label">${isArabic ? 'تقييم التطبيق' : 'Rate App'}</span>
            <span>⭐⭐⭐⭐⭐</span>
          </div>
          
          <div class="setting-item">
            <span class="setting-label">${isArabic ? 'تواصل معنا' : 'Contact Us'}</span>
            <span>📧</span>
          </div>
          
          <div class="setting-item">
            <span class="setting-label">${isArabic ? 'الخصوصية' : 'Privacy Policy'}</span>
            <span>📋</span>
          </div>
        </div>
        
        <div class="danger-zone settings-section">
          <h3 class="settings-title text-danger">${isArabic ? 'منطقة الخطر' : 'Danger Zone'}</h3>
          <button class="btn btn-danger" style="width: 100%;">
            <span class="btn-icon">🗑️</span>
            ${isArabic ? 'مسح جميع البيانات' : 'Clear All Data'}
          </button>
        </div>
      </div>
    `;
  }

  // Utility functions
  toggleLanguage() {
    this.currentLanguage = this.currentLanguage === 'ar' ? 'en' : 'ar';
    document.documentElement.setAttribute('dir', this.currentLanguage === 'ar' ? 'rtl' : 'ltr');
    this.saveUserPreferences();
    this.showScreen(this.currentScreen);
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode', this.isDarkMode);
    this.saveUserPreferences();
  }

  unlockAchievement(achievementId) {
    const achievement = this.achievements.find(a => a.id === achievementId);
    if (achievement && !achievement.unlocked) {
      achievement.unlocked = true;
      this.showAchievementNotification(achievement);
    }
  }

  showAchievementNotification(achievement) {
    const isArabic = this.currentLanguage === 'ar';
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <div class="notification-icon">${achievement.icon}</div>
        <div class="notification-text">
          <h4>${isArabic ? 'إنجاز جديد!' : 'New Achievement!'}</h4>
          <p>${isArabic ? achievement.name : achievement.nameEn}</p>
        </div>
      </div>
    `;
    
    // Add notification styles
    const styles = `
      <style>
        .achievement-notification {
          position: fixed;
          top: 100px;
          right: 16px;
          background: linear-gradient(135deg, var(--sunshine-gold), var(--leaf-green));
          color: white;
          padding: 16px;
          border-radius: var(--border-radius);
          box-shadow: 0 8px 32px rgba(0,0,0,0.2);
          z-index: 9999;
          animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 3s;
          max-width: 300px;
        }
        
        .notification-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .notification-icon {
          font-size: 32px;
        }
        
        .notification-text h4 {
          margin: 0 0 4px 0;
          font-size: 16px;
        }
        
        .notification-text p {
          margin: 0;
          font-size: 14px;
          opacity: 0.9;
        }
        
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      </style>
    `;
    
    if (!document.querySelector('#achievement-notification-styles')) {
      const styleElement = document.createElement('div');
      styleElement.id = 'achievement-notification-styles';
      styleElement.innerHTML = styles;
      document.head.appendChild(styleElement);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 4000);
  }

  speakText(text) {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = this.currentLanguage === 'ar' ? 'ar-EG' : 'en-US';
      speechSynthesis.speak(utterance);
    }
  }

  showRandomCharacter() {
    const randomCharacter = this.characters[Math.floor(Math.random() * this.characters.length)];
    this.showCharacterDetail(randomCharacter.id);
  }

  startRandomQuiz() {
    const randomCharacter = this.characters[Math.floor(Math.random() * this.characters.length)];
    this.startQuiz(randomCharacter.id);
  }

  startDailyChallenge() {
    // Implementation for daily challenge
    alert(this.currentLanguage === 'ar' ? 'قريباً!' : 'Coming Soon!');
  }

  showTournaments() {
    // Implementation for tournaments
    alert(this.currentLanguage === 'ar' ? 'قريباً!' : 'Coming Soon!');
  }

  showArtGames() {
    // Implementation for art games
    alert(this.currentLanguage === 'ar' ? 'قريباً!' : 'Coming Soon!');
  }

  filterCharactersByEra(era) {
    const charactersContainer = document.getElementById('characters-container');
    if (!charactersContainer) return;
    
    const filteredCharacters = era === 'all' ? this.characters : 
      this.characters.filter(character => {
        const characterEra = this.currentLanguage === 'ar' ? character.era : character.eraEn;
        return characterEra.toLowerCase().includes(era.toLowerCase());
      });
    
    const isArabic = this.currentLanguage === 'ar';
    charactersContainer.innerHTML = filteredCharacters.map(character => `
      <div class="character-card" data-character-id="${character.id}">
        <div class="character-avatar">${character.avatar}</div>
        <h4 class="character-name">${isArabic ? character.name : character.nameEn}</h4>
        <p class="character-era">${isArabic ? character.era : character.eraEn}</p>
        <p class="character-bio">${isArabic ? character.bio : character.bioEn}</p>
      </div>
    `).join('');
  }

  saveUserPreferences() {
    const preferences = {
      language: this.currentLanguage,
      darkMode: this.isDarkMode,
      userProfile: this.userProfile,
      achievements: this.achievements
    };
    localStorage.setItem('askEgyptPreferences', JSON.stringify(preferences));
  }

  loadUserPreferences() {
    const saved = localStorage.getItem('askEgyptPreferences');
    if (saved) {
      const preferences = JSON.parse(saved);
      this.currentLanguage = preferences.language || 'ar';
      this.isDarkMode = preferences.darkMode || false;
      this.userProfile = { ...this.userProfile, ...preferences.userProfile };
      this.achievements = preferences.achievements || this.achievements;
      
      document.documentElement.setAttribute('dir', this.currentLanguage === 'ar' ? 'rtl' : 'ltr');
      document.body.classList.toggle('dark-mode', this.isDarkMode);
    }
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new AskEgyptApp();
});
