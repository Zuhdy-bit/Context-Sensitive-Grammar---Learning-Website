const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mainNav.classList.remove('open')));

// Simulator derivasi production rule
let currentStep = 0;
const steps = [...document.querySelectorAll('.step')];
const stepCount = document.getElementById('stepCount');
const demoResult = document.getElementById('demoResult');
function showStep(index) {
  currentStep = Math.max(0, Math.min(2, index));
  steps.forEach((step, i) => step.classList.toggle('active', i === currentStep));
  stepCount.textContent = `${currentStep + 1} / 3`;
  demoResult.textContent = [
    'Simbol awal: S.',
    'Aturan S → aAb menghasilkan rangkaian aAb.',
    'Konteks a dan b terpenuhi: A dapat diganti menjadi c. Hasil akhir: acb.'
  ][currentStep];
  document.getElementById('prevStep').disabled = currentStep === 0;
  document.getElementById('nextStep').disabled = currentStep === 2;
}
document.getElementById('prevStep').addEventListener('click', () => showStep(currentStep - 1));
document.getElementById('nextStep').addEventListener('click', () => showStep(currentStep + 1));
showStep(0);

// Pemeriksa pola a^n b^n c^n
function checkLanguage(value) {
  const s = value.trim();
  const match = s.match(/^(a+)(b+)(c+)$/);
  if (!match) return false;
  return match[1].length === match[2].length && match[2].length === match[3].length;
}
function runCheck() {
  const value = document.getElementById('stringInput').value;
  const result = document.getElementById('checkResult');
  if (checkLanguage(value)) {
    result.textContent = `✓ "${value}" valid: jumlah a, b, dan c sama serta urutannya benar.`;
    result.style.color = 'var(--green)';
  } else {
    result.textContent = `✕ "${value}" tidak cocok dengan pola aⁿbⁿcⁿ (n ≥ 1).`;
    result.style.color = 'var(--magenta)';
  }
}
document.getElementById('checkString').addEventListener('click', runCheck);
document.getElementById('stringInput').addEventListener('keydown', e => { if (e.key === 'Enter') runCheck(); });

// Animasi kepala baca/tulis pada pita LBA (demonstrasi batas tape)
const head = document.getElementById('tapeHead');
const tapeStatus = document.getElementById('tapeStatus');
const positions = [
  {left:'calc(50% - 107px)', text:'Membaca simbol pertama: a.'},
  {left:'calc(50% - 69px)', text:'Bergerak ke sel berikutnya: a.'},
  {left:'calc(50% - 31px)', text:'Membaca kelompok simbol b.'},
  {left:'calc(50% + 7px)', text:'Memeriksa simbol b berikutnya.'},
  {left:'calc(50% + 45px)', text:'Membaca kelompok simbol c.'},
  {left:'calc(50% + 83px)', text:'Memeriksa simbol c terakhir di dalam batas.'}
];
let tapeIndex = 0, tapeTimer = null;
function resetTape() {
  clearInterval(tapeTimer); tapeTimer = null; tapeIndex = 0;
  head.style.left = positions[0].left;
  tapeStatus.textContent = 'Kepala baca/tulis berada di awal input. Area kerja tetap di antara penanda batas.';
}
function runTape() {
  clearInterval(tapeTimer); tapeIndex = 0;
  head.style.left = positions[0].left;
  tapeStatus.textContent = positions[0].text;
  tapeTimer = setInterval(() => {
    tapeIndex++;
    if (tapeIndex >= positions.length) {
      clearInterval(tapeTimer); tapeTimer = null;
      tapeStatus.textContent = 'Selesai: kepala tetap berada di dalam batas pita LBA.';
      return;
    }
    head.style.left = positions[tapeIndex].left;
    tapeStatus.textContent = positions[tapeIndex].text;
  }, 850);
}
document.getElementById('runTape').addEventListener('click', runTape);
document.getElementById('resetTape').addEventListener('click', resetTape);
resetTape();
