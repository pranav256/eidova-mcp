const canvas = document.querySelector('#field');
const context = canvas.getContext('webgl', { alpha: false, antialias: false });
const experiment = document.querySelector('#experiment');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const states = [
  { name: 'INTO THE ABYSS', next: 'IRIDESCENT MIST', colors: ['#081522', '#073e68', '#006b8c', '#00cbd0', '#bafdf0', '#e6ffff'] },
  { name: 'IRIDESCENT MIST', next: 'SOLAR DRIFT', colors: ['#111332', '#463783', '#8065bc', '#c27fb1', '#e0c8ee', '#e8f8ef'] },
  { name: 'SOLAR DRIFT', next: 'DEEP CURRENT', colors: ['#20122a', '#714b52', '#c96b50', '#f2ad5b', '#fff0b0', '#fff8e8'] },
  { name: 'DEEP CURRENT', next: 'INTO THE ABYSS', colors: ['#071926', '#123f62', '#287b8a', '#58c5bd', '#b5ead4', '#f2ffef'] }
];
let stateIndex = 0;
let stateColors = states[0].colors;
let customState = false;
let points = [];
let pulses = [];
let depth = 0;
let disruption = 0;
let velocity = 0;
let lastPointer = null;
let countdown = 30;
let audioContext;
let soundEnabled = false;
let imageSample = null;
let lastTime = performance.now();
const vertex = `attribute vec2 a_position; void main(){ gl_Position=vec4(a_position,0.0,1.0); }`;
const fragment = `
precision highp float;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_disruption;
uniform vec3 u_colors[6];
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float n=0.;float a=.5;for(int i=0;i<4;i++){n+=a*noise(p);p=p*2.03+vec2(3.1,2.3);a*=.5;}return n;}
void main(){
  vec2 uv=gl_FragCoord.xy/u_resolution;
  vec2 p=(uv-.5)*vec2(u_resolution.x/u_resolution.y,1.0);
  float t=u_time*.08;
  vec2 mouse=(u_mouse-.5)*vec2(u_resolution.x/u_resolution.y,1.0);
  float cursor=exp(-length(p-mouse)*4.0)*u_disruption*.28;
  vec2 q=p+vec2(fbm(p*2.0+vec2(t,-t)),fbm(p*2.2+vec2(-t*.8,t)))*.42;
  q+=vec2(sin(p.y*4.0+t),cos(p.x*3.0-t))*.16;
  q+=(p-mouse)*cursor;
  float l=length(q-vec2(.18,.13));
  float spiral=atan(q.y-.13,q.x-.18)+l*6.0+t*.9;
  float curl=sin(spiral)*.05;
  float shape=length((q-vec2(.15,.05))*vec2(1.03,1.6))-.34+curl;
  float rim=exp(-abs(shape)*20.0);
  float glow=exp(-abs(shape)*4.6);
  float inner=1.-smoothstep(-.25,.03,shape);
  float shadow=smoothstep(-.15,.35,q.y+.1)*smoothstep(-.5,.0,q.x);
  vec3 col=mix(u_colors[1],u_colors[0],smoothstep(-.45,.5,p.y));
  col=mix(col,u_colors[2],glow*.66);
  col=mix(col,u_colors[3],inner*.56);
  col=mix(col,u_colors[4],rim*.88);
  col=mix(col,u_colors[5],pow(rim,3.0)*.54);
  col*=1.-shadow*.34;
  col+=vec3((hash(gl_FragCoord.xy+fract(u_time))-.5)*.033);
  gl_FragColor=vec4(col,1.);
}`;
function compile(type, source) { const shader = context.createShader(type); context.shaderSource(shader, source); context.compileShader(shader); if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) throw new Error(context.getShaderInfoLog(shader)); return shader; }
const program = context.createProgram();
context.attachShader(program, compile(context.VERTEX_SHADER, vertex));
context.attachShader(program, compile(context.FRAGMENT_SHADER, fragment));
context.linkProgram(program); context.useProgram(program);
const buffer = context.createBuffer(); context.bindBuffer(context.ARRAY_BUFFER, buffer); context.bufferData(context.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), context.STATIC_DRAW);
const position = context.getAttribLocation(program, 'a_position'); context.enableVertexAttribArray(position); context.vertexAttribPointer(position, 2, context.FLOAT, false, 0, 0);
const uniforms = Object.fromEntries(['u_resolution','u_mouse','u_time','u_disruption','u_colors'].map(name=>[name,context.getUniformLocation(program,name)]));

const mix = (a, b, t) => a + (b - a) * t;
const getRgb = hex => hex.slice(1).match(/.{2}/g).map(value => parseInt(value, 16));
const swatches = document.querySelector('#swatches');

function setState(index, colors) {
  stateIndex = (index + states.length) % states.length;
  stateColors = colors || states[stateIndex].colors;
  customState = Boolean(colors);
  document.querySelector('#state-name').textContent = customState ? 'SAMPLED SPECTRUM' : states[stateIndex].name;
  document.querySelector('#next-state').firstChild.textContent = customState ? 'NEXT UP: INTO THE ABYSS IN ' : `NEXT UP: ${states[stateIndex].next} IN `;
  countdown = 30;
  swatches.replaceChildren(...stateColors.map((color, indexColor) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'swatch'; button.style.setProperty('--swatch', color);
    button.setAttribute('aria-label', `Switch to ${color} color state ${indexColor + 1}`);
    button.setAttribute('aria-pressed', String(indexColor === 3));
    button.addEventListener('click', () => { if (customState) setState(0); else setState(stateIndex === 0 ? indexColor % states.length : indexColor); });
    return button;
  }));
}

