/* Raven Advance chat widget (assets/raven-chat.js)
   Self-contained, no dependencies. Everything runs client-side:
   nothing is stored on or sent to any server by this widget.
   The visitor can hand their details over with the mailto button
   at the end, which opens their own email app pre-addressed to
   Raven Advance. */
(function () {
  'use strict';

  var PHONE_DISPLAY = '(202) 517-8731';
  var PHONE_TEL = 'tel:+12025178731';
  var APP_URL = 'https://app.omniphone.app/funding';
  var CHAT_INBOX = 'maxim@ravenadv.org';
  var SESSION_KEY = 'rcChatOpened';

  var BIRD =
    '<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false">' +
      '<g class="rc-wing-far"><path class="rc-bird-wing" d="M62 40 C80 16 98 8 116 10 C102 23 90 38 76 51 Z"/></g>' +
      '<path class="rc-bird-body" d="M36 51 L6 60 L10 69 L38 62 Z"/>' +
      '<path class="rc-bird-body" d="M90 48 C90 37 76 31 60 33 C42 35 29 43 29 52 C29 61 42 67 60 67 C76 67 90 60 90 48 Z"/>' +
      '<g class="rc-wing-near"><path class="rc-bird-wing" d="M64 44 C76 18 92 6 112 4 C96 19 84 36 74 55 Z"/></g>' +
      '<circle class="rc-bird-head" cx="88" cy="41" r="11.5"/>' +
      '<path class="rc-bird-beak" d="M97 38 L115 45 L97 50 Z"/>' +
      '<circle class="rc-bird-eye" cx="91" cy="39" r="2.2"/>' +
    '</svg>';

  var MIC_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor" stroke="none"/>' +
      '<path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 19v3"/>' +
    '</svg>';

  var SEND_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4l17.8-7.5c.8-.35.8-1.45 0-1.8L3.4 3.6c-.66-.29-1.39.2-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .72.73 1.2 1.39.91z"/></svg>';

  var SPEAKER_ON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/>' +
      '<path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9.4 9.4 0 0 1 0 13"/>' +
    '</svg>';

  var SPEAKER_OFF_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/>' +
      '<line x1="16" y1="9" x2="22" y2="15"/><line x1="22" y1="9" x2="16" y2="15"/>' +
    '</svg>';

  /* ---------------- State ---------------- */
  var data = {};
  var stepIndex = 0; /* index into STEPS of the question currently being asked */
  var started = false;
  var speakOn = false;
  var contactAttempts = 0;

  var STEPS = [
    { key: 'amount', prompt: null,
      chips: ['Under $50k', '$50k-$150k', '$150k-$500k', '$500k+', 'Not sure yet'] },
    { key: 'biz', prompt: 'Love it. What type of business do you run?',
      chips: ['Restaurant or food', 'Retail or e-commerce', 'Construction or trades', 'Trucking or logistics', 'Health or wellness', 'Professional services', 'Other'] },
    { key: 'time', prompt: 'How long has your business been operating?',
      chips: ['Under 6 months', '6 to 12 months', '1 to 3 years', 'Over 3 years'] },
    { key: 'rev', prompt: 'Roughly how much does the business bring in each month? A ballpark is fine.',
      chips: ['Under $10k', '$10k to $50k', '$50k to $100k', '$100k+', 'Prefer not to say'] },
    { key: 'name', prompt: 'Almost done. What is your name?', chips: null },
    { key: 'contact', prompt: 'Thanks, {name}. What is the best phone number or email for an advisor to reach you?', chips: null }
  ];

  /* ---------------- DOM ---------------- */
  var launcher, panel, msgs, chips, input, micBtn, speakerBtn;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function build() {
    launcher = el('button', 'rc-launcher rc-hidden');
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Chat with Raven, our virtual assistant');
    launcher.innerHTML = BIRD + '<span class="rc-dot" aria-hidden="true"></span>';
    launcher.addEventListener('click', function () { openPanel(); });
    document.body.appendChild(launcher);

    panel = el('section', 'rc-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Chat with Raven from Raven Advance');

    var head = el('div', 'rc-head');
    var avatar = el('div', 'rc-avatar', BIRD);
    var headText = el('div', 'rc-head-text',
      '<div class="rc-head-name">Raven</div>' +
      '<div class="rc-head-sub">Raven Advance &middot; here to help</div>');

    speakerBtn = el('button', 'rc-head-btn');
    speakerBtn.type = 'button';
    speakerBtn.setAttribute('aria-label', 'Toggle spoken replies');
    speakerBtn.setAttribute('aria-pressed', 'false');
    speakerBtn.innerHTML = SPEAKER_OFF_SVG;
    speakerBtn.addEventListener('click', toggleSpeaker);

    var restartBtn = el('button', 'rc-head-btn', '&#8635;');
    restartBtn.type = 'button';
    restartBtn.title = 'Restart chat';
    restartBtn.setAttribute('aria-label', 'Restart chat');
    restartBtn.addEventListener('click', restart);

    var closeBtn = el('button', 'rc-head-btn', '&times;');
    closeBtn.type = 'button';
    closeBtn.title = 'Close chat';
    closeBtn.setAttribute('aria-label', 'Close chat');
    closeBtn.addEventListener('click', closePanel);

    head.appendChild(avatar);
    head.appendChild(headText);
    head.appendChild(speakerBtn);
    head.appendChild(restartBtn);
    head.appendChild(closeBtn);
    panel.appendChild(head);

    msgs = el('div', 'rc-msgs');
    msgs.setAttribute('aria-live', 'polite');
    panel.appendChild(msgs);

    chips = el('div', 'rc-chips');
    panel.appendChild(chips);

    var row = el('div', 'rc-inputrow');
    input = el('input', 'rc-input');
    input.type = 'text';
    input.placeholder = 'Type your message...';
    input.setAttribute('aria-label', 'Type your message');
    input.setAttribute('autocomplete', 'off');
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); submitInput(); }
    });
    row.appendChild(input);

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      micBtn = el('button', 'rc-mic', MIC_SVG);
      micBtn.type = 'button';
      micBtn.title = 'Tap and talk';
      micBtn.setAttribute('aria-label', 'Use your microphone to talk');
      micBtn.addEventListener('click', function () { startListening(SR); });
      row.appendChild(micBtn);
    }

    var sendBtn = el('button', 'rc-send', SEND_SVG);
    sendBtn.type = 'button';
    sendBtn.title = 'Send';
    sendBtn.setAttribute('aria-label', 'Send message');
    sendBtn.addEventListener('click', submitInput);
    row.appendChild(sendBtn);
    panel.appendChild(row);

    panel.appendChild(el('div', 'rc-foot', 'Raven is our virtual assistant.'));
    document.body.appendChild(panel);
  }

  /* ---------------- Panel open/close ---------------- */
  function openPanel() {
    panel.classList.add('rc-open');
    launcher.classList.add('rc-hidden');
    if (!started) { started = true; greet(); }
    setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); } }, 320);
  }

  function closePanel() {
    panel.classList.remove('rc-open');
    launcher.classList.remove('rc-hidden');
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }

  function restart() {
    data = {};
    stepIndex = 0;
    contactAttempts = 0;
    msgs.innerHTML = '';
    clearChips();
    started = true;
    greet();
  }

  /* ---------------- Messaging ---------------- */
  function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }

  function addUser(text) {
    var row = el('div', 'rc-row rc-user');
    row.appendChild(el('div', 'rc-bubble', escapeHtml(text)));
    msgs.appendChild(row);
    scrollDown();
  }

  function showTyping() {
    var row = el('div', 'rc-row rc-bot rc-typing-row');
    var mini = el('div', 'rc-mini', BIRD);
    var bubble = el('div', 'rc-bubble rc-typing', '<span></span><span></span><span></span>');
    row.appendChild(mini);
    row.appendChild(bubble);
    msgs.appendChild(row);
    scrollDown();
    return row;
  }

  function botSay(text, done) {
    var typing = showTyping();
    var delay = 600 + Math.random() * 300;
    setTimeout(function () {
      typing.remove();
      var row = el('div', 'rc-row rc-bot');
      row.appendChild(el('div', 'rc-mini', BIRD));
      row.appendChild(el('div', 'rc-bubble', escapeHtml(text)));
      msgs.appendChild(row);
      scrollDown();
      if (speakOn) speak(text);
      if (done) done();
    }, delay);
  }

  function speak(text) {
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 1.02;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function toggleSpeaker() {
    speakOn = !speakOn;
    speakerBtn.setAttribute('aria-pressed', speakOn ? 'true' : 'false');
    speakerBtn.innerHTML = speakOn ? SPEAKER_ON_SVG : SPEAKER_OFF_SVG;
    if (!speakOn && window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (speakOn) speak('Voice is on. How can I help you?');
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------- Chips ---------------- */
  function clearChips() { chips.innerHTML = ''; }

  function showChips(list) {
    clearChips();
    if (!list) return;
    list.forEach(function (label) {
      var b = el('button', 'rc-chip', escapeHtml(label));
      b.type = 'button';
      b.addEventListener('click', function () { handleUserText(label); });
      chips.appendChild(b);
    });
  }

  /* ---------------- Conversation flow ---------------- */
  function greet() {
    botSay("Hi there, I'm Raven. How can I help you today, and how much working capital are you looking for?", function () {
      showChips(STEPS[0].chips);
    });
  }

  function currentStep() { return STEPS[stepIndex]; }

  function askStep() {
    var step = currentStep();
    var prompt = step.prompt;
    if (prompt) {
      if (data.name) prompt = prompt.replace('{name}', firstName(data.name));
      botSay(prompt, function () { showChips(step.chips); });
    } else {
      showChips(step.chips);
    }
  }

  function firstName(full) {
    return String(full).trim().split(/\s+/)[0] || 'there';
  }

  function submitInput() {
    var v = input.value.trim();
    if (!v) return;
    input.value = '';
    handleUserText(v);
  }

  function handleUserText(text) {
    clearChips();
    addUser(text);
    var intent = detectIntent(text);
    if (intent) {
      botSay(intent, function () { askStep(); });
      return;
    }
    var step = currentStep();
    if (step.key === 'contact' && !looksLikeContact(text)) {
      contactAttempts++;
      if (contactAttempts < 2) {
        botSay('That looks a little short. Could you share a full phone number or email address so an advisor can reach you?', function () {});
        return;
      }
    }
    data[step.key] = text;
    stepIndex++;
    if (stepIndex >= STEPS.length) { finish(); return; }
    askStep();
  }

  function looksLikeContact(text) {
    var t = String(text).trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return true;
    return (t.replace(/\D/g, '').length >= 7);
  }

  function detectIntent(text) {
    var t = ' ' + String(text).toLowerCase() + ' ';
    if (/\b(loan|loans)\b/.test(t) && /\b(is this|is it|a loan|loan\?|loans\?)\b/.test(t)) {
      return 'Good question. Some options are structured as loans, and others, like a merchant cash advance, are a purchase of a portion of your future receivables. An advisor explains exactly how each option works before you decide anything. All funding is subject to approval.';
    }
    if (/\b(what do you offer|what do you do|your services|what services|what products|funding options)\b/.test(t)) {
      return 'We help business owners review working capital and merchant cash advance options, plus equipment financing and other programs that may fit how your business runs. We explain the full cost of any option in plain language before you decide. All funding is subject to approval.';
    }
    if (/\b(hours|what time|when are you open|are you open)\b/.test(t)) {
      return 'The fastest way to reach a person is by phone at ' + PHONE_DISPLAY + '. Tap "Talk to a live rep" any time and we will get you connected.';
    }
    if (/\b(phone|call you|your number|reach you)\b/.test(t)) {
      return 'You can call us at ' + PHONE_DISPLAY + '. An advisor can walk you through your options and answer anything I cannot.';
    }
    if (/\b(human|real person|live rep|representative|actual person|speak to someone|talk to someone)\b/.test(t)) {
      return 'Of course. You can talk to a live rep right now at ' + PHONE_DISPLAY + '. If you would rather keep going here, I can take your details and an advisor will reach out shortly.';
    }
    return null;
  }

  /* ---------------- Finish + mailto handoff ---------------- */
  function mailtoHref() {
    var name = (data.name || '').trim();
    var subject = 'Website chat — ' + (name || 'New inquiry');
    var lines = [
      'Name: ' + (name || ''),
      'Working capital sought: ' + (data.amount || ''),
      'Type of business: ' + (data.biz || ''),
      'Time in business: ' + (data.time || ''),
      'Monthly revenue: ' + (data.rev || ''),
      'Phone or email: ' + (data.contact || ''),
      '',
      'Sent from the Raven Advance website chat.'
    ];
    return 'mailto:' + CHAT_INBOX +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\n'));
  }

  function finish() {
    var name = data.name ? firstName(data.name) : 'there';
    botSay('Thanks, ' + name + '. I have everything I need, and an advisor will reach out shortly to go over your options. There is no obligation, and all funding is subject to approval.', function () {
      var card = el('div', 'rc-summary');
      card.innerHTML =
        '<b>Your details</b><br>' +
        'Name: ' + escapeHtml(data.name || '') + '<br>' +
        'Working capital: ' + escapeHtml(data.amount || '') + '<br>' +
        'Business: ' + escapeHtml(data.biz || '') + '<br>' +
        'Time in business: ' + escapeHtml(data.time || '') + '<br>' +
        'Monthly revenue: ' + escapeHtml(data.rev || '') + '<br>' +
        'Contact: ' + escapeHtml(data.contact || '');
      var row = el('div', 'rc-row rc-bot');
      row.appendChild(el('div', 'rc-mini', BIRD));
      row.appendChild(card);
      msgs.appendChild(row);

      var noteRow = el('div', 'rc-row rc-bot');
      noteRow.appendChild(el('div', 'rc-mini', BIRD));
      noteRow.appendChild(el('div', 'rc-note', 'Tap send and your email app opens with everything filled in.'));
      msgs.appendChild(noteRow);

      var actions = el('div', 'rc-actions');
      var send = el('a', 'rc-cta rc-cta-primary', 'Send my info to Raven Advance');
      send.href = mailtoHref();
      var apply = el('a', 'rc-cta rc-cta-secondary', 'Start the full application');
      apply.href = APP_URL;
      apply.target = '_blank';
      apply.rel = 'noopener';
      var call = el('a', 'rc-cta rc-cta-outline', 'Talk to a live rep');
      call.href = PHONE_TEL;
      actions.appendChild(send);
      actions.appendChild(apply);
      actions.appendChild(call);
      var aRow = el('div', 'rc-row rc-bot');
      aRow.appendChild(el('div', 'rc-mini', BIRD));
      aRow.appendChild(actions);
      msgs.appendChild(aRow);
      scrollDown();
    });
  }

  /* ---------------- Microphone (Web Speech API) ---------------- */
  var recognition = null;
  function startListening(SR) {
    if (recognition) { try { recognition.stop(); } catch (e) {} return; }
    try {
      recognition = new SR();
    } catch (e) { recognition = null; return; }
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    micBtn.classList.add('rc-listening');
    recognition.onresult = function (ev) {
      var transcript = '';
      for (var i = 0; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) transcript += ev.results[i][0].transcript;
      }
      transcript = transcript.trim();
      if (transcript) { input.value = transcript; submitInput(); }
    };
    recognition.onend = function () {
      recognition = null;
      if (micBtn) micBtn.classList.remove('rc-listening');
    };
    recognition.onerror = recognition.onend;
    try { recognition.start(); } catch (e) { recognition = null; micBtn.classList.remove('rc-listening'); }
  }

  /* ---------------- Entrance ---------------- */
  function flyIn(done) {
    var flyer = el('div', 'rc-flyer', BIRD);
    document.body.appendChild(flyer);
    var finished = false;
    function end() {
      if (finished) return;
      finished = true;
      flyer.remove();
      launcher.classList.add('rc-land');
      setTimeout(function () { launcher.classList.remove('rc-land'); }, 500);
      done();
    }
    flyer.addEventListener('animationend', end);
    setTimeout(end, 1900); /* fallback if animationend does not fire */
  }

  function init() {
    build();
    var reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    setTimeout(function () {
      launcher.classList.remove('rc-hidden');
      var already = false;
      try { already = !!sessionStorage.getItem(SESSION_KEY); } catch (e) {}
      if (already) return;
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) {}
      if (reduced) { openPanel(); }
      else { flyIn(openPanel); }
    }, 1200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
