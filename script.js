// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Halide-tuning lab widget
// Models CsPb(Cl(1-x)Br(x))3 : x = 0 -> pure chloride (~2.95 eV, ~420nm, violet)
//                              x = 1 -> pure bromide (~2.25 eV, ~530nm to  green)
const slider = document.getElementById('labSlider');
const glow = document.getElementById('labGlow');
const formula = document.getElementById('labFormula');
const evOut = document.getElementById('labEv');
const nmOut = document.getElementById('labNm');

const VIOLET = [90, 95, 224];   // rgb for CsPbCl3 end
const GREEN  = [63, 143, 95];   // rgb for CsPbBr3 end

function lerp(a, b, t) { return a + (b - a) * t; }

function updateLab(percent) {
  const x = percent / 100; // bromide fraction
  const cl = (1 - x).toFixed(2);
  const br = x.toFixed(2);

  const eV = lerp(2.95, 2.25, x).toFixed(2);
  const nm = Math.round(lerp(420, 530, x));

  const r = Math.round(lerp(VIOLET[0], GREEN[0], x));
  const g = Math.round(lerp(VIOLET[1], GREEN[1], x));
  const b = Math.round(lerp(VIOLET[2], GREEN[2], x));

  glow.style.background = `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 60%), rgb(${r} ${g} ${b})`;
  formula.innerHTML = `CsPb(Cl<sub>${cl}</sub>Br<sub>${br}</sub>)<sub>3</sub>`;
  evOut.textContent = eV;
  nmOut.textContent = `~${nm}`;
}

if (slider) {
  slider.addEventListener('input', (e) => updateLab(Number(e.target.value)));
  updateLab(Number(slider.value));
}
