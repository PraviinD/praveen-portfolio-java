import * as THREE from "three";

// ---------- 3D solar system ----------
const canvas = document.getElementById("bg");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
const scene = new THREE.Scene();
scene.background = new THREE.Color("#04060f");
scene.fog = new THREE.Fog("#04060f", 25, 70);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
camera.position.set(0, 9, 22);
scene.add(new THREE.AmbientLight(0xffffff, 0.15));
const light = new THREE.PointLight(0xffd9a0, 250, 80); scene.add(light);

const sun = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 4), new THREE.MeshBasicMaterial({ color: 0xffb347 }));
const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.3, 2), new THREE.MeshBasicMaterial({ color: 0xff7a2f, wireframe: true, transparent: true, opacity: 0.35 }));
scene.add(sun, shell);

const P = [[3.2,.25,0xb9b0a3,1.6],[4.6,.42,0xe8b96a,1.1],[6.2,.48,0x3fa7ff,.8],[7.8,.36,0xd9573b,.6],[10.5,1,0xd8a273,.32],[13.5,.85,0xe6d29a,.22,true],[16.5,.6,0x7fe0e8,.15]];
const planets = P.map(([r, size, color, speed, ring], i) => {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(size, 32, 32), new THREE.MeshStandardMaterial({ color, roughness: .7 })));
  if (ring) { const m = new THREE.Mesh(new THREE.RingGeometry(size*1.4, size*2.2, 64), new THREE.MeshBasicMaterial({ color: 0xe6d29a, side: THREE.DoubleSide, transparent: true, opacity: .5 })); m.rotation.x = Math.PI/2.3; g.add(m); }
  const orbit = new THREE.Mesh(new THREE.RingGeometry(r-.01, r+.01, 128), new THREE.MeshBasicMaterial({ color: 0x5ee7ff, transparent: true, opacity: .18, side: THREE.DoubleSide }));
  orbit.rotation.x = -Math.PI/2; scene.add(orbit, g);
  return { g, r, speed, i };
});

// stars
const sp = new Float32Array(4000*3);
for (let i = 0; i < sp.length; i++) sp[i] = (Math.random()-.5) * 180;
const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .15 })));

// floating wireframe data cubes
const cubes = Array.from({ length: 80 }, () => {
  const c = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial({ color: 0x5ee7ff, wireframe: true }));
  c.position.set((Math.random()-.5)*50, (Math.random()-.5)*30, (Math.random()-.5)*50);
  c.scale.setScalar(.08 + Math.random()*.2); c.userData = { y: c.position.y, rot: Math.random()*2 };
  scene.add(c); return c;
});

function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix(); }
addEventListener("resize", resize); resize();

const clock = new THREE.Clock(), look = new THREE.Vector3();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  sun.rotation.y += dt*.1;
  planets.forEach(p => { const a = t*p.speed*.25 + p.i*1.3; p.g.position.set(Math.cos(a)*p.r, 0, Math.sin(a)*p.r); p.g.rotation.y += .01; });
  cubes.forEach((c, i) => { c.position.y = c.userData.y + Math.sin(t*.5+i)*.5; c.rotation.set(t*c.userData.rot, t*.3, 0); });
  const max = document.documentElement.scrollHeight - innerHeight, s = max > 0 ? scrollY/max : 0;
  const ang = s*Math.PI*1.6, dist = 22 - s*12;
  camera.position.lerp(new THREE.Vector3(Math.sin(ang)*dist, 9 - s*7, Math.cos(ang)*dist), 1 - Math.exp(-3*dt));
  look.lerp(new THREE.Vector3(s*4, 0, 0), .05); camera.lookAt(look);
  renderer.render(scene, camera);
});

// ---------- content from the Java API ----------
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const section = (id, label, title, body) => `<section id="${id}"><div class="reveal"><div class="label">${label}</div><h2>${title}</h2></div>${body}</section>`;

