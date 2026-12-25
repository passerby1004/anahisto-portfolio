const artifacts = [
  {
    title: 'Head and Neck', type: 'Group laboratory worksheet', label: 'Head and Neck Lab Sheet', cover: 'head-investing.jpg',
    description: 'This group laboratory worksheet showcases my understanding of head and neck anatomy through anatomical identification and labeling. It reflects teamwork, respect for my peers’ contributions, and accountability for my own learning while building foundational clinical knowledge.',
    score: '100/100', worksheet: 'head-neck-worksheet.pdf', worksheetLabel: 'Preview Head and Neck worksheet', worksheetPages: 18, worksheetFolder: 'head-neck-pages',
    images: [
      ['head-investing.jpg','Investing layer of the deep cervical fascia'],
      ['head-superficial.jpg','Superficial cervical fascia'],
      ['head-prevertebral.jpg','Prevertebral fascia'],
      ['head-submission.jpg','Head and Neck worksheet — formative grade: 100/100']
    ]
  },
  {
    title: 'Upper Limb', type: 'Laboratory activity and personal notes', label: 'Upper Limb', cover: 'upper-scapula.jpg',
    description: 'This activity demonstrates my understanding of upper limb anatomy, particularly muscle origins, insertions, innervation, and actions (OINA). Through visual learning, organized note-taking, and collaboration, I strengthened my anatomical knowledge and commitment to continuous learning.',
    images: [
      ['upper-lab.jpg','Taking notes on upper limb OINA during our laboratory session'],
      ['upper-clavicle.jpg','Clavicle — personal anatomical annotations'],
      ['upper-scapula.jpg','Scapula — personal anatomical annotations'],
      ['upper-humerus.jpg','Humerus — personal anatomical annotations'],
      ['upper-hand.jpg','Carpals and metacarpals — personal anatomical annotations']
    ]
  },
  {
    title: 'Respiratory', type: 'Group laboratory worksheet', label: 'Thorax and Respiratory', cover: 'resp-central.jpg',
    description: 'This group laboratory worksheet highlights my understanding of thoracic and respiratory anatomy through visual identification and labeling. It reflects collaborative learning, personal responsibility, and respect for diverse perspectives while strengthening my foundation for future clinical practice.',
    worksheet: 'thorax-respiratory-worksheet.pdf', worksheetLabel: 'Preview Respiratory worksheet', worksheetPages: 25, worksheetFolder: 'respiratory-pages',
    images: [
      ['resp-central.jpg','Diaphragm: central tendon, sternal and costal parts'],
      ['resp-lumbar.jpg','Lumbar part of the diaphragm'],
      ['resp-parts.jpg','Sternal, costal and lumbar parts of the diaphragm'],
      ['resp-crura.jpg','Right and left crura of the diaphragm']
    ]
  }
];
const $ = (id) => document.getElementById(id);
let selected = 0, expanded = true, photoIndex = 0, focusBeforeDialog = null;
const selectors = $('artifact-selectors'), stack = $('deck-stack'), details = $('artifact-details'), toggle = $('detail-toggle');
const asset = file => 'assets/' + file;
function selectArtifact(index, source) {
  selected = (index + artifacts.length) % artifacts.length;
  render();
  if (source === 'deck') $('front-card')?.focus({preventScroll:true});
  if (source === 'selector') selectors.querySelector(`[data-index="${selected}"]`)?.focus({preventScroll:true});
}
function render() {
  const art = artifacts[selected];
  selectors.innerHTML = artifacts.map((a,i)=>`<button type="button" class="artifact-selector" data-index="${i}" aria-pressed="${i===selected}">${a.title}<span class="dot" aria-hidden="true"></span></button>`).join('');
  const second = artifacts[(selected+1)%artifacts.length], third = artifacts[(selected+2)%artifacts.length];
  stack.innerHTML = `<div class="stack-card back" aria-hidden="true"><img src="${asset(third.cover)}" alt=""></div><div class="stack-card middle" aria-hidden="true"><img src="${asset(second.cover)}" alt=""></div><button type="button" id="front-card" class="stack-card front" aria-label="${art.title}. Click to reveal ${second.title}."><div class="stack-img"><img src="${asset(art.cover)}" alt="Selected anatomical annotation from ${art.title}"></div><div class="stack-card-footer"><div><small>${art.type}</small><strong>${art.title}</strong></div><span class="next-label">Click for next</span></div></button>`;
  $('deck-counter').textContent = `${selected+1} / ${artifacts.length}`;
  details.innerHTML = `<div class="detail-head"><div><p class="eyebrow">Learning artifact ${selected+1}</p><h3>${art.label}</h3><div class="tags"><span class="tag">CHED PO 1, 5, 7</span><span class="tag">Innovation</span><span class="tag">Ownership</span><span class="tag">Respect</span></div></div><div><p class="detail-desc">${art.description}</p>${art.score?`<div class="artifact-grade"><span>Formative worksheet grade</span><strong>${art.score}</strong></div>`:''}${art.worksheet?`<div class="documents"><button class="document-link" type="button" data-worksheet="${selected}">${art.worksheetLabel}</button><span class="caption">Group 5 · ${art.worksheetPages} pages · Complete PDF</span></div>`:''}</div></div><div class="gallery-title"><h4>Selected photographs and annotations</h4><span class="caption">${art.images.length} images · Click to enlarge</span></div><div class="gallery-grid">${art.images.map(([file,caption],i)=>`<button class="gallery-item" type="button" data-photo="${i}" aria-label="Enlarge ${caption}"><div class="gallery-img"><img src="${asset(file)}" alt="${caption}" loading="lazy"></div><span>${caption}</span></button>`).join('')}</div>`;
  details.hidden = !expanded;
  details.classList.remove('opening');
  if(expanded){void details.offsetWidth;details.classList.add('opening');}
  toggle.setAttribute('aria-expanded',String(expanded));
  toggle.textContent = expanded ? 'Hide artifact details' : 'Show artifact details';
}
selectors.addEventListener('click',e=>{const btn=e.target.closest('[data-index]');if(btn)selectArtifact(Number(btn.dataset.index),'selector')});
stack.addEventListener('click',e=>{if(e.target.closest('#front-card'))selectArtifact(selected+1,'deck');});
$('previous').addEventListener('click',()=>selectArtifact(selected-1));
$('next').addEventListener('click',()=>selectArtifact(selected+1));
toggle.addEventListener('click',()=>{expanded=!expanded;details.hidden=!expanded;toggle.setAttribute('aria-expanded',String(expanded));toggle.textContent=expanded?'Hide artifact details':'Show artifact details';if(expanded){details.classList.remove('opening');void details.offsetWidth;details.classList.add('opening');}});
const dialog = $('lightbox');
function showPhoto(index){
 const photos = artifacts[selected].images;photoIndex=(index+photos.length)%photos.length;const [file,caption]=photos[photoIndex];
 $('lightbox-image').src=asset(file);$('lightbox-image').alt=caption;$('lightbox-caption').textContent=caption;$('lightbox-count').textContent=`${photoIndex+1} / ${photos.length}`;
}
details.addEventListener('click',e=>{const btn=e.target.closest('[data-photo]');if(!btn)return;focusBeforeDialog=btn;showPhoto(Number(btn.dataset.photo));dialog.showModal();});
$('close-lightbox').addEventListener('click',()=>dialog.close());
$('lightbox-prev').addEventListener('click',()=>showPhoto(photoIndex-1));
$('lightbox-next').addEventListener('click',()=>showPhoto(photoIndex+1));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();showPhoto(photoIndex+1)}if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(photoIndex-1)}});
dialog.addEventListener('close',()=>focusBeforeDialog?.focus({preventScroll:true}));
const menu=$('menu-toggle'),nav=$('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}});
render();
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.body.classList.add('motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('seen');observer.unobserve(entry.target)}}),{threshold:.05});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
// The preserved portrait is a static image. To change it, replace assets/professional-photo.jpg.
const photoImage=$('profile-photo-image'),photoPlaceholder=$('photo-placeholder'),photoStatus=$('profile-photo-status');
function showPhotoPlaceholder(){photoImage.hidden=true;photoPlaceholder.hidden=false;photoStatus.textContent='To be added';}
photoImage.addEventListener('error',showPhotoPlaceholder);
if(photoImage.complete&&!photoImage.naturalWidth)showPhotoPlaceholder();
// A worksheet is previewed page by page, using the original PDF's rendered pages.
const worksheetViewer=$('worksheet-viewer'),worksheetImage=$('worksheet-image'),worksheetStage=$('worksheet-stage'),worksheetInput=$('worksheet-page'),worksheetLoading=$('worksheet-load');
let currentWorksheet=null,worksheetPage=1,worksheetZoom=1,worksheetFocus=null,worksheetImageRequest=0;
function updateWorksheetZoom(){
  worksheetImage.style.width=(worksheetZoom*100)+'%';
  $('worksheet-zoom-out').disabled=worksheetZoom<=.75;
  $('worksheet-zoom-in').disabled=worksheetZoom>=2;
  $('worksheet-fit').textContent=worksheetZoom===1?'Fit width':Math.round(worksheetZoom*100)+'%';
}
function showWorksheetPage(number){
 if(!currentWorksheet)return;const pages=currentWorksheet.worksheetPages;
 const next=Math.min(pages,Math.max(1,Math.floor(Number(number)||1)));worksheetPage=next;worksheetInput.value=String(next);worksheetInput.max=String(pages);
 $('worksheet-total').textContent=`of ${pages}`;$('worksheet-page-status').textContent=`Page ${next} of ${pages}`;
 $('worksheet-prev').disabled=next===1;$('worksheet-next').disabled=next===pages;
 worksheetStage.scrollTop=0;worksheetStage.scrollLeft=0;
 const request=++worksheetImageRequest;worksheetImage.hidden=true;worksheetLoading.hidden=false;worksheetLoading.textContent='Loading page…';
 const file=asset(`${currentWorksheet.worksheetFolder}/page-${String(next).padStart(2,'0')}.webp`);const loader=new Image();
 loader.onload=()=>{if(request!==worksheetImageRequest)return;worksheetImage.src=file;worksheetImage.alt=`${currentWorksheet.label} worksheet, page ${next} of ${pages}`;worksheetImage.hidden=false;worksheetLoading.hidden=true;};
 loader.onerror=()=>{if(request!==worksheetImageRequest)return;worksheetLoading.textContent='This page could not be loaded. Use Open original PDF to view the complete document.';};loader.src=file;
}
function openWorksheet(index,button){
 const art=artifacts[index];if(!art?.worksheet)return;currentWorksheet=art;worksheetFocus=button;worksheetZoom=1;
 $('worksheet-viewer-title').textContent=art.label;$('worksheet-pdf').href=asset(art.worksheet);$('worksheet-download').href=asset(art.worksheet);$('worksheet-download').download=art.worksheet;
 updateWorksheetZoom();worksheetViewer.showModal();showWorksheetPage(1);
}
details.addEventListener('click',e=>{const btn=e.target.closest('[data-worksheet]');if(btn)openWorksheet(Number(btn.dataset.worksheet),btn);});
$('worksheet-close').addEventListener('click',()=>worksheetViewer.close());$('worksheet-prev').addEventListener('click',()=>showWorksheetPage(worksheetPage-1));$('worksheet-next').addEventListener('click',()=>showWorksheetPage(worksheetPage+1));
worksheetInput.addEventListener('change',()=>showWorksheetPage(worksheetInput.value));worksheetInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();showWorksheetPage(worksheetInput.value);worksheetInput.blur();}});
$('worksheet-zoom-out').addEventListener('click',()=>{worksheetZoom=Math.max(.75,worksheetZoom-.25);updateWorksheetZoom()});$('worksheet-zoom-in').addEventListener('click',()=>{worksheetZoom=Math.min(2,worksheetZoom+.25);updateWorksheetZoom()});$('worksheet-fit').addEventListener('click',()=>{worksheetZoom=1;updateWorksheetZoom();worksheetStage.scrollLeft=0;});
worksheetViewer.addEventListener('keydown',e=>{if(e.target===worksheetInput)return;if(e.key==='ArrowLeft'&&worksheetPage>1){e.preventDefault();showWorksheetPage(worksheetPage-1);}else if(e.key==='ArrowRight'&&worksheetPage<currentWorksheet.worksheetPages){e.preventDefault();showWorksheetPage(worksheetPage+1);}});
worksheetViewer.addEventListener('click',e=>{if(e.target===worksheetViewer)worksheetViewer.close()});worksheetViewer.addEventListener('close',()=>{worksheetImageRequest++;worksheetImage.removeAttribute('src');worksheetImage.hidden=true;currentWorksheet=null;worksheetFocus?.focus({preventScroll:true});});
