'use strict';

module.exports = function grade10Starter(lessonHref) {
  return {
    description: 'Study Grade 10 maths in English for the Vietnamese curriculum. Try a vector problem with a diagram, then choose a chapter for worked examples and practice.',
    html: `<details class="box box-solution" id="vector-check" style="scroll-margin-top:1.5rem">
  <summary>Walk 3 km east, then 4 km north. How far are you from the start?</summary>
  <div class="box-body">
    <svg viewBox="0 0 240 174" width="240" style="max-width:100%;display:block;margin:1em auto" role="img" aria-label="Right triangle with a 3 km eastward leg, a 4 km northward leg and a 5 km diagonal from start to finish.">
      <path d="M70 144H160V24Z" fill="var(--lvl-soft)"/>
      <path d="M70 144H160V24M149 144V133H160" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M112 139l8 5-8 5M155 88l5-8 5 8" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <path d="M70 144L160 24" stroke="var(--lvl-ink)" stroke-width="3" stroke-dasharray="6 4"/>
      <g fill="currentColor" font-size="14" text-anchor="middle">
        <circle cx="70" cy="144" r="4"/><circle cx="160" cy="24" r="4"/>
        <text x="37" y="149">Start</text><text x="160" y="14">Finish</text>
        <text x="115" y="166">3 km east</text><text x="201" y="82">4 km</text><text x="201" y="100">north</text>
        <text x="98" y="76" transform="rotate(-53 98 76)" fill="var(--lvl-ink)" font-weight="bold">5 km</text>
      </g>
    </svg>
    <p>You walked <strong>7 km</strong>. Your straight-line distance from the start is <strong>5 km</strong>.</p>
    <p>Draw the second vector from the tip of the first. The two vectors form a right angle. Their sum points from start to finish along the hypotenuse. By Pythagoras, 3² + 4² = 25 and √25 = 5.</p>
    <details class="box box-solution">
      <summary>What if you turn west instead of north?</summary>
      <div class="box-body"><p>The first 3 km west take you back to the start. You finish <strong>1 km</strong> west of it. You still walked 7 km.</p></div>
    </details>
    <p><a href="${lessonHref}">Practise adding and subtracting vectors</a></p>
  </div>
</details>\n`
  };
};