const [d, projects] = await Promise.all([fetch("/api/profile").then(r => {if(!r.ok)throw new Error("Profile unavailable");return r.json()}),fetch("projects.json").then(r=>{if(!r.ok)throw new Error("Projects unavailable");return r.json()})]);
document.getElementById("tagline").textContent = d.tagline;
const card = i => `<div class="glass reveal"><div class="row"><h3>${esc(i.title)}</h3><span class="date">${esc(i.date)}</span></div><p class="muted">${esc(i.org)}</p>${i.detail ? `<p>${esc(i.detail)}</p>` : ""}</div>`;
const projectCards = projects.map(p => `<button type="button" class="project-card glass reveal" data-project="${esc(p.id)}" aria-label="View ${esc(p.title)} project details"><div class="project-card-top"><span class="project-type mono">${esc(p.type)}</span><span class="view-arrow" aria-hidden="true">↗</span></div>${(p.cover || p.screenshots.length) ? `<img class="project-cover" src="${esc(p.cover || p.screenshots[0].src)}" alt="${esc(p.title)} screenshot" loading="lazy">` : `<div class="project-cover project-cover-empty" aria-hidden="true">✦</div>`}<h3>${esc(p.title)}</h3><p class="muted">${esc(p.summary)}</p><div class="project-tech">${p.tech.slice(0,4).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div><span class="project-read mono">View project details →</span></button>`).join("");
document.getElementById("content").innerHTML =
  section("about", "01 // ABOUT ME", "About me", `<div class="glass reveal about-text">${esc(d.about)}</div>`) +
  section("projects", "02 // FEATURED PROJECTS", "Projects", `<p class="muted section-intro">Select a project to see its overview, features, screenshots and available resources.</p><div class="projects-grid">${projectCards}</div><div class="project-drive glass reveal"><div><h3>Project files</h3><p class="muted">Browse the shared Google Drive folder for available demonstrations, reports and approved application downloads.</p></div><a class="resource-button" href="https://drive.google.com/drive/folders/1Ah1wFnegPyFGIMLO2rry7VFhvKccgRQt?usp=sharing" target="_blank" rel="noopener noreferrer">↗ Browse project files</a></div>`) +
  section("skills", "03 // TECHNICAL SKILLS", "Technical skills", `<div class="chips">${d.skills.map((s,i)=>`<span class="chip reveal" style="transition-delay:${(i%8)*45}ms">${esc(s)}</span>`).join("")}</div>`) +
  section("experience", "04 // PROFESSIONAL EXPERIENCE", "Technical experience", `<div class="timeline">${d.experience.map(j=>`<div class="glass reveal"><div class="row"><h3>${esc(j.role)}</h3><span class="date">${esc(j.date)}</span></div><p class="muted">${esc(j.org)}</p><ul>${j.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}</div>`) +
  section("employment", "05 // ADDITIONAL EXPERIENCE", "Additional experience", `<p class="muted section-intro">Customer service, operations and team leadership experience.</p><div class="timeline">${d.additionalEmployment.map(j=>`<div class="glass reveal"><div class="row"><h3>${esc(j.role)}</h3><span class="date">${esc(j.date)}</span></div><p class="muted">${esc(j.org)}</p><ul>${j.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}</div>`) +
  section("education", "06 // EDUCATION", "Education", `<div class="grid">${d.education.map(card).join("")}</div>`) +
  section("orbit", "07 // ACTIVITIES &amp; ACHIEVEMENTS", "Involvement &amp; achievements", `<div class="grid">${d.honors.map(card).join("")}</div>`) +
  section("contact", "08 // CONTACT", "Contact", `<div class="glass contact reveal"><a href="mailto:${esc(d.contact.email)}">✉ ${esc(d.contact.email)}</a><a href="tel:+1${d.contact.phone.replace(/\D/g,"")}">☎ ${esc(d.contact.phone)}</a><a href="${esc(d.contact.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/PraviinD" target="_blank" rel="noopener noreferrer">GitHub ↗</a><span class="muted">⌖ ${esc(d.contact.location)}</span></div>`);

const overlay=document.getElementById("projectOverlay"),detail=document.getElementById("projectDetail");
let currentProject=null,lastFocus=null,lightboxIndex=0;
const lightbox=document.getElementById("lightbox"),lightboxImg=document.getElementById("lightboxImage"),lightboxCaption=document.getElementById("lightboxCaption");
const resourceIcon = kind => kind === "github" ? "⌘" : "↗";
function openProject(id){
 const p=projects.find(x=>x.id===id);if(!p)return;
 currentProject=p;lastFocus=document.activeElement;
 detail.innerHTML=`<div class="project-detail-head"><span class="project-type mono">${esc(p.type)}</span><h2 id="projectTitle">${p.id==='cosmokids'?'🚀 ':''}${esc(p.title)}</h2><p class="muted">${esc(p.subtitle)}</p><div class="project-tech">${p.tech.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></div><div class="detail-body"><h3>Project overview</h3><p>${esc(p.overview)}</p><h3>Key features</h3><ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p class="muted project-contribution">${esc(p.contribution)}</p>${p.screenshots.length?`<h3>Screenshots</h3><div class="screen-grid">${p.screenshots.map((s,i)=>`<button type="button" class="screenshot" data-shot="${i}" aria-label="View ${esc(s.caption)} screenshot"><img loading="lazy" src="${esc(s.src)}" alt="${esc(p.title)}: ${esc(s.caption)}"><span>${esc(s.caption)}</span></button>`).join('')}</div>`:''}<div class="resource-links">${p.links.map(l=>`<a class="resource-button" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${resourceIcon(l.kind)} ${esc(l.label)}</a>`).join('')}${p.screenshots.length?`<button type="button" class="resource-button" id="viewScreens">▧ Screenshots (${p.screenshots.length})</button>`:''}</div></div>`;
 overlay.hidden=false;overlay.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
 overlay.querySelector('.close-project').focus();
}
function closeProject(){if(!lightbox.hidden)closeLightbox();overlay.hidden=true;overlay.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');currentProject=null;if(lastFocus?.isConnected)lastFocus.focus();}
function showScreenshot(i){if(!currentProject?.screenshots.length)return;lightboxIndex=(i+currentProject.screenshots.length)%currentProject.screenshots.length;const s=currentProject.screenshots[lightboxIndex];lightboxImg.src=s.src;lightboxImg.alt=`${currentProject.title}: ${s.caption}`;lightboxCaption.textContent=`${s.caption} · ${lightboxIndex+1} / ${currentProject.screenshots.length}`;lightbox.hidden=false;lightbox.setAttribute('aria-hidden','false');document.getElementById('lightboxClose').focus();}
function closeLightbox(){lightbox.hidden=true;lightbox.setAttribute('aria-hidden','true');lightboxImg.removeAttribute('src');overlay.querySelector('.close-project').focus();}
document.addEventListener('click',e=>{const card=e.target.closest('[data-project]');if(card){openProject(card.dataset.project);return;}const shot=e.target.closest('[data-shot]');if(shot){showScreenshot(Number(shot.dataset.shot));return;}if(e.target.closest('.close-project')||e.target===overlay){closeProject();return;}if(e.target.closest('#viewScreens'))showScreenshot(0);});
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click',()=>showScreenshot(lightboxIndex-1));
document.getElementById('lightboxNext').addEventListener('click',()=>showScreenshot(lightboxIndex+1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!lightbox.hidden)closeLightbox();else if(!overlay.hidden)closeProject();}if(!lightbox.hidden&&e.key==='ArrowLeft')showScreenshot(lightboxIndex-1);if(!lightbox.hidden&&e.key==='ArrowRight')showScreenshot(lightboxIndex+1);if(e.key==='Tab'){const activeDialog=!lightbox.hidden?lightbox:!overlay.hidden?overlay:null;if(activeDialog){const focusables=[...activeDialog.querySelectorAll('button:not([disabled]), a[href]')].filter(el=>el.getClientRects().length);if(focusables.length){const first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}}});
const menu=document.getElementById('menuToggle'),links=document.getElementById('navLinks');
menu.addEventListener('click',()=>{const opened=links.classList.toggle('expanded');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Close navigation':'Open navigation');});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('expanded');menu.setAttribute('aria-expanded','false');}));

// scroll reveal (in and out, both directions)
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("shown", e.isIntersecting)), { threshold: .1 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
