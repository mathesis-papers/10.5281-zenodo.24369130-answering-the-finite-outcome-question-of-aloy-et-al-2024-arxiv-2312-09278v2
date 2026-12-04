'use strict';

const filmText = (text, x, y, size, a, c = C.white, fam = F.mono) => {
  txt(text, x, y, { size, align: 'center', c, a, fam });
};

SCENES.lights = S => {
  filmText('ONE DIAL, THREE LIGHTS', W / 2, 210, 65, at(S, 0, 0.5), C.cyan);
  const rows = [
    ['RED', '(1 + cos θ) / 4', C.mag],
    ['GREEN', '(1 + cos 2θ) / 4', C.cyan],
    ['BLUE', '1 − red − green', C.white],
  ];
  rows.forEach(([label, formula, colour], index) => {
    const x = 440 + index * 520;
    const alpha = at(S, index === 0 ? 0 : 1, 0.6, index * 0.35);
    panel(x - 220, 340, 440, 240, alpha, colour, label);
    filmText(formula, x, 490, 39, alpha);
  });
  filmText('One state and one measurement?', W / 2, 730, 52, at(S, 2, 0.6), C.now);
};

SCENES.routes = S => {
  filmText('TWO ROUTES TO THE FIRST HARMONIC', W / 2, 190, 55, at(S, 0, 0.5), C.cyan);
  ['−1', '0', '+1'].forEach((label, index) => {
    const x = 400 + 560 * index;
    panel(x - 115, 310, 230, 130, at(S, 0, 0.5), C.cyan, 'TRACK');
    filmText(label, x, 401, 55, at(S, 0, 0.5));
  });
  filmText('0 ↔ 1 in matrix indices: C₀₁', 520, 565, 34, at(S, 1, 0.6), C.mag);
  filmText('1 ↔ 2 in matrix indices: C₁₂', 1400, 565, 34, at(S, 1, 0.6), C.mag);
  filmText('After reversal averaging: C₀₁ = C₁₂', W / 2, 675, 43, at(S, 2, 0.6), C.now);
  filmText('Flat total: C₀₁ + C₁₂ = 0, and C₀₂ = 0', W / 2, 795, 41, at(S, 3, 0.6));
};

SCENES.state = S => {
  filmText('DIAGONAL WEIGHTS → ONE PURE STATE', W / 2, 200, 53, at(S, 0, 0.6), C.cyan);
  ['t', '1 − 2t', 't'].forEach((weight, index) => {
    const x = 480 + index * 480;
    const colour = index === 1 ? C.white : C.mag;
    panel(x - 185, 320, 370, 165, at(S, 0, 0.6), colour, `TRACK ${index - 1}`);
    filmText(weight, x, 432, 58, at(S, 0, 0.6), colour);
  });
  filmText('Positive weights: normalize     Zero weights: complete', W / 2, 630, 40, at(S, 1, 0.6), C.now);
  filmText('One shared measurement for this family', W / 2, 765, 47, at(S, 2, 0.6));
};
