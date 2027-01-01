(() => {
  const figure = document.querySelector('[data-turtle]');
  if (!figure) return;
  const part = selector => figure.querySelector(selector);
  const step = part('[data-step]');
  const angle = part('[data-angle]');
  let turns = 0;
  let degrees = 120;

  function draw() {
    // SVG angles increase clockwise. Center the entire path before tracing it.
    let x = 65, y = degrees === 120 ? 126 : 24;
    const heading = degrees === 120 ? -60 : 0;
    const radians = d => d * Math.PI / 180;
    part('[data-start]').setAttribute('cx', x);
    part('[data-start]').setAttribute('cy', y);
    let path = 'M' + x + ' ' + y;
    for (let i = 0; i < turns; i++) {
      const direction = radians(heading + i * degrees);
      x += 110 * Math.cos(direction);
      y += 110 * Math.sin(direction);
      path += ' L' + x + ' ' + y;
    }
    part('[data-trail]').setAttribute('d', path);
    part('[data-pen]').setAttribute('transform',
      'translate(' + x + ' ' + y + ') rotate(' + (heading + turns * degrees) + ')');
    part('[data-count]').textContent = degrees + '° · ' + turns + ' / 3';
    step.textContent = turns === 3 ? 'Trace again' : 'Trace one side';
    angle.textContent = degrees === 120 ? 'Try 90° turns' : 'Try 120° turns';
    const completed = degrees === 120
      ? 'The triangle closes. Three 120° turns bring the turtle back to its original heading.'
      : 'The path stays open. A fourth step and turn would complete a square.';
    part('figcaption').textContent = turns === 3 ? completed : turns === 0
      ? (degrees === 120 ? 'Start with the original blocks. The gold arrow shows which way the turtle faces.'
        : 'Change just the turn to 90°. Will the same three steps bring the turtle home?')
      : 'Side ' + turns + ' of 3. The turtle moved 60 steps and turned ' + degrees + '° right.';
  }

  step.addEventListener('click', () => { turns = turns === 3 ? 1 : turns + 1; draw(); });
  angle.addEventListener('click', () => { degrees = degrees === 120 ? 90 : 120; turns = 0; draw(); });
  part('[data-reset]').addEventListener('click', () => { turns = 0; degrees = 120; draw(); });
  draw();
  part('.turtle-board').hidden = part('.turtle-controls').hidden = false;
})();
