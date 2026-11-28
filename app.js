const models=[{name:'Discos',title:'Boquilla de ventilación',context:'Ingeniería Industrial: control de capacidad de una boquilla en una línea de producción. Giro alrededor del eje X.',b:8,f:x=>2+x/8,g:x=>0,integrand:x=>Math.PI*(2+x/8)**2,coef:152/3,exact:'152π/3',formula:'V = π ∫₀⁸ (2 + x/8)² dx',steps:['Radio r(x) = 2 + x/8; límites 0 y 8.','Expandir: 4 + x/2 + x²/64.','Primitiva: π(4x + x²/4 + x³/192).','Evaluar de 0 a 8: 152π/3 cm³.']},{name:'Arandelas',title:'Camisa de combustión',context:'Ingeniería electromecánica: volumen del material de la camisa hueca. Giro alrededor del eje X.',b:10,f:x=>4,g:x=>2+x/10,integrand:x=>Math.PI*(16-(2+x/10)**2),coef:290/3,exact:'290π/3',formula:'V = π ∫₀¹⁰ [16 − (2 + x/10)²] dx',steps:['Radio exterior R = 4; radio interior r(x) = 2 + x/10.','Expandir: 12 − 2x/5 − x²/100.','Primitiva: π(12x − x²/5 − x³/300).','Evaluar de 0 a 10: 290π/3 cm³.']},{
  name: 'Cascarones',
  title: 'Depósito industrial de perfil parabólico',
  context: 'Ingeniería Industrial: estimación de la capacidad geométrica de un depósito anular. Giro alrededor del eje Y.',
  b: 4,
  f: x => x * (4 - x),
  g: x => 0,
  integrand: x => 2 * Math.PI * x ** 2 * (4 - x),
  coef: 128 / 3,
  exact: '128π/3',
  formula: 'V = 2π ∫₀⁴ x²(4 − x) dx',
  steps: [
    'Radio x y altura h(x) = x(4 − x), para 0 ≤ x ≤ 4.',
    'Integrar 2π(4x² − x³), con primitiva 2π(4x³/3 − x⁴/4).',
    'Evaluar de 0 a 4: 128π/3 cm³.',
    'Por arandelas se deben despejar dos radios, R(y) = 2 + √(4 − y) y r(y) = 2 − √(4 − y), para 0 ≤ y ≤ 4. Los cascarones permiten integrar directamente un polinomio.'
  ]
}];
const $=id=>document.getElementById(id);let selected=0,geo=0,yaw=.65,pitch=.65,timer;const fmt=n=>n.toLocaleString('es-CO',{minimumFractionDigits:3,maximumFractionDigits:6});
// Integración numérica por puntos medios.
function midpoint(model, sections) {
  const width = model.b / sections;
  let sum = 0;
  for (let i = 0; i < sections; i++) {
    const x = (i + 0.5) * width;
    sum += model.integrand(x) * width;
  }
  return sum;
}

// Seleccionar el ejercicio.
function choose(i) {
  clearInterval(timer);
  selected = i;
  yaw = i === 1 ? 1.15 : .65;
  pitch = i === 2 ? 1.12 : .55;
  $('progress').value = 100;
  document.querySelectorAll('#tabs button').forEach((button, j) => {
    button.classList.toggle('active', j === i);
    button.setAttribute('aria-pressed', j === i);
  });
  const m = models[i];
  $('title').textContent = m.title;
  $('context').textContent = m.context;
  $('formula').textContent = m.formula;
  $('exact').textContent = m.exact + ' cm³';
  $('steps').replaceChildren(...m.steps.map(step => {
    const li = document.createElement('li');
    li.textContent = step;
    return li;
  }));
  chooseGeo(i);
  update();
}

// Comparar el volumen exacto y el aproximado.
function update() {
  const m = models[selected];
  const n = Number($('n').value);
  const p = Number($('progress').value);
  const analytic = m.coef * Math.PI;
  const numeric = midpoint(m, n);
  $('nval').value = n;
  $('pval').value = p + '%';
  $('analytic').textContent = fmt(analytic) + ' cm³';
  $('numeric').textContent = fmt(numeric) + ' cm³';
  $('error').textContent = fmt(Math.abs(numeric - analytic) / analytic * 100) + ' %';
  const visibleSections = Math.min(n, 100);
  draw2(m, visibleSections, p / 100);
  draw3(m, visibleSections, p / 100);
}

