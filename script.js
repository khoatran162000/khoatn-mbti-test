/**
 * MBTI · Bản Đồ Tính Cách
 * Application Logic
 *
 * Thuật toán tính điểm:
 * - Mỗi câu hỏi thuộc 1 trong 4 lưỡng phân (dimension): EI, SN, TF, JP
 * - Mỗi câu được gán cho 1 cực (pole), ví dụ pole "E" trong dimension "EI"
 * - Người dùng trả lời theo thang Likert 5 mức (1-5)
 * - Điểm cộng cho cực = (giá trị đã trả lời) - 3
 *   + Nếu trả lời 5 (hoàn toàn đồng ý): +2 cho cực
 *   + Nếu trả lời 4 (đồng ý): +1 cho cực
 *   + Nếu trả lời 3 (trung lập): 0
 *   + Nếu trả lời 2 (không đồng ý): -1 (tức là +1 cho cực đối diện)
 *   + Nếu trả lời 1 (hoàn toàn không đồng ý): -2 (tức là +2 cho cực đối diện)
 *
 * Kết quả cuối: với mỗi dimension, so sánh tổng điểm của 2 cực để chọn cực thắng.
 * Phần trăm thể hiện = |điểm cực thắng| / (số câu × 2) × 100 + 50%
 */

(function() {
  'use strict';

  // ===== STATE =====
  const state = {
    currentQuestion: 0,
    answers: {},      // { questionId: value (1-5) }
    result: null
  };

  // ===== DOM ELEMENTS =====
  const elements = {
    // Pages
    landing: document.getElementById('landing'),
    test: document.getElementById('test'),
    result: document.getElementById('result'),

    // Header
    header: document.getElementById('site-header'),
    brandLink: document.getElementById('brand-link'),

    // Landing
    startBtn: document.getElementById('start-test-btn'),

    // Test
    progressCurrent: document.getElementById('progress-current'),
    progressTotal: document.getElementById('progress-total'),
    progressBarFill: document.getElementById('progress-bar-fill'),
    exitBtn: document.getElementById('exit-test-btn'),
    questionCard: document.getElementById('question-card'),
    qNumber: document.getElementById('q-number'),
    questionText: document.getElementById('question-text'),
    likertScale: document.getElementById('likert-scale'),
    likertOptions: document.querySelectorAll('.likert-option'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),

    // Result
    resultCode: document.getElementById('result-code'),
    resultGroup: document.getElementById('result-group'),
    resultRarity: document.getElementById('result-rarity'),
    resultName: document.getElementById('result-name'),
    resultTagline: document.getElementById('result-tagline'),
    scoresGrid: document.getElementById('scores-grid'),
    resultDescription: document.getElementById('result-description'),
    cfValue: document.getElementById('cf-value'),
    strengthsList: document.getElementById('strengths-list'),
    weaknessesList: document.getElementById('weaknesses-list'),
    careersGrid: document.getElementById('careers-grid'),
    balanceList: document.getElementById('balance-list'),
    retakeBtn: document.getElementById('retake-btn'),
    shareBtn: document.getElementById('share-btn')
  };

  // ===== PAGE NAVIGATION =====
  function showPage(pageName) {
    elements.landing.classList.remove('active');
    elements.test.classList.remove('active');
    elements.result.classList.remove('active');

    if (pageName === 'landing') {
      elements.landing.classList.add('active');
    } else if (pageName === 'test') {
      elements.test.classList.add('active');
    } else if (pageName === 'result') {
      elements.result.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ===== TEST LOGIC =====
  function startTest() {
    state.currentQuestion = 0;
    state.answers = {};
    showPage('test');
    elements.progressTotal.textContent = QUESTIONS.length;
    renderQuestion();
  }

  function renderQuestion() {
    const q = QUESTIONS[state.currentQuestion];
    if (!q) return;

    // Fade out → update → fade in
    elements.questionCard.classList.add('transitioning');

    setTimeout(() => {
      elements.qNumber.textContent = state.currentQuestion + 1;
      elements.questionText.textContent = q.text;
      elements.progressCurrent.textContent = state.currentQuestion + 1;

      const progress = ((state.currentQuestion + 1) / QUESTIONS.length) * 100;
      elements.progressBarFill.style.width = progress + '%';

      // Update likert selection state
      const currentAnswer = state.answers[q.id];
      elements.likertOptions.forEach(opt => {
        opt.classList.toggle('selected', currentAnswer && parseInt(opt.dataset.value) === currentAnswer);
      });

      // Update nav buttons
      elements.prevBtn.disabled = state.currentQuestion === 0;
      elements.nextBtn.disabled = !currentAnswer;

      // Update next button label for last question
      if (state.currentQuestion === QUESTIONS.length - 1) {
        elements.nextBtn.querySelector('span').textContent = 'Xem kết quả';
      } else {
        elements.nextBtn.querySelector('span').textContent = 'Câu tiếp';
      }

      elements.questionCard.classList.remove('transitioning');
    }, 200);
  }

  function selectAnswer(value) {
    const q = QUESTIONS[state.currentQuestion];
    state.answers[q.id] = value;

    elements.likertOptions.forEach(opt => {
      opt.classList.toggle('selected', parseInt(opt.dataset.value) === value);
    });

    elements.nextBtn.disabled = false;

    // Auto-advance after a short delay (UX delight)
    setTimeout(() => {
      if (state.answers[q.id] === value) { // Still selected (user didn't change)
        goToNextQuestion();
      }
    }, 450);
  }

  function goToNextQuestion() {
    if (state.currentQuestion < QUESTIONS.length - 1) {
      state.currentQuestion++;
      renderQuestion();
    } else {
      // Finished - calculate result
      calculateAndShowResult();
    }
  }

  function goToPrevQuestion() {
    if (state.currentQuestion > 0) {
      state.currentQuestion--;
      renderQuestion();
    }
  }

  // ===== SCORING ALGORITHM =====
  function calculateResult() {
    // Initialize scores for each pole
    const scores = {
      E: 0, I: 0,
      S: 0, N: 0,
      T: 0, F: 0,
      J: 0, P: 0
    };

    // Count of questions per dimension (for max possible score)
    const counts = { EI: 0, SN: 0, TF: 0, JP: 0 };

    QUESTIONS.forEach(q => {
      const answer = state.answers[q.id];
      if (!answer) return; // Skip unanswered

      counts[q.dim]++;

      // Likert: 1=strongly disagree, 5=strongly agree
      // Agreement adds to the question's pole; disagreement adds to opposite pole
      const oppositePole = getOppositePole(q.pole);

      // Map: 1→-2, 2→-1, 3→0, 4→+1, 5→+2 for the question's pole
      const polePoints = answer - 3;

      if (polePoints > 0) {
        scores[q.pole] += polePoints;
      } else if (polePoints < 0) {
        scores[oppositePole] += -polePoints;
      }
      // polePoints === 0 (neutral): no change
    });

    // Determine type and percentages
    const type =
      (scores.E >= scores.I ? 'E' : 'I') +
      (scores.S >= scores.N ? 'S' : 'N') +
      (scores.T >= scores.F ? 'T' : 'F') +
      (scores.J >= scores.P ? 'J' : 'P');

    const percentages = {
      EI: calculatePercent(scores.E, scores.I),
      SN: calculatePercent(scores.S, scores.N),
      TF: calculatePercent(scores.T, scores.F),
      JP: calculatePercent(scores.J, scores.P)
    };

    return { type, scores, percentages };
  }

  function getOppositePole(pole) {
    const opposites = { E: 'I', I: 'E', S: 'N', N: 'S', T: 'F', F: 'T', J: 'P', P: 'J' };
    return opposites[pole];
  }

  function calculatePercent(score1, score2) {
    const total = score1 + score2;
    if (total === 0) return { left: 50, right: 50 };
    return {
      left: Math.round((score1 / total) * 100),
      right: Math.round((score2 / total) * 100)
    };
  }

  // ===== RESULT RENDERING =====
  function calculateAndShowResult() {
    const result = calculateResult();
    state.result = result;
    renderResult(result);
    showPage('result');
  }

  function renderResult(result) {
    const typeInfo = TYPES[result.type];
    if (!typeInfo) {
      console.error('Unknown type:', result.type);
      return;
    }

    // Result code - one letter at a time for animation
    elements.resultCode.innerHTML = '';
    result.type.split('').forEach(letter => {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = letter;
      elements.resultCode.appendChild(span);
    });

    // Group & rarity
    elements.resultGroup.textContent = typeInfo.group;
    elements.resultRarity.textContent = typeInfo.rarity;
    elements.resultName.textContent = `${typeInfo.nameVi} · ${typeInfo.nameEn}`;
    elements.resultTagline.textContent = typeInfo.tagline;

    // Scores grid
    renderScores(result, typeInfo);

    // Description
    elements.resultDescription.textContent = typeInfo.description;
    elements.cfValue.textContent = typeInfo.cognitive;

    // Strengths & Weaknesses
    elements.strengthsList.innerHTML = '';
    typeInfo.strengths.forEach(s => {
      const li = document.createElement('li');
      li.textContent = s;
      elements.strengthsList.appendChild(li);
    });

    elements.weaknessesList.innerHTML = '';
    typeInfo.weaknesses.forEach(w => {
      const li = document.createElement('li');
      li.textContent = w;
      elements.weaknessesList.appendChild(li);
    });

    // Careers
    elements.careersGrid.innerHTML = '';
    typeInfo.careers.forEach(career => {
      const div = document.createElement('div');
      div.className = 'career-card';
      div.textContent = career;
      elements.careersGrid.appendChild(div);
    });

    // Life balance
    elements.balanceList.innerHTML = '';
    typeInfo.lifeBalance.forEach(advice => {
      const div = document.createElement('div');
      div.className = 'balance-item';
      // Convert **text** to <strong>text</strong>
      div.innerHTML = advice.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      elements.balanceList.appendChild(div);
    });
  }

  function renderScores(result, typeInfo) {
    const dimensions = [
      {
        key: 'EI',
        leftLetter: 'E',
        rightLetter: 'I',
        leftName: 'Hướng ngoại',
        rightName: 'Hướng nội',
        winner: result.type[0]
      },
      {
        key: 'SN',
        leftLetter: 'S',
        rightLetter: 'N',
        leftName: 'Giác quan',
        rightName: 'Trực giác',
        winner: result.type[1]
      },
      {
        key: 'TF',
        leftLetter: 'T',
        rightLetter: 'F',
        leftName: 'Lý trí',
        rightName: 'Cảm xúc',
        winner: result.type[2]
      },
      {
        key: 'JP',
        leftLetter: 'J',
        rightLetter: 'P',
        leftName: 'Nguyên tắc',
        rightName: 'Linh hoạt',
        winner: result.type[3]
      }
    ];

    elements.scoresGrid.innerHTML = '';

    dimensions.forEach((dim, idx) => {
      const percents = result.percentages[dim.key];
      const isLeftWinner = dim.winner === dim.leftLetter;
      const winnerPercent = isLeftWinner ? percents.left : percents.right;
      const winnerName = isLeftWinner ? dim.leftName : dim.rightName;

      const card = document.createElement('div');
      card.className = 'score-card';
      card.innerHTML = `
        <div class="score-header">
          <div class="score-letters">
            <span class="score-letter ${isLeftWinner ? 'dominant' : ''}">${dim.leftLetter}</span>
            <span style="font-size:1rem;color:var(--ink-mute);">·</span>
            <span class="score-letter ${!isLeftWinner ? 'dominant' : ''}">${dim.rightLetter}</span>
          </div>
          <div class="score-percent">${winnerPercent}%</div>
        </div>
        <div class="score-name">${winnerName} (${dim.winner})</div>
        <div class="score-bar">
          <div class="score-bar-fill" data-width="${winnerPercent}"></div>
        </div>
      `;
      elements.scoresGrid.appendChild(card);

      // Animate bar fill
      setTimeout(() => {
        const fill = card.querySelector('.score-bar-fill');
        fill.style.width = winnerPercent + '%';
      }, 300 + idx * 150);
    });
  }

  // ===== SHARE =====
  async function shareResult() {
    if (!state.result) return;
    const typeInfo = TYPES[state.result.type];
    const text = `Tôi là ${state.result.type} - ${typeInfo.nameVi}. Hãy thử bài test MBTI này: ${window.location.href}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `MBTI · Tôi là ${state.result.type}`,
          text: text,
          url: window.location.href
        });
      } catch (err) {
        // User cancelled or share failed
        copyToClipboard(text);
      }
    } else {
      copyToClipboard(text);
    }
  }

  function copyToClipboard(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        const original = elements.shareBtn.querySelector('span').textContent;
        elements.shareBtn.querySelector('span').textContent = 'Đã sao chép link!';
        setTimeout(() => {
          elements.shareBtn.querySelector('span').textContent = original;
        }, 2000);
      });
    }
  }

  // ===== EVENT LISTENERS =====
  function bindEvents() {
    // Start test
    elements.startBtn.addEventListener('click', startTest);

    // Brand link → home
    elements.brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      showPage('landing');
    });

    // Exit test
    elements.exitBtn.addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn thoát? Tất cả câu trả lời sẽ bị mất.')) {
        showPage('landing');
        state.currentQuestion = 0;
        state.answers = {};
      }
    });

    // Likert selection
    elements.likertOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        const value = parseInt(opt.dataset.value);
        selectAnswer(value);
      });
    });

    // Test navigation
    elements.nextBtn.addEventListener('click', goToNextQuestion);
    elements.prevBtn.addEventListener('click', goToPrevQuestion);

    // Keyboard support for likert (1-5 keys)
    document.addEventListener('keydown', (e) => {
      if (!elements.test.classList.contains('active')) return;

      if (e.key >= '1' && e.key <= '5') {
        selectAnswer(parseInt(e.key));
      } else if (e.key === 'ArrowRight' && !elements.nextBtn.disabled) {
        goToNextQuestion();
      } else if (e.key === 'ArrowLeft' && !elements.prevBtn.disabled) {
        goToPrevQuestion();
      }
    });

    // Retake
    elements.retakeBtn.addEventListener('click', () => {
      startTest();
    });

    // Share
    elements.shareBtn.addEventListener('click', shareResult);

    // Header scroll effect
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 20) {
        elements.header.classList.add('scrolled');
      } else {
        elements.header.classList.remove('scrolled');
      }
      lastScrollY = y;
    }, { passive: true });

    // Smooth scroll for nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            // Make sure we're on landing
            if (!elements.landing.classList.contains('active')) {
              showPage('landing');
              setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100);
            } else {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      });
    });
  }

  // ===== INIT =====
  function init() {
    bindEvents();
    showPage('landing');
  }

  // Wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
