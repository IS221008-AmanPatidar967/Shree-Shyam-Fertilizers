/* ==========================================================================
   GALLERY.JS — masonry grid + lightbox
   ========================================================================== */

function buildGalleryData(){
  return [
    { src: IMG.hero.farmField, tag:"खेत / Field" },
    { src: IMG.farmers.groupWorking, tag:"किसान / Farmers" },
    { src: IMG.seeds.wheat, tag:"गेहूं / Wheat" },
    { src: IMG.seeds.tamator, tag:"टमाटर / Tomato" },
    { src: IMG.fertilizer.ureaGranules, tag:"खाद / Fertilizer" },
    { src: IMG.farmers.womanHarvestingRice, tag:"फसल कटाई / Harvest" },
    { src: IMG.seeds.makka, tag:"मक्का / Maize" },
    { src: IMG.seeds.gajar, tag:"सब्जी / Vegetables" },
    { src: IMG.farmers.manRiceField, tag:"खेत / Field" },
    { src: IMG.fertilizer.soilCloseup, tag:"मिट्टी / Soil" },
    { src: IMG.fields.wheat2, tag:"गेहूं / Wheat" },
    { src: IMG.seeds.baingan, tag:"सब्जी / Vegetables" },
    { src: IMG.farmers.tractorField, tag:"खेती उपकरण / Farm Equipment" },
    { src: IMG.hero.seedInHand, tag:"बीज / Seed" },
    { src: IMG.fertilizer.tractorGreen, tag:"खेत / Field" },
    { src: IMG.gallery404.manWoodenFence, tag:"किसान / Farmer" },
    { src: IMG.seeds.bhindi, tag:"सब्जी / Vegetables" },
    { src: IMG.fields.wheat4, tag:"गेहूं / Wheat" }
  ];
}

let GALLERY_DATA = [];
let galleryIndex = 0;

function renderGallery(){
  const grid = document.querySelector(".masonry");
  if(!grid) return;
  GALLERY_DATA = buildGalleryData();
  grid.innerHTML = GALLERY_DATA.map(function(g, i){
    return (
      '<div class="g-item reveal-scale" data-i="' + i + '">' +
        '<img src="' + g.src + '" alt="' + g.tag + '" loading="lazy" data-fallback-ok>' +
        '<span class="g-tag">' + g.tag + '</span>' +
      '</div>'
    );
  }).join("");
  grid.querySelectorAll(".g-item").forEach(function(item){
    item.addEventListener("click", function(){ openLightbox(parseInt(item.getAttribute("data-i"),10)); });
  });
  wireImageFallback();
  initScrollReveal();
}

function openLightbox(i){
  galleryIndex = i;
  const lb = document.querySelector(".lightbox");
  if(!lb) return;
  updateLightbox();
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox(){
  const lb = document.querySelector(".lightbox");
  if(!lb) return;
  lb.classList.remove("open");
  document.body.style.overflow = "";
}
function updateLightbox(){
  const img = document.querySelector(".lightbox img");
  const cap = document.querySelector(".lightbox-caption");
  const item = GALLERY_DATA[galleryIndex];
  if(img && item){ img.src = item.src; img.alt = item.tag; }
  if(cap && item){ cap.textContent = item.tag + " · " + (galleryIndex+1) + " / " + GALLERY_DATA.length; }
}
function lbNext(){ galleryIndex = (galleryIndex+1) % GALLERY_DATA.length; updateLightbox(); }
function lbPrev(){ galleryIndex = (galleryIndex-1+GALLERY_DATA.length) % GALLERY_DATA.length; updateLightbox(); }

function initLightboxControls(){
  const closeBtn = document.querySelector(".lightbox-close");
  const nextBtn = document.querySelector(".lightbox-next");
  const prevBtn = document.querySelector(".lightbox-prev");
  const lb = document.querySelector(".lightbox");
  if(closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if(nextBtn) nextBtn.addEventListener("click", lbNext);
  if(prevBtn) prevBtn.addEventListener("click", lbPrev);
  if(lb){
    lb.addEventListener("click", function(e){ if(e.target === lb) closeLightbox(); });
  }
  document.addEventListener("keydown", function(e){
    if(!lb || !lb.classList.contains("open")) return;
    if(e.key === "Escape") closeLightbox();
    if(e.key === "ArrowRight") lbNext();
    if(e.key === "ArrowLeft") lbPrev();
  });

  // basic swipe support
  let touchStartX = null;
  if(lb){
    lb.addEventListener("touchstart", function(e){ touchStartX = e.touches[0].clientX; }, { passive:true });
    lb.addEventListener("touchend", function(e){
      if(touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if(dx > 50) lbPrev();
      if(dx < -50) lbNext();
      touchStartX = null;
    }, { passive:true });
  }
}

document.addEventListener("DOMContentLoaded", function(){
  renderGallery();
  initLightboxControls();
});
