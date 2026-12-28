{
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

  // Split a title over one or two lines and pick a size that fits the sign.
  const marquee = title => {
    const words = title.split(' ');
    let lines = [title];
    if (title.length > 9 && words.length > 1) {
      let cut = 1, gap = Infinity;
      for (let i = 1; i < words.length; i++) {
        const d = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length);
        if (d < gap) { gap = d; cut = i; }
      }
      lines = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
    }
    const longest = Math.max(...lines.map(l => l.length));
    const size = Math.min(lines.length > 1 ? 40 : 52, 252 / (longest * 0.74));
    const mid = 57;
    return lines.map((l, i) => {
      const y = mid + (i - (lines.length - 1) / 2) * size * 0.98 + size * 0.36;
      return `<text x="160" y="${y.toFixed(1)}" font-size="${size.toFixed(1)}">${esc(l)}</text>`;
    }).join('');
  };

  const isNew = added => {
    const days = (Date.now() - new Date(added + 'T00:00:00')) / 864e5;
    return days < 30;
  };

  const best = key => {
    if (!key) return 0;
    try { return Number(JSON.parse(localStorage.getItem(key))) || 0; } catch (e) { return 0; }
  };

  const star = Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 27 : 34, a = i * Math.PI / 12;
    return (292 + r * Math.cos(a)).toFixed(1) + ',' + (18 + r * Math.sin(a)).toFixed(1);
  }).join(' ');

  const cabinet = (g, i) => `
<svg viewBox="0 0 350 600" aria-hidden="true">
  <defs>
    <linearGradient id="m${i}" x2="0" y2="1"><stop stop-color="#fffdf2"/><stop offset="1" stop-color="#ffe08a"/></linearGradient>
    <linearGradient id="g${i}" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".34"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="s${i}"><rect x="46" y="142" width="228" height="171" rx="12"/></clipPath>
  </defs>
  <path d="M20 588h296l70 26H70z" fill="#000" opacity=".3"/>
  <!-- side -->
  <path d="M300 12l34 16v96l-14 22v176l20 34v44l-16 16v172l-24 4z" fill="${esc(g.cabinet)}"/>
  <path d="M300 12l34 16v96l-14 22v176l20 34v44l-16 16v172l-24 4z" fill="#000" opacity=".38"/>
  <!-- front -->
  <path d="M20 12h280v580H20z" fill="${esc(g.cabinet)}"/>
  <path d="M20 12h9v580h-9z" fill="#fff" opacity=".28"/>
  <!-- marquee -->
  <rect x="14" y="8" width="292" height="98" rx="8" fill="#2b1220"/>
  <rect x="22" y="16" width="276" height="82" rx="4" fill="url(#m${i})"/>
  <rect class="glow" x="22" y="16" width="276" height="82" rx="4" fill="#fff"/>
  <g font-family="Bungee,Impact,sans-serif" text-anchor="middle" fill="#2b1220">${marquee(g.title)}</g>
  <!-- screen -->
  <path d="M29 114h262v218H29z" fill="#160a12"/>
  <path d="M29 114h262l-14 26H43z" fill="#3a2130"/>
  <path d="M29 332h262l-14-16H43z" fill="#4b2c3e"/>
  <image href="/games/${esc(g.slug)}/cover.jpg" x="46" y="142" width="228" height="171" preserveAspectRatio="xMidYMid slice" clip-path="url(#s${i})"/>
  <path d="M46 142h150l-92 171H46z" fill="url(#g${i})" clip-path="url(#s${i})"/>
  <!-- control panel -->
  <path d="M20 334h280l16 50H4z" fill="${esc(g.trim)}"/>
  <path d="M4 384h312v20H4z" fill="${esc(g.trim)}"/>
  <path d="M4 384h312v20H4z" fill="#000" opacity=".28"/>
  <path d="M20 334h280l1.500 5H18.500z" fill="#fff" opacity=".5"/>
  <ellipse cx="86" cy="366" rx="25" ry="9" fill="#2b1220"/>
  <g class="stick"><path d="M82 324h8v42h-8z" fill="#cfd3d8"/><circle cx="86" cy="318" r="16" fill="#e5432d"/><circle cx="80" cy="312" r="5" fill="#fff" opacity=".75"/></g>
  ${[['#ffcf33', 178, 364], ['#fff', 216, 354], ['#3b7bff', 254, 364]].map(([c, x, y]) =>
    `<ellipse cx="${x}" cy="${y + 4}" rx="15" ry="8" fill="#2b1220"/><ellipse cx="${x}" cy="${y}" rx="13" ry="7" fill="${c}"/>`).join('')}
  <!-- lower body -->
  <path d="M20 404h280v14H20z" fill="#000" opacity=".25"/>
  <path d="M29 540l271-64v26L29 566z" fill="${esc(g.trim)}"/>
  <path d="M29 572l271-64v12L29 584z" fill="#fff" opacity=".85"/>
  <path d="M20 578h280v14H20z" fill="#2b1220"/>
  <!-- play button -->
  <rect x="70" y="436" width="180" height="70" rx="14" fill="#2b1220"/>
  <g class="press"><rect x="76" y="436" width="168" height="58" rx="11" fill="#ffcf33"/><rect x="76" y="436" width="168" height="8" rx="4" fill="#fff" opacity=".55"/>
  <text x="160" y="477" font-family="Bungee,Impact,sans-serif" font-size="34" text-anchor="middle" fill="#2b1220">Play</text></g>
  ${g.added && isNew(g.added) ? `<g transform="rotate(10 292 18)"><polygon points="${star}" fill="#3b7bff"/><text x="292" y="24" font-family="Bungee,Impact,sans-serif" font-size="17" text-anchor="middle" fill="#fff">New</text></g>` : ''}
</svg>`;

  const sheeted = label => `
<svg viewBox="0 0 350 600" aria-hidden="true">
  <path d="M20 588h296l70 26H70z" fill="#000" opacity=".3"/>
  <path d="M24 560h276v32H24zM300 560h26v26l-26 6z" fill="#2b1220"/>
  <path d="M300 14c20 2 34 10 36 26l2 92-12 30 2 150 16 40 4 218c-10 10-18-4-26 4-8 6-14 2-22 6z" fill="#c9b48d"/>
  <path d="M26 12c80-9 190-9 274 2l2 100-2 214 14 60-10 192c-16 10-24-6-42 2-20 9-30-7-50 1-22 9-32-7-54 0-20 8-34-8-54 1-20 8-34-6-48 1-16 7-28-2-44-1L8 392l14-64 2-210z" fill="#f3e4c2"/>
  <path d="M8 392l14-64c90 16 190 16 278 0l14 60c-90 20-216 22-306 4z" fill="#fff6df"/>
  <g fill="none" stroke="#d3be95" stroke-width="7" stroke-linecap="round">
    <path d="M62 40c-8 90 4 180-6 270"/><path d="M262 34c10 100-6 190 6 282"/>
    <path d="M58 430c-10 50 0 90-8 140"/><path d="M118 440c-6 40 6 80 0 126"/><path d="M212 440c8 46-4 84 4 130"/><path d="M270 426c10 50-2 100 6 142"/>
  </g>
  <path d="M24 12c80-9 190-9 276 2l0 14c-90-10-190-10-276-2z" fill="#fff" opacity=".7"/>
  ${label ? `<path d="M96 150l64-34 64 34" fill="none" stroke="#2b1220" stroke-width="4"/>
  <g transform="rotate(-3 160 200)"><rect x="66" y="152" width="196" height="104" rx="6" fill="#a87b45"/><rect x="60" y="146" width="196" height="104" rx="6" fill="#d9a865"/>
  <g font-family="Bungee,Impact,sans-serif" text-anchor="middle" fill="#2b1220"><text x="158" y="190" font-size="28">Coming</text><text x="158" y="224" font-size="28">next</text></g></g>` : ''}
</svg>`;

  const hall = document.getElementById('hall');
  const empty = Math.max(1, 3 - GAMES.length);

  hall.innerHTML = GAMES.map((g, i) => {
    const score = best(g.bestScoreKey);
    return `<li><a class="cab" href="/games/${esc(g.slug)}/" aria-label="Play ${esc(g.title)}">${cabinet(g, i)}</a>
<div class="card"><h3>${esc(g.title)}</h3><p>${esc(g.about)}</p><p class="how">${g.controls.map(esc).join(', ')}</p>${score ? `<p class="best">Your best: ${score.toLocaleString()}</p>` : ''}</div></li>`;
  }).join('') + Array.from({ length: empty }, (_, i) => i
    ? `<li class="extra" aria-hidden="true"><div class="cab">${sheeted(false)}</div></li>`
    : `<li><div class="cab">${sheeted(true)}</div><div class="card"><h3>Next game</h3><p>Still being built. Come back soon to see what’s under the sheet.</p></div></li>`
  ).join('');

  // The floor line meets the cabinets just above their feet, whatever size they're drawn.
  const line = () => {
    const cab = hall.querySelector('.cab');
    if (cab) hall.style.setProperty('--foot', cab.offsetWidth * 600 / 350 * 0.925 + 'px');
  };
  const watch = new ResizeObserver(line);
  watch.observe(hall);
  // Coming back from a game with the Back button should show a new best score.
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
}
