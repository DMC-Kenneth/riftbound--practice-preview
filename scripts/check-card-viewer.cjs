/* Immersive card viewer: tap detail card, drag to tilt with holographic glare. */
const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm');
const root=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(root,'dist/app.js'),'utf8');
const js=fs.readFileSync(path.join(root,'dist/card-viewer.js'),'utf8');
const css=fs.readFileSync(path.join(root,'dist/card-viewer.css'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');

new vm.Script(js);
assert(app.includes('class="inspect-card"'),'detail card is tappable');
assert(app.includes("openCardViewer('${k}')"),'detail card opens immersive viewer');
assert(js.includes('window.openCardViewer'),'viewer opener exposed');
assert(js.includes("overlay.addEventListener('pointermove'"),'drag tracking wired');
assert(js.includes('rotateX(${current.rx}deg) rotateY(${current.ry}deg)'),'3D tilt transform');
assert(js.includes("target={rx:0,ry:0"),'release springs back to flat');
assert(css.includes('perspective:1150px'),'3D perspective stage');
assert(css.includes('.card-viewer-holo'),'holographic foil layer');
assert(css.includes('mix-blend-mode:color-dodge'),'foil blend mode');
assert(css.includes('.card-viewer-glare'),'moving glare layer');
assert(css.includes('.card-viewer-sparkle'),'sparkle layer');
assert(css.includes('touch-action:none'),'drag does not scroll page');
assert(index.includes('card-viewer.css?rev=holo1'),'viewer css cache rev');
assert(index.includes('card-viewer.js?rev=holo1'),'viewer js cache rev');

console.log('PASS card viewer: tap-to-enlarge, drag 3D tilt, holo glare, spring back');