// Región generadora.
function draw2(m,n,p){const c=$('profile'),g=c.getContext('2d'),w=c.width,h=c.height,top=30,left=55,bottom=h-45,right=w-30,max=Math.max(...Array.from({length:101},(_,i)=>m.f(m.b*i/100)))*1.12,X=x=>left+x/m.b*(right-left),Y=y=>bottom-y/max*(bottom-top);g.clearRect(0,0,w,h);g.font='14px system-ui';g.strokeStyle='#dbe5ea';g.fillStyle='#526a7d';for(let i=0;i<=5;i++){let x=m.b*i/5,y=max*i/5;g.beginPath();g.moveTo(X(x),top);g.lineTo(X(x),bottom);g.moveTo(left,Y(y));g.lineTo(right,Y(y));g.stroke();g.fillText(x.toFixed(1),X(x)-10,bottom+20);g.fillText(y.toFixed(1),8,Y(y)+4)}g.fillStyle='#b8dce8';g.beginPath();g.moveTo(X(0),Y(m.g(0)));for(let i=0;i<=100;i++){let x=m.b*i/100;g.lineTo(X(x),Y(m.f(x)))}for(let i=100;i>=0;i--){let x=m.b*i/100;g.lineTo(X(x),Y(m.g(x)))}g.closePath();g.fill();g.strokeStyle='#14647d';g.lineWidth=2;g.stroke();g.lineWidth=1;g.fillStyle='#227e9c55';for(let i=0;i<Math.ceil(n*p);i++){let x=i*m.b/n,mid=x+m.b/(2*n);g.fillRect(X(x),Y(m.f(mid)),(right-left)/n,Y(m.g(mid))-Y(m.f(mid)));g.strokeRect(X(x),Y(m.f(mid)),(right-left)/n,Y(m.g(mid))-Y(m.f(mid)))}g.fillStyle='#173047';g.fillText('x (cm)',right-40,h-8);g.fillText('y (cm)',8,18);}
// Proyección de las secciones en 3D.
function draw3(m, n, p) {
  const c = $('solid');
  const g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  const vertical = selected === 2;
  const scale = vertical ? 39 : 29;
  const faces = [];
  const seg = 48, dx = m.b / n;
  const count = Math.ceil(n * p);

  // Proyección ortográfica: la profundidad permite dibujar de atrás hacia delante.
  function point(x, r, t) {
    const a = vertical ? r * Math.cos(t) : x - m.b / 2;
    const b = vertical ? r * Math.sin(t) : r * Math.cos(t);
    const z = vertical ? x - 2 : r * Math.sin(t);
    const u = a * Math.cos(yaw) - b * Math.sin(yaw);
    const v = a * Math.sin(yaw) + b * Math.cos(yaw);
    return [
      c.width / 2 + u * scale,
      c.height / 2 + (v * Math.sin(pitch) - z * Math.cos(pitch)) * scale,
      v * Math.cos(pitch) + z * Math.sin(pitch)
    ];
  }

  function face(pts, col) {
    faces.push({pts, col, d: pts.reduce((s, q) => s + q[2], 0) / pts.length});
  }

  for (let i = 0; i < count; i++) {
    const x = (i + .5) * dx, lo = i * dx, hi = (i + 1) * dx;
    for (let j = 0; j < seg; j++) {
      const a = j * 2 * Math.PI / seg, b = (j + 1) * 2 * Math.PI / seg;
      if (vertical) {
        const h = m.f(x);
        const prev = i === 0 ? 0 : m.f(x - dx);
        const next = i === count - 1 ? 0 : m.f(x + dx);
        // Superficie superior y base de cada capa; solo paredes expuestas.
        face([point(h,lo,a),point(h,hi,a),point(h,hi,b),point(h,lo,b)], '#4296b4');
        face([point(0,lo,a),point(0,hi,a),point(0,hi,b),point(0,lo,b)], '#24677f');
        if (h > prev) face([point(prev,lo,a),point(h,lo,a),point(h,lo,b),point(prev,lo,b)], '#296d87');
        if (h > next) face([point(next,hi,a),point(h,hi,a),point(h,hi,b),point(next,hi,b)], '#347f9b');
      } else {
        const R = m.f(x), r = m.g(x);
        face([point(lo,R,a),point(hi,R,a),point(hi,R,b),point(lo,R,b)], '#4296b4');
        if (r > 0) face([point(lo,r,a),point(hi,r,a),point(hi,r,b),point(lo,r,b)], '#346b80');
        // Las tapas son discos o anillos, nunca círculos macizos en arandelas.
        for (const end of [lo, hi]) {
          face([point(end,R,a),point(end,R,b),point(end,r,b),point(end,r,a)], '#83b6c8');
        }
      }
    }
  }

  faces.sort((a,b) => a.d-b.d);
  for (const f of faces) {
    g.beginPath();
    f.pts.forEach((q,i) => i ? g.lineTo(q[0],q[1]) : g.moveTo(q[0],q[1]));
    g.closePath();
    g.fillStyle = f.col;
    g.fill();
    g.strokeStyle = '#174e6530';
    g.stroke();
  }
  g.fillStyle = '#173047';
  g.font = '14px system-ui';
  g.fillText(vertical ? 'Capas cilíndricas · eje Y' : 'Secciones transversales · eje X',12,22);
}
models.forEach((m,i)=>{let b=document.createElement('button');b.textContent=m.name;b.onclick=()=>choose(i);$('tabs').append(b)});
const constructions = [
  { id: 'pnjudxkw', file: 'Discos-Boquilla.ggb' },
  { id: 'rnxzthcu', file: 'Arandelas-Camisa.ggb' },
  { view: 'geogebra-cascarones.html', file: 'Cascarones-Deposito.ggb' }
];

