/* ==========================================================================
   HH GOA 2026 GRAPHIC GENERATOR & HACKER PASS
   Official hhgoa.com & Real-Time Studio Pass Engine
   ========================================================================== */

let currentFormat = 'B';
let uploadedImage = null;
let goaBgImage = new Image();

let photoTransform = {
  scale: 1.0,
  panX: 0,
  panY: 0,
  rotation: 0,
  filter: 'none'
};

let themePreset = 'party-rave';
let frameStyle = 'emerald-goa';

const GOA_BUILDER_TITLES = [
  "Cashew-Powered Beach Rave Architect",
  "Anjuna Sunset Protocol Legend",
  "Susegad Feni-Fueled Sol-Dev",
  "Vagator Nightclub ZK Wizard",
  "Baga Palm Tree Prompt DJ",
  "Palolem Rave Smart Contract Alchemist",
  "Calangute Beach Barcode Crusher",
  "Chapora Fort Cypherpunk Degen",
  "Dudhsagar Wave Tokenomics Strategist",
  "Morjim Coconut Agent Builder",
  "Candolim Sunset VIP Hacker",
  "Panjim Zero-Knowledge Party Lead"
];

document.addEventListener('DOMContentLoaded', () => {
  startRealtimeClock();
  initCanvas();
  loadAssets();
  setupEventListeners();
  setup3DTiltEffect();
  loadSampleAvatar();
});

// Live Ticking Real-Time Clock
function startRealtimeClock() {
  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const clockElem = document.getElementById('clock-text');
    if (clockElem) {
      clockElem.innerText = `${hours}:${minutes} ${ampm}`;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);
}

const canvas = document.getElementById('main-canvas');
const ctx = canvas.getContext('2d');

function initCanvas() {
  if (currentFormat === 'B') {
    canvas.width = 1200;
    canvas.height = 1600;
  } else {
    canvas.width = 2000;
    canvas.height = 2000;
  }
}

function loadAssets() {
  goaBgImage.src = './assets/goa_beach_bg.png';
  goaBgImage.onload = () => renderCanvas();
}

function setupEventListeners() {
  const photoInput = document.getElementById('photo-input');
  const dropZone = document.getElementById('drop-zone');

  photoInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  });

  // Mouse Drag Canvas Viewport for Photo Panning
  const wrapper = document.getElementById('canvas-wrapper');
  let isDragging = false;
  let startX, startY;

  wrapper.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging || !uploadedImage) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    photoTransform.panX += dx * 1.8;
    photoTransform.panY += dy * 1.8;
    startX = e.clientX;
    startY = e.clientY;
    renderCanvas();
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch Drag
  wrapper.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging || !uploadedImage || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    photoTransform.panX += dx * 2.0;
    photoTransform.panY += dy * 2.0;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    renderCanvas();
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });
}

// 3D Tilt Effect on Preview Card Hover
function setup3DTiltEffect() {
  const wrapper = document.getElementById('canvas-wrapper');
  if (!wrapper) return;

  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / rect.height) * 14;
    const rotateY = (x / rect.width) * 14;

    wrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  wrapper.addEventListener('mouseleave', () => {
    wrapper.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1.0)';
  });
}

// Upload Handling
async function handleFileUpload(file) {
  showToast('Processing photo...');

  const fileName = file.name.toLowerCase();
  if (fileName.endsWith('.heic') || fileName.endsWith('.heif')) {
    try {
      if (typeof heic2any !== 'undefined') {
        const convertedBlob = await heic2any({ blob: file, toType: 'image/jpeg' });
        loadImageBlob(convertedBlob);
        return;
      }
    } catch (err) {
      console.warn("HEIC fallback:", err);
    }
  }

  loadImageBlob(file);
}

function loadImageBlob(blobOrFile) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      uploadedImage = img;
      photoTransform.panX = 0;
      photoTransform.panY = 0;
      photoTransform.scale = 1.0;
      photoTransform.rotation = 0;
      document.getElementById('zoom-slider').value = 1.0;
      document.getElementById('zoom-val').innerText = '1.0x';
      renderCanvas();
      showToast('Photo loaded!');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(blobOrFile);
}

function loadSampleAvatar() {
  const img = new Image();
  img.onload = () => {
    uploadedImage = img;
    renderCanvas();
  };
  img.src = './assets/sample_hacker_avatar.png';
}

