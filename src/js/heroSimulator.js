/**
 * The Unique Arts - Hero Signage Illumination Simulator
 * Allows visitors to toggle between day and night illumination.
 */

export function initHeroSimulator() {
  const stage = document.getElementById('hero-sim-stage');
  const dayBtn = document.getElementById('sim-btn-day');
  const nightBtn = document.getElementById('sim-btn-night');
  const modeSpec = document.getElementById('sim-spec-mode');
  const lumenSpec = document.getElementById('sim-spec-lumens');

  if (!stage || !dayBtn || !nightBtn) return;

  function setMode(mode) {
    if (mode === 'night') {
      stage.classList.remove('day-mode');
      stage.classList.add('night-mode');
      dayBtn.classList.remove('active');
      nightBtn.classList.add('active');
      if (modeSpec) modeSpec.textContent = "Night Backlit Glow (Active)";
      if (lumenSpec) lumenSpec.textContent = "Samsung IP67 LEDs @ 100% Output";
    } else {
      stage.classList.remove('night-mode');
      stage.classList.add('day-mode');
      nightBtn.classList.remove('active');
      dayBtn.classList.add('active');
      if (modeSpec) modeSpec.textContent = "Daylight Contrast View";
      if (lumenSpec) lumenSpec.textContent = "High-Contrast Matte ACP & Acrylic";
    }
  }

  dayBtn.addEventListener('click', () => setMode('day'));
  nightBtn.addEventListener('click', () => setMode('night'));

  // Default to night illumination glow
  setMode('night');
}