function chooseGeo(index) {
  geo = index;
  const construction = constructions[geo];
  const external = $('external');
  external.href = construction.view || 'https://www.geogebra.org/3d/' + construction.id;
  external.textContent = construction.view ? 'Abrir la construcción en una pestaña nueva' : 'Abrir directamente en GeoGebra';
  $('ggb-download').href = construction.file;
  $('frame').hidden = true;
  $('frame').removeAttribute('src');
  document.querySelectorAll('#links button').forEach((button, item) => {
    button.classList.toggle('active', index === item);
    button.setAttribute('aria-pressed', index === item);
  });
}

constructions.forEach((construction, index) => {
  const button = document.createElement('button');
  button.textContent = models[index].name;
  button.onclick = () => chooseGeo(index);
  $('links').append(button);
});

$('embed').onclick = () => {
  const construction = constructions[geo];
  const frame = $('frame');
  frame.src = construction.view || 'https://www.geogebra.org/material/iframe/id/' + construction.id
    + '/width/1000/height/550/border/888888/sfsb/true/smb/false/stb/false/stbh/false/ai/true/asb/false/sri/true/rc/false';
  frame.hidden = false;
};

$('n').oninput=update;$('progress').oninput=update;$('animate').onclick=()=>{clearInterval(timer);$('progress').value=1;update();timer=setInterval(()=>{let p=+$('progress').value;if(p>=100){clearInterval(timer);return}$('progress').value=Math.min(100,p+2);update()},80)};let drag=null;$('solid').onpointerdown=e=>{drag=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId)};$('solid').onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.012;pitch=Math.max(-1.4,Math.min(1.4,pitch+(e.clientY-drag[1])*.012));drag=[e.clientX,e.clientY];update()};$('solid').onpointerup=$('solid').onpointercancel=()=>drag=null;$('solid').onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();yaw+=e.key==='ArrowLeft'?-.12:e.key==='ArrowRight'?.12:0;pitch=Math.max(-1.4,Math.min(1.4,pitch+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0)));update()};choose(0);