function switchFormat(format) {
  currentFormat = format;
  document.getElementById('btn-format-a').classList.toggle('active', format === 'A');
  document.getElementById('btn-format-b').classList.toggle('active', format === 'B');

  document.getElementById('format-a-fields').style.display = format === 'A' ? 'block' : 'none';
  document.getElementById('format-b-fields').style.display = format === 'B' ? 'block' : 'none';
  document.getElementById('lanyard-strap').style.opacity = format === 'B' ? '1' : '0';

  initCanvas();
  renderCanvas();
}

function updatePhotoTransform() {
  const zoomVal = parseFloat(document.getElementById('zoom-slider').value);
  photoTransform.scale = zoomVal;
  document.getElementById('zoom-val').innerText = zoomVal.toFixed(1) + 'x';
  renderCanvas();
}

function panPhoto(dx, dy) {
  photoTransform.panX += dx;
  photoTransform.panY += dy;
  renderCanvas();
}

function rotatePhoto(deg) {
  photoTransform.rotation = (photoTransform.rotation + deg) % 360;
  renderCanvas();
}

function setFilter(filterName, btn) {
  photoTransform.filter = filterName;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCanvas();
}

function setThemePreset(theme, chip) {
  themePreset = theme;
  document.querySelectorAll('.theme-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  renderCanvas();
}

function setFrameStyle(style, chip) {
  frameStyle = style;
  document.querySelectorAll('.frame-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  renderCanvas();
}

function generateRandomTitle() {
  const idx = Math.floor(Math.random() * GOA_BUILDER_TITLES.length);
  document.getElementById('builder-title').value = GOA_BUILDER_TITLES[idx];
  renderCanvas();
}

// ==========================================================================
// RENDER ENGINE (HTML5 Canvas)
// ==========================================================================
function renderCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (currentFormat === 'B') {
    renderFormatB();
  } else {
    renderFormatA();
  }
}

// --------------------------------------------------------------------------
// FORMAT B: Real 3D Physical PVC Event Badge & Pass (1200 x 1600)
// --------------------------------------------------------------------------
function renderFormatB() {
  const w = canvas.width;
  const h = canvas.height;

  // 1. Base Canvas Background: Deep Emerald Ocean
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#021a0f');
  bgGrad.addColorStop(0.5, '#064e3b');
  bgGrad.addColorStop(1, '#01120a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  if (goaBgImage.complete && goaBgImage.naturalWidth > 0) {
    ctx.globalAlpha = 0.28;
    ctx.drawImage(goaBgImage, 0, 0, w, h);
    ctx.globalAlpha = 1.0;
  }

  // Theme Colors
  let headerBg, accentBorder, stickerBg, tierBg;
  if (themePreset === 'anjuna-neon') {
    headerBg = '#00f0ff';
    accentBorder = '#00f0ff';
    stickerBg = '#ff007f';
    tierBg = '#a855f7';
  } else if (themePreset === 'emerald-vip') {
    headerBg = '#ffea00';
    accentBorder = '#ffea00';
    stickerBg = '#ff007f';
    tierBg = '#064e3b';
  } else if (themePreset === 'degen-rave') {
    headerBg = '#ff007f';
    accentBorder = '#ff007f';
    stickerBg = '#ffea00';
    tierBg = '#1e1b4b';
  } else { // party-rave
    headerBg = '#ffea00';
    accentBorder = '#ffea00';
    stickerBg = '#ff007f';
    tierBg = '#ffea00';
  }

  // Real PVC Badge Card Outer Glow
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 20;

  ctx.strokeStyle = accentBorder;
  ctx.lineWidth = 12;
  roundRect(ctx, 30, 30, w - 60, h - 60, 38, false, true);
  ctx.restore();

  // Inner Dark Emerald PVC Body
  ctx.fillStyle = 'rgba(2, 31, 17, 0.96)';
  roundRect(ctx, 40, 40, w - 80, h - 80, 32, true, false);

  // Holographic Specular Plastic Shine
  ctx.save();
  const holoGrad = ctx.createLinearGradient(0, 0, w, h);
  holoGrad.addColorStop(0, 'rgba(255, 234, 0, 0.1)');
  holoGrad.addColorStop(0.45, 'rgba(255, 0, 127, 0.15)');
  holoGrad.addColorStop(0.55, 'rgba(0, 240, 255, 0.12)');
  holoGrad.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
  ctx.fillStyle = holoGrad;
  roundRect(ctx, 40, 40, w - 80, h - 80, 32, true, false);
  ctx.restore();

  // 2. Metallic Grommet Punch Hole at Top Center
  const grommetX = w / 2;
  const grommetY = 85;

  ctx.save();
  ctx.fillStyle = '#021a0f';
  roundRect(ctx, grommetX - 55, grommetY - 14, 110, 28, 14, true, false);

  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 4;
  roundRect(ctx, grommetX - 55, grommetY - 14, 110, 28, 14, false, true);
  ctx.restore();

  // 3. Header Section
  ctx.fillStyle = headerBg;
  roundRectTop(ctx, 40, 120, w - 80, 130, 32, true);

  // Header Title Text
  ctx.fillStyle = '#021a0f';
  ctx.font = '900 52px "Bebas Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HACKER         HOUSE', w / 2, 192);

  // Hot Pink Devanagari Goa Sticker Overlay
  ctx.save();
  ctx.translate(w / 2, 178);
  ctx.rotate(-0.08);
  ctx.fillStyle = stickerBg;
  roundRect(ctx, -75, -34, 150, 68, 16, true, false);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  roundRect(ctx, -75, -34, 150, 68, 16, false, true);

  ctx.fillStyle = stickerBg === '#ffea00' ? '#021a0f' : '#ffffff';
  ctx.font = '800 42px "Rozha One", serif';
  ctx.textAlign = 'center';
  ctx.fillText('गोवा', 0, 14);
  ctx.restore();

  // Sub-header Text
  ctx.fillStyle = '#021a0f';
  ctx.font = '800 17px "Space Mono", monospace';
  ctx.fillText('GOA, INDIA  •  28 – 31 OCT 2026  •  OFFICIAL HACKATHON PASS', w / 2, 236);

  // 4. FULL BUILDER PHOTO AREA
  const photoX = 170;
  const photoY = 265;
  const photoW = 860;
  const photoH = 740;
  const photoRadius = 24;

  ctx.save();
  roundRect(ctx, photoX, photoY, photoW, photoH, photoRadius, false, false);
  ctx.clip();

  ctx.fillStyle = '#064e3b';
  ctx.fillRect(photoX, photoY, photoW, photoH);

  if (uploadedImage && uploadedImage.complete && uploadedImage.naturalWidth > 0) {
    ctx.save();
    const centerX = photoX + photoW / 2 + photoTransform.panX;
    const centerY = photoY + photoH / 2 + photoTransform.panY;
    ctx.translate(centerX, centerY);

    if (photoTransform.rotation !== 0) {
      ctx.rotate((photoTransform.rotation * Math.PI) / 180);
    }

    applyCanvasFilter(ctx, photoTransform.filter);

    const imgAspect = uploadedImage.naturalWidth / uploadedImage.naturalHeight;
    const slotAspect = photoW / photoH;
    let drawW, drawH;

    if (imgAspect > slotAspect) {
      drawH = photoH * photoTransform.scale;
      drawW = drawH * imgAspect;
    } else {
      drawW = photoW * photoTransform.scale;
      drawH = drawW / imgAspect;
    }

    ctx.drawImage(uploadedImage, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    ctx.fillStyle = '#ffea00';
    ctx.font = '700 32px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('UPLOAD PHOTO ABOVE', photoX + photoW / 2, photoY + photoH / 2);
  }

  ctx.restore();

  // Photo Frame Outer Accent Border
  ctx.strokeStyle = accentBorder;
  ctx.lineWidth = 6;
  roundRect(ctx, photoX, photoY, photoW, photoH, photoRadius, false, true);

  // Floating Party Badges on Photo Corners
  ctx.save();
  ctx.translate(photoX + 25, photoY + 25);
  ctx.fillStyle = '#ff007f';
  roundRect(ctx, 0, 0, 160, 36, 18, true, false);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  roundRect(ctx, 0, 0, 160, 36, 18, false, true);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 13px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('🪩 SUNSET RAVE', 80, 23);
  ctx.restore();

  ctx.save();
  ctx.translate(photoX + photoW - 175, photoY + 25);
  ctx.fillStyle = '#ffea00';
  roundRect(ctx, 0, 0, 150, 36, 18, true, false);
  ctx.strokeStyle = '#021a0f';
  ctx.lineWidth = 2;
  roundRect(ctx, 0, 0, 150, 36, 18, false, true);
  ctx.fillStyle = '#021a0f';
  ctx.font = '800 13px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('🍸 FENI SQUAD', 75, 23);
  ctx.restore();

  // 5. Details Section (Name, Handle, Title, Stack, Tier)
  const name = (document.getElementById('builder-name').value || 'ALEX RIVERA').toUpperCase();
  const handle = document.getElementById('builder-handle').value || '@alex_sol_dev';
  const stack = document.getElementById('builder-stack').value || 'Solana • Rust • AI';
  const title = document.getElementById('builder-title').value || 'Cashew-Powered Beach Rave Architect';
  const tier = document.getElementById('badge-tier').value || 'ALL-ACCESS VIP';

  // Builder Name
  ctx.fillStyle = '#ffea00';
  ctx.font = '900 68px "Bebas Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(name, w / 2, 1070);

  // Social Handle Tag
  ctx.fillStyle = 'rgba(255, 234, 0, 0.12)';
  roundRect(ctx, w / 2 - 210, 1095, 420, 48, 24, true, false);
  ctx.strokeStyle = 'rgba(255, 234, 0, 0.35)';
  ctx.lineWidth = 2;
  roundRect(ctx, w / 2 - 210, 1095, 420, 48, 24, false, true);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 24px "Space Mono", monospace';
  ctx.fillText('𝕏 ' + handle, w / 2, 1128);

  // Party Title Box
  ctx.fillStyle = 'rgba(255, 0, 127, 0.18)';
  roundRect(ctx, 120, 1170, w - 240, 72, 16, true, false);
  ctx.strokeStyle = '#ff007f';
  ctx.lineWidth = 3;
  roundRect(ctx, 120, 1170, w - 240, 72, 16, false, true);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('⚡ ' + title, w / 2, 1214);

  // Primary Stack Tag
  ctx.fillStyle = '#fef08a';
  ctx.font = '600 22px "Space Mono", monospace';
  ctx.fillText('PRIMARY STACK: ' + stack, w / 2, 1280);

  // Solid Access Tier Block
  ctx.fillStyle = headerBg;
  roundRect(ctx, w / 2 - 220, 1315, 440, 60, 30, true, false);
  ctx.fillStyle = '#021a0f';
  ctx.font = '900 28px "Space Mono", monospace';
  ctx.fillText('★ ' + tier + ' ★', w / 2, 1355);

  // 6. Security Footer: Barcode & Microprint
  const footerY = 1400;

  // Barcode
  ctx.fillStyle = '#ffea00';
  drawSimulatedBarcode(ctx, w / 2 - 300, footerY + 25, 600, 75);

  // Microprint Security Text
  ctx.fillStyle = '#fef08a';
  ctx.font = '500 15px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('PASS ID: HHG-VIP-' + Math.floor(1000 + Math.random() * 8999) + '  •  VALID FOR OCT 28-31, 2026  •  2:47 PM STUDIO', w / 2, footerY + 130);
}

// --------------------------------------------------------------------------
// FORMAT A: X Profile Picture Frame / Overlay (2000 x 2000)
// --------------------------------------------------------------------------
function renderFormatA() {
  const w = canvas.width;
  const h = canvas.height;
  const center = w / 2;
  const outerRadius = 900;
  const innerRadius = 780;

  ctx.fillStyle = '#021a0f';
  ctx.fillRect(0, 0, w, h);

  if (goaBgImage.complete && goaBgImage.naturalWidth > 0) {
    ctx.globalAlpha = 0.25;
    ctx.drawImage(goaBgImage, 0, 0, w, h);
    ctx.globalAlpha = 1.0;
  }

  ctx.save();
  ctx.beginPath();
  if (frameStyle === 'cyber-octagon') {
    drawOctagonPath(ctx, center, center, innerRadius);
  } else {
    ctx.arc(center, center, innerRadius, 0, Math.PI * 2);
  }
  ctx.closePath();
  ctx.clip();

  ctx.fillStyle = '#064e3b';
  ctx.fillRect(0, 0, w, h);

  if (uploadedImage && uploadedImage.complete && uploadedImage.naturalWidth > 0) {
    ctx.save();
    const centerX = center + photoTransform.panX * 1.5;
    const centerY = center + photoTransform.panY * 1.5;
    ctx.translate(centerX, centerY);

    if (photoTransform.rotation !== 0) {
      ctx.rotate((photoTransform.rotation * Math.PI) / 180);
    }

    applyCanvasFilter(ctx, photoTransform.filter);

    const imgAspect = uploadedImage.naturalWidth / uploadedImage.naturalHeight;
    let drawW = innerRadius * 2 * photoTransform.scale;
    let drawH = drawW / imgAspect;

    if (drawH < innerRadius * 2 * photoTransform.scale) {
      drawH = innerRadius * 2 * photoTransform.scale;
      drawW = drawH * imgAspect;
    }

    ctx.drawImage(uploadedImage, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    ctx.fillStyle = '#ffea00';
    ctx.font = '700 48px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('UPLOAD PHOTO ABOVE', center, center);
  }

  ctx.restore();

  ctx.save();
  let ringGrad;
  if (frameStyle === 'pink-wave') {
    ringGrad = ctx.createConicGradient(0, center, center);
    ringGrad.addColorStop(0, '#ff007f');
    ringGrad.addColorStop(0.33, '#ffea00');
    ringGrad.addColorStop(0.66, '#064e3b');
    ringGrad.addColorStop(1, '#ff007f');
  } else if (frameStyle === 'sunburst') {
    ringGrad = ctx.createLinearGradient(0, 0, w, h);
    ringGrad.addColorStop(0, '#ffea00');
    ringGrad.addColorStop(0.5, '#ff007f');
    ringGrad.addColorStop(1, '#ffea00');
  } else {
    ringGrad = ctx.createLinearGradient(0, 0, w, h);
    ringGrad.addColorStop(0, '#ffea00');
    ringGrad.addColorStop(0.5, '#064e3b');
    ringGrad.addColorStop(1, '#ffea00');
  }

  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = outerRadius - innerRadius;
  ctx.beginPath();
  ctx.arc(center, center, (outerRadius + innerRadius) / 2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#ffea00';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(center, center, outerRadius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(center, center, innerRadius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 42px "Bebas Neue", sans-serif';
  ctx.textAlign = 'center';
  const ringText = "HACKER HOUSE GOA  •  28 - 31 OCT 2026  •  BEACH PARTY VIP  •  ";
  drawTextAlongArc(ctx, ringText, center, center, (outerRadius + innerRadius) / 2 - 4, Math.PI * 0.15);

  ctx.save();
  ctx.translate(center - 550, center - 620);
  ctx.rotate(-0.15);
  ctx.fillStyle = '#ff007f';
  roundRect(ctx, -100, -50, 200, 100, 24, true, false);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  roundRect(ctx, -100, -50, 200, 100, 24, false, true);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 64px "Rozha One", serif';
  ctx.textAlign = 'center';
  ctx.fillText('गोवा', 0, 20);
  ctx.restore();

  const bannerText = (document.getElementById('frame-text').value || 'HH GOA 2026 BUILDER').toUpperCase();
  const bannerY = center + innerRadius - 40;

  ctx.fillStyle = '#021a0f';
  roundRect(ctx, center - 420, bannerY - 55, 840, 110, 55, true, false);

  ctx.strokeStyle = '#ffea00';
  ctx.lineWidth = 8;
  roundRect(ctx, center - 420, bannerY - 55, 840, 110, 55, false, true);

  ctx.fillStyle = '#ffea00';
  ctx.font = '900 52px "Bebas Neue", sans-serif';
  ctx.fillText('⚡ ' + bannerText + ' ⚡', center, bannerY + 16);

  ctx.restore();
}

function applyCanvasFilter(context, filterName) {
  switch (filterName) {
    case 'goa-sunset':
      context.filter = 'sepia(0.35) contrast(1.15) saturate(1.4)';
      break;
    case 'cyber-neon':
      context.filter = 'contrast(1.25) saturate(1.6) hue-rotate(180deg)';
      break;
    case 'tech-bw':
      context.filter = 'grayscale(1.0) contrast(1.3)';
      break;
    case 'vintage-film':
      context.filter = 'sepia(0.2) contrast(0.95) saturate(0.85)';
      break;
    case 'vibrant-glow':
      context.filter = 'saturate(1.8) contrast(1.1)';
      break;
    default:
      context.filter = 'none';
  }
}

function drawTextAlongArc(context, str, cx, cy, radius, startAngle) {
  context.save();
  context.translate(cx, cy);
  context.rotate(startAngle);
  const angleStep = (Math.PI * 1.7) / str.length;

  for (let i = 0; i < str.length; i++) {
    context.save();
    context.rotate(i * angleStep);
    context.translate(0, -radius);
    context.fillText(str[i], 0, 0);
    context.restore();
  }
  context.restore();
}

function drawOctagonPath(context, cx, cy, r) {
  const side = r * 0.4;
  context.moveTo(cx - side, cy - r);
  context.lineTo(cx + side, cy - r);
  context.lineTo(cx + r, cy - side);
  context.lineTo(cx + r, cy + side);
  context.lineTo(cx + side, cy + r);
  context.lineTo(cx - side, cy + r);
  context.lineTo(cx - r, cy + side);
  context.lineTo(cx - r, cy - side);
}

function roundRect(context, x, y, width, height, radius, fill, stroke) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
  if (fill) context.fill();
  if (stroke) context.stroke();
}

function roundRectTop(context, x, y, width, height, radius, fill) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height);
  context.lineTo(x, y + height);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
  if (fill) context.fill();
}

