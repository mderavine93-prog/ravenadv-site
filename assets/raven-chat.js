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
    '<svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">' +
      '<g class="rc-p-tail">' +
        '<polygon class="rc-fc rc-f3" points="57,82 36,63 9,58"/>' +
        '<polygon class="rc-fc rc-f2" points="57,82 9,58 30,77"/>' +
        '<polygon class="rc-fc rc-f2" points="57,86 31,74 4,77"/>' +
        '<polygon class="rc-fc rc-f4" points="57,86 4,77 29,88"/>' +
        '<polygon class="rc-fc rc-f3" points="57,90 30,84 3,93"/>' +
        '<polygon class="rc-fc rc-f2" points="57,90 3,93 30,98"/>' +
        '<polygon class="rc-fc rc-f2" points="57,93 30,95 9,109"/>' +
        '<polygon class="rc-fc rc-f3" points="57,93 9,109 36,107"/>' +
        '<polygon class="rc-fc rc-f4" points="57,96 36,102 22,119"/>' +
        '<polygon class="rc-fc rc-f2" points="57,96 22,119 44,114"/>' +
        '<polygon class="rc-fc rc-f1" points="57,80 46,89 57,98"/>' +
      '</g>' +
      '<g class="rc-p-core">' +
        '<g class="rc-p-wingfar rc-wing-far">' +
          '<polygon class="rc-fc rc-f1" points="78,44 42,12 56,15"/>' +
          '<polygon class="rc-fc rc-f0" points="78,44 56,15 72,24"/>' +
          '<polygon class="rc-fc rc-f2" points="78,44 72,24 88,38"/>' +
          '<polygon class="rc-fc rc-f1" points="78,44 88,38 100,52"/>' +
          '<polygon class="rc-fc rc-f0" points="78,44 100,52 106,64"/>' +
          '<polygon class="rc-fc rc-f1" points="78,44 106,64 95,75"/>' +
          '<polygon class="rc-fc rc-f2" points="78,44 95,75 83,64"/>' +
          '<polygon class="rc-fc rc-f0" points="78,44 83,64 71,50"/>' +
          '<polygon class="rc-fc rc-f1" points="78,44 71,50 58,32"/>' +
          '<polygon class="rc-fc rc-f0" points="78,44 58,32 42,12"/>' +
        '</g>' +
        '<g class="rc-p-body">' +
          '<polygon class="rc-fc rc-f4" points="52,84 64,68 88,74"/>' +
          '<polygon class="rc-fc rc-f5" points="64,68 86,58 88,74"/>' +
          '<polygon class="rc-fc rc-fgd" points="86,58 110,56 112,72"/>' +
          '<polygon class="rc-fc rc-f4" points="86,58 112,72 88,74"/>' +
          '<polygon class="rc-fc rc-f5" points="110,56 134,59 136,80"/>' +
          '<polygon class="rc-fc rc-f4" points="110,56 136,80 112,72"/>' +
          '<polygon class="rc-fc rc-f4" points="134,59 152,66 136,80"/>' +
          '<polygon class="rc-fc rc-f5" points="152,66 162,76 136,80"/>' +
          '<polygon class="rc-fc rc-f4" points="162,76 136,80 164,88"/>' +
          '<polygon class="rc-fc rc-f3" points="136,80 146,94 164,88"/>' +
          '<polygon class="rc-fc rc-f3" points="88,74 112,72 122,94"/>' +
          '<polygon class="rc-fc rc-f2" points="88,74 122,94 96,94"/>' +
          '<polygon class="rc-fc rc-f3" points="112,72 136,80 146,94"/>' +
          '<polygon class="rc-fc rc-f2" points="112,72 146,94 122,94"/>' +
          '<polygon class="rc-fc rc-f3" points="52,84 88,74 76,92"/>' +
          '<polygon class="rc-fc rc-f2" points="76,92 88,74 96,94"/>' +
          '<polygon class="rc-fc rc-f2" points="52,84 76,92 58,100"/>' +
          '<polygon class="rc-fc rc-f1" points="58,100 76,92 74,110"/>' +
          '<polygon class="rc-fc rc-f1" points="74,110 76,92 96,94"/>' +
          '<polygon class="rc-fc rc-f0" points="74,110 96,94 98,115"/>' +
          '<polygon class="rc-fc rc-f1" points="98,115 96,94 122,94"/>' +
          '<polygon class="rc-fc rc-f0" points="98,115 122,94 122,114"/>' +
          '<polygon class="rc-fc rc-f1" points="122,114 122,94 146,94"/>' +
          '<polygon class="rc-fc rc-f0" points="122,114 146,94 144,108"/>' +
          '<polygon class="rc-fc rc-f1" points="144,108 146,94 156,100"/>' +
          '<polygon class="rc-fc rc-f2" points="156,100 146,94 164,88"/>' +
        '</g>' +
        '<g class="rc-p-wingnear rc-wing-near">' +
          '<polygon class="rc-fc rc-f4" points="96,56 12,2 93,60"/>' +
          '<polygon class="rc-fc rc-f3" points="12,2 20,14 93,60"/>' +
          '<polygon class="rc-fc rc-f3" points="93,60 20,14 90,64"/>' +
          '<polygon class="rc-fc rc-f4" points="20,14 28,28 90,64"/>' +
          '<polygon class="rc-fc rc-f4" points="90,64 28,28 87,68"/>' +
          '<polygon class="rc-fc rc-f3" points="28,28 38,42 87,68"/>' +
          '<polygon class="rc-fc rc-f3" points="87,68 38,42 84,71"/>' +
          '<polygon class="rc-fc rc-f4" points="38,42 50,54 84,71"/>' +
          '<polygon class="rc-fc rc-f4" points="84,71 50,54 82,74"/>' +
          '<polygon class="rc-fc rc-f3" points="50,54 63,64 82,74"/>' +
          '<polygon class="rc-fc rc-f3" points="82,74 63,64 80,77"/>' +
          '<polygon class="rc-fc rc-f4" points="63,64 76,72 80,77"/>' +
          '<polygon class="rc-fc rc-f4" points="80,77 76,72 79,80"/>' +
          '<polygon class="rc-fc rc-f3" points="76,72 86,80 79,80"/>' +
          '<polygon class="rc-fc rc-f3" points="79,80 86,80 88,86"/>' +
          '<polygon class="rc-fc rc-f5" points="68,38 98,66 86,46"/>' +
          '<polygon class="rc-fc rc-f4" points="68,38 86,46 66,28"/>' +
          '<polygon class="rc-fc rc-f5" points="68,38 66,28 44,13"/>' +
          '<polygon class="rc-fc rc-f6" points="68,38 44,13 12,2"/>' +
          '<polygon class="rc-fc rc-f5" points="68,38 12,2 34,22"/>' +
          '<polygon class="rc-fc rc-f4" points="68,38 34,22 54,38"/>' +
          '<polygon class="rc-fc rc-fgd" points="68,38 54,38 74,54"/>' +
          '<polygon class="rc-fc rc-f4" points="68,38 74,54 98,66"/>' +
          '<path class="rc-bird-goldedge" d="M98 66 L86 46 L66 28 L44 13 L12 2"/>' +
        '</g>' +
        '<g class="rc-p-head">' +
          '<polygon class="rc-fc rc-f2" points="147,67 168,82 160,90"/>' +
          '<polygon class="rc-fc rc-f1" points="147,67 160,90 148,78"/>' +
          '<polygon class="rc-fc rc-f3" points="148,72 154,75 149,86"/>' +
          '<polygon class="rc-fc rc-f2" points="154,75 161,79 157,90"/>' +
          '<polygon class="rc-fc rc-f3" points="161,79 168,82 164,91"/>' +
          '<polygon class="rc-fc rc-f5" points="147,46 153,36 157,45"/>' +
          '<polygon class="rc-fc rc-f4" points="157,45 153,36 162,36"/>' +
          '<polygon class="rc-fc rc-f5" points="146,50 150,42 153,47"/>' +
          '<polygon class="rc-fc rc-f6" points="150,42 158,38 153,47"/>' +
          '<polygon class="rc-fc rc-f5" points="158,38 165,39 163,49"/>' +
          '<polygon class="rc-fc rc-f4" points="158,38 163,49 153,47"/>' +
          '<polygon class="rc-fc rc-f5" points="165,39 170,44 163,49"/>' +
          '<polygon class="rc-fc rc-f4" points="170,44 172,53 163,49"/>' +
          '<polygon class="rc-fc rc-f4" points="172,53 171,63 164,62"/>' +
          '<polygon class="rc-fc rc-f3" points="172,53 164,62 163,49"/>' +
          '<polygon class="rc-fc rc-f3" points="171,63 166,71 164,62"/>' +
          '<polygon class="rc-fc rc-f2" points="166,71 157,72 164,62"/>' +
          '<polygon class="rc-fc rc-f2" points="157,72 152,66 164,62"/>' +
          '<polygon class="rc-fc rc-f2" points="157,72 149,70 152,66"/>' +
          '<polygon class="rc-fc rc-f3" points="149,70 144,61 152,66"/>' +
          '<polygon class="rc-fc rc-f3" points="144,61 144,54 155,58"/>' +
          '<polygon class="rc-fc rc-f4" points="144,54 146,50 153,47"/>' +
          '<polygon class="rc-fc rc-f3" points="146,50 153,47 155,58"/>' +
          '<polygon class="rc-fc rc-f4" points="153,47 163,49 155,58"/>' +
          '<polygon class="rc-fc rc-f3" points="163,49 164,62 155,58"/>' +
          '<polygon class="rc-fc rc-f2" points="155,58 164,62 152,66"/>' +
          '<polygon class="rc-fc rc-f3" points="155,58 152,66 144,61"/>' +
          '<polygon class="rc-fc rc-f6" points="168,48 184,51 177,59"/>' +
          '<polygon class="rc-fc rc-f5" points="184,51 198,60 177,59"/>' +
          '<polygon class="rc-fc rc-f4" points="177,59 198,60 185,67"/>' +
          '<polygon class="rc-fc rc-f5" points="168,48 177,59 169,61"/>' +
          '<polygon class="rc-fc rc-f3" points="169,61 177,59 185,67"/>' +
          '<g class="rc-p-eye"><circle class="rc-bird-eye" cx="161" cy="55" r="2.7"/><circle class="rc-bird-eyeshine" cx="162" cy="54" r="0.9"/></g>' +
        '</g>' +
      '</g>' +
      '<g class="rc-p-legs">' +
        '<path class="rc-bird-leg" d="M112 104 L110 119 M110 119 L104 125 M110 119 L111 127 M110 119 L117 124"/>' +
        '<path class="rc-bird-leg" d="M128 102 L129 117 M129 117 L123 123 M129 117 L130 125 M129 117 L136 122"/>' +
      '</g>' +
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
    launcher.innerHTML = '<span class="rc-dot" aria-hidden="true"></span>';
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
    buildPerch();
  }

  /* ---------------- Panel open/close ---------------- */
  function openPanel() {
    panel.classList.add('rc-open');
    launcher.classList.add('rc-hidden');
    movePerch('panel');
    if (!started) { started = true; greet(); }
    setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); } }, 320);
  }

  function closePanel() {
    panel.classList.remove('rc-open');
    launcher.classList.remove('rc-hidden');
    movePerch('button');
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
  /* ---------------- Animated raven: flight + perch life ----------------
     The raven is one articulated SVG (wings hinged at the shoulder, head,
     fanned tail, legs). A requestAnimationFrame timeline flies it in on a
     choreographed path; afterwards the same bird lives on its perch (the
     launcher button, or the panel's top corner while the chat is open)
     with CSS idle life plus occasional JS-triggered stretches and hops. */
  var PERCH_W = 84, PERCH_H = 63;
  var perch = null, perchShown = false, perchState = 'button', flightActive = false;
  var idleTimer = null;
  var reducedMotion = false;
  try { reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function buildPerch() {
    perch = el('div', 'rc-perch rc-perch-hidden', BIRD + '<div class="rc-hi" aria-hidden="true">Hi there!</div>');
    perch.setAttribute('aria-hidden', 'true');
    document.body.appendChild(perch);
  }

  function birdParts(root) {
    function q(sel) { try { return root.querySelector(sel); } catch (e) { return null; } }
    return {
      near: q('.rc-p-wingnear'), far: q('.rc-p-wingfar'),
      tail: q('.rc-p-tail'), legs: q('.rc-p-legs'), head: q('.rc-p-head')
    };
  }

  function setT(elm, tr) { if (elm) { try { elm.style.transform = tr; } catch (e) {} } }

  /* Perch anchors mirror the CSS layout numbers exactly (launcher and
     panel position/size), so no measuring of transitioning elements. */
  function perchPos(which) {
    var W = window.innerWidth || 1280, H = window.innerHeight || 800;
    var small = W <= 480;
    if (which === 'panel') {
      var pW = Math.min(376, W - 20), pH = Math.min(580, H - 36);
      var pRight = small ? 10 : 22, pBottom = small ? 10 : 22;
      var panelLeft = W - pRight - pW, panelTop = H - pBottom - pH;
      return { x: panelLeft + pW - PERCH_W - 24, y: panelTop - PERCH_H + 15 };
    }
    var lRight = small ? 16 : 22, lBottom = small ? 16 : 22;
    var lLeft = W - lRight - 62, lTop = H - lBottom - 62;
    return { x: lLeft + 31 - PERCH_W / 2 + 6, y: lTop - PERCH_H + 17 };
  }

  function perchCenter(which) {
    var p = perchPos(which);
    return { x: p.x + PERCH_W / 2, y: p.y + PERCH_H / 2 };
  }

  function placePerch(which, animate) {
    if (!perch) return;
    var pos = perchPos(which);
    if (!animate) perch.classList.add('rc-notrans');
    perch.style.left = pos.x + 'px';
    perch.style.top = pos.y + 'px';
    if (!animate) { void perch.offsetWidth; perch.classList.remove('rc-notrans'); }
  }

  function showPerch(which, landed) {
    if (!perch) return;
    perchState = which;
    placePerch(which, false);
    perch.classList.remove('rc-perch-hidden');
    perchShown = true;
    if (landed && !reducedMotion) {
      perch.classList.add('rc-landbounce');
      setTimeout(function () { perch.classList.remove('rc-landbounce'); }, 540);
    }
    startIdle();
  }

  function movePerch(which) {
    perchState = which;
    if (!perch) return;
    if (flightActive) return; /* the flight's finish() places the bird */
    if (!perchShown) { showPerch(which, false); return; }
    if (reducedMotion) { placePerch(which, false); return; }
    var cls = which === 'panel' ? 'rc-hoparc' : 'rc-loopback';
    perch.classList.add(cls);
    perch.classList.add('rc-flutter');
    placePerch(which, true);
    setTimeout(function () {
      perch.classList.remove(cls);
      perch.classList.remove('rc-flutter');
    }, which === 'panel' ? 620 : 880);
  }

  /* Idle life: continuous micro-motion is CSS; a bigger move (wing
     stretch or a short hop) fires every ~12-20s while the tab is visible. */
  function startIdle() { scheduleBigMove(); }

  function scheduleBigMove() {
    if (idleTimer) { clearTimeout(idleTimer); idleTimer = null; }
    if (!perchShown || reducedMotion) return;
    idleTimer = setTimeout(function () {
      idleTimer = null;
      if (!document.hidden && perchShown && perch) {
        var cls = Math.random() < 0.5 ? 'rc-stretch' : 'rc-hopmove';
        perch.classList.add(cls);
        setTimeout(function () { perch.classList.remove(cls); }, cls === 'rc-stretch' ? 1180 : 680);
      }
      scheduleBigMove();
    }, 12000 + Math.random() * 8000);
  }

  if (document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (!perch) return;
      if (document.hidden) {
        perch.classList.add('rc-paused');
        if (idleTimer) { clearTimeout(idleTimer); idleTimer = null; }
      } else {
        perch.classList.remove('rc-paused');
        scheduleBigMove();
      }
    });
  }

  var resizeRaf = 0;
  if (window.addEventListener) {
    window.addEventListener('resize', function () {
      if (!perchShown || resizeRaf) return;
      resizeRaf = requestAnimationFrame(function () {
        resizeRaf = 0;
        placePerch(perchState, false);
      });
    });
  }

  function showBubbleThen(fn) {
    if (reducedMotion || !perch) { fn(); return; }
    perch.classList.add('rc-hi-show');
    setTimeout(function () {
      perch.classList.remove('rc-hi-show');
      perch.classList.add('rc-hi-hide');
      setTimeout(function () { perch.classList.remove('rc-hi-hide'); }, 280);
      fn();
    }, 1000);
  }

  /* Flight path keyframes. fx/fy are offsets from the landing point as
     fractions of the viewport; s = scale; rot = body bank/pitch (deg);
     amp/freq/base = wing flap amplitude (deg), rate (Hz) and base angle
     (deg, negative = folded back); fan = tail fan 0..1; legs = legs
     extended 0 (tucked) .. 1 (down). Phases: powered entry, cruise into
     one full banking circle, glide dive, landing flare, two-bounce settle. */
  var FLIGHT_KEYS = [
    { t: 0.00,  fx: -0.600, fy: -0.680, s: 0.400, rot: 12,  amp: 30, freq: 3.00, base: 4,   fan: 0.00, legs: 0 },
    { t: 0.14,  fx: -0.470, fy: -0.500, s: 0.550, rot: 4,   amp: 30, freq: 3.00, base: 2,   fan: 0.00, legs: 0 },
    { t: 0.26,  fx: -0.240, fy: -0.520, s: 0.700, rot: -2,  amp: 15, freq: 1.70, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.295, fx: -0.155, fy: -0.485, s: 0.730, rot: -10, amp: 15, freq: 1.70, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.33,  fx: -0.120, fy: -0.400, s: 0.760, rot: -16, amp: 15, freq: 1.70, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.365, fx: -0.155, fy: -0.315, s: 0.780, rot: -12, amp: 15, freq: 1.70, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.40,  fx: -0.240, fy: -0.280, s: 0.790, rot: -4,  amp: 15, freq: 1.70, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.435, fx: -0.325, fy: -0.315, s: 0.780, rot: -12, amp: 15, freq: 1.70, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.47,  fx: -0.360, fy: -0.400, s: 0.760, rot: -16, amp: 15, freq: 1.70, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.505, fx: -0.325, fy: -0.485, s: 0.730, rot: -10, amp: 15, freq: 1.70, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.54,  fx: -0.240, fy: -0.520, s: 0.700, rot: -2,  amp: 13, freq: 1.60, base: -8,  fan: 0.10, legs: 0 },
    { t: 0.62,  fx: -0.130, fy: -0.330, s: 0.880, rot: 15,  amp: 2,  freq: 1.60, base: -30, fan: 0.15, legs: 0 },
    { t: 0.70,  fx: -0.050, fy: -0.140, s: 0.970, rot: 7,   amp: 2,  freq: 1.60, base: -28, fan: 0.25, legs: 0.1 },
    { t: 0.79,  fx: -0.020, fy: -0.050, s: 0.900, rot: -13, amp: 15, freq: 1.15, base: 26,  fan: 1.00, legs: 0.8 },
    { t: 0.87,  fx: -0.006, fy: -0.014, s: 0.885, rot: -6,  amp: 13, freq: 1.10, base: 20,  fan: 0.90, legs: 1 },
    { t: 0.93,  fx: 0.000, fy: 0.006,  s: 0.875, rot: -1,  amp: 4,  freq: 1.20, base: -20, fan: 0.40, legs: 1 },
    { t: 0.965, fx: 0.000, fy: -0.008, s: 0.875, rot: 0,   amp: 0,  freq: 1.20, base: -52, fan: 0.15, legs: 1 },
    { t: 1.00,  fx: 0.000, fy: 0.000,  s: 0.875, rot: 0,   amp: 0,  freq: 1.20, base: -52, fan: 0.00, legs: 1 }
  ];

  function runFlight(onLanded) {
    if (flightActive) return;
    flightActive = true;
    var mobile = false;
    try { mobile = window.matchMedia('(max-width: 640px)').matches; } catch (e) {}
    var T = mobile ? 2300 : 3400;
    var mx = mobile ? 0.5 : 1, my = mobile ? 0.55 : 1;
    var W = window.innerWidth || 1280, H = window.innerHeight || 800;
    var target = perchCenter('button');

    var flyer = el('div', 'rc-flyer');
    flyer.innerHTML = '<div class="rc-flyer-move"><div class="rc-flyer-face">' + BIRD + '</div></div>';
    document.body.appendChild(flyer);
    var move = flyer.firstChild;
    var face = move ? move.firstChild : null;
    var parts = birdParts(flyer);
    var shadow = el('div', 'rc-shadow');
    document.body.appendChild(shadow);
    var trail = el('div', 'rc-trail');
    document.body.appendChild(trail);

    var elapsed = 0, lastTs = null, phase = 0, facing = 1, prevX = null, lastSpark = 0, finished = false;

    function lerp(a, b, u) { return a + (b - a) * u; }
    function smooth(u) { return u * u * (3 - 2 * u); }

    function poseAt(t) {
      var i = 0;
      while (i < FLIGHT_KEYS.length - 2 && t > FLIGHT_KEYS[i + 1].t) i++;
      var a = FLIGHT_KEYS[i], b = FLIGHT_KEYS[i + 1];
      var u = smooth(Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))));
      return {
        x: target.x + lerp(a.fx, b.fx, u) * W * mx,
        y: target.y + lerp(a.fy, b.fy, u) * H * my,
        s: lerp(a.s, b.s, u),
        rot: lerp(a.rot, b.rot, u),
        amp: lerp(a.amp, b.amp, u),
        freq: lerp(a.freq, b.freq, u),
        base: lerp(a.base, b.base, u),
        fan: lerp(a.fan, b.fan, u),
        legs: lerp(a.legs, b.legs, u)
      };
    }

    function spawnSpark(p) {
      if (trail.childNodes.length > 44) return;
      var s = el('span', 'rc-spark');
      var size = 3 + Math.random() * 3.5;
      s.style.width = size.toFixed(1) + 'px';
      s.style.height = size.toFixed(1) + 'px';
      s.style.left = (p.x - facing * 30 + (Math.random() * 14 - 7)).toFixed(1) + 'px';
      s.style.top = (p.y + 2 + (Math.random() * 10 - 5)).toFixed(1) + 'px';
      s.style.setProperty('--dx', (Math.random() * 30 - 15 - facing * 10).toFixed(0) + 'px');
      s.style.setProperty('--dy', (26 + Math.random() * 36).toFixed(0) + 'px');
      var dur = 650 + Math.random() * 550;
      s.style.animationDuration = dur.toFixed(0) + 'ms';
      trail.appendChild(s);
      setTimeout(function () { s.remove(); }, dur + 80);
    }

    function finish() {
      if (finished) return;
      finished = true;
      flightActive = false;
      try { flyer.remove(); } catch (e) {}
      try { shadow.remove(); } catch (e) {}
      try { trail.remove(); } catch (e) {}
      var panelOpen = panel.classList.contains('rc-open');
      showPerch(panelOpen ? 'panel' : 'button', !panelOpen);
      if (onLanded) onLanded();
    }

    function frame(ts) {
      if (finished) return;
      if (lastTs === null) lastTs = ts;
      var dt = Math.min(64, Math.max(0, ts - lastTs));
      lastTs = ts;
      elapsed += dt;
      var t = elapsed / T;
      if (t >= 1) { finish(); return; }
      var p = poseAt(t);
      phase += 2 * Math.PI * p.freq * (dt / 1000);
      setT(parts.near, 'rotate(' + (p.base + Math.sin(phase) * p.amp).toFixed(1) + 'deg)');
      setT(parts.far, 'rotate(' + (p.base + 5 + Math.sin(phase - 1.2) * p.amp * 0.85).toFixed(1) + 'deg)');
      setT(parts.tail, 'rotate(' + (-5 * p.fan).toFixed(1) + 'deg) scale(' + (1 + 0.2 * p.fan).toFixed(3) + ', ' + (1 + 0.1 * p.fan).toFixed(3) + ')');
      setT(parts.legs, 'rotate(' + (66 * (1 - p.legs)).toFixed(1) + 'deg)');
      setT(parts.head, 'rotate(' + (p.rot * 0.3).toFixed(1) + 'deg)');
      if (move) {
        move.style.transform = 'translate(' + (p.x - 48).toFixed(1) + 'px, ' + (p.y - 36).toFixed(1) + 'px) rotate(' + p.rot.toFixed(1) + 'deg) scale(' + p.s.toFixed(3) + ')';
      }
      flyer.style.opacity = Math.min(1, 0.25 + t / 0.05).toFixed(2);
      if (prevX !== null && face) {
        var vx = p.x - prevX;
        if (vx < -0.5 && facing !== -1) { facing = -1; face.classList.add('rc-face-left'); }
        else if (vx > 0.5 && facing !== 1) { facing = 1; face.classList.remove('rc-face-left'); }
      }
      prevX = p.x;
      var prox = Math.max(0, Math.min(1, 1 - (target.y - p.y) / (H * 0.75)));
      var sw = 36 + 68 * prox;
      shadow.style.width = sw.toFixed(0) + 'px';
      shadow.style.transform = 'translateX(' + (p.x - sw / 2).toFixed(1) + 'px)';
      shadow.style.opacity = (0.38 * prox * Math.min(1, 0.2 + t / 0.08)).toFixed(2);
      if (t < 0.93 && elapsed - lastSpark > 45) { lastSpark = elapsed; spawnSpark(p); }
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    setTimeout(finish, T + 1500); /* safety net if rAF stalls */
  }

  function init() {
    build();
    setTimeout(function () {
      launcher.classList.remove('rc-hidden');
      var already = false;
      try { already = !!sessionStorage.getItem(SESSION_KEY); } catch (e) {}
      if (already) { showPerch('button', false); return; }
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) {}
      if (reducedMotion) {
        showPerch('panel', false);
        openPanel();
      } else {
        runFlight(function () {
          if (panel.classList.contains('rc-open')) return;
          showBubbleThen(openPanel);
        });
      }
    }, 1200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
