const ICONS = {
  basin: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h36l-3 20a4 4 0 0 1-4 3.5H13a4 4 0 0 1-4-3.5L6 18Z"/><path d="M4 18h40" stroke-linecap="round"/><text class="num-slot" x="24" y="31" font-family="JetBrains Mono, monospace" font-size="13" text-anchor="middle" fill="currentColor" stroke="none">40</text></svg>`,
  basinHand: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h36l-3 20a4 4 0 0 1-4 3.5H13a4 4 0 0 1-4-3.5L6 18Z"/><path d="M4 18h40" stroke-linecap="round"/><path d="M18 12c0-3 1.5-5 6-5s6 2 6 5" stroke-linecap="round"/><path d="M19 12h10" stroke-linecap="round"/><text class="num-slot" x="24" y="33" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle" fill="currentColor" stroke="none">40</text></svg>`,
  basinX: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h36l-3 20a4 4 0 0 1-4 3.5H13a4 4 0 0 1-4-3.5L6 18Z"/><path d="M4 18h40" stroke-linecap="round"/><path d="M4 4l40 40M44 4L4 44" stroke-linecap="round"/></svg>`,
  basinLine: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h36l-3 20a4 4 0 0 1-4 3.5H13a4 4 0 0 1-4-3.5L6 18Z"/><path d="M4 18h40" stroke-linecap="round"/><text class="num-slot" x="24" y="29" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle" fill="currentColor" stroke="none">30</text><path d="M9 44h30" stroke-linecap="round"/></svg>`,
  basinLine2: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h36l-3 20a4 4 0 0 1-4 3.5H13a4 4 0 0 1-4-3.5L6 18Z"/><path d="M4 18h40" stroke-linecap="round"/><text class="num-slot" x="24" y="28" font-family="JetBrains Mono, monospace" font-size="10.5" text-anchor="middle" fill="currentColor" stroke="none">30</text><path d="M9 42h30" stroke-linecap="round"/><path d="M9 46h30" stroke-linecap="round"/></svg>`,
  triangle: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M24 7 44 41H4L24 7Z"/></svg>`,
  triangleX: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M24 7 44 41H4L24 7Z"/><path d="M12 41 36 13" stroke-linecap="round"/></svg>`,
  triangleCL: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M24 7 44 41H4L24 7Z"/><text x="24" y="35" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle" fill="currentColor" stroke="none">CL</text></svg>`,
  triangle2: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M24 7 44 41H4L24 7Z"/><path d="M17 30 21 24M27 30 31 24" stroke-linecap="round"/></svg>`,
  squareCircle: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="38" height="38" rx="2"/><circle cx="24" cy="24" r="12"/></svg>`,
  squareCircleDot: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="38" height="38" rx="2"/><circle cx="24" cy="24" r="12"/><circle cx="24" cy="24" r="1.6" fill="currentColor" stroke="none"/></svg>`,
  squareCircleDot2: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="38" height="38" rx="2"/><circle cx="24" cy="24" r="12"/><circle cx="20.5" cy="24" r="1.6" fill="currentColor" stroke="none"/><circle cx="27.5" cy="24" r="1.6" fill="currentColor" stroke="none"/></svg>`,
  squareCircleX: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="38" height="38" rx="2"/><circle cx="24" cy="24" r="12"/><path d="M5 5l38 38M43 5 5 43" stroke-linecap="round"/></svg>`,
  squarePlain: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="38" height="38" rx="2"/></svg>`,
  squareLine: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="38" height="38" rx="2"/><line x1="5" y1="18" x2="43" y2="18"/></svg>`,
  squareDiag: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="38" height="38" rx="2"/><path d="M12 12l24 24" stroke-linecap="round"/></svg>`,
  squareCurve: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="38" height="38" rx="2"/><path d="M14 30q10-14 20 0" stroke-linecap="round"/></svg>`,
  iron: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 20c0-3 3-6 8-6h16c8 0 12 5 12 11 0 6-6 9-12 9H12a6 6 0 0 1-6-6v-8Z"/><line x1="14" y1="10" x2="14" y2="14"/></svg>`,
  ironDot1: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 20c0-3 3-6 8-6h16c8 0 12 5 12 11 0 6-6 9-12 9H12a6 6 0 0 1-6-6v-8Z"/><circle cx="24" cy="24" r="1.6" fill="currentColor" stroke="none"/></svg>`,
  ironDot2: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 20c0-3 3-6 8-6h16c8 0 12 5 12 11 0 6-6 9-12 9H12a6 6 0 0 1-6-6v-8Z"/><circle cx="20" cy="24" r="1.6" fill="currentColor" stroke="none"/><circle cx="28" cy="24" r="1.6" fill="currentColor" stroke="none"/></svg>`,
  ironDot3: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 20c0-3 3-6 8-6h16c8 0 12 5 12 11 0 6-6 9-12 9H12a6 6 0 0 1-6-6v-8Z"/><circle cx="17" cy="24" r="1.6" fill="currentColor" stroke="none"/><circle cx="24" cy="24" r="1.6" fill="currentColor" stroke="none"/><circle cx="31" cy="24" r="1.6" fill="currentColor" stroke="none"/></svg>`,
  ironX: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 20c0-3 3-6 8-6h16c8 0 12 5 12 11 0 6-6 9-12 9H12a6 6 0 0 1-6-6v-8Z"/><path d="M4 4l40 40M44 4 4 44" stroke-linecap="round"/></svg>`,
  ironSteamX: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 20c0-3 3-6 8-6h16c8 0 12 5 12 11 0 6-6 9-12 9H12a6 6 0 0 1-6-6v-8Z"/><path d="M10 30l28-8" stroke-linecap="round"/></svg>`,
  circle: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="17"/></svg>`,
  circleP: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="17"/><text x="24" y="30" font-family="JetBrains Mono, monospace" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">P</text></svg>`,
  circleF: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="17"/><text x="24" y="30" font-family="JetBrains Mono, monospace" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">F</text></svg>`,
  circleLine: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="17"/><text x="24" y="30" font-family="JetBrains Mono, monospace" font-size="15" text-anchor="middle" fill="currentColor" stroke="none">P</text><line x1="9" y1="38" x2="39" y2="38"/></svg>`,
  circleX: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="17"/><path d="M6 6l36 36M42 6 6 42" stroke-linecap="round"/></svg>`,
  circleW: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="17"/><text x="24" y="29" font-family="JetBrains Mono, monospace" font-size="14" text-anchor="middle" fill="currentColor" stroke="none">W</text></svg>`,
};

const DATA = [
  // 세탁 (water)
  {cat:'wash', code:'01', icon:'basinHand', name:'손세탁', meaning:'최고 40℃ 물로 손세탁 (세탁기 사용 금지)',
    tip:'세탁기 사용 금지. 미지근한 물에 살살 눌러 빨고 비틀어 짜지 마세요.', kw:'손세탁 세탁기 손빨래 물세탁',
    hasNumber:true, numDefault:40, numMin:20, numMax:60, numStep:5, meaningTemplate:'최고 {num}℃ 물로 손세탁 (세탁기 사용 금지)'},
  {cat:'wash', code:'02', icon:'basin', name:'물세탁 가능', meaning:'최고 40℃ 물로 세탁기 표준 코스 세탁 가능',
    tip:'표시된 숫자(℃)를 넘지 않는 물 온도로 세탁하세요.', kw:'물세탁 세탁기 가능 온도',
    hasNumber:true, numDefault:40, numMin:20, numMax:95, numStep:5, meaningTemplate:'최고 {num}℃ 물로 세탁기 표준 코스 세탁 가능'},
  {cat:'wash', code:'03', icon:'basinLine', name:'약하게 세탁', meaning:'최고 30℃, 울/섬세 코스로 약하게 세탁',
    tip:'세탁기의 울/섬세 코스를 사용하고 탈수도 짧게 하세요.', kw:'약하게 울코스 섬세 탈수',
    hasNumber:true, numDefault:30, numMin:20, numMax:50, numStep:5, meaningTemplate:'최고 {num}℃, 울/섬세 코스로 약하게 세탁'},
  {cat:'wash', code:'04', icon:'basinX', name:'세탁 금지', meaning:'물세탁 자체가 불가능',
    tip:'드라이클리닝 표시가 함께 있는지 확인하고, 없으면 전문 세탁소에 문의하세요.', kw:'세탁 금지 물세탁 안됨'},
  {cat:'wash', code:'25', icon:'basinLine2', name:'초약(울) 세탁', meaning:'최고 30℃, 매우 약한 코스(울 전용)로 세탁',
    tip:'울 전용 세제를 사용하고, 탈수는 최소화하거나 생략하세요.', kw:'초약 울세탁 울코스 매우약하게',
    hasNumber:true, numDefault:30, numMin:20, numMax:40, numStep:5, meaningTemplate:'최고 {num}℃, 매우 약한 코스(울 전용)로 세탁'},

  // 표백 (thread/red)
  {cat:'bleach', code:'05', icon:'triangle', name:'표백 가능', meaning:'염소·산소계 표백제 모두 사용 가능',
    tip:'그래도 진한 색 원단은 소량으로 먼저 테스트해보는 걸 추천해요.', kw:'표백 가능 삼각형'},
  {cat:'bleach', code:'06', icon:'triangleCL', name:'염소계만 가능', meaning:'CL 표시가 있는 염소계 표백제만 사용',
    tip:'산소계(과탄산소다 등) 표백제는 변색을 일으킬 수 있어요.', kw:'염소 표백 CL'},
  {cat:'bleach', code:'07', icon:'triangle2', name:'산소계만 가능', meaning:'산소계 표백제만 사용 가능',
    tip:'염소계 표백제는 절대 사용하지 마세요. 색빠짐 위험이 있어요.', kw:'산소 표백 과탄산소다'},
  {cat:'bleach', code:'08', icon:'triangleX', name:'표백 금지', meaning:'모든 종류의 표백제 사용 불가',
    tip:'얼룩 제거가 필요하면 중성세제로 부분 세탁 후 그늘에서 말리세요.', kw:'표백 금지 안됨'},

  // 건조 (steam)
  {cat:'dry', code:'09', icon:'squareCircle', name:'기계건조 가능', meaning:'건조기 사용 가능',
    tip:'점 표시가 없다면 표준(고온~중온) 코스로 돌려도 괜찮아요.', kw:'건조기 기계건조 가능'},
  {cat:'dry', code:'10', icon:'squareCircleDot', name:'저온 건조', meaning:'점 1개, 60℃ 이하 저온으로만 건조',
    tip:'수축이 걱정되는 원단이니 저온 또는 약弱 코스를 사용하세요.', kw:'저온 건조기 점1개'},
  {cat:'dry', code:'11', icon:'squareCircleX', name:'건조기 금지', meaning:'기계건조 절대 불가',
    tip:'옷걸이나 건조대에 널어 자연건조 하세요. 직사광선은 피해주세요.', kw:'건조기 금지 자연건조'},
  {cat:'dry', code:'12', icon:'squarePlain', name:'평건조', meaning:'뉘어서(눕혀서) 건조',
    tip:'세워 널면 물 무게로 옷이 늘어날 수 있어요. 바닥에 눕혀 말리세요.', kw:'평건조 뉘어서 눕혀서'},
  {cat:'dry', code:'13', icon:'squareLine', name:'걸어서 건조', meaning:'옷걸이에 걸어 자연건조',
    tip:'물기를 가볍게 턴 뒤 옷걸이에 걸어 그대로 말리면 돼요.', kw:'걸어서 옷걸이 자연건조'},
  {cat:'dry', code:'14', icon:'squareCurve', name:'그늘에서 건조', meaning:'직사광선을 피해 그늘에서 건조',
    tip:'색바램·변형 방지를 위해 통풍이 잘 되는 그늘에 널어주세요.', kw:'그늘 건조 직사광선'},
  {cat:'dry', code:'26', icon:'squareCircleDot2', name:'중온 건조', meaning:'점 2개, 저온보다 높은 중간 온도로 건조',
    tip:'저온 건조보다는 세지만 표준(고온)보다는 약한 코스예요. 원단 표기를 확인하세요.', kw:'중온 건조기 점2개'},

  // 다림질 (gold)
  {cat:'iron', code:'15', icon:'ironDot1', name:'저온 다림질', meaning:'점 1개, 110℃ 이하로 다림질',
    tip:'합성섬유·아크릴 등에 적합해요. 스팀 없이 살짝만 눌러주세요.', kw:'다리미 저온 110도'},
  {cat:'iron', code:'16', icon:'ironDot2', name:'중온 다림질', meaning:'점 2개, 150℃ 이하로 다림질',
    tip:'울·폴리에스터 혼방에 적합. 헝겊을 덧대고 다리면 더 안전해요.', kw:'다리미 중온 150도'},
  {cat:'iron', code:'17', icon:'ironDot3', name:'고온 다림질', meaning:'점 3개, 200℃ 이하로 다림질',
    tip:'면·린넨 등 천연섬유용. 살짝 젖은 상태에서 다리면 잘 펴져요.', kw:'다리미 고온 200도 면 린넨'},
  {cat:'iron', code:'18', icon:'ironSteamX', name:'스팀 금지', meaning:'스팀 없이 드라이로만 다림질',
    tip:'수분에 약한 원단이에요. 스팀 기능은 꺼두고 다려주세요.', kw:'스팀 금지 드라이 다림질'},
  {cat:'iron', code:'19', icon:'ironX', name:'다림질 금지', meaning:'어떤 온도로도 다림질 불가',
    tip:'열에 약한 프린트·비즈 장식이 있을 수 있어요. 다리미를 대지 마세요.', kw:'다림질 금지 안됨'},

  // 드라이클리닝 (water/blue - reuse)
  {cat:'clean', code:'20', icon:'circle', name:'드라이클리닝 가능', meaning:'전문 세탁소의 드라이클리닝 이용',
    tip:'집에서 물세탁하면 수축·변형될 수 있어요. 세탁소에 라벨을 보여주세요.', kw:'드라이클리닝 가능 세탁소'},
  {cat:'clean', code:'21', icon:'circleP', name:'일반 용제', meaning:'퍼클로로에틸렌 등 일반 용제 사용 가능',
    tip:'대부분의 드라이클리닝 세탁소에서 기본으로 처리 가능해요.', kw:'드라이클리닝 P 퍼클로로에틸렌'},
  {cat:'clean', code:'22', icon:'circleF', name:'석유계 용제', meaning:'석유계 용제로만 드라이클리닝',
    tip:'세탁소에 F 표시를 알려주면 적합한 용제로 처리해줘요.', kw:'드라이클리닝 F 석유계'},
  {cat:'clean', code:'23', icon:'circleLine', name:'약하게 드라이클리닝', meaning:'짧은 시간·저온의 약한 드라이클리닝',
    tip:'섬세한 원단이니 반드시 전문점에 약한 코스임을 알려주세요.', kw:'드라이클리닝 약하게'},
  {cat:'clean', code:'24', icon:'circleX', name:'드라이클리닝 금지', meaning:'드라이클리닝 용제 사용 불가',
    tip:'물세탁 표시를 확인해 그 방법을 따르세요.', kw:'드라이클리닝 금지 안됨'},
  {cat:'clean', code:'27', icon:'circleW', name:'전문 습식 세탁', meaning:'전문점의 습식 클리닝(웨트클리닝) 이용',
    tip:'물을 사용하지만 일반 드라이클리닝점 대신 웨트클리닝 전용 설비가 있는 곳에 맡기세요.', kw:'습식 웨트클리닝 W'},
];

const CATS = [
  {id:'wash',   label:'세탁',       accent:'var(--water)'},
  {id:'bleach', label:'표백',       accent:'var(--thread)'},
  {id:'dry',    label:'건조',       accent:'var(--steam)'},
  {id:'iron',   label:'다림질',     accent:'var(--gold)'},
  {id:'clean',  label:'드라이클리닝', accent:'var(--water)'},
];

const navCats = document.getElementById('navCats');

const builderBtn = document.createElement('button');
builderBtn.textContent = '🏷 라벨 조합';
builderBtn.dataset.cat = 'builder';
builderBtn.addEventListener('click', ()=>{
  document.getElementById('sec-builder').scrollIntoView({behavior:'smooth', block:'start'});
});
navCats.appendChild(builderBtn);

const guideLinks = [
  { label:'⚽ 유니폼 세탁', href:'soccer-jersey-care.html' },
  { label:'🧺 세탁기 사용법', href:'washing-machine-guide.html' },
];
guideLinks.forEach(g=>{
  const b = document.createElement('button');
  b.textContent = g.label;
  b.addEventListener('click', ()=>{ window.location.href = g.href; });
  navCats.appendChild(b);
});

CATS.forEach(c=>{
  const b = document.createElement('button');
  b.textContent = c.label;
  b.dataset.cat = c.id;
  b.addEventListener('click', ()=>{
    document.getElementById('sec-'+c.id).scrollIntoView({behavior:'smooth', block:'start'});
  });
  navCats.appendChild(b);
});

const main = document.getElementById('main');

/* ---------- COMBO BUILDER ---------- */
const selections = { wash:null, bleach:null, dry:null, iron:null, clean:null };

function buildComboSection(){
  const sec = document.createElement('section');
  sec.className = 'builder cat';
  sec.id = 'sec-builder';
  sec.dataset.cat = 'builder';

  const rowsHtml = CATS.map(c=>{
    const opts = DATA.filter(d=>d.cat===c.id);
    const chips = opts.map(o=>`
      <button type="button" class="chip" data-cat="${c.id}" data-code="${o.code}" style="--accent:${c.accent}">
        ${ICONS[o.icon]}
        <span>${o.name}</span>
      </button>
    `).join('');
    return `
      <div class="b-row">
        <div class="b-row-label"><span class="sw" style="background:${c.accent}"></span>${c.label}</div>
        <div class="chip-row">
          <button type="button" class="chip none" data-cat="${c.id}" data-code="">선택<br>안 함</button>
          ${chips}
        </div>
      </div>
    `;
  }).join('');

  sec.innerHTML = `
    <div class="builder-head">
      <div class="eyebrow2">COMBO DECODER</div>
      <h2>내 라벨 조합해보기</h2>
      <p>옷에 붙은 라벨의 기호들을 카테고리별로 하나씩 골라보세요. 전체 관리법을 한 번에 정리해드려요.</p>
    </div>
    <div class="builder-panel">
      <div id="builderRows">${rowsHtml}</div>
      <div class="builder-actions"><button id="resetBuilder" type="button">다시 고르기</button></div>
    </div>
    <div class="result-tag" id="resultTag"></div>
  `;
  main.appendChild(sec);

  sec.querySelectorAll('.chip').forEach(chip=>{
    chip.addEventListener('click', ()=>{
      const cat = chip.dataset.cat;
      const code = chip.dataset.code;
      selections[cat] = code || null;
      sec.querySelectorAll(`.chip[data-cat="${cat}"]`).forEach(el=>{
        el.classList.toggle('selected', el.dataset.code === (code||''));
      });
      renderResult();
    });
  });

  document.getElementById('resetBuilder').addEventListener('click', ()=>{
    Object.keys(selections).forEach(k=> selections[k]=null);
    sec.querySelectorAll('.chip').forEach(el=>{
      el.classList.toggle('selected', el.dataset.code === '');
    });
    renderResult();
  });
}

const WARNING_RULES = [
  {
    test: s => s.wash==='04' && s.clean==='24',
    message: '물세탁과 드라이클리닝이 모두 금지된 조합이에요. 손세탁 가능 여부를 다시 확인하거나 전문 세탁소에 직접 상담하는 걸 추천해요.'
  },
  {
    test: s => s.dry==='11' && s.wash==='01',
    message: '손세탁 후 기계건조도 금지된 원단이에요. 물기를 가볍게 짜낸 뒤 눕히거나 그늘에서 자연건조 하세요.'
  },
  {
    test: s => s.iron==='19' && s.bleach==='08',
    message: '다림질과 표백이 모두 금지됐어요. 열과 화학 처리에 예민한 원단이니 최대한 원형 그대로 관리해주세요.'
  },
];

function renderResult(){
  const box = document.getElementById('resultTag');
  const picked = CATS
    .map(c => ({ cat:c, item: DATA.find(d=>d.cat===c.id && d.code===selections[c.id]) }))
    .filter(x=>x.item);

  if(picked.length===0){
    box.innerHTML = `<div class="rt-empty">위에서 기호를 골라보시면 여기에 조합 결과가 정리돼요.</div>`;
    return;
  }

  const icons = picked.map(x=>`<div class="rt-icon" style="color:${x.cat.accent}">${ICONS[x.item.icon]}</div>`).join('');
  const listItems = picked.map(x=>`<li><b>${x.item.name}</b> — ${x.item.tip}</li>`).join('');
  const summarySentence = picked.map(x=>x.item.meaning).join(' · ');

  const warnings = WARNING_RULES.filter(w=>w.test(selections));
  const warningHtml = warnings.map(w=>`<div class="rt-warning">⚠ ${w.message}</div>`).join('');

  box.innerHTML = `
    <div class="rt-icons">${icons}</div>
    <p class="rt-summary">${summarySentence}</p>
    <ul class="rt-list">${listItems}</ul>
    ${warningHtml}
  `;
}

buildComboSection();
renderResult();

CATS.forEach(c=>{
  const items = DATA.filter(d=>d.cat===c.id);
  const sec = document.createElement('section');
  sec.className = 'cat';
  sec.id = 'sec-'+c.id;
  sec.dataset.cat = c.id;
  sec.innerHTML = `
    <div class="cat-head">
      <span class="swatch" style="background:${c.accent}"></span>
      <h2>${c.label}</h2>
      <span class="count">${items.length}개 기호</span>
    </div>
    <div class="grid" data-grid="${c.id}"></div>
  `;
  main.appendChild(sec);
  const grid = sec.querySelector('.grid');
  items.forEach(item=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.style.setProperty('--accent', c.accent);
    card.dataset.kw = (item.name + ' ' + item.meaning + ' ' + item.kw).toLowerCase();
    const numRowHtml = item.hasNumber ? `
      <div class="num-row">
        <label for="num-${item.code}">최고 온도</label>
        <input id="num-${item.code}" type="number" class="num-input"
          min="${item.numMin}" max="${item.numMax}" step="${item.numStep}" value="${item.numDefault}">
        <span>℃</span>
      </div>` : '';

    card.innerHTML = `
      <div class="icon-row">
        <div class="icon-box">${ICONS[item.icon]}</div>
        <span class="code">${item.code}</span>
      </div>
      <h3>${item.name}</h3>
      <p class="meaning">${item.meaning}</p>
      ${numRowHtml}
      <div class="tip"><b>어떻게 하나요 →</b> ${item.tip}</div>
    `;
    card.addEventListener('click', ()=> card.classList.toggle('open'));

    if(item.hasNumber){
      const numInput = card.querySelector('.num-input');
      const meaningEl = card.querySelector('.meaning');
      const numSlot = card.querySelector('.num-slot');
      ['click','mousedown','touchstart'].forEach(evt=>{
        numInput.addEventListener(evt, e=> e.stopPropagation());
      });
      numInput.addEventListener('input', ()=>{
        let v = parseInt(numInput.value, 10);
        if(isNaN(v)) v = item.numDefault;
        v = Math.max(item.numMin, Math.min(item.numMax, v));
        if(numSlot) numSlot.textContent = v;
        if(meaningEl) meaningEl.textContent = item.meaningTemplate.replace('{num}', v);
      });
    }

    grid.appendChild(card);
  });
});

// search filter
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');
searchInput.addEventListener('input', ()=>{
  const q = searchInput.value.trim().toLowerCase();
  let anyVisible = false;
  document.querySelectorAll('section.cat').forEach(sec=>{
    let visInSec = 0;
    sec.querySelectorAll('.card').forEach(card=>{
      const match = !q || card.dataset.kw.includes(q);
      card.style.display = match ? '' : 'none';
      if(match) visInSec++;
    });
    sec.style.display = visInSec ? '' : 'none';
    if(visInSec) anyVisible = true;
  });
  emptyState.style.display = anyVisible ? 'none' : 'block';
});

// active nav highlight on scroll
const sections = Array.from(document.querySelectorAll('section.cat'));
const navButtons = Array.from(navCats.querySelectorAll('button'));
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      navButtons.forEach(b=>b.classList.toggle('active', b.dataset.cat===en.target.dataset.cat));
    }
  });
},{ rootMargin:'-30% 0px -60% 0px', threshold:0 });
sections.forEach(s=>io.observe(s));