function drawSimulatedBarcode(context, x, y, width, height) {
  const numBars = 45;
  const barWidth = width / numBars;
  for (let i = 0; i < numBars; i++) {
    if (Math.random() > 0.25) {
      const wMultiplier = Math.random() > 0.6 ? 1.5 : 0.8;
      context.fillRect(x + i * barWidth, y, barWidth * wMultiplier, height);
    }
  }
}

function downloadImage() {
  const filename = currentFormat === 'B' ? 'HH_Goa_2026_VIP_Hacker_Pass.png' : 'HH_Goa_2026_Profile_Frame.png';
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('High-Res VIP Graphic Downloaded!');
}

async function copyImageToClipboard() {
  try {
    canvas.toBlob(async (blob) => {
      if (blob && navigator.clipboard && navigator.clipboard.write) {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        showToast('Image copied to clipboard!');
      } else {
        downloadImage();
      }
    });
  } catch (err) {
    console.warn("Clipboard fallback:", err);
    downloadImage();
  }
}

function openShareModal() {
  copyImageToClipboard();
  document.getElementById('share-modal').classList.add('active');
}

function closeShareModal() {
  document.getElementById('share-modal').classList.remove('active');
}

function launchTwitterIntent() {
  const handle = document.getElementById('builder-handle').value || '';
  const title = document.getElementById('builder-title').value || '';

  let tweetText = `Just got my official @247pmstudio Goa Beach Party VIP Pass! 🌴⚡\n`;
  if (currentFormat === 'B' && title) {
    tweetText += `Title: ${title}\n`;
  }
  tweetText += `Ready to rave & build in Goa! 🚀 #FrameInGoa`;

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
  window.open(twitterUrl, '_blank');
  closeShareModal();
}

