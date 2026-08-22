/* ==========================================================================
   MAIN.JS — shared site behaviour
   ========================================================================== */

/* ---- centralised WhatsApp number ---- */
const WHATSAPP_NUMBER = "919009560511"; // Shree Shyam Fertilizers WhatsApp

function waLink(productName){
  const lang = (typeof getLang === "function") ? getLang() : "hi";
  const msgs = {
    hi: "नमस्ते श्री श्याम फर्टिलाइजर्स, मुझे " + (productName || "उत्पादों") + " के बारे में जानकारी चाहिए।",
    en: "Hello Shree Shyam Fertilizers, I would like information about " + (productName || "your products") + ".",
    mr: "नमस्कार श्री श्याम फर्टिलायझर्स, मला " + (productName || "उत्पादनांबद्दल") + " माहिती हवी आहे.",
    gu: "નમસ્તે શ્રી શ્યામ ફર્ટિલાઇઝર્સ, મને " + (productName || "ઉત્પાદનો") + " વિશે માહિતી જોઈએ છે.",
    pa: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ, ਮੈਨੂੰ " + (productName || "ਉਤਪਾਦਾਂ") + " ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ।"
  };
  const text = encodeURIComponent(msgs[lang] || msgs.hi);
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + text;
}

function wireWhatsappLinks(){
  document.querySelectorAll("[data-wa-product]").forEach(function(a){
    const product = a.getAttribute("data-wa-product");
    a.setAttribute("href", waLink(product === "__generic__" ? null : product));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });
}

/* ---- image fallback: any real photo that fails to load swaps to a
        verified-good generic agriculture photo (never a broken icon) ---- */
function wireImageFallback(){
  document.querySelectorAll("img[data-fallback-ok]").forEach(function(img){
    img.addEventListener("error", function(){
      if(this.dataset.fallbackApplied) return;
      this.dataset.fallbackApplied = "1";
      this.src = (typeof IMG !== "undefined") ? IMG.fallback : "";
      this.classList.add("img-fallback");
    }, { once:true });
  });
}

/* ---- navbar: blend on hero, solid on scroll ---- */
function initNavbar(){
  const nav = document.querySelector(".navbar");
  if(!nav) return;
  const isPageNav = nav.classList.contains("page-navbar");
  function onScroll(){
    if(isPageNav){ nav.classList.add("solid"); return; }
    if(window.scrollY > 60){ nav.classList.add("solid"); }
    else{ nav.classList.remove("solid"); }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive:true });

  const burger = document.querySelector(".hamburger");
  const panel = document.querySelector(".mobile-panel");
  if(burger && panel){
    burger.addEventListener("click", function(){
      burger.classList.toggle("open");
      panel.classList.toggle("open");
      document.body.style.overflow = panel.classList.contains("open") ? "hidden" : "";
    });
    panel.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(){
        burger.classList.remove("open");
        panel.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  // mark active link
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-panel a").forEach(function(a){
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });
}

/* ---- back to top ---- */
function initBackToTop(){
  const btn = document.querySelector(".back-to-top");
  if(!btn) return;
  window.addEventListener("scroll", function(){
    btn.classList.toggle("show", window.scrollY > 500);
  }, { passive:true });
  btn.addEventListener("click", function(){
    window.scrollTo({ top:0, behavior:"smooth" });
  });
}

/* ---- scroll reveal via IntersectionObserver ---- */
function initScrollReveal(){
  const items = document.querySelectorAll(".reveal, .reveal-scale");
  if(!items.length) return;
  if(!("IntersectionObserver" in window)){
    items.forEach(function(el){ el.classList.add("in"); });
    return;
  }
  const io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold:.15, rootMargin:"0px 0px -60px 0px" });
  items.forEach(function(el){ io.observe(el); });

  // stagger index for children of .stagger containers
  document.querySelectorAll(".stagger").forEach(function(container){
    Array.from(container.children).forEach(function(child, i){
      child.style.setProperty("--i", i);
    });
  });
}

/* ---- subtle 3D tilt for elements with [data-tilt] on desktop pointer ---- */
function initTilt(){
  if(window.matchMedia("(pointer:coarse)").matches) return;
  document.querySelectorAll("[data-tilt]").forEach(function(card){
    card.addEventListener("mousemove", function(e){
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = "perspective(900px) rotateY(" + (x*6) + "deg) rotateX(" + (-y*6) + "deg)";
    });
    card.addEventListener("mouseleave", function(){
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  });
}

/* ---- full-bleed parallax ---- */
function initParallax(){
  const bleeds = document.querySelectorAll(".bleed-bg");
  if(!bleeds.length) return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.addEventListener("scroll", function(){
    bleeds.forEach(function(bg){
      const r = bg.parentElement.getBoundingClientRect();
      const speed = .15;
      bg.style.transform = "translateY(" + (r.top * speed) + "px)";
    });
  }, { passive:true });
}

/* ---- contact form (frontend-only success) ---- */
function initContactForm(){
  const form = document.querySelector("#contact-form");
  if(!form) return;

  // FormSubmit handles the actual form submission.
  // Do NOT use e.preventDefault() here.
}

/* ---- footer year ---- */
function initFooterYear(){
  document.querySelectorAll("[data-year]").forEach(function(el){
    el.textContent = new Date().getFullYear();
  });
}

document.addEventListener("DOMContentLoaded", function(){
  initNavbar();
  initBackToTop();
  initScrollReveal();
  initTilt();
  initParallax();
  initContactForm();
  initFooterYear();
  wireWhatsappLinks();
  wireImageFallback();
});

document.addEventListener("languagechange", function(){
  wireWhatsappLinks();
});
