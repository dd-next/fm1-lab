const $ = id => document.getElementById(id);
const songs = [
  { key: 'C major', notes: [60,64,67,64,62,64,67,60], tip: 'Find C just left of the first pair of black keys. Play C, E and G by skipping a white key each time.' },
  { key: 'A minor', notes: [57,60,64,67,64,62,60,57], tip: 'Start on A, the third white key from the left. Let the melody rise to G and come back to A.' },
  { key: 'F major', notes: [53,53,60,57,53,55,57,60], tip: 'Start on the far-left F. Play it twice, then jump up to C. Try short notes and a round bass sound.' },
];
const noteName = n => ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][n % 12] + (Math.floor(n / 12) - 1);
const memoryKey = 'fm1-session-v1';
let saved = {};
function storageMessage() { $('storage-note').textContent = 'Browser storage is unavailable. Copy any notes you want to keep before leaving.'; }
try { saved = JSON.parse(localStorage.getItem(memoryKey)) || {}; } catch { storageMessage(); }
if (typeof saved !== 'object' || Array.isArray(saved)) saved = {};
const validIndex = (n, size) => Number.isInteger(n) && n >= 0 && n < size ? n : 0;
let song = validIndex(saved.song, songs.length);
let lesson = validIndex(saved.lesson, 5);
const completed = new Set(Array.isArray(saved.done) ? saved.done.filter(n => Number.isInteger(n) && n >= 0 && n < 5) : []);
$('notes').value = typeof saved.notes === 'string' ? saved.notes : '';
$('bpm').value = Number.isFinite(saved.bpm) ? saved.bpm : 84;
$('version').value = ['v16','older','custom'].includes(saved.version) ? saved.version : 'unknown';
function persist() {
  try {
    localStorage.setItem(memoryKey, JSON.stringify({ song, lesson, done: [...completed], notes: $('notes').value, bpm: $('bpm').valueAsNumber, version: $('version').value }));
  } catch { storageMessage(); }
}
$('notes').addEventListener('input', persist);

