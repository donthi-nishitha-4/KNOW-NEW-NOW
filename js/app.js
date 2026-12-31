/* ==========================================================================
   KNOW NEW NOW — Interactive Application Logic
   ========================================================================== */

(function () {
  const DATA = window.KNN_DATA || {};

  /* ---------- Newsletter Modal (All Pages) ---------- */
  function initNewsletterModal() {
    const modal = document.getElementById('newsletter-modal');
    const openBtns = document.querySelectorAll('[data-open-newsletter]');
    const closeBtn = document.getElementById('newsletter-close');
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const statusEl = document.getElementById('newsletter-status');

    if (!modal) return;

    const openModal = () => {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      if (emailInput) emailInput.focus();
    };

    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };

    openBtns.forEach((btn) => btn.addEventListener('click', openModal));
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!valid) {
          statusEl.textContent = 'Please enter a valid email address.';
          statusEl.style.color = '#ff6b6b';
          return;
        }
        const saved = JSON.parse(localStorage.getItem('knn_subscribers') || '[]');
        if (!saved.includes(email)) {
          saved.push(email);
          localStorage.setItem('knn_subscribers', JSON.stringify(saved));
        }
        statusEl.textContent = `Subscribed! Welcome to KNOW NEW NOW, ${email}.`;
        statusEl.style.color = '#2ecc71';
        emailInput.value = '';
      });
    }
  }

  /* ---------- Daily Dose Cards ---------- */
  function initDailyDose() {
    const track = document.getElementById('daily-dose-track');
    const shuffleBtn = document.getElementById('shuffle-dose-btn');
    if (!track || !DATA.dailyDose) return;

    let items = [...DATA.dailyDose];

    function renderDose() {
      const visible = items.slice(0, 3);
      track.innerHTML = visible
        .map((item, idx) => {
          const riddleControls = item.answer
            ? `<button type="button" class="btn btn-secondary btn-sm" data-reveal-idx="${idx}">Reveal Answer</button>
               <p class="dose-answer" id="dose-answer-${idx}">${item.answer}</p>`
            : '';
          return `
            <article class="dose-card">
              <div>
                <span class="dose-type">${item.icon} ${item.type}</span>
                <p class="dose-text">${item.text}</p>
              </div>
              ${riddleControls}
            </article>
          `;
        })
        .join('');

      track.querySelectorAll('[data-reveal-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = btn.getAttribute('data-reveal-idx');
          const ans = document.getElementById(`dose-answer-${idx}`);
          if (ans) {
            const shown = ans.classList.toggle('revealed');
            btn.textContent = shown ? 'Hide Answer' : 'Reveal Answer';
          }
        });
      });
    }

    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', () => {
        items.sort(() => Math.random() - 0.5);
        renderDose();
      });
    }

    renderDose();
  }

  /* ---------- In-Site Search ---------- */
  function initSearch() {
    const form = document.getElementById('search-form');
    const input = document.getElementById('search-input');
    const resultsEl = document.getElementById('search-results');
    if (!form || !input || !resultsEl) return;

    const searchable = [
      ...(DATA.articles || []).map((a) => ({
        title: a.title,
        kind: `Article · ${a.category}`,
        description: a.description,
        url: a.url,
        external: true
      })),
      ...(DATA.playlists || []).map((p) => ({
        title: p.title,
        kind: `Playlist · ${p.category}`,
        description: p.description,
        url: p.url,
        external: true
      })),
      ...(DATA.quizQuestions || []).map((q) => ({
        title: q.question,
        kind: `Quiz · ${q.category}`,
        description: q.explanation,
        url: '#daily-quiz',
        external: false
      }))
    ];

    function runSearch(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        resultsEl.innerHTML = '';
        return;
      }

      const matches = searchable.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        resultsEl.innerHTML = `
          <p class="search-empty">
            No matching items in KNOW NEW NOW for "<strong>${escapeHtml(query)}</strong>".
            <a href="https://www.google.com/search?q=${encodeURIComponent(query)}" target="_blank" rel="noopener">Search Google instead &rarr;</a>
          </p>
        `;
        return;
      }

      resultsEl.innerHTML = matches
        .map(
          (m) => `
          <div class="search-result-card">
            <span class="dose-type">${escapeHtml(m.kind)}</span>
            <strong>${escapeHtml(m.title)}</strong>
            <span style="color: var(--text-secondary); font-size: 0.88rem;">${escapeHtml(m.description)}</span>
            <a href="${m.url}" ${m.external ? 'target="_blank" rel="noopener"' : ''}>Open &rarr;</a>
          </div>
        `
        )
        .join('');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runSearch(input.value);
    });

    input.addEventListener('input', () => {
      if (!input.value.trim()) resultsEl.innerHTML = '';
    });
  }

  /* ---------- Interactive Daily Quiz ---------- */
  function initQuiz() {
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const feedbackEl = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('quiz-next-btn');
    const scoreBadge = document.getElementById('quiz-score-badge');
    const categoryBadge = document.getElementById('quiz-category-badge');

    if (!questionEl || !optionsEl || !DATA.quizQuestions?.length) return;

    let currentIdx = 0;
    let roundScore = 0;
    let bestScore = Number(localStorage.getItem('knn_quiz_best') || 0);
    let answered = false;
    let roundResults = [];

    function updateScoreBadge() {
      if (scoreBadge) scoreBadge.textContent = `Score: ${roundScore}/${DATA.quizQuestions.length}`;
    }

    function renderQuestion() {
      answered = false;
      const q = DATA.quizQuestions[currentIdx];
      questionEl.textContent = `${currentIdx + 1}/${DATA.quizQuestions.length}: ${q.question}`;
      if (categoryBadge) {
        categoryBadge.style.display = 'inline-flex';
        categoryBadge.textContent = q.category;
      }

      feedbackEl.classList.remove('visible');
      feedbackEl.textContent = '';
      if (nextBtn) {
        nextBtn.style.display = 'none';
        nextBtn.textContent =
          currentIdx === DATA.quizQuestions.length - 1 ? 'View Scoreboard →' : 'Next Question →';
      }

      optionsEl.className = 'quiz-options';
      optionsEl.innerHTML = q.options
        .map(
          (opt, idx) =>
            `<button type="button" class="quiz-option" data-opt-idx="${idx}">${escapeHtml(opt)}</button>`
        )
        .join('');

      optionsEl.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.optIdx)));
      });
    }

    function renderScoreboard() {
      const total = DATA.quizQuestions.length;
      const pct = Math.round((roundScore / total) * 100);
      if (roundScore > bestScore) {
        bestScore = roundScore;
        localStorage.setItem('knn_quiz_best', String(bestScore));
      }

      if (categoryBadge) categoryBadge.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
      feedbackEl.classList.remove('visible');
      feedbackEl.textContent = '';

      const message =
        pct === 100
          ? 'Perfect score! You nailed every question.'
          : pct >= 60
          ? 'Great job! Keep learning something new every day.'
          : 'Good effort! Review the answers below and try again.';

      questionEl.textContent = 'Quiz Complete — Scoreboard';
      optionsEl.className = 'quiz-scoreboard';
      optionsEl.innerHTML = `
        <div class="scoreboard-summary">
          <div class="scoreboard-score">${roundScore} / ${total} <span>(${pct}%)</span></div>
          <p class="scoreboard-msg">${message}</p>
          <p class="scoreboard-best">Best Score: ${bestScore} / ${total}</p>
        </div>
        <ul class="scoreboard-list">
          ${roundResults
            .map(
              (r, i) => `
            <li class="${r.correct ? 'sb-correct' : 'sb-incorrect'}">
              <span>${r.correct ? '✓' : '✗'} Q${i + 1}: ${escapeHtml(r.category)}</span>
              <span>${r.correct ? 'Correct' : `Ans: ${escapeHtml(r.correctAnswer)}`}</span>
            </li>
          `
            )
            .join('')}
        </ul>
        <div>
          <button type="button" id="quiz-retry-btn" class="btn btn-primary">Retry Quiz</button>
        </div>
      `;

      const retryBtn = document.getElementById('quiz-retry-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          currentIdx = 0;
          roundScore = 0;
          roundResults = [];
          updateScoreBadge();
          renderQuestion();
        });
      }
    }

    function handleAnswer(selectedIdx) {
      if (answered) return;
      answered = true;

      const q = DATA.quizQuestions[currentIdx];
      const buttons = optionsEl.querySelectorAll('.quiz-option');
      buttons.forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.correctIndex) b.classList.add('correct');
        else if (idx === selectedIdx) b.classList.add('incorrect');
      });

      const isCorrect = selectedIdx === q.correctIndex;
      if (isCorrect) {
        roundScore += 1;
        updateScoreBadge();
      }

      roundResults.push({
        category: q.category,
        correct: isCorrect,
        correctAnswer: q.options[q.correctIndex]
      });

      feedbackEl.innerHTML = `<strong>${isCorrect ? 'Correct!' : 'Not quite!'}</strong> ${escapeHtml(q.explanation)}`;
      feedbackEl.classList.add('visible');
      if (nextBtn) nextBtn.style.display = 'inline-flex';
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentIdx + 1 >= DATA.quizQuestions.length) {
          renderScoreboard();
        } else {
          currentIdx += 1;
          renderQuestion();
        }
      });
    }

    updateScoreBadge();
    renderQuestion();
  }

  /* ---------- Ask AI Topic Summarizer (Live Wikipedia API + Local Fallback) ---------- */
  function initAskAI() {
    const form = document.getElementById('ai-form');
    const input = document.getElementById('chat-input');
    const output = document.getElementById('chat-output');
    const chips = document.querySelectorAll('[data-ai-topic]');

    if (!form || !input || !output) return;

    async function summarizeTopic(rawTopic) {
      const topic = rawTopic.trim();
      if (!topic) return;

      output.innerHTML = `<p>Looking up <strong>${escapeHtml(topic)}</strong>...</p>`;

      const localMatch = DATA.localTopics?.[topic.toLowerCase()];
      try {
        const res = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`
        );
        if (res.ok) {
          const data = await res.json();
          if (data.extract) {
            const pageUrl = data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(topic)}`;
            output.innerHTML = `
              <h4>${escapeHtml(data.title || topic)}</h4>
              <p>${escapeHtml(data.extract)}</p>
              <a href="${pageUrl}" target="_blank" rel="noopener">Read full summary on Wikipedia &rarr;</a>
            `;
            return;
          }
        }
      } catch (_err) {
        // Network offline or blocked; fall back to built-in knowledge below
      }

      if (localMatch) {
        output.innerHTML = `
          <h4>${escapeHtml(localMatch.title)}</h4>
          <p>${escapeHtml(localMatch.extract)}</p>
          <span style="font-size: 0.85rem; color: var(--text-secondary);">Source: KNOW NEW NOW Quick Notes</span>
        `;
      } else {
        output.innerHTML = `
          <h4>No exact summary found</h4>
          <p>Couldn't fetch a live summary for "<strong>${escapeHtml(topic)}</strong>". Try a broader term like "Artificial intelligence", "Database", or "Photosynthesis".</p>
        `;
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      summarizeTopic(input.value);
    });

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const topic = chip.getAttribute('data-ai-topic');
        input.value = topic;
        summarizeTopic(topic);
      });
    });
  }

  /* ---------- Articles & Playlists Page Renderers ---------- */
  function initCollectionPage(containerId, filterBarId, items, ctaLabel) {
    const container = document.getElementById(containerId);
    const filterBar = document.getElementById(filterBarId);
    if (!container || !items) return;

    const categories = ['All', ...new Set(items.map((i) => i.category))];
    let activeCategory = 'All';

    function renderFilters() {
      if (!filterBar) return;
      filterBar.innerHTML = categories
        .map(
          (cat) =>
            `<button type="button" class="filter-btn ${cat === activeCategory ? 'active' : ''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
        )
        .join('');

      filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.cat;
          renderFilters();
          renderCards();
        });
      });
    }

    function renderCards() {
      const filtered =
        activeCategory === 'All' ? items : items.filter((i) => i.category === activeCategory);

      container.innerHTML = filtered
        .map(
          (item) => `
          <article class="content-card">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
            <div class="content-card-body">
              <span class="dose-type">${escapeHtml(item.category)}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.description)}</p>
              <a class="btn btn-primary btn-sm" href="${item.url}" target="_blank" rel="noopener">${ctaLabel} &rarr;</a>
            </div>
          </article>
        `
        )
        .join('');
    }

    renderFilters();
    renderCards();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- Initialize ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNewsletterModal();
    initDailyDose();
    initSearch();
    initQuiz();
    initAskAI();
    initCollectionPage('articles-grid', 'articles-filters', DATA.articles, 'Read Article');
    initCollectionPage('playlists-grid', 'playlists-filters', DATA.playlists, 'Watch Playlist');
  });
})();