let webcamStream = null;

async function openWebcamModal() {
  const modal = document.getElementById('webcam-modal');
  const video = document.getElementById('webcam-video');

  try {
    webcamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
    video.srcObject = webcamStream;
    modal.classList.add('active');
  } catch (err) {
    showToast('Webcam access denied.');
  }
}

function closeWebcamModal() {
  if (webcamStream) {
    webcamStream.getTracks().forEach(track => track.stop());
    webcamStream = null;
  }
  document.getElementById('webcam-modal').classList.remove('active');
}

function captureWebcamSelfie() {
  const video = document.getElementById('webcam-video');
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = video.videoWidth || 640;
  tempCanvas.height = video.videoHeight || 480;

  const tempCtx = tempCanvas.getContext('2d');
  tempCtx.translate(tempCanvas.width, 0);
  tempCtx.scale(-1, 1);
  tempCtx.drawImage(video, 0, 0, tempCanvas.width, tempCanvas.height);

  const img = new Image();
  img.onload = () => {
    uploadedImage = img;
    photoTransform.panX = 0;
    photoTransform.panY = 0;
    photoTransform.scale = 1.0;
    renderCanvas();
    closeWebcamModal();
    showToast('Selfie captured!');
  };
  img.src = tempCanvas.toDataURL('image/png');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-text').innerText = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
