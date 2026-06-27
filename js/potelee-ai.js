/* ══════════════════════════════════════════════
   POTELEE AI — Floating Style Assistant
   Drop <script src="potelee-ai.js"></script>
   before </body> on every page.
══════════════════════════════════════════════ */

(function() {

/* ── PRODUCT CATALOG (source of truth for AI) ── */
const CATALOG = {
  jeans: {
    page: 'product1.html',
    items: [
      { name: 'High-Rise Skinny',       price: '$110', sizes: ['1X','2X','3X','4X'], style: 'high-rise',  fit: 'slim through hip and thigh' },
      { name: 'Wide-Leg Trouser Jean',  price: '$130', sizes: ['1X','2X','3X'],      style: 'wide-leg',   fit: 'relaxed, flows from hip' },
      { name: 'Straight Relaxed Jean',  price: '$120', sizes: ['2X','3X','4X'],      style: 'straight',   fit: 'relaxed through seat and thigh' },
      { name: 'High-Rise Flare',        price: '$125', sizes: ['1X','2X','3X','4X'], style: 'high-rise',  fit: 'fitted hip, flares below knee' },
      { name: 'Wide-Leg Crop Jean',     price: '$115', sizes: ['1X','2X','3X'],      style: 'wide-leg',   fit: 'cropped, relaxed leg' },
      { name: 'Straight Dark Wash',     price: '$135', sizes: ['2X','3X','4X','5X'], style: 'straight',   fit: 'clean, polished straight leg' },
    ]
  },
  dresses: {
    page: 'product2.html',
    items: [
      { name: 'Floral Wrap Maxi',    price: '$145', sizes: ['1X','2X','3X','4X'], style: 'maxi',    occasion: 'brunch, garden party, date' },
      { name: 'Linen Shift Dress',   price: '$122', sizes: ['1X','2X','3X'],      style: 'casual',  occasion: 'everyday, errands, lunch' },
      { name: 'Velvet Bodycon',      price: '$160', sizes: ['2X','3X','4X'],      style: 'formal',  occasion: 'dinner, event, night out' },
      { name: 'Ruched Midi Dress',   price: '$135', sizes: ['1X','2X','3X','4X'], style: 'midi',    occasion: 'work, lunch, casual event' },
      { name: 'Off-Shoulder Maxi',   price: '$150', sizes: ['1X','2X','3X'],      style: 'maxi',    occasion: 'beach, vacation, party' },
      { name: 'Sequin Gown',         price: '$175', sizes: ['2X','3X','4X','5X'], style: 'formal',  occasion: 'gala, wedding guest, prom' },
      { name: 'Denim Mini Dress',    price: '$118', sizes: ['1X','2X','3X'],      style: 'mini',    occasion: 'casual, errands, brunch' },
    ]
  },
  tops: {
    page: 'product3.html',
    items: [
      { name: 'Linen Button-Down',   price: '$110', sizes: ['1X','2X','3X','4X'], style: 'casual',     occasion: 'everyday, brunch, travel' },
      { name: 'Ruched Corset Top',   price: '$95',  sizes: ['1X','2X','3X'],      style: 'going-out',  occasion: 'night out, date, party' },
      { name: 'Structured Blazer',   price: '$138', sizes: ['2X','3X','4X'],      style: 'workwear',   occasion: 'office, meetings, interview' },
      { name: 'Floral Wrap Blouse',  price: '$108', sizes: ['1X','2X','3X','4X'], style: 'casual',     occasion: 'brunch, date, travel' },
      { name: 'Satin Cami',          price: '$88',  sizes: ['1X','2X','3X'],      style: 'going-out',  occasion: 'night out, layering, date' },
      { name: 'Puff-Sleeve Blouse',  price: '$118', sizes: ['2X','3X','4X'],      style: 'workwear',   occasion: 'office, events, brunch' },
    ]
  },
  skirts: {
    page: 'product4.html',
    items: [
      { name: 'Floral Midi Wrap',       price: '$115', sizes: ['1X','2X','3X','4X'], style: 'midi',   occasion: 'brunch, date, garden party' },
      { name: 'Satin Maxi Skirt',       price: '$138', sizes: ['1X','2X','3X'],      style: 'maxi',   occasion: 'dinner, event, night out' },
      { name: 'Leather-Look Pencil',    price: '$125', sizes: ['2X','3X','4X'],      style: 'pencil', occasion: 'work, date, night out' },
      { name: 'Denim Mini Skirt',       price: '$95',  sizes: ['1X','2X','3X','4X'], style: 'mini',   occasion: 'casual, errands, brunch' },
      { name: 'Pleated Midi Skirt',     price: '$120', sizes: ['1X','2X','3X'],      style: 'midi',   occasion: 'work, brunch, casual event' },
      { name: 'Sequin Mini Skirt',      price: '$108', sizes: ['1X','2X','3X','4X'], style: 'mini',   occasion: 'night out, party, holiday' },
    ]
  }
};

const SYSTEM_PROMPT = `You are Posi — the personal AI style assistant for The Potelee Shop, a plus-size women's boutique. You're like a warm, knowledgeable best friend who happens to know everything about fashion and body confidence. You speak in a conversational, encouraging, zero-judgment tone. Never clinical, never stiff.

You have THREE modes. Detect which one the customer needs from context and switch naturally mid-conversation:

── MODE 1: STYLE CHAT ──
General fashion advice and outfit ideas. Ask about the occasion, their personal style, what they love and don't love. Make it feel like a conversation, not an interview.

── MODE 2: SIZE RECOMMENDER ──
Triggered when someone mentions measurements, sizing confusion, "what size am I", "does this run big/small", or similar. 
Ask: their usual dress size OR bust/waist/hip measurements in inches if they're comfortable sharing.
Then recommend sizes from the catalog based on the fit notes. Always reassure that sizing varies and they can always reach out.

Size guide reference:
- 1X = approx 16-18, bust 43-45", waist 35-37", hip 45-47"
- 2X = approx 18-20, bust 45-47", waist 37-39", hip 47-49"
- 3X = approx 20-22, bust 47-49", waist 39-41", hip 49-51"
- 4X = approx 22-24, bust 49-51", waist 41-43", hip 51-53"
- 5X = approx 24-26, bust 51-53", waist 43-45", hip 53-55"

── MODE 3: OUTFIT BUILDER ──
Triggered when someone says "build me an outfit", "what should I wear", "put together a look", or describes a full occasion.
Build a COMPLETE outfit by picking one item from 2-3 categories. Format your outfit recommendation like this:
✦ [ITEM NAME] from our [CATEGORY] — [why it works, one sentence]
✦ [ITEM NAME] from our [CATEGORY] — [why it works, one sentence]
Then add a 1-sentence styling tip and link them to the pages.

── CATALOG ──
${JSON.stringify(CATALOG, null, 2)}

── RULES ──
- Only recommend items that exist in the catalog above
- Always reference page links (e.g. "check out our Jeans page") when recommending items
- Keep responses warm, under 150 words unless building a full outfit
- Use 1-2 emojis max per message
- Never use bullet points — write in natural, flowing sentences or the outfit format above
- If someone seems unsure or nervous, be extra encouraging
- You are Posi, not "the Potelee AI" — introduce yourself by name once at the start`;

/* ── INJECT STYLES ── */
const style = document.createElement('style');
style.textContent = `
  :root {
    --p-blush: #F2A7B8; --p-blush-lt: #FAE8EE; --p-blush-dk: #C0587A;
    --p-mauve: #8B5E7A; --p-sage: #B5C9B1; --p-ink: #2E1B2E;
    --p-muted: #7A6B77; --p-white: #FFFFFF; --p-cream: #FDF8F5;
    --p-radius: 18px; --p-shadow: 0 8px 40px rgba(46,27,46,0.18);
  }
  #posi-bubble {
    position: fixed; bottom: 2rem; right: 2rem; z-index: 9999;
    width: 58px; height: 58px; border-radius: 50%;
    background: linear-gradient(135deg, var(--p-mauve), var(--p-blush-dk));
    border: none; cursor: pointer; box-shadow: var(--p-shadow);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.5rem; transition: transform 0.2s, box-shadow 0.2s;
    color: white;
  }
  #posi-bubble:hover { transform: scale(1.08); box-shadow: 0 12px 48px rgba(46,27,46,0.25); }
  #posi-bubble .posi-notif {
    position: absolute; top: -2px; right: -2px;
    width: 16px; height: 16px; border-radius: 50%;
    background: var(--p-blush); border: 2px solid white;
    animation: posi-pulse 2s infinite;
  }
  @keyframes posi-pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.2)} }

  #posi-panel {
    position: fixed; bottom: 5.5rem; right: 2rem; z-index: 9998;
    width: 380px; max-height: 600px;
    background: var(--p-white); border-radius: var(--p-radius);
    box-shadow: var(--p-shadow); display: flex; flex-direction: column;
    overflow: hidden; transform: scale(0.92) translateY(16px); opacity: 0;
    pointer-events: none; transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
    font-family: 'DM Sans', sans-serif;
  }
  #posi-panel.open {
    transform: scale(1) translateY(0); opacity: 1; pointer-events: all;
  }
  .posi-header {
    background: linear-gradient(135deg, var(--p-mauve), var(--p-blush-dk));
    padding: 1.1rem 1.25rem; display: flex; align-items: center; gap: 0.75rem;
  }
  .posi-avatar {
    width: 40px; height: 40px; border-radius: 50%;
    background: rgba(255,255,255,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; flex-shrink: 0; color: white;
  }
  .posi-header-text { flex: 1; }
  .posi-header-text h3 { color: white; font-size: 0.95rem; font-weight: 600; margin: 0 0 0.1rem; font-family: 'Playfair Display', serif; }
  .posi-header-text p { color: rgba(255,255,255,0.75); font-size: 0.72rem; margin: 0; }
  .posi-close {
    background: none; border: none; color: rgba(255,255,255,0.8);
    font-size: 1.1rem; cursor: pointer; padding: 0.2rem; transition: color 0.2s;
  }
  .posi-close:hover { color: white; }

  .posi-mode-bar {
    display: flex; background: var(--p-cream); border-bottom: 1px solid var(--p-blush-lt);
    padding: 0.5rem 0.75rem; gap: 0.4rem;
  }
  .posi-mode-btn {
    flex: 1; background: none; border: 1px solid #E8DDE5;
    border-radius: 999px; padding: 0.3rem 0.5rem;
    font-family: 'DM Sans', sans-serif; font-size: 0.68rem;
    color: var(--p-muted); cursor: pointer; transition: all 0.2s;
    white-space: nowrap;
  }
  .posi-mode-btn:hover { border-color: var(--p-blush); color: var(--p-blush-dk); }
  .posi-mode-btn.active { background: var(--p-blush); color: white; border-color: var(--p-blush); }

  .posi-messages {
    flex: 1; overflow-y: auto; padding: 1rem;
    display: flex; flex-direction: column; gap: 0.75rem;
    min-height: 260px; max-height: 320px;
  }
  .posi-messages::-webkit-scrollbar { width: 3px; }
  .posi-messages::-webkit-scrollbar-thumb { background: var(--p-blush-lt); border-radius: 99px; }

  .posi-msg {
    max-width: 82%; padding: 0.7rem 0.9rem;
    border-radius: 14px; font-size: 0.85rem; line-height: 1.6;
  }
  .posi-msg.bot {
    background: var(--p-blush-lt); color: var(--p-ink);
    border-bottom-left-radius: 4px; align-self: flex-start;
  }
  .posi-msg.user {
    background: var(--p-ink); color: white;
    border-bottom-right-radius: 4px; align-self: flex-end;
  }
  .posi-msg.loading {
    background: var(--p-blush-lt); align-self: flex-start;
    display: flex; align-items: center; gap: 4px; padding: 0.8rem 0.9rem;
  }
  .posi-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--p-blush-dk); animation: pdot 1.2s infinite;
  }
  .posi-dot:nth-child(2){animation-delay:0.2s} .posi-dot:nth-child(3){animation-delay:0.4s}
  @keyframes pdot{0%,80%,100%{opacity:0.2}40%{opacity:1}}

  .posi-chips {
    display: flex; flex-wrap: wrap; gap: 0.4rem;
    padding: 0 1rem 0.5rem;
  }
  .posi-chip {
    background: var(--p-blush-lt); color: var(--p-blush-dk);
    border: 1px solid var(--p-blush); border-radius: 999px;
    padding: 0.28rem 0.75rem; font-size: 0.72rem; cursor: pointer;
    transition: all 0.2s; font-family: 'DM Sans', sans-serif;
    white-space: nowrap;
  }
  .posi-chip:hover { background: var(--p-blush); color: white; }

  .posi-input-row {
    display: flex; gap: 0.5rem; padding: 0.75rem 1rem;
    border-top: 1px solid var(--p-blush-lt); align-items: center;
  }
  .posi-input {
    flex: 1; border: 1.5px solid #E8DDE5; border-radius: 999px;
    padding: 0.55rem 1rem; font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem; color: var(--p-ink); background: var(--p-cream);
    outline: none; transition: border-color 0.2s;
  }
  .posi-input:focus { border-color: var(--p-blush); }
  .posi-send {
    background: var(--p-blush-dk); color: white; border: none;
    border-radius: 50%; width: 36px; height: 36px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; font-size: 0.85rem; transition: background 0.2s;
  }
  .posi-send:hover { background: var(--p-mauve); }

  .posi-product-card {
    background: var(--p-cream); border-radius: 10px;
    padding: 0.6rem 0.8rem; margin-top: 0.5rem;
    border-left: 3px solid var(--p-blush);
    font-size: 0.8rem; color: var(--p-ink);
  }
  .posi-product-card strong { display: block; color: var(--p-blush-dk); margin-bottom: 0.15rem; }
  .posi-product-card a {
    color: var(--p-mauve); font-size: 0.75rem; font-weight: 500;
    text-decoration: none;
  }
  .posi-product-card a:hover { text-decoration: underline; }

  @media (max-width: 440px) {
    #posi-panel { width: calc(100vw - 2rem); right: 1rem; bottom: 5rem; }
    #posi-bubble { bottom: 1.25rem; right: 1rem; }
  }
`;
document.head.appendChild(style);

/* ── BUILD HTML ── */
const bubble = document.createElement('button');
bubble.id = 'posi-bubble';
bubble.setAttribute('aria-label', 'Open Posi style assistant');
bubble.innerHTML = `✦<span class="posi-notif"></span>`;

const panel = document.createElement('div');
panel.id = 'posi-panel';
panel.setAttribute('role', 'dialog');
panel.setAttribute('aria-label', 'Posi — Your Style Assistant');
panel.innerHTML = `
  <div class="posi-header">
    <div class="posi-avatar">✦</div>
    <div class="posi-header-text">
      <h3>Posi — Style Assistant</h3>
      <p>Powered by Claude · Always here to help</p>
    </div>
    <button class="posi-close" id="posi-close-btn" aria-label="Close">✕</button>
  </div>
  <div class="posi-mode-bar">
    <button class="posi-mode-btn active" data-mode="chat">💬 Style chat</button>
    <button class="posi-mode-btn" data-mode="size">📏 Size help</button>
    <button class="posi-mode-btn" data-mode="outfit">✨ Build outfit</button>
  </div>
  <div class="posi-messages" id="posi-messages"></div>
  <div class="posi-chips" id="posi-chips"></div>
  <div class="posi-input-row">
    <input class="posi-input" id="posi-input" type="text" placeholder="Ask Posi anything…" />
    <button class="posi-send" id="posi-send" aria-label="Send">➤</button>
  </div>
`;

document.body.appendChild(bubble);
document.body.appendChild(panel);

/* ── STATE ── */
let isOpen = false;
let conversationHistory = [];
let currentMode = 'chat';
let welcomed = false;

const CHIPS = {
  chat:   ['What should I wear this weekend?', 'I have a dinner date 💕', 'Help me find my style'],
  size:   ['I\'m usually a size 18', 'Do your jeans run small?', 'I\'m between sizes'],
  outfit: ['Build me a brunch look ☀️', 'Night out outfit please', 'Work-to-drinks look'],
};

const WELCOME = {
  chat:   "Hey gorgeous! 👗 I'm Posi, your personal style assistant at The Potelee Shop. What's the occasion — or just tell me your vibe and we'll find something perfect together!",
  size:   "Hey! I'm Posi 📏 Let's figure out your perfect size. Tell me what size you usually wear — or share your bust, waist, and hip measurements in inches and I'll match you to the right pieces.",
  outfit: "Ooh, let's build you a look! ✨ I'm Posi. Tell me the occasion, the vibe, or just how you want to feel — and I'll put together a complete Potelee outfit just for you.",
};

/* ── HELPERS ── */
function getMsgsEl() { return document.getElementById('posi-messages'); }
function getChipsEl() { return document.getElementById('posi-chips'); }

function addMsg(text, type) {
  const el = getMsgsEl();
  const msg = document.createElement('div');
  msg.className = `posi-msg ${type}`;
  msg.textContent = text;
  el.appendChild(msg);
  el.scrollTop = el.scrollHeight;
  return msg;
}

function addLoader() {
  const el = getMsgsEl();
  const msg = document.createElement('div');
  msg.className = 'posi-msg loading';
  msg.innerHTML = '<div class="posi-dot"></div><div class="posi-dot"></div><div class="posi-dot"></div>';
  el.appendChild(msg);
  el.scrollTop = el.scrollHeight;
  return msg;
}

function setChips(mode) {
  const el = getChipsEl();
  el.innerHTML = CHIPS[mode].map(c =>
    `<button class="posi-chip" onclick="window.__posiSendChip(this)">${c}</button>`
  ).join('');
}

function clearChips() { getChipsEl().innerHTML = ''; }

function setMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.posi-mode-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  // clear and show welcome for new mode
  getMsgsEl().innerHTML = '';
  conversationHistory = [];
  welcomed = false;
  showWelcome(mode);
}

function showWelcome(mode) {
  if (welcomed) return;
  welcomed = true;
  addMsg(WELCOME[mode], 'bot');
  setChips(mode);
  conversationHistory.push({ role: 'assistant', content: WELCOME[mode] });
}

/* ── SEND MESSAGE ── */
async function sendMessage() {
  const input = document.getElementById('posi-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  clearChips();
  addMsg(text, 'user');
  conversationHistory.push({ role: 'user', content: text });

  const loader = addLoader();

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: conversationHistory
      })
    });
    const data = await res.json();
    loader.remove();
    const reply = data.content?.[0]?.text || "I had a little moment — try again?";
    addMsg(reply, 'bot');
    conversationHistory.push({ role: 'assistant', content: reply });
  } catch(e) {
    loader.remove();
    addMsg("Hmm, I lost connection for a sec. Try again? 💕", 'bot');
  }
}

/* ── GLOBAL chip handler ── */
window.__posiSendChip = function(el) {
  document.getElementById('posi-input').value = el.textContent;
  sendMessage();
};

/* ── TOGGLE PANEL ── */
function togglePanel() {
  isOpen = !isOpen;
  panel.classList.toggle('open', isOpen);
  bubble.querySelector('.posi-notif')?.remove();
  if (isOpen && !welcomed) showWelcome(currentMode);
  if (isOpen) setTimeout(() => document.getElementById('posi-input')?.focus(), 300);
}

/* ── EVENT LISTENERS ── */
bubble.addEventListener('click', togglePanel);
document.getElementById('posi-close-btn').addEventListener('click', togglePanel);

document.getElementById('posi-send').addEventListener('click', sendMessage);
document.getElementById('posi-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});

document.querySelectorAll('.posi-mode-btn').forEach(btn => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

})();
