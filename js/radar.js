/* =========================================================================
   Interactive Inline SVG Polar / Radar Chart (Zero Dependencies)
   ========================================================================= */

(function (global) {
  'use strict';

  const BQC = (global.BQC = global.BQC || {});

  let dismissBound = false;

  function hideRadarTooltip() {
    const tooltip = document.getElementById('radar-tooltip');
    if (tooltip) {
      tooltip.classList.add('hidden');
    }
  }

  function showRadarTooltip(anchorEl, axisName, userVal, targetVal, targetName) {
    const tooltip = document.getElementById('radar-tooltip');
    const svg = document.getElementById('radar-svg');
    if (!tooltip || !svg || !anchorEl) return;

    const container = svg.parentElement;
    const containerRect = container.getBoundingClientRect();
    const anchorRect = anchorEl.getBoundingClientRect();

    document.getElementById('tooltip-axis').textContent = axisName;
    document.getElementById('tooltip-user').textContent = `${userVal} / 100`;
    document.getElementById('tooltip-target-label').textContent = `${targetName}:`;
    document.getElementById('tooltip-target').textContent = `${targetVal} / 100`;

    // Unhide first so offsetWidth/offsetHeight reflect actual dimensions
    tooltip.classList.remove('hidden');

    const tipWidth = tooltip.offsetWidth || 150;
    const tipHeight = tooltip.offsetHeight || 72;

    const centerX = anchorRect.left + anchorRect.width / 2 - containerRect.left;
    const centerY = anchorRect.top + anchorRect.height / 2 - containerRect.top;

    const maxLeft = Math.max(8, containerRect.width - tipWidth - 8);
    const left = Math.min(maxLeft, Math.max(8, centerX - tipWidth / 2));

    let top = centerY - tipHeight - 14;
    if (top < 4) {
      top = Math.min(containerRect.height - tipHeight - 4, centerY + 14);
    }

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(4, top)}px`;
  }

  function bindGlobalDismiss() {
    if (dismissBound) return;
    dismissBound = true;

    document.addEventListener('pointerdown', (e) => {
      if (!e.target || !e.target.closest || !e.target.closest('.radar-vertex')) {
        hideRadarTooltip();
      }
    });
  }

  function renderRadarChart({ svgEl, userVector, targetVector, targetName, colorObj, axes }) {
    if (!svgEl || !userVector || !targetVector || !colorObj || !axes) return;

    bindGlobalDismiss();
    hideRadarTooltip();

    const cx = 170;
    const cy = 155;
    const maxR = 105;
    const levels = [25, 50, 75, 100];

    const getPoint = (axisIdx, value) => {
      const angle = (Math.PI * 2 * axisIdx) / axes.length - Math.PI / 2;
      const r = (value / 100) * maxR;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle)
      };
    };

    let html = '';

    // 1. Concentric hexagonal grid rings
    levels.forEach(lvl => {
      const pts = axes
        .map((_, i) => {
          const p = getPoint(i, lvl);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        })
        .join(' ');
      html += `<polygon points="${pts}" fill="none" stroke="#263042" stroke-width="1" />`;
    });

    // 2. Axis spokes & labels
    axes.forEach((axis, i) => {
      const end = getPoint(i, 100);
      html += `<line x1="${cx}" y1="${cy}" x2="${end.x.toFixed(1)}" y2="${end.y.toFixed(1)}" stroke="#263042" stroke-width="1" />`;

      const labelPt = getPoint(i, 122);
      let anchor = 'middle';
      if (labelPt.x < cx - 15) anchor = 'end';
      else if (labelPt.x > cx + 15) anchor = 'start';

      html += `
        <text x="${labelPt.x.toFixed(1)}" y="${(labelPt.y + 4).toFixed(1)}"
              text-anchor="${anchor}" fill="#CBD5E1" font-size="11" font-weight="600" font-family="Inter, sans-serif">
          ${axis.short}
        </text>
      `;
    });

    // 3. Dashed overlay polygon + 4. Solid user polygon with smooth entrance
    const targetPts = targetVector
      .map((v, i) => {
        const p = getPoint(i, v);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');
    const userPts = userVector
      .map((v, i) => {
        const p = getPoint(i, v);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');

    html += `<g class="radar-animate-in">`;
    html += `<polygon points="${targetPts}" fill="none" stroke="#E2E8F0" stroke-width="1.8" stroke-dasharray="5,4" opacity="0.75" />`;
    html += `<polygon points="${userPts}" fill="${colorObj.glowRgba}" stroke="${colorObj.textHex}" stroke-width="2.5" stroke-linejoin="round" />`;

    // 5. Interactive vertices (event listeners bound cleanly below)
    userVector.forEach((v, i) => {
      const p = getPoint(i, v);
      html += `
        <circle class="radar-vertex"
                tabindex="0"
                role="button"
                aria-label="${axes[i].name}: Your score ${v}, ${targetName} ${targetVector[i]}"
                data-axis-idx="${i}"
                cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5"
                fill="${colorObj.textHex}" stroke="#0B0D12" stroke-width="1.5" />
      `;
    });
    html += `</g>`;

    svgEl.innerHTML = html;

    // Bind safe DOM listeners without inline string interpolation
    const vertices = svgEl.querySelectorAll('.radar-vertex');
    vertices.forEach(circle => {
      const idx = Number.parseInt(circle.getAttribute('data-axis-idx'), 10);
      const axisName = axes[idx].name;
      const userVal = userVector[idx];
      const targetVal = targetVector[idx];

      const triggerShow = () => {
        showRadarTooltip(circle, axisName, userVal, targetVal, targetName);
      };

      circle.addEventListener('mouseenter', triggerShow);
      circle.addEventListener('focus', triggerShow);
      circle.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerShow();
      });
      circle.addEventListener('mouseleave', hideRadarTooltip);
      circle.addEventListener('blur', hideRadarTooltip);
    });
  }

  BQC.RADAR = {
    renderRadarChart,
    hideRadarTooltip
  };
})(window);