function resize() {
  const ratio = Math.min(devicePixelRatio || 1, 1.35);
  canvas.width = Math.round(innerWidth * ratio);
  canvas.height = Math.round(innerHeight * ratio);
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  context.viewport(0, 0, canvas.width, canvas.height);
  points = Array.from({ length: 6 }, (_, index) => ({ x: innerWidth * (.27 + index * .092), y: innerHeight * (.47 + Math.sin(index * 1.4) * .11), phase: index * 2.1, radius: Math.max(innerWidth, innerHeight) * (.31 + index * .025) }));
}

function draw(now) {
  const dt = Math.min((now - lastTime) / 1000, .05);
  lastTime = now;
  const width = innerWidth;
  const height = innerHeight;
  const seconds = now / 1000;
  context.uniform2f(uniforms.u_resolution, canvas.width, canvas.height);
  context.uniform2f(uniforms.u_mouse, lastPointer ? lastPointer.x / width : .5, lastPointer ? 1 - lastPointer.y / height : .5);
  context.uniform1f(uniforms.u_time, reducedMotion ? 0 : seconds);
  context.uniform1f(uniforms.u_disruption, disruption / 100);
  context.uniform3fv(uniforms.u_colors, stateColors.flatMap(color => getRgb(color).map(value => value / 255)));
  context.drawArrays(context.TRIANGLES, 0, 6);
  pulses = pulses.filter(pulse => now - pulse.start < 1500);
  disruption *= Math.exp(-dt * .72);
  velocity *= Math.exp(-dt * .85);
  document.querySelector('#velocity').textContent = velocity.toFixed(2).padStart(5, '0');
  document.querySelector('#disruption').textContent = Math.round(disruption);
  requestAnimationFrame(draw);
}

function pulse(x, y) {
  pulses.push({ x, y, start: performance.now() });
  depth++;
  document.querySelector('#depth').textContent = depth;
  if (soundEnabled) playTone();
}

function playTone() {
  audioContext ||= new AudioContext();
  if (audioContext.state === 'suspended') audioContext.resume();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine'; oscillator.frequency.setValueAtTime(210 + depth * 19 % 440, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(90, audioContext.currentTime + .48);
  gain.gain.setValueAtTime(.045, audioContext.currentTime); gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + .5);
  oscillator.connect(gain).connect(audioContext.destination); oscillator.start(); oscillator.stop(audioContext.currentTime + .51);
}

function sampleImage(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const image = new Image();
  image.onload = () => {
    const sampleCanvas = document.createElement('canvas'); sampleCanvas.width = 6; sampleCanvas.height = 1;
    const sampleContext = sampleCanvas.getContext('2d', { willReadFrequently: true });
    sampleContext.drawImage(image, 0, 0, 6, 1);
    stateColors = Array.from({ length: 6 }, (_, index) => {
      const [r, g, b] = sampleContext.getImageData(index, 0, 1, 1).data;
      return `#${[r, g, b].map(value => value.toString(16).padStart(2, '0')).join('')}`;
    });
    setState(0, stateColors);
  };
  const reader = new FileReader();
  reader.onload = () => { image.src = reader.result; };
  reader.readAsDataURL(file);
}

canvas.addEventListener('pointermove', event => {
  if (lastPointer) {
    const distance = Math.hypot(event.clientX - lastPointer.x, event.clientY - lastPointer.y);
    velocity = Math.min(99.99, distance / Math.max(1, event.timeStamp - lastPointer.time) * 90);
    disruption = Math.min(100, disruption + distance * .025);
  }
  lastPointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };
});
canvas.addEventListener('pointerdown', event => {
  pulse(event.clientX, event.clientY);
  const ring = document.createElement('span'); ring.className = 'ripple'; ring.style.left = `${event.clientX}px`; ring.style.top = `${event.clientY}px`;
  document.querySelector('#pulse-layer').append(ring); ring.addEventListener('animationend', () => ring.remove(), { once: true });
});
document.querySelector('#sound').addEventListener('click', event => {
  soundEnabled = !soundEnabled;
  event.currentTarget.setAttribute('aria-pressed', String(soundEnabled));
  document.querySelector('#sound-state').textContent = soundEnabled ? 'ON' : 'OFF';
  if (soundEnabled) { audioContext ||= new AudioContext(); audioContext.resume(); }
});
document.querySelector('#image-file').addEventListener('change', event => sampleImage(event.target.files[0]));
experiment.addEventListener('dragover', event => { if (event.dataTransfer.types.includes('Files')) { event.preventDefault(); experiment.classList.add('dragging'); } });
experiment.addEventListener('dragleave', event => { if (!experiment.contains(event.relatedTarget)) experiment.classList.remove('dragging'); });
experiment.addEventListener('drop', event => { event.preventDefault(); experiment.classList.remove('dragging'); sampleImage(event.dataTransfer.files[0]); });
let elapsed = 0;
setInterval(() => { countdown = Math.max(0, countdown - 1); document.querySelector('#countdown').textContent = countdown; if (!countdown) setState(stateIndex + 1); }, 1000);
new ResizeObserver(resize).observe(experiment);
resize(); setState(0); requestAnimationFrame(draw);
