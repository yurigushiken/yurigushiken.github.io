(() => {
  'use strict';

  const replay = document.querySelector('.gaze-replay');
  if (!replay) return;

  // Both study GIFs use a constant delay and retain the previous frame under
  // transparent pixels. Separate the original image blocks so the browser can
  // decode them losslessly and we can stop on the exact annotated frames.
  async function readClip(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Could not load gaze recording');
    const bytes = new Uint8Array(await response.arrayBuffer());
    const word = offset => bytes[offset] + 256 * bytes[offset + 1];
    const paletteSize = flags => flags & 128 ? 3 * (2 << (flags & 7)) : 0;
    const header = bytes.subarray(0, 13 + paletteSize(bytes[10]));
    let cursor = header.length;
    let control, delay;
    const images = [];

    function skipBlocks() {
      while (bytes[cursor]) cursor += 1 + bytes[cursor];
      cursor++;
    }

    while (cursor < bytes.length && bytes[cursor] !== 0x3b) {
      const start = cursor;
      const kind = bytes[cursor++];
      if (kind === 0x21) {
        const type = bytes[cursor++];
        skipBlocks();
        if (type !== 0xf9) continue;
        control = bytes.subarray(start, cursor);
        const ms = word(start + 4) * 10;
        if (!ms || (delay && ms !== delay) || (bytes[start + 3] & 28) > 4) {
          throw new Error('Unsupported GIF timing or frame disposal');
        }
        delay = ms;
      } else if (kind === 0x2c && control) {
        // Skip the descriptor, optional local palette and LZW code size.
        cursor += 10 + paletteSize(bytes[cursor + 8]);
        skipBlocks();
        images.push(new Blob([header, control, bytes.subarray(start, cursor), new Uint8Array([0x3b])], { type: 'image/gif' }));
      } else {
        throw new Error('Unexpected GIF block');
      }
    }

    if (images.length !== 37) throw new Error('Unexpected study clip length');
    const frames = await Promise.all(images.map(image => createImageBitmap(image)));
    return { frames, delay };
  }

  // Only the annotated trial has a guide. The second recording is independent.
  function createPlayer(container, clip, guided) {
    const { frames, delay } = clip;
    const canvas = container.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const toggle = container.querySelector('.gaze-play');
    const moments = container.querySelectorAll('[data-jump]');
    const range = container.querySelector('input');
    const count = container.querySelector('.gaze-count');
    const prev = container.querySelector('.gaze-prev');
    const next = container.querySelector('.gaze-next');
    const controls = container.querySelector(guided ? '.gaze-guide' : '.gaze-controls');
    const last = frames.length - 1;
    let index = -1;
    let timer = null;
    let initial = true;

    function updateButton() {
      const playing = timer !== null;
      toggle.classList.toggle('is-playing', playing);
      toggle.querySelector('span').textContent = playing ? 'Pause' : guided ? 'Play on loop' : index === last ? 'Replay' : 'Play';
    }

    function pause() {
      clearInterval(timer);
      timer = null;
      updateButton();
    }

    function draw(target) {
      if (target < index) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        index = -1;
      }
      while (index < target) ctx.drawImage(frames[++index], 0, 0);
      if (guided) {
        for (const button of moments) {
          const { from, until } = button.dataset;
          if (index >= Number(from) && index <= Number(until)) button.setAttribute('aria-current', 'step');
          else button.removeAttribute('aria-current');
        }
      } else {
        range.value = index + 1;
        range.setAttribute('aria-valuetext', 'Frame ' + (index + 1) + ' of ' + frames.length);
        count.textContent = String(index + 1).padStart(2, '0') + ' / ' + frames.length;
        prev.disabled = index === 0;
        next.disabled = index === last;
      }
    }

    function seek(target) {
      initial = false;
      draw(target);
      pause();
    }

    toggle.onclick = () => {
      if (timer !== null) return pause();
      if (initial || index === last) draw(0);
      initial = false;
      timer = setInterval(() => {
        if (index === last && !guided) return pause();
        draw((index + 1) % frames.length);
      }, delay);
      updateButton();
    };

    if (guided) {
      for (const button of moments) button.onclick = () => seek(Number(button.dataset.jump));
    } else {
      range.max = frames.length;
      range.oninput = () => seek(Number(range.value) - 1);
      prev.onclick = () => seek(Math.max(0, index - 1));
      next.onclick = () => seek(Math.min(last, index + 1));
    }

    draw(guided ? Number(container.querySelector('[aria-current]').dataset.jump) : 12);
    container.querySelector('.gaze-original').hidden = true;
    canvas.hidden = false;
    controls.hidden = false;
    if (guided) return { pause };
    return {
      pause,
      dispose() {
        pause();
        toggle.onclick = null;
        range.oninput = null;
        prev.onclick = null;
        next.onclick = null;
        controls.hidden = canvas.hidden = true;
        container.querySelector('.gaze-original').hidden = false;
        for (const frame of frames) frame.close();
      }
    };
  }

  async function loadPlayer(container, guided) {
    const original = container.querySelector('.gaze-original');
    try {
      const clip = await readClip(original.href);
      return createPlayer(container, clip, guided);
    } catch (error) {
      // The original file remains a working link without JS or a supported decoder.
      console.warn('Gaze replay unavailable', error);
      return null;
    }
  }

  const grid = replay.querySelector('.gaze-grid');
  const dialog = replay.querySelector('dialog');
  const trial = replay.querySelector('.gaze-detail-trial');
  const photo = replay.querySelector('.gaze-detail-photo');
  const photoLink = replay.querySelector('.gaze-photo');
  const trialLink = replay.querySelector('.gaze-trial');
  let guidedPlayer, trialPlayer;

  function pauseAll() {
    guidedPlayer?.pause();
    trialPlayer?.pause();
  }

  if (window.createImageBitmap) {
    loadPlayer(grid, true).then(player => { guidedPlayer = player; });
  }
  window.addEventListener('pagehide', pauseAll);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAll();
  });

  if (!dialog.showModal) return;

  // The second trial is only needed while its dialog is open.
  function releaseTrial() {
    trialPlayer?.dispose();
    trialPlayer = null;
  }

  function openDetail(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    pauseAll();
    const isPhoto = event.currentTarget === photoLink;
    dialog.querySelector('h3').textContent = isPhoto ? 'CDS 2026 · Montreal' : 'Gaze trace · Separate recording';
    photo.hidden = !isPhoto;
    trial.hidden = isPhoto;
    dialog.showModal();
    if (isPhoto && !photo.firstChild) {
      photo.append(photoLink.querySelector('img').cloneNode());
    } else if (!isPhoto && !trialPlayer && !trial.hasAttribute('aria-busy')) {
      trial.setAttribute('aria-busy', 'true');
      loadPlayer(trial, false).then(player => {
        trialPlayer = player;
        trial.removeAttribute('aria-busy');
        if (!dialog.open || trial.hidden) releaseTrial();
      });
    }
  }

  photoLink.addEventListener('click', openDetail);
  if (window.createImageBitmap) trialLink.addEventListener('click', openDetail);
  dialog.querySelector('.gaze-dialog-header button').onclick = () => dialog.close();
  dialog.addEventListener('close', releaseTrial);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
})();
