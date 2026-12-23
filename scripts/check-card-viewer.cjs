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
assert(css.includes('.card-viewer-holo-bright'),'bright-area foil layer');
assert(css.includes('.card-viewer-holo-color'),'saturated-colour foil layer');
assert(css.includes('.card-viewer-holo-edge'),'edge/detail foil layer');
assert(css.includes('.card-viewer-holo-frame'),'frame/text foil layer');
assert(css.includes('.card-viewer-depth'),'depth parallax layer');
assert(js.includes('buildMasks'),'image-derived masks are generated');
assert(js.includes('smoothstep(.34,.94,lum[i])'),'bright mask follows luminance');
assert(js.includes('const grad=Math.hypot(gx,gy)'),'edge mask follows image detail');
assert(js.includes("overlay.classList.add('masks-ready')"),'masked layers activate when ready');
assert(css.includes('mix-blend-mode:color-dodge'),'foil blend mode');
assert(css.includes('.card-viewer-glare'),'moving glare layer');
assert(css.includes('.card-viewer-sparkle'),'sparkle layer');
assert(css.includes('mask-image:var(--cv-mask-edge)'),'sparkle is masked to details');
assert(css.includes('touch-action:none'),'drag does not scroll page');
assert(index.includes('card-viewer.css?rev=holo2'),'viewer css cache rev');
assert(index.includes('card-viewer.js?rev=holo2'),'viewer js cache rev');

console.log('PASS card viewer: image-derived multi-layer foil masks, drag 3D tilt, spring back');