function lessons() {
  const version = $('version').value, v16 = version === 'v16', stock = v16 || version === 'older';
  const first = noteName(songs[song].notes[0]);
  const start = stock ? 'Tap HOME. For the default pitch, press OCT− and OCT+ together only if you want both octave and transpose reset to zero.' :
    version === 'unknown' ? 'Check the name on the startup screen. On factory V16, turn SELECT to the last GLOBE page to confirm it. Pick the matching option above, or stay here if unsure.' :
    'Open your firmware’s play mode. If one key triggers a chord, a drum or a menu, use the browser keyboard for now.';
  const choose = v16 ? 'Outside SEQ, open PRESETS and choose an enabled Voice at the top. Turn PRESETS for a clear, short sound. K2 sets the Voice level and K4 switches it on or off.' :
    stock ? 'Turn PRESETS and look for a clear, short sound. Write its number below so you can find it again.' :
    'Choose a short sound that plays a single note per key, or tap the on-screen keyboard. The middle C here is labeled C4.';
  return [
    { title: 'Find the first note', time: 3, instructions: ['Turn MASTER down on the left. Use the rear power switch. Unplug headphones for the built-in speaker, tap a key and raise MASTER slowly.', start, choose], cue: 'Tap ' + first + ' below the loop, then find it on your FM-1. Match the pitch. The two sounds can have very different colors.' },
    { title: 'Play two bars', time: 6, instructions: ['Press Play loop here. Each box lasts one beat. Listen once and follow the lit keys.', 'Play the first four notes on your synth. Repeat with the last four, then join the two halves. Slow the tempo if you need more space.', 'Choose Beat only. Wait for the brighter click on beat 1 and play the phrase yourself.'], cue: 'The last note should lead back into the first. Leave a little silence between notes so you can hear the rhythm.' },
    { title: 'Change the attack', time: 6, examples: ['Short note', 'Slow attack', 'Long release'],
      instructions: stock ? ['Note the preset and original settings. Press ENV if it is off. Look at the four knobs on the right. K1 controls Attack and K4 controls Release.', 'Hold one key. Turn K1 up, release the key and play it again. Restore K1, then try K4 and listen after you lift your finger.', 'Play the riff slowly. Restore both values and the original ENV state before moving on.'] :
      ['Compare the three examples below. The key is held for the same time in each one.', 'Play the riff on a plucked sound, then a slow pad. If you have an amplitude envelope, raise Attack, play again and restore it.', 'Change Release separately. Return to your original settings. On a drum or chord controller, use the examples instead.'], cue: 'Attack shapes how the note arrives. Release shapes its tail. If the notes blur, shorten the tail before changing tempo.' },
    { title: 'Turn notes into motion', time: 7, examples: ['Chord', 'Up', 'Down'],
      instructions: stock ? ['Exit SEQ before tapping ARP. Turn SELECT to page 2. Note the settings, then check that Latch (K3) and external Sync (K4) are off.', 'Back on page 1, choose Up with K1. Hold C4, E4 and G4 together. Try Down, then change Rate with K3.', 'Let go and restore your settings. Tap ARP again from its page to stop. On V16, hold PLAY/STOP if notes get stuck.'] :
      ['Play the Chord example below. Hold C, E and G together on a polyphonic sound, or play them one at a time.', 'Listen to Up and Down. Play C–E–G, then G–E–C at an even pace.', 'If your firmware offers an arpeggiator, compare its Up and Down modes using the same notes.'], cue: 'A chord sounds all three pitches together. An arpeggiator plays them in a sequence. Try singing the next pitch before it arrives.' },
    { title: 'Keep a take', time: 8, instructions: [
      v16 ? 'Use SEQ only with an empty Pattern unused in your arrangements. In single-Pattern mode, check the target in PRESETS. While stopped, turn ALGORITHM to step 1.' :
        stock ? 'If you have a spare, empty Pattern, press SEQ and select it on the Pattern page. Check the labels on your version before recording.' :
        'Play your favorite riff twice, then change just its final note. Use a phone recorder if you want to keep a take without writing to the synth.',
      stock ? 'On an empty Pattern, press REC, enter the eight notes separately, then press REC again. If stopped, return to step 1 and press PLAY/STOP to listen. Unsure about the slot? Record a live take on your phone instead.' :
        'Try the other two riffs. Keep one sound constant so you can hear the effect of changing the notes.',
      v16 ? 'To keep a new pattern, check its destination and choose Pattern in SAVE. Bank Export saves DX7 voices only. Write down your pattern and sound below.' :
        stock ? 'Earlier versions can save several kinds of edits together. Review them before using SAVE, or keep just the recording and your patch notes below.' :
        'Note the firmware, sound and one control you changed below. Check the project manual before saving to a slot.'
    ], cue: 'The browser plays two bars of quarter notes. On the synth, step rate and pattern length can change the speed and add a gap. You can always play along live.' },
  ];
}
function renderLesson() {
  const list = lessons(), current = list[lesson];
  $('version-tip').textContent = ({
    unknown: 'On stock V16, the last GLOBE page shows the version. If your menus differ, keep this option.',
    v16: 'Use the Voice controls outside SEQ. Inside SEQ, the PRESETS menu targets a Pattern.',
    older: 'Follow the labels on your unit. Older stock versions use a different sequencer and save menu.',
    custom: 'Start with the playing exercises. Your firmware has its own panel layout and save format.',
  })[$('version').value];
  $('lesson-time').textContent = 'STEP 0' + (lesson + 1) + '   /   ' + current.time + ' MIN';
  $('step-title').textContent = current.title;
  $('instructions').replaceChildren(...current.instructions.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));
  if (example) stop();
  $('examples').hidden = !current.examples;
  $('example-buttons').replaceChildren(...(current.examples || []).map((label, index) => {
    const b = document.createElement('button'); b.textContent = label; b.setAttribute('aria-pressed','false');
    b.addEventListener('click', () => playExample(b, index));
    return b;
  }));
  $('cue').textContent = current.cue;
  $('lesson-nav').replaceChildren(...list.map((row, i) => {
    const b = document.createElement('button'); b.textContent = completed.has(i) ? '✓' : '0' + (i + 1);
    b.setAttribute('aria-label', 'Step ' + (i+1) + ', ' + row.title + (completed.has(i) ? ', completed' : ''));
    b.classList.toggle('done', completed.has(i));
    if (i === lesson) b.setAttribute('aria-current','step');
    b.addEventListener('click', () => { goTo(i); $('lesson-nav').children[i].focus({preventScroll:true}); });
    return b;
  }));
  $('completed').checked = completed.has(lesson);
  $('progress').textContent = completed.size === 5 ? 'All five complete' : completed.size + ' of 5 done';
  $('back').disabled = !lesson;
  $('next').textContent = lesson < 4 ? (completed.has(lesson) ? 'Next step →' : 'Done & next →') : (completed.size === 5 ? 'Review notes ↓' : 'Finish step →');
}
function goTo(index) {
  if (index !== lesson && index >= 2) stop();
  lesson = index;
  renderLesson(); persist();
  if ($('step-title').getBoundingClientRect().top < 0) $('lesson').scrollIntoView();
}
$('version').addEventListener('change', () => { renderLesson(); persist(); });
$('back').addEventListener('click', () => goTo(Math.max(lesson - 1, 0)));
$('completed').addEventListener('change', () => { if ($('completed').checked) completed.add(lesson); else completed.delete(lesson); renderLesson(); persist(); });
$('next').addEventListener('click', () => {
  completed.add(lesson);
  if (lesson < 4) goTo(lesson + 1);
  else if (completed.size < 5) goTo(lessons().findIndex((_,i) => !completed.has(i)));
  else { stop(); renderLesson(); persist(); $('notes').focus(); }
});

