export const siteCss = `
:root{--cyan:#2ee6ff;--amber:#ffa21f}
body{background:radial-gradient(1200px 500px at 50% -80px,#3a0f4d 0,transparent 70%),var(--bg)}
h1,h2{font-family:var(--font-heading);text-transform:uppercase;letter-spacing:.02em}
h1{font-size:clamp(2.4rem,9vw,4.6rem);line-height:.95;margin:.2em 0 .25em;font-style:italic;
  background:linear-gradient(90deg,var(--accent),var(--cyan));-webkit-background-clip:text;background-clip:text;color:transparent}
h2{font-size:1.25rem;margin-top:2.6rem;color:var(--cyan);border-bottom:2px solid var(--accent);display:inline-block;padding-bottom:.1rem}
.lede{font-size:clamp(1.15rem,3vw,1.6rem);font-weight:700;max-width:40rem;margin:.2rem 0 1rem}
.hero{margin:1.2rem 0 1.5rem;border:2px solid var(--accent);box-shadow:0 0 28px rgba(255,47,185,.45);border-radius:4px;overflow:hidden;line-height:0}
.hero video,.hero img{display:block;width:100%;height:auto}
.hero .still{display:none}
@media (prefers-reduced-motion:reduce){.hero video{display:none}.hero .still{display:block}}
figure{margin:1.5rem 0}
figure img{display:block;width:100%;height:auto;border-radius:4px;border:1px solid #4a3a6a}
figcaption{color:var(--muted);font-size:.9rem;margin-top:.4rem}
.shots{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.shots figure{margin:.5rem 0}
@media (max-width:640px){.shots{grid-template-columns:1fr}}
.points{list-style:none;padding:0;margin:1rem 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.7rem}
.points li{border:1px solid var(--cyan);border-left-width:6px;padding:.6rem .9rem;border-radius:3px;font-weight:600;background:rgba(46,230,255,.06)}
.points strong{color:var(--amber);font-size:1.3em}
.steam{border-left:6px solid var(--amber);padding:.2rem 1rem;margin:1.5rem 0}
.btn{display:inline-block;background:var(--accent);color:#14041a;padding:.6rem 1.2rem;border-radius:3px;text-decoration:none;font-weight:800;text-transform:uppercase}
.posts{list-style:none;padding:0}
.posts li{margin:1.4rem 0}
.posts time,.meta{color:var(--muted);font-size:.9rem}
.posts a{font-family:var(--font-heading);font-size:1.2rem}
.wip{display:inline-block;border:1px solid var(--amber);color:var(--amber);border-radius:999px;padding:.05rem .7rem;font-size:.85rem}
.cover{width:100%;height:auto;border-radius:4px}
.post-body{max-width:40rem}
`;
