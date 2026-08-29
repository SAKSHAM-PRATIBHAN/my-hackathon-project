const text = 'The art of living lies less in eliminating our troubles than in growing with them. Every new beginning comes from some other beginning’s end, and the future belongs to those who are brave enough to begin.';
const passage = document.querySelector('#passage');
const input = document.querySelector('#typing-input');
const youProgress = document.querySelector('#you-progress');
const opponentProgress = document.querySelector('#opponent-progress');
const youPercent = document.querySelector('#you-percent');
const opponentPercent = document.querySelector('#opponent-percent');
const wpm = document.querySelector('#wpm');
const opponentWpm = document.querySelector('#opponent-wpm');
const accuracy = document.querySelector('#accuracy');
const wordCount = document.querySelector('#word-count');
let startedAt = null, mistakes = 0, raceOver = false, opponent = 18;
const totalWords = text.trim().split(/\s+/).length;
wordCount.textContent = `0 / ${totalWords} WORDS`;

function render() {
  const typed = input.value;
  passage.innerHTML = [...text].map((char, i) => {
    if (i < typed.length) return `<span class="${typed[i] === char ? 'typed' : 'wrong'}">${char}</span>`;
    if (i === typed.length) return `<span class="current">${char}</span>`;
    return char;
  }).join('');
  const correct = [...typed].filter((char, i) => char === text[i]).length;
  const pct = Math.min(100, typed.length / text.length * 100);
  const acc = typed.length ? Math.round(correct / typed.length * 100) : 100;
  const completedWords = typed.trim() ? typed.trim().split(/\s+/).length : 0;
  youProgress.style.width = `${pct}%`;
  youPercent.textContent = `${Math.round(pct)}%`;
  accuracy.textContent = `${acc}% ACCURACY`;
  wordCount.textContent = `${Math.min(completedWords, totalWords)} / ${totalWords} WORDS`;
  if (startedAt) {
    const elapsed = (Date.now() - startedAt) / 60000;
    wpm.textContent = elapsed > 0 ? Math.max(0, Math.round((correct / 5) / elapsed)) : 0;
  }
  if (typed.length >= text.length && !raceOver) finish();
}
function finish() { raceOver = true; input.disabled = true; input.value = input.value.slice(0, text.length); render(); setTimeout(() => alert(`Race complete! You finished at ${wpm.textContent} WPM with ${accuracy.textContent.replace(' ACCURACY','')}.`), 100); }
input.addEventListener('input', () => { if (!startedAt && input.value.length) startedAt = Date.now(); render(); });
document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') input.focus(); });
setInterval(() => { if (!raceOver && opponent < 96) { opponent += Math.random() * 1.1; opponentProgress.style.width = `${opponent}%`; opponentPercent.textContent = `${Math.round(opponent)}%`; opponentWpm.textContent = 78 + Math.floor(Math.random()*9); } }, 1350);
document.querySelector('#new-race').addEventListener('click', () => { input.value=''; input.disabled=false; startedAt=null; raceOver=false; opponent=18; wpm.textContent='0'; opponentProgress.style.width='18%'; opponentPercent.textContent='18%'; input.focus(); render(); });
document.querySelector('.copy-btn').addEventListener('click', async () => { try { await navigator.clipboard.writeText('RACE-928'); } catch {} const toast=document.querySelector('#toast'); toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),1800); });
render(); opponentProgress.style.width = '18%';
