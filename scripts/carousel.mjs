export function carousel(files,assets,name,t,href=''){
  const slides=files.map((file,i)=>{
    const img=`<img src="${assets}/images/${file}" alt="${name} · ${i+1}" loading="lazy">`;
    return `<div class="slide"${i?' hidden':''}>${href?`<a href="${href}">${img}</a>`:img}</div>`;
  }).join('');
  return `<figure class="carousel" aria-label="${name}">${slides}<button type="button" data-step="-1" aria-label="${t('Previous image','上一张')}">‹</button><button type="button" data-step="1" aria-label="${t('Next image','下一张')}">›</button><output aria-live="polite">1 / ${files.length}</output></figure>`;
}
export const droneViews=['great-lakes-2026.png',...[1,2,3,4].map(n=>'drone2025/'+n+'.png')];
export const heroViews=['hero-preview.jpg','hero-gen2/hero.jpg','hero-gen2/transparent3.jpg','hero-gen2/base.jpg'];
export const swerveViews=['standard2022wide.jpg','infantry/infantry outdoor.JPG','infantry/infantry_swerve.jpg'];