// Schedule the notes on the audio clock. Screen updates follow that clock separately.
let context, master, timer, frame, nextTime, nextStep, playing = false, request = 0;
let example = null;
const voices = new Set(), queue = [];
let playerVisible = true;
function syncStop() { $('stop-away').hidden = !playing || playerVisible; }
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    playerVisible = entry.isIntersecting;
    syncStop();
  }).observe($('play'));
}
$('stop-away').addEventListener('click', stop);
async function startAudio() {
  const id = ++request;
  try {
    if (!context) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      context = new Audio();
      master = context.createGain();
      master.gain.value = 0.55;
      master.connect(context.destination);
    }
    await context.resume();
    if (id !== request || document.hidden) return false;
    $('audio-error').hidden = true;
    return true;
  } catch {
    $('audio-error').textContent = 'Audio is unavailable. Try another browser, or use the note boxes as a silent score.';
    $('audio-error').hidden = false;
    return false;
  }
}
function tone(hz, at, length, click = false, shape = null) {
  const osc = context.createOscillator(), envelope = context.createGain();
  osc.frequency.value = hz;
  const nodes = [osc];
  if (!click) {
    const mod = context.createOscillator(), depth = context.createGain();
    mod.frequency.value = hz * 2;
    depth.gain.setValueAtTime(hz * (shape ? .65 : 1.4), at);
    if (!shape) depth.gain.exponentialRampToValueAtTime(hz * 0.04, at + length * .65);
    mod.connect(depth).connect(osc.frequency);
    nodes.push(mod);
  }
  envelope.gain.setValueAtTime(.0001, at);
  if (shape) {
    // Same pitch, FM depth and key-hold time. Change one envelope segment per example.
    envelope.gain.linearRampToValueAtTime(.22, at + shape.attack);
    envelope.gain.setValueAtTime(.22, at + .65);
    envelope.gain.exponentialRampToValueAtTime(.0001, at + length);
  } else {
    envelope.gain.exponentialRampToValueAtTime(click ? .12 : .32, at + (click ? .002 : .009));
    envelope.gain.exponentialRampToValueAtTime(.0001, at + length);
  }
  osc.connect(envelope).connect(master);
  nodes.forEach(n => { voices.add(n); n.onended = () => { n.disconnect(); voices.delete(n); }; n.start(at); n.stop(at + length); });
}
const hz = n => 440 * Math.pow(2, (n-69)/12);
function highlight(step, midi) {
  for (const [i, b] of [...$('steps').children].entries()) b.classList.toggle('active', i === step);
  for (const b of $('keyboard').children) b.classList.toggle('active', Number(b.dataset.midi) === midi);
  $('readout').textContent = midi == null ? 'Ready' : (step < 0 ? 'Key' : 'Beat ' + (step + 1)) + ' · ' + noteName(midi);
}
function stop() {
  request++; playing = false;
  example?.setAttribute('aria-pressed','false'); example = null;
  syncStop();
  clearInterval(timer); cancelAnimationFrame(frame); queue.length = 0;
  for (const osc of voices) { osc.disconnect(); osc.stop(); }
  voices.clear();
  $('play-text').textContent = 'Play loop'; $('play').setAttribute('aria-pressed','false');
  highlight(-1, null);
}
async function audition(midi, step = -1) {
  stop(); highlight(step, midi);
  if (await startAudio()) tone(hz(midi), context.currentTime + .005, .7);
}
async function playExample(button, index) {
  const toggledOff = button === example;
  stop();
  if (toggledOff || !await startAudio() || !button.isConnected) return;
  example = button;
  button.setAttribute('aria-pressed','true');
  const at = context.currentTime + .03;
  const envelope = lesson === 2;
  const triad = [60,64,67];
  if (!envelope && index === 2) triad.reverse();
  const notes = envelope ? [60] : index === 0 ? triad : [...triad, ...triad];
  const interval = notes.length === 6 ? 30 / $('bpm').valueAsNumber : 0;
  const length = envelope ? (index === 2 ? 2.35 : .73) : interval || 1.1;
  const shape = envelope ? { attack: index === 1 ? .55 : .01 } : null;
  notes.forEach((midi, i) => tone(hz(midi), at + i * interval, length, false, shape));
  let displayed = -1;
  function showNotes() {
    const t = context.currentTime - at;
    if (t >= (notes.length - 1) * interval + length) { stop(); return; }
    const position = interval ? Math.floor(t / interval) : 0;
    if (t >= 0 && position !== displayed) {
      displayed = position;
      const active = interval ? [notes[position]] : notes;
      for (const key of $('keyboard').children) key.classList.toggle('active', active.includes(Number(key.dataset.midi)));
      $('readout').textContent = active.map(noteName).join(' · ');
    }
    frame = requestAnimationFrame(showNotes);
  }
  showNotes();
}
function schedule() {
  if (!playing) return;
  const now = context.currentTime;
  if (nextTime < now - .1) nextTime = now + .02;
  while (nextTime < now + .09) {
    const duration = 60 / $('bpm').valueAsNumber;
    const midi = songs[song].notes[nextStep];
    tone(nextStep === 0 ? 1480 : nextStep === 4 ? 1100 : 830, nextTime, .04, true);
    if (!$('mute').checked) tone(hz(midi), nextTime, duration * .96);
    queue.push({ at: nextTime, step: nextStep, midi });
    nextTime += duration; nextStep = (nextStep + 1) % 8;
  }
}
function draw() {
  if (!playing) return;
  while (queue.length && queue[0].at <= context.currentTime) {
    const item = queue.shift(); highlight(item.step, item.midi);
  }
  frame = requestAnimationFrame(draw);
}
$('play').addEventListener('click', async () => {
  if (playing) { stop(); return; }
  stop();
  if (!await startAudio()) return;
  playing = true; nextStep = 0; nextTime = context.currentTime + .04;
  syncStop();
  $('play-text').textContent = 'Stop'; $('play').setAttribute('aria-pressed','true');
  schedule(); timer = setInterval(schedule, 30); draw();
});
function updateSpeed() { $('speed').value = $('bpm').value + ' BPM'; }
$('bpm').addEventListener('input', updateSpeed);
$('bpm').addEventListener('change', persist);
function setRiff(index) {
  stop(); song = index;
  const riff = songs[song];
  $('key-name').textContent = riff.key; $('player-tip').textContent = riff.tip;
  for (const b of document.querySelectorAll('[data-song]')) b.setAttribute('aria-pressed', String(Number(b.dataset.song) === song));
  $('steps').replaceChildren(...riff.notes.map((midi,i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Hear beat ' + (i+1) + ', ' + noteName(midi));
    const number = document.createElement('small'); number.textContent = i + 1;
    const dot = document.createElement('span'); dot.style.bottom = (7 + (midi - Math.min(...riff.notes)) * 2.7) + '%';
    const note = document.createElement('strong'); note.textContent = noteName(midi);
    b.append(number, dot, note);
    b.addEventListener('click', () => audition(midi, i)); return b;
  }));
  for (const b of $('keyboard').children) b.classList.toggle('used', riff.notes.includes(Number(b.dataset.midi)));
  highlight(0, riff.notes[0]); renderLesson();
}
let white = 0;
for (let midi = 53; midi <= 79; midi++) {
  const b = document.createElement('button'), name = noteName(midi), black = name.includes('♯');
  b.dataset.midi = midi; b.setAttribute('aria-label', 'Play ' + name);
  if (black) { b.className = 'black'; b.style.left = (100 * white / 16) + '%'; }
  else { white++; b.textContent = name; }
  b.addEventListener('click', () => audition(midi)); $('keyboard').append(b);
}
for (const b of document.querySelectorAll('[data-song]')) b.addEventListener('click', () => { setRiff(Number(b.dataset.song)); persist(); });
function quiet() { stop(); context?.suspend().catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (document.hidden) quiet(); });
window.addEventListener('pagehide', quiet);
document.addEventListener('keydown', event => { if (event.key === 'Escape') stop(); });
updateSpeed(); setRiff(song);
