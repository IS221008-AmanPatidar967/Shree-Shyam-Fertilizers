/* ==========================================================================
   IMAGE BANK — श्री श्याम फर्टिलाइजर्स
   Centralized real photograph URLs (Unsplash, free license) so every image
   on the site can be swapped from a single place. Replace any URL below
   with a local /assets/... path once official shop/product photos are
   supplied — the rest of the site does not need to change.
   ========================================================================== */

const KITNASHak_IMAGES = {
  alitte: "assets/Kitnashak/Aliette.webp",
  ampligo: "assets/Kitnashak/Ampligo.webp",
  antracol: "assets/Kitnashak/Antracol.webp",
  celcron: "assets/Kitnashak/Celcron.webp",
  conika: "assets/Kitnashak/Conika.webp",
  coragen: "assets/Kitnashak/Coragen.webp",
  dakel: "assets/Kitnashak/Dekel.webp",
  frivon: "assets/Kitnashak/Frivon.webp",
  furio: "assets/Kitnashak/Furio.webp",
  helico: "assets/Kitnashak/Helico.webp",
  imamectin: "assets/Kitnashak/Imamectin.webp",
  impersion: "assets/Kitnashak/Impresion.webp",
  imunit: "assets/Kitnashak/Imunit.webp",
  jump: "assets/Kitnashak/Jump.webp",
  merivon: "assets/Kitnashak/Merivon.webp",
  oxyGold: "assets/Kitnashak/Oxy-gold.webp",
  piraxor: "assets/Kitnashak/Piraxor.webp",
  prabhavi: "assets/Kitnashak/Prabhavi.webp",
  tornado: "assets/Kitnashak/Tornado.webp",
  xelora: "assets/Kitnashak/Xelora.webp"
};

const IMG = {
  // Safe generic fallback used by the onerror handler in main.js
  fallback: "https://images.unsplash.com/photo-1437252611977-07f74518abd7?w=1600&q=80&auto=format&fit=crop",

  hero: {
    farmField: "/assets/index-hero.webp",
    farmerRiceField: "https://images.unsplash.com/photo-1520052203542-d3095f1b6cf0?w=1600&q=80&auto=format&fit=crop",
    seedInHand: "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?w=1200&q=80&auto=format&fit=crop"
  },

  farmers: {
    groupWorking: "https://images.unsplash.com/photo-1633410195091-bd66114cef5f?w=1400&q=80&auto=format&fit=crop",
    manRiceField: "https://images.unsplash.com/photo-1528693404014-b13ebe6e723e?w=1400&q=80&auto=format&fit=crop",
    womanHarvestingRice: "https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=1400&q=80&auto=format&fit=crop",
    manGreenField: "https://images.unsplash.com/photo-1615829254885-d4bfd5ce700e?w=1400&q=80&auto=format&fit=crop",
    personCarryingSoil: "https://images.unsplash.com/photo-1492496913980-501348b61469?w=1400&q=80&auto=format&fit=crop",
    tractorField: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1400&q=80&auto=format&fit=crop",
    womanBucketField: "https://images.unsplash.com/photo-1623211269755-569fec0536d2?w=1400&q=80&auto=format&fit=crop",
    manCow: "https://images.unsplash.com/photo-1609252509027-3928a66302fd?w=1400&q=80&auto=format&fit=crop"
  },


  gallery404: {
    manWoodenFence: "https://images.unsplash.com/photo-1581578017093-cd30fce4eeb7?w=1600&q=80&auto=format&fit=crop"
  },
  // Canonical local seed/product photos — every file in assets/Seed/
  seeds: {
    wheat: "assets/Seed/wheat.webp",
    soybean: "assets/Seed/seed-soyabean.webp",
    makka: "assets/Seed/makka.webp",
    chana: "assets/Seed/chana.webp",
    moong: "assets/Seed/moong.webp",
    urad: "assets/Seed/urad.webp",
    moongfali: "assets/Seed/moongfali.webp",
    meethi: "assets/Seed/meethi.webp",
    coriander: "assets/Seed/coriander.webp",
    tamator: "assets/Seed/tamator.webp",
    mirchi: "assets/Seed/mirchi.webp",
    shimlamirchi: "assets/Seed/shimlamirchi.webp",
    baingan: "assets/Seed/baingan.webp",
    bhindi: "assets/Seed/bhindi.webp",
    gobhi: "assets/Seed/gobhi.webp",
    pattagobhi: "assets/Seed/pattagobhi.webp",
    loki: "assets/Seed/loki.webp",
    karela: "assets/Seed/karela.webp",
    kakdi: "assets/Seed/kakdi.webp",
    kaddu: "assets/Seed/kaddu.webp",
    pyaj: "assets/Seed/pyaj.webp",
    palak: "assets/Seed/palak.webp",
    gajar: "assets/Seed/gajar.webp",
    muli: "assets/Seed/muli.webp",
    matar: "assets/Seed/matar.webp",
    tarbuj: "assets/Seed/tarbuj.webp",
    kharbuja: "assets/Seed/kharbuja.webp",
    gilkhi: "assets/Seed/gilkhi.webp",
    beans: "assets/Seed/beans.webp",
    torai: "assets/Seed/torai.webp"
  },


  
    khad: {
      urea: "assets/khad/urea.webp",
      dap: "assets/khad/dap.webp",
      balwan: "assets/khad/balwan.webp",
      npk: "assets/khad/npk.webp",
      potash: "assets/khad/potash.webp",
      super: "assets/khad/super.webp",
      total: "assets/khad/total.webp",
      cotton: "assets/khad/cotton.webp",
      nanourea: "assets/khad/nanourea.webp",
      tetrasulphate: "assets/khad/tetrasulphate.webp",
      nanodap: "assets/khad/Nano-dap.webp",
      nanonpk: "assets/khad/Nano-npk.webp"

    },


  

  // Decorative-only fallbacks — no matching local photo yet
  fields: {
    wheat2: "https://images.unsplash.com/photo-1437252611977-07f74518abd7?w=1400&q=80&auto=format&fit=crop",
    wheat4: "https://images.unsplash.com/photo-1646684662890-a5076aef9010?w=1400&q=80&auto=format&fit=crop",
    wheatClouds: "https://images.unsplash.com/photo-1595976281013-8024ecc02575?w=1400&q=80&auto=format&fit=crop",
    grasses: "https://images.unsplash.com/photo-1562956509-4e2fbef3afcc?w=1200&q=80&auto=format&fit=crop",
    greenField: "https://images.unsplash.com/photo-1612104785310-c37ef2d48617?w=1400&q=80&auto=format&fit=crop"
  },
  kitnashak: KITNASHak_IMAGES,
};
