/* ==========================================================================
   LANGUAGE SYSTEM — हिन्दी (default) / English / मराठी / ગુજરાતી / ਪੰਜਾਬੀ
   Vanilla JS translation objects. Elements opt in with data-i17n="key".
   Placeholders use data-i17n-ph="key". Selected language persists in
   localStorage under "ssf_lang".
   ========================================================================== */

const TRANSLATIONS = {
  hi: {
    nav_home:"होम", nav_about:"हमारे बारे में", nav_products:"उत्पाद", nav_seeds:"बीज",
    nav_fertilizers:"खाद", nav_kitnashak:"कीटनाशक", nav_crop:"फसल समाधान", nav_gallery:"गैलरी", 
    nav_contact:"संपर्क करें", nav_search_ph:"बीज या खाद खोजें...",

    hero_eyebrow:"आपकी फसल, हमारी प्राथमिकता",
    hero_heading_1: "किसानों के विश्वास की",
    hero_heading_2: "पूंजी",    hero_brand:"श्री श्याम फर्टिलाइजर्स",
    hero_sub:"उत्तम बीज • बेहतर खाद • बेहतर फसल",
    btn_view_products:"उत्पाद देखें", btn_contact:"हमसे संपर्क करें", btn_whatsapp:"WhatsApp करें",
    hero_card_caption:"खेत से आपके हाथों तक — भरोसेमंद गुणवत्ता",

    home_products_heading:"हमारे प्रमुख उत्पाद",
    seeds_title:"बीज", seeds_desc:"विभिन्न फसलों और सब्जियों के लिए बीजों की विस्तृत श्रेणी।", seeds_btn:"बीज देखें →",
    fert_title:"खाद", fert_desc:"फसल की आवश्यकता के अनुसार विभिन्न प्रकार के उर्वरक।", fert_btn:"खाद देखें →",

    crop_heading:"अपनी फसल चुनें",
    about_heading:"श्री श्याम फर्टिलाइजर्स",
    about_body:"हैटपिपलिया में स्थित श्री श्याम फर्टिलाइजर्स किसानों के लिए उत्तम बीज और भरोसेमंद खाद उपलब्ध कराने के लिए समर्पित है। हम फसल की ज़रूरत के अनुसार सही उत्पाद चुनने में आपकी मदद करते हैं और हर खरीद पर व्यक्तिगत, स्थानीय सहयोग देते हैं।",
    about_btn:"हमारे बारे में जानें",

    farmer_quote:"बेहतर फसल की शुरुआत सही चुनाव से होती है।",
   

    seeds_hero_h:"अच्छी शुरुआत, सही बीज से",
    fert_hero_h:"फसल को दें सही पोषण",

    filter_all:"सभी", filter_field:"फील्ड क्रॉप", filter_veg:"सब्जी",
    availability:"उपलब्ध", details_btn:"विवरण", enquire_btn:"पूछताछ",

    products_overview_h:"हमारे उत्पाद",
    products_overview_sub:"श्री श्याम फर्टिलाइजर्स केवल दो श्रेणियों पर ध्यान केंद्रित करता है — बीज और खाद — ताकि हर किसान को सही उत्पाद, सही सलाह के साथ मिले।",

    crop_solutions_h:"फसल समाधान", crop_solutions_sub:"अपनी फसल चुनें और उससे जुड़े बीज व खाद की श्रेणी देखें।",

    gallery_h:"गैलरी", gallery_sub:"हमारे खेत, किसान, बीज, खाद और दुकान की झलकियां।",

    contact_h:"हमसे संपर्क करें", contact_visit_h:"हमारी दुकान पर आएं",
    form_name:"नाम", form_phone:"फ़ोन नंबर", form_msg:"संदेश", form_submit:"संदेश भेजें",
    form_success:"धन्यवाद! आपका संदेश प्राप्त हो गया है, हम जल्द ही संपर्क करेंगे।",
    maps_btn:"Google Maps पर रास्ता देखें",
    lbl_phone:"फ़ोन", lbl_whatsapp:"WhatsApp", lbl_address:"पता", lbl_hours:"व्यापार समय",
    hours_val:"सोम–शनि, सुबह 9 – शाम 7",

    footer_tag:"उत्तम बीज • बेहतर फसल — हैटपिपलिया, मध्य प्रदेश में किसानों का भरोसेमंद साथी।",
    footer_links:"त्वरित लिंक", footer_products:"उत्पाद", footer_contact:"संपर्क", footer_lang:"भाषाएं",
    footer_rights:"सर्वाधिकार सुरक्षित।",

    error_404_h:"यह पेज उपलब्ध नहीं है", error_404_sub:"क्षमा करें, आप जिस पेज को ढूंढ रहे हैं वह उपलब्ध नहीं है।",
    btn_home:"होम पर जाएं",

    back_top:"ऊपर जाएं",
    search_no_results:"कोई परिणाम नहीं मिला।",

    footer_lang:"भाषाएं",
    about_stat1:"उत्पाद श्रेणियां — खाद, कीटनाशक व बीज", about_stat2:"फसल किस्में उपलब्ध", about_stat3:"स्थानीय दुकान — हैटपिपलिया",
    about_offer_heading:"बीज व खाद पर पूरा ध्यान",
    about_offer_body:"हम केवल दो श्रेणियों पर ध्यान केंद्रित करते हैं — बीज और खाद — ताकि हम हर उत्पाद और हर किसान की ज़रूरत को बेहतर तरीके से समझ सकें। फील्ड क्रॉप और सब्ज़ी दोनों के बीज, साथ ही NPK, DAP, यूरिया, जैविक व जैव उर्वरक सहित विभिन्न प्रकार की खाद यहाँ उपलब्ध है।",
    why_tag:"हमें क्यों चुनें", why_title_prefix:"क्यों चुनें",
    why_subtitle:"बेहतर बीज, गुणवत्तापूर्ण उर्वरक और किसानों की जरूरत के अनुसार सही कृषि समाधान के साथ हम हर किसान को बेहतर उत्पादन और बेहतर परिणाम के लिए भरोसेमंद सेवाएं प्रदान करते हैं।",
    why_c1_t:"उच्च गुणवत्ता वाले बीज", why_c1_b:"विभिन्न फसलों के लिए बेहतर गुणवत्ता वाले प्रमाणित एवं भरोसेमंद बीजों की विस्तृत रेंज।",
    why_c2_t:"गुणवत्तापूर्ण उर्वरक", why_c2_b:"यूरिया, डीएपी, एनपीके, पोटाश, सल्फर एवं अन्य कृषि उर्वरकों की गुणवत्तापूर्ण रेंज।",
    why_c3_t:"किसानों का विश्वास", why_c3_b:"किसानों के विश्वास और संतुष्टि को प्राथमिकता देते हुए लंबे समय से भरोसेमंद कृषि सेवाएं।",
    why_c4_t:"सही कृषि समाधान", why_c4_b:"फसल और मिट्टी की जरूरत के अनुसार सही बीज, उर्वरक एवं पोषण संबंधी समाधान उपलब्ध।",
    why_c5_t:"बेहतर उत्पादन", why_c5_b:"बेहतर बीज और संतुलित पोषण के माध्यम से फसल की गुणवत्ता एवं उत्पादन बढ़ाने में सहयोग।",
    why_c6_t:"भरोसेमंद सेवा", why_c6_b:"किसानों को सही उत्पाद, उचित मार्गदर्शन और बेहतर सेवा देने के लिए हमेशा प्रतिबद्ध।",
    reviews_heading:"हमारे किसानों की राय",
    rev1_t:"बेहतर बीज, बेहतर फसल!", rev1_q:"श्री श्याम फर्टिलाइजर्स से लिए बीज की गुणवत्ता बहुत अच्छी रही। फसल का अंकुरण और उत्पादन दोनों बेहतर मिला।",
    rev2_t:"खाद की गुणवत्ता शानदार!", rev2_q:"यहां सभी प्रमुख खाद और उर्वरक अच्छी गुणवत्ता के मिल जाते हैं। सही फसल के लिए सही उत्पाद की सलाह भी मिलती है।",
    rev3_t:"किसानों के लिए भरोसेमंद दुकान", rev3_q:"श्री श्याम फर्टिलाइजर्स से हमेशा अच्छी गुणवत्ता के बीज और खाद मिले हैं। व्यवहार और सेवा भी बहुत अच्छी है।",
    rev4_t:"सही सलाह और सही उत्पाद", rev4_q:"फसल की जरूरत के हिसाब से सही खाद और बीज चुनने में अच्छी सलाह मिलती है। इसी वजह से श्री श्याम फर्टिलाइजर्स पर भरोसा बना हुआ है।",
    btn_google_review:"Google पर अपना Review दें",

    crop_intro:"श्री श्याम फर्टिलाइजर्स पर इस फसल से जुड़ी बीज व खाद श्रेणियां नीचे दी गई हैं। सटीक मात्रा व सुझाव के लिए हमसे व्यक्तिगत रूप से संपर्क करें।",
    crop_related_seeds:"संबंधित बीज", crop_related_fert:"संबंधित खाद", crop_related_pest:"संबंधित कीटनाशक",
    btn_view_seeds:"बीज देखें →", btn_view_fert:"खाद देखें →", btn_view_pest:"कीटनाशक देखें →", btn_view_more:"विवरण देखें →",

    fert_hero_heading:"फसल की जरूरत के अनुसार पोषण",
    fert_hero_body:"उर्वरक फसल को आवश्यक पोषक तत्व उपलब्ध कराने में मदद करते हैं। यहाँ NPK, DAP, यूरिया, पोटाश, सल्फर और अन्य पोषण उत्पादों की सूची दी गई है ताकि किसान अपनी जरूरत के अनुसार विकल्प देख सकें।",
    fert_tip_tag:"सही चुनाव", fert_tip_heading:"मिट्टी और फसल को ध्यान में रखें",
    fert_tip_body:"उत्पाद का चुनाव हमेशा फसल, मिट्टी की स्थिति और पैकेट पर दिए लेबल निर्देश के अनुसार करें। मात्रा या मिश्रण के लिए अधिकृत लेबल और कृषि विशेषज्ञ की सलाह को प्राथमिकता दें।",
    fert_cat_heading:"उर्वरक श्रेणियां",
    cat_img_note:"नीचे दी गई श्रेणी imagery वास्तविक कृषि/उर्वरक फोटोग्राफी है। जहां आधिकारिक ब्रांडेड उत्पाद फोटो उपलब्ध नहीं है, वहाँ श्रेणी से संबंधित सामान्य फोटो दिखाई गई है — किसी भी ब्रांडेड पैकेट की कल्पना नहीं की गई है।",

    kit_hero_heading:"फसल कीट, रोग और खरपतवार प्रबंधन",
    kit_hero_body:"किटनाशक पेज पर कीटनाशक, फफूंदनाशी, शाकनाशी और अन्य crop-protection उत्पादों की सूची दी गई है। उपलब्ध उत्पादों में Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado और अन्य शामिल हैं।",
    kit_tip_tag:"लेबल आधारित उपयोग", kit_tip_heading:"सही उत्पाद, सही फसल",
    kit_tip_body:"उत्पाद का चुनाव हमेशा फसल और समस्या के अनुसार करें। मात्रा, मिश्रण, फसल-अवस्था और waiting period के लिए हमेशा संबंधित उत्पाद का अधिकृत लेबल/leaflet और स्थानीय कृषि विशेषज्ञ की सलाह मानें।",
    chip_insecticide:"कीटनाशक", chip_fungicide:"फफूंदनाशी", chip_herbicide:"शाकनाशी",
    kit_cat_heading:"कीटनाशक एवं फसल सुरक्षा उत्पाद",

    cat_fert_title:"खाद / Fertilizers", cat_fert_desc:"NPK, DAP, यूरिया, पोटाश और फसल की जरूरत के अनुसार पोषण उत्पाद।",
    cat_pest_title:"कीटनाशक / Crop Protection", cat_pest_desc:"कीट, रोग और खरपतवार प्रबंधन के लिए चयनित कृषि सुरक्षा उत्पाद।",
    cat_seeds_title:"बीज / Seeds", cat_seeds_desc:"गेहूं, सोयाबीन, मक्का, दालें और सब्जियों के लिए गुणवत्तापूर्ण बीज।",
    home_seasons_serving:"सीज़न से किसानों की सेवा में",

    products_info_heading:"हमारे उत्पादों की जानकारी",
    products_fert_sub:"NPK, DAP, यूरिया व अन्य", products_fert_desc:"फसल की पोषण जरूरत के अनुसार NPK, DAP, यूरिया, पोटाश, सल्फर और अन्य उर्वरक विकल्प उपलब्ध हैं। उत्पाद चुनते समय मिट्टी, फसल और पैकेट के लेबल निर्देश को ध्यान में रखें।",
    products_pest_sub:"कीट, रोग व खरपतवार प्रबंधन", products_pest_desc:"Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado, Xelora और अन्य crop-protection products की सूची देखें। उपयोग हमेशा अधिकृत लेबल के अनुसार करें।",
    products_seeds_sub:"फील्ड क्रॉप व सब्ज़ी बीज", products_seeds_desc:"गेहूं, सोयाबीन, मक्का, मूंगफली, चना, धनिया, मेथी के साथ टमाटर, मिर्च, बैंगन, भिंडी और अन्य सब्जियों के बीज उपलब्ध हैं।",

    seeds_hero_heading:"सही बीज, मजबूत शुरुआत",
    seeds_hero_body:"श्री श्याम फर्टिलाइजर्स पर फील्ड क्रॉप और सब्जी फसलों के लिए अलग-अलग बीज विकल्प मिलते हैं। गेहूं, सोयाबीन, मक्का, चना, मूंगफली, धनिया, मेथी और कई सब्जी फसलों के लिए उपलब्धता के अनुसार विकल्प चुनें।",
    seeds_tip_heading:"फसल के अनुसार चुनाव में सहायता",
    seeds_tip_body:"किस्म, मौसम, मिट्टी और स्थानीय खेती की स्थिति के अनुसार बीज चुनने में हमारी टीम से सलाह लें। किसी भी उत्पाद की वास्तविक पैकिंग और लेबल निर्देश को प्राथमिक मानें।",
    seeds_field_heading:"खेत की फसल के बीज",

    product_loading:"उत्पाद विवरण लोड हो रहा है...", product_related_heading:"मिलते-जुलते उत्पाद",
    btn_details:"विवरण", product_available:"उपलब्ध / Available", btn_whatsapp_ask:"WhatsApp पर पूछें",
    btn_back_to_list:"सूची पर वापस जाएं", product_info_heading:"उत्पाद की जानकारी",
    product_label_note:"उपयोग, मात्रा, फसल और सुरक्षा निर्देश के लिए पैकेट पर दिए अधिकृत लेबल/leaflet को प्राथमिकता दें।",
    product_not_found_title:"उत्पाद नहीं मिला", product_not_found_short:"नहीं मिला",
    product_not_found_heading:"यह उत्पाद उपलब्ध नहीं है", product_not_found_body:"लिंक गलत हो सकता है — कृपया पूरी सूची देखें।",
    list_view_suffix:"सूची देखें",
    cat_field_crop:"फील्ड क्रॉप", cat_veg:"सब्जी", cat_field_seeds:"फील्ड क्रॉप बीज", cat_veg_seeds:"सब्जी बीज", cat_crop_care:"Crop Care",
    thankyou_title:"धन्यवाद!", thankyou_msg:"आपका संदेश हमें सफलतापूर्वक प्राप्त हो गया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।", thankyou_btn:"होम पेज पर वापस जाएँ",
  },
  en: {
    nav_home:"Home", nav_about:"About", nav_products:"Products", nav_seeds:"Seeds",
    nav_fertilizers:"Fertilizers", nav_kitnashak:"Pesticides", nav_crop:"Crop Solutions", nav_gallery:"Gallery",
    nav_contact:"Contact", nav_search_ph:"Search seeds or fertilizers...",

    hero_eyebrow:"Your Crop, Our Priority",
    hero_heading_1: "The Capital of",
    hero_heading_2: "Farmers' Trust",    hero_brand:"Shree Shyam Fertilizers",
    hero_sub:"Better Seeds • Better Fertilizers • Better Harvest",
    btn_view_products:"View Products", btn_contact:"Contact Us", btn_whatsapp:"Message on WhatsApp",
    hero_card_caption:"From the field to your hands — trusted quality",

    home_products_heading:"Our Key Products",
    seeds_title:"Seeds", seeds_desc:"A wide range of seeds for various crops and vegetables.", seeds_btn:"View Seeds →",
    fert_title:"Fertilizers", fert_desc:"Different types of fertilizers as per your crop's needs.", fert_btn:"View Fertilizers →",

    crop_heading:"Choose Your Crop",
    about_heading:"Shree Shyam Fertilizers",
    about_body:"Based in Hatpipliya, Shree Shyam Fertilizers is dedicated to providing farmers with quality seeds and dependable fertilizers. We help you choose the right product for your crop's needs, with personal, local support on every purchase.",
    about_btn:"Learn About Us",

    farmer_quote:"A better harvest begins with the right choice.",
   

    seeds_hero_h:"A Good Start Begins with the Right Seed",
    fert_hero_h:"Give Your Crop the Right Nutrition",

    filter_all:"All", filter_field:"Field Crop", filter_veg:"Vegetable",
    availability:"Available", details_btn:"Details", enquire_btn:"Enquire",

    products_overview_h:"Our Products",
    products_overview_sub:"Shree Shyam Fertilizers focuses on just two categories — Seeds and Fertilizers — so every farmer gets the right product with the right advice.",

    crop_solutions_h:"Crop Solutions", crop_solutions_sub:"Choose your crop to see the related seed and fertilizer category.",

    gallery_h:"Gallery", gallery_sub:"Glimpses of our fields, farmers, seeds, fertilizers and shop.",

    contact_h:"Contact Us", contact_visit_h:"Visit Our Shop",
    form_name:"Name", form_phone:"Phone Number", form_msg:"Message", form_submit:"Send Message",
    form_success:"Thank you! Your message has been received, we'll get back to you soon.",
    maps_btn:"Get Directions on Google Maps",
    lbl_phone:"Phone", lbl_whatsapp:"WhatsApp", lbl_address:"Address", lbl_hours:"Business Hours",
    hours_val:"Mon–Sat, 9 AM – 7 PM",

    footer_tag:"Better Seeds • Better Harvest — the trusted partner for farmers in Hatpipliya, Madhya Pradesh.",
    footer_links:"Quick Links", footer_products:"Products", footer_contact:"Contact", footer_lang:"Languages",
    footer_rights:"All rights reserved.",

    error_404_h:"This Page Isn't Available", error_404_sub:"Sorry, the page you're looking for could not be found.",
    btn_home:"Go to Home",

    back_top:"Back to top",
    search_no_results:"No results found.",

    footer_lang:"Languages",
    about_stat1:"Product categories — Fertilizers, Pesticides & Seeds", about_stat2:"Crop varieties available", about_stat3:"Local shop — Hatpipliya",
    about_offer_heading:"Focused entirely on seeds and fertilizers",
    about_offer_body:"We focus on just two categories — seeds and fertilizers — so we understand every product and every farmer's need better. Seeds for both field crops and vegetables, along with NPK, DAP, urea, organic and bio-fertilizers, are all available here.",
    why_tag:"Why Choose Us", why_title_prefix:"Why Choose",
    why_subtitle:"With better seeds, quality fertilizers and the right agricultural solutions for every farmer's needs, we provide reliable service for better yield and better results.",
    why_c1_t:"High Quality Seeds", why_c1_b:"A wide range of certified, reliable, better-quality seeds for various crops.",
    why_c2_t:"Quality Fertilizers", why_c2_b:"A quality range of urea, DAP, NPK, potash, sulphur and other agricultural fertilizers.",
    why_c3_t:"Farmers' Trust", why_c3_b:"Reliable agricultural services built over a long time, prioritizing farmers' trust and satisfaction.",
    why_c4_t:"The Right Farming Solution", why_c4_b:"The right seeds, fertilizers and nutrition solutions available as per crop and soil needs.",
    why_c5_t:"Better Yield", why_c5_b:"Helping improve crop quality and yield through better seeds and balanced nutrition.",
    why_c6_t:"Reliable Service", why_c6_b:"Always committed to giving farmers the right products, proper guidance and better service.",
    reviews_heading:"What Our Farmers Say",
    rev1_t:"Better Seeds, Better Crop!", rev1_q:"The quality of seeds we got from Shree Shyam Fertilizers was very good. Both germination and yield of the crop were better.",
    rev2_t:"Excellent Fertilizer Quality!", rev2_q:"All major fertilizers of good quality are available here. We also get advice on choosing the right product for the right crop.",
    rev3_t:"A Trusted Shop for Farmers", rev3_q:"We've always gotten good quality seeds and fertilizers from Shree Shyam Fertilizers. Their behaviour and service are also very good.",
    rev4_t:"Right Advice, Right Products", rev4_q:"We get good advice on choosing the right fertilizer and seeds according to the crop's needs. That's why we trust Shree Shyam Fertilizers.",
    btn_google_review:"Leave your Review on Google",

    crop_intro:"Below are the seed and fertilizer categories related to this crop at Shree Shyam Fertilizers. Contact us personally for exact quantities and suggestions.",
    crop_related_seeds:"Related Seeds", crop_related_fert:"Related Fertilizers", crop_related_pest:"Related Pesticides",
    btn_view_seeds:"View Seeds →", btn_view_fert:"View Fertilizers →", btn_view_pest:"View Pesticides →", btn_view_more:"View Details →",

    fert_hero_heading:"Nutrition as Per Your Crop's Needs",
    fert_hero_body:"Fertilizers help provide crops with the essential nutrients they need. Here is a list of NPK, DAP, urea, potash, sulphur and other nutrition products so farmers can see options as per their needs.",
    fert_tip_tag:"Right Choice", fert_tip_heading:"Keep Soil and Crop in Mind",
    fert_tip_body:"Always choose products according to the crop, soil condition and the label instructions on the packet. Prioritize the authorized label and an agricultural expert's advice for quantity or mixing.",
    fert_cat_heading:"Fertilizer Categories",
    cat_img_note:"The category imagery below is real agriculture/fertilizer photography. Where an official branded product photo isn't available, a general category-related photo is shown — no branded packet is implied.",

    kit_hero_heading:"Crop Pest, Disease & Weed Management",
    kit_hero_body:"The pesticides page lists insecticides, fungicides, herbicides and other crop-protection products. Available products include Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado and others.",
    kit_tip_tag:"Label-Based Usage", kit_tip_heading:"Right Product, Right Crop",
    kit_tip_body:"Always choose products according to the crop and the problem. For dosage, mixing, crop-stage and waiting period, always follow the authorized label/leaflet of the product and your local agricultural expert's advice.",
    chip_insecticide:"Insecticides", chip_fungicide:"Fungicides", chip_herbicide:"Herbicides",
    kit_cat_heading:"Pesticides & Crop Protection Products",

    cat_fert_title:"Fertilizers", cat_fert_desc:"NPK, DAP, urea, potash and nutrition products as per crop needs.",
    cat_pest_title:"Crop Protection", cat_pest_desc:"Selected agricultural protection products for pest, disease and weed management.",
    cat_seeds_title:"Seeds", cat_seeds_desc:"Quality seeds for wheat, soybean, maize, pulses and vegetables.",
    home_seasons_serving:"Serving Farmers, Season After Season",

    products_info_heading:"About Our Products",
    products_fert_sub:"NPK, DAP, Urea & More", products_fert_desc:"NPK, DAP, urea, potash, sulphur and other fertilizer options are available as per your crop's nutrition needs. Keep soil, crop and packet label instructions in mind when choosing a product.",
    products_pest_sub:"Pest, Disease & Weed Management", products_pest_desc:"See the list of Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado, Xelora and other crop-protection products. Always use as per the authorized label.",
    products_seeds_sub:"Field Crop & Vegetable Seeds", products_seeds_desc:"Seeds available for wheat, soybean, maize, groundnut, chickpea, coriander and fenugreek, along with tomato, chilli, brinjal, okra and other vegetables.",

    seeds_hero_heading:"The Right Seed, A Strong Start",
    seeds_hero_body:"Shree Shyam Fertilizers offers a range of seed options for both field crops and vegetable crops. Choose from available options for wheat, soybean, maize, chickpea, groundnut, coriander, fenugreek and many vegetable crops.",
    seeds_tip_heading:"Help Choosing as Per Your Crop",
    seeds_tip_body:"Take advice from our team on choosing seeds as per the variety, season, soil and local farming conditions. Always treat the product's actual packaging and label instructions as authoritative.",
    seeds_field_heading:"Field Crop Seeds",

    product_loading:"Loading product details...", product_related_heading:"Related Products",
    btn_details:"Details", product_available:"Available", btn_whatsapp_ask:"Ask on WhatsApp",
    btn_back_to_list:"Back to list", product_info_heading:"Product Information",
    product_label_note:"For usage, dosage, crop and safety instructions, always prefer the authorized label/leaflet on the packet.",
    product_not_found_title:"Product Not Found", product_not_found_short:"Not Found",
    product_not_found_heading:"This Product Isn't Available", product_not_found_body:"The link may be incorrect — please check the full list.",
    list_view_suffix:"View List",
    cat_field_crop:"Field Crop", cat_veg:"Vegetable", cat_field_seeds:"Field Crop Seeds", cat_veg_seeds:"Vegetable Seeds", cat_crop_care:"Crop Care",
    thankyou_title:"Thank You!", thankyou_msg:"Your message has been received successfully. Our team will contact you shortly.", thankyou_btn:"Back to Home Page",
  },
  mr: {
    nav_home:"मुख्यपृष्ठ", nav_about:"आमच्याबद्दल", nav_products:"उत्पादने", nav_seeds:"बियाणे",
    nav_fertilizers:"खते", nav_kitnashak:"कीटकनाशके", nav_crop:"पीक उपाय", nav_gallery:"गॅलरी",
    nav_contact:"संपर्क", nav_search_ph:"बियाणे किंवा खत शोधा...",

    hero_eyebrow:"तुमचे पीक, आमचे प्राधान्य",
    hero_heading_1: "शेतकऱ्यांच्या विश्वासाची",
    hero_heading_2: "शिदोरी",    hero_brand:"श्री श्याम फर्टिलायझर्स",
    hero_sub:"उत्तम बियाणे • चांगले खत • चांगले पीक",
    btn_view_products:"उत्पादने पहा", btn_contact:"संपर्क करा", btn_whatsapp:"WhatsApp करा",
    hero_card_caption:"शेतापासून तुमच्या हातापर्यंत — विश्वासार्ह गुणवत्ता",

    home_products_heading:"आमची प्रमुख उत्पादने",
    seeds_title:"बियाणे", seeds_desc:"विविध पिके व भाज्यांसाठी बियाण्यांची विस्तृत श्रेणी.", seeds_btn:"बियाणे पहा →",
    fert_title:"खते", fert_desc:"पिकाच्या गरजेनुसार विविध प्रकारची खते.", fert_btn:"खते पहा →",

    crop_heading:"तुमचे पीक निवडा",
    about_heading:"श्री श्याम फर्टिलायझर्स",
    about_body:"हातपिपळिया येथे स्थित श्री श्याम फर्टिलायझर्स शेतकऱ्यांना दर्जेदार बियाणे व विश्वासार्ह खते पुरवण्यासाठी समर्पित आहे. आम्ही तुम्हाला पिकाच्या गरजेनुसार योग्य उत्पादन निवडण्यास मदत करतो.",
    about_btn:"आमच्याबद्दल जाणून घ्या",

    farmer_quote:"चांगल्या पिकाची सुरुवात योग्य निवडीने होते.",

    seeds_hero_h:"चांगली सुरुवात, योग्य बियाण्याने",
    fert_hero_h:"पिकाला द्या योग्य पोषण",

    filter_all:"सर्व", filter_field:"शेत पीक", filter_veg:"भाजी",
    availability:"उपलब्ध", details_btn:"तपशील", enquire_btn:"चौकशी",

    products_overview_h:"आमची उत्पादने",
    products_overview_sub:"श्री श्याम फर्टिलायझर्स फक्त दोन श्रेणींवर लक्ष केंद्रित करते — बियाणे आणि खते.",

    crop_solutions_h:"पीक उपाय", crop_solutions_sub:"तुमचे पीक निवडा आणि संबंधित बियाणे व खत श्रेणी पहा.",

    gallery_h:"गॅलरी", gallery_sub:"आमची शेते, शेतकरी, बियाणे, खते आणि दुकानाची झलक.",

    contact_h:"संपर्क करा", contact_visit_h:"आमच्या दुकानाला भेट द्या",
    form_name:"नाव", form_phone:"फोन नंबर", form_msg:"संदेश", form_submit:"संदेश पाठवा",
    form_success:"धन्यवाद! तुमचा संदेश मिळाला आहे, आम्ही लवकरच संपर्क करू.",
    maps_btn:"Google Maps वर मार्ग पहा",
    lbl_phone:"फोन", lbl_whatsapp:"WhatsApp", lbl_address:"पत्ता", lbl_hours:"व्यवसाय वेळ",
    hours_val:"सोम–शनि, सकाळी ८ – रात्री ८",

    footer_tag:"उत्तम बियाणे • चांगले पीक — हातपिपळिया, मध्य प्रदेशातील शेतकऱ्यांचा विश्वासार्ह साथीदार.",
    footer_links:"जलद दुवे", footer_products:"उत्पादने", footer_contact:"संपर्क", footer_lang:"भाषा",
    footer_rights:"सर्व हक्क राखीव.",

    error_404_h:"हे पान उपलब्ध नाही", error_404_sub:"क्षमस्व, तुम्ही शोधत असलेले पान सापडले नाही.",
    btn_home:"मुख्यपृष्ठावर जा",

    back_top:"वर जा",
    search_no_results:"कोणतेही परिणाम आढळले नाहीत.",

    footer_lang:"भाषा",
    about_stat1:"उत्पादन श्रेणी — खते, कीटकनाशके व बियाणे", about_stat2:"उपलब्ध पीक जाती", about_stat3:"स्थानिक दुकान — हातपिपळिया",
    about_offer_heading:"बियाणे व खतांवर पूर्ण लक्ष",
    about_offer_body:"आम्ही फक्त दोन श्रेणींवर लक्ष केंद्रित करतो — बियाणे आणि खते — जेणेकरून प्रत्येक उत्पादन आणि प्रत्येक शेतकऱ्याची गरज अधिक चांगल्या प्रकारे समजू शकेल. शेतपीक आणि भाजीपाला या दोन्हींसाठी बियाणे, तसेच NPK, DAP, युरिया, सेंद्रिय व जैव खते येथे उपलब्ध आहेत.",
    why_tag:"आम्हाला का निवडावे", why_title_prefix:"का निवडावे",
    why_subtitle:"चांगले बियाणे, दर्जेदार खते आणि शेतकऱ्यांच्या गरजेनुसार योग्य कृषी उपाय यांच्या सहाय्याने आम्ही प्रत्येक शेतकऱ्याला चांगल्या उत्पादनासाठी आणि चांगल्या परिणामांसाठी विश्वासार्ह सेवा देतो.",
    why_c1_t:"उच्च दर्जाचे बियाणे", why_c1_b:"विविध पिकांसाठी चांगल्या दर्जाच्या प्रमाणित व विश्वासार्ह बियाण्यांची विस्तृत श्रेणी.",
    why_c2_t:"दर्जेदार खते", why_c2_b:"युरिया, डीएपी, एनपीके, पोटॅश, सल्फर व इतर कृषी खतांची दर्जेदार श्रेणी.",
    why_c3_t:"शेतकऱ्यांचा विश्वास", why_c3_b:"शेतकऱ्यांच्या विश्वास व समाधानाला प्राधान्य देत दीर्घकाळापासून विश्वासार्ह कृषी सेवा.",
    why_c4_t:"योग्य कृषी उपाय", why_c4_b:"पीक व मातीच्या गरजेनुसार योग्य बियाणे, खत व पोषण संबंधित उपाय उपलब्ध.",
    why_c5_t:"चांगले उत्पादन", why_c5_b:"चांगले बियाणे व संतुलित पोषण याद्वारे पिकाची गुणवत्ता व उत्पादन वाढवण्यात सहकार्य.",
    why_c6_t:"विश्वासार्ह सेवा", why_c6_b:"शेतकऱ्यांना योग्य उत्पादन, योग्य मार्गदर्शन आणि चांगली सेवा देण्यासाठी नेहमी कटिबद्ध.",
    reviews_heading:"आमच्या शेतकऱ्यांचे मत",
    rev1_t:"चांगले बियाणे, चांगले पीक!", rev1_q:"श्री श्याम फर्टिलायझर्सकडून घेतलेल्या बियाण्यांचा दर्जा खूप चांगला होता. पिकाची उगवण व उत्पादन दोन्ही चांगले मिळाले.",
    rev2_t:"खतांचा दर्जा उत्कृष्ट!", rev2_q:"येथे सर्व प्रमुख खते व उर्वरके चांगल्या दर्जाची मिळतात. योग्य पिकासाठी योग्य उत्पादनाचा सल्लाही मिळतो.",
    rev3_t:"शेतकऱ्यांसाठी विश्वासार्ह दुकान", rev3_q:"श्री श्याम फर्टिलायझर्सकडून नेहमी चांगल्या दर्जाचे बियाणे व खते मिळाली आहेत. वागणूक व सेवाही खूप चांगली आहे.",
    rev4_t:"योग्य सल्ला व योग्य उत्पादन", rev4_q:"पिकाच्या गरजेनुसार योग्य खत व बियाणे निवडण्यासाठी चांगला सल्ला मिळतो. यामुळेच श्री श्याम फर्टिलायझर्सवर विश्वास कायम आहे.",
    btn_google_review:"Google वर आपला Review द्या",

    crop_intro:"श्री श्याम फर्टिलायझर्सवर या पिकाशी संबंधित बियाणे व खत श्रेणी खाली दिल्या आहेत. अचूक प्रमाण व सल्ल्यासाठी आमच्याशी वैयक्तिकरित्या संपर्क साधा.",
    crop_related_seeds:"संबंधित बियाणे", crop_related_fert:"संबंधित खते", crop_related_pest:"संबंधित कीटकनाशके",
    btn_view_seeds:"बियाणे पहा →", btn_view_fert:"खते पहा →", btn_view_pest:"कीटकनाशके पहा →", btn_view_more:"तपशील पहा →",

    fert_hero_heading:"पिकाच्या गरजेनुसार पोषण",
    fert_hero_body:"खते पिकाला आवश्यक पोषक घटक उपलब्ध करून देण्यास मदत करतात. येथे NPK, DAP, युरिया, पोटॅश, सल्फर व इतर पोषण उत्पादनांची यादी दिली आहे जेणेकरून शेतकरी त्यांच्या गरजेनुसार पर्याय पाहू शकतील.",
    fert_tip_tag:"योग्य निवड", fert_tip_heading:"माती व पिकाचा विचार करा",
    fert_tip_body:"उत्पादनाची निवड नेहमी पीक, मातीची स्थिती आणि पॅकेटवरील लेबल सूचनांनुसार करा. प्रमाण किंवा मिश्रणासाठी अधिकृत लेबल व कृषी तज्ञांच्या सल्ल्याला प्राधान्य द्या.",
    fert_cat_heading:"खत श्रेणी",
    cat_img_note:"खालील श्रेणीची छायाचित्रे प्रत्यक्ष कृषी/खत छायाचित्रण आहेत. जिथे अधिकृत ब्रँडेड उत्पादनाचा फोटो उपलब्ध नाही, तिथे श्रेणीशी संबंधित सर्वसाधारण फोटो दाखवला आहे — कोणत्याही ब्रँडेड पॅकेटची कल्पना केलेली नाही.",

    kit_hero_heading:"पीक कीड, रोग व तण व्यवस्थापन",
    kit_hero_body:"कीटकनाशक पानावर कीटकनाशके, बुरशीनाशके, तणनाशके व इतर crop-protection उत्पादनांची यादी दिली आहे. उपलब्ध उत्पादनांमध्ये Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado व इतरांचा समावेश आहे.",
    kit_tip_tag:"लेबलनुसार वापर", kit_tip_heading:"योग्य उत्पादन, योग्य पीक",
    kit_tip_body:"उत्पादनाची निवड नेहमी पीक व समस्येनुसार करा. प्रमाण, मिश्रण, पिकाची अवस्था व waiting period साठी नेहमी संबंधित उत्पादनाचे अधिकृत लेबल/leaflet व स्थानिक कृषी तज्ञांचा सल्ला घ्या.",
    chip_insecticide:"कीटकनाशके", chip_fungicide:"बुरशीनाशके", chip_herbicide:"तणनाशके",
    kit_cat_heading:"कीटकनाशके व पीक संरक्षण उत्पादने",

    cat_fert_title:"खते / Fertilizers", cat_fert_desc:"NPK, DAP, युरिया, पोटॅश व पिकाच्या गरजेनुसार पोषण उत्पादने.",
    cat_pest_title:"कीटकनाशके / Crop Protection", cat_pest_desc:"कीड, रोग व तण व्यवस्थापनासाठी निवडक कृषी संरक्षण उत्पादने.",
    cat_seeds_title:"बियाणे / Seeds", cat_seeds_desc:"गहू, सोयाबीन, मका, कडधान्ये व भाजीपाल्यासाठी दर्जेदार बियाणे.",
    home_seasons_serving:"हंगामापासून शेतकऱ्यांच्या सेवेत",

    products_info_heading:"आमच्या उत्पादनांची माहिती",
    products_fert_sub:"NPK, DAP, युरिया व इतर", products_fert_desc:"पिकाच्या पोषण गरजेनुसार NPK, DAP, युरिया, पोटॅश, सल्फर व इतर खत पर्याय उपलब्ध आहेत. उत्पादन निवडताना माती, पीक व पॅकेटवरील लेबल सूचना लक्षात ठेवा.",
    products_pest_sub:"कीड, रोग व तण व्यवस्थापन", products_pest_desc:"Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado, Xelora व इतर crop-protection उत्पादनांची यादी पहा. वापर नेहमी अधिकृत लेबलनुसार करा.",
    products_seeds_sub:"शेतपीक व भाजीपाला बियाणे", products_seeds_desc:"गहू, सोयाबीन, मका, भुईमूग, हरभरा, कोथिंबीर, मेथी सोबत टोमॅटो, मिरची, वांगी, भेंडी व इतर भाजीपाल्याचे बियाणे उपलब्ध आहेत.",

    seeds_hero_heading:"योग्य बियाणे, मजबूत सुरुवात",
    seeds_hero_body:"श्री श्याम फर्टिलायझर्सवर शेतपीक व भाजीपाला पिकांसाठी विविध बियाणे पर्याय मिळतात. गहू, सोयाबीन, मका, हरभरा, भुईमूग, कोथिंबीर, मेथी व अनेक भाजीपाला पिकांसाठी उपलब्धतेनुसार पर्याय निवडा.",
    seeds_tip_heading:"पिकानुसार निवडीसाठी मदत",
    seeds_tip_body:"जात, हंगाम, माती व स्थानिक शेती परिस्थितीनुसार बियाणे निवडण्यासाठी आमच्या टीमचा सल्ला घ्या. कोणत्याही उत्पादनाचे प्रत्यक्ष पॅकिंग व लेबल सूचना प्रमाण माना.",
    seeds_field_heading:"शेतपिकाचे बियाणे",

    product_loading:"उत्पादन तपशील लोड होत आहे...", product_related_heading:"संबंधित उत्पादने",
    btn_details:"तपशील", product_available:"उपलब्ध / Available", btn_whatsapp_ask:"WhatsApp वर विचारा",
    btn_back_to_list:"यादीकडे परत जा", product_info_heading:"उत्पादनाची माहिती",
    product_label_note:"वापर, प्रमाण, पीक व सुरक्षा सूचनांसाठी पॅकेटवरील अधिकृत लेबल/leaflet ला प्राधान्य द्या.",
    product_not_found_title:"उत्पादन सापडले नाही", product_not_found_short:"सापडले नाही",
    product_not_found_heading:"हे उत्पादन उपलब्ध नाही", product_not_found_body:"लिंक चुकीची असू शकते — कृपया संपूर्ण यादी पहा.",
    list_view_suffix:"यादी पहा",
    cat_field_crop:"शेतपीक", cat_veg:"भाजीपाला", cat_field_seeds:"शेतपीक बियाणे", cat_veg_seeds:"भाजीपाला बियाणे", cat_crop_care:"Crop Care",
    thankyou_title:"धन्यवाद!", thankyou_msg:"तुमचा संदेश आम्हाला यशस्वीरित्या मिळाला आहे. आमची टीम लवकरच तुमच्याशी संपर्क साधेल.", thankyou_btn:"मुख्यपृष्ठावर परत जा",
  },
  gu: {
    nav_home:"હોમ", nav_about:"અમારા વિશે", nav_products:"ઉત્પાદનો", nav_seeds:"બીજ", nav_fertilizers:"ખાતર", nav_kitnashak:"જંતુનાશક", nav_crop:"પાક ઉકેલ", nav_gallery:"ગેલેરી",
    nav_contact:"સંપર્ક કરો", nav_search_ph:"બીજ અથવા ખાતર શોધો...",

    hero_eyebrow:"તમારો પાક, અમારી પ્રાથમિકતા",
    hero_heading_1: "ખેડૂતોના વિશ્વાસની",
    hero_heading_2: "મૂડી",    hero_brand:"શ્રી શ્યામ ફર્ટિલાઇઝર્સ",
    hero_sub:"ઉત્તમ બીજ • સારું ખાતર • સારો પાક",
    btn_view_products:"ઉત્પાદનો જુઓ", btn_contact:"અમારો સંપર્ક કરો", btn_whatsapp:"WhatsApp કરો",
    hero_card_caption:"ખેતરથી તમારા હાથ સુધી — વિશ્વસનીય ગુણવત્તા",

    home_products_heading:"અમારા મુખ્ય ઉત્પાદનો",
    seeds_title:"બીજ", seeds_desc:"વિવિધ પાકો અને શાકભાજી માટે બીજની વિશાળ શ્રેણી.", seeds_btn:"બીજ જુઓ →",
    fert_title:"ખાતર", fert_desc:"પાકની જરૂરિયાત મુજબ વિવિધ પ્રકારના ખાતરો.", fert_btn:"ખાતર જુઓ →",

    crop_heading:"તમારો પાક પસંદ કરો",
    about_heading:"શ્રી શ્યામ ફર્ટિલાઇઝર્સ",
    about_body:"હાટપીપળિયામાં સ્થિત શ્રી શ્યામ ફર્ટિલાઇઝર્સ ખેડૂતોને ગુણવત્તાયુક્ત બીજ અને વિશ્વસનીય ખાતર પૂરું પાડવા માટે સમર્પિત છે. અમે તમને પાકની જરૂરિયાત મુજબ યોગ્ય ઉત્પાદન પસંદ કરવામાં મદદ કરીએ છીએ.",
    about_btn:"અમારા વિશે જાણો",

    farmer_quote:"સારા પાકની શરૂઆત યોગ્ય પસંદગીથી થાય છે.",
   

    seeds_hero_h:"સારી શરૂઆત, યોગ્ય બીજથી",
    fert_hero_h:"પાકને આપો યોગ્ય પોષણ",

    filter_all:"બધા", filter_field:"ફિલ્ડ ક્રોપ", filter_veg:"શાકભાજી",
    availability:"ઉપલબ્ધ", details_btn:"વિગતો", enquire_btn:"પૂછપરછ",

    products_overview_h:"અમારા ઉત્પાદનો",
    products_overview_sub:"શ્રી શ્યામ ફર્ટિલાઇઝર્સ ફક્ત બે શ્રેણીઓ પર ધ્યાન કેન્દ્રિત કરે છે — બીજ અને ખાતર.",

    crop_solutions_h:"પાક ઉકેલ", crop_solutions_sub:"તમારો પાક પસંદ કરો અને સંબંધિત બીજ અને ખાતર શ્રેણી જુઓ.",

    gallery_h:"ગેલેરી", gallery_sub:"અમારા ખેતરો, ખેડૂતો, બીજ, ખાતર અને દુકાનની ઝલક.",

    contact_h:"સંપર્ક કરો", contact_visit_h:"અમારી દુકાનની મુલાકાત લો",
    form_name:"નામ", form_phone:"ફોન નંબર", form_msg:"સંદેશ", form_submit:"સંદેશ મોકલો",
    form_success:"આભાર! તમારો સંદેશ મળી ગયો છે, અમે ટૂંક સમયમાં સંપર્ક કરીશું.",
    maps_btn:"Google Maps પર રસ્તો જુઓ",
    lbl_phone:"ફોન", lbl_whatsapp:"WhatsApp", lbl_address:"સરનામું", lbl_hours:"વ્યવસાય સમય",
    hours_val:"સોમ–શનિ, સવારે 9– રાત્રે 7",

    footer_tag:"ઉત્તમ બીજ • સારો પાક — હાટપીપળિયા, મધ્ય પ્રદેશના ખેડૂતોના વિશ્વસનીય સાથી.",
    footer_links:"ઝડપી લિંક્સ", footer_products:"ઉત્પાદનો", footer_contact:"સંપર્ક", footer_lang:"ભાષાઓ",
    footer_rights:"સર્વ હક્ક સુરક્ષિત.",

    error_404_h:"આ પેજ ઉપલબ્ધ નથી", error_404_sub:"માફ કરશો, તમે શોધી રહ્યા છો તે પેજ મળ્યું નથી.",
    btn_home:"હોમ પર જાઓ",

    back_top:"ઉપર જાઓ",
    search_no_results:"કોઈ પરિણામ મળ્યું નથી.",

    footer_lang:"ભાષાઓ",
    about_stat1:"ઉત્પાદન શ્રેણીઓ — ખાતર, જંતુનાશક અને બિયારણ", about_stat2:"ઉપલબ્ધ પાક જાતો", about_stat3:"સ્થાનિક દુકાન — હાટપીપળિયા",
    about_offer_heading:"બિયારણ અને ખાતર પર સંપૂર્ણ ધ્યાન",
    about_offer_body:"અમે ફક્ત બે શ્રેણીઓ પર ધ્યાન કેન્દ્રિત કરીએ છીએ — બિયારણ અને ખાતર — જેથી અમે દરેક ઉત્પાદન અને દરેક ખેડૂતની જરૂરિયાત વધુ સારી રીતે સમજી શકીએ. ફિલ્ડ ક્રોપ અને શાકભાજી બંને માટેના બિયારણ, તેમજ NPK, DAP, યુરિયા, ઓર્ગેનિક અને બાયો ખાતર અહીં ઉપલબ્ધ છે.",
    why_tag:"અમને શા માટે પસંદ કરો", why_title_prefix:"શા માટે પસંદ કરો",
    why_subtitle:"સારા બિયારણ, ગુણવત્તાયુક્ત ખાતર અને ખેડૂતોની જરૂરિયાત મુજબના યોગ્ય કૃષિ ઉકેલો સાથે અમે દરેક ખેડૂતને સારા ઉત્પાદન અને સારા પરિણામો માટે વિશ્વસનીય સેવાઓ પૂરી પાડીએ છીએ.",
    why_c1_t:"ઉચ્ચ ગુણવત્તાવાળા બિયારણ", why_c1_b:"વિવિધ પાકો માટે સારી ગુણવત્તાવાળા પ્રમાણિત અને વિશ્વસનીય બિયારણોની વિશાળ શ્રેણી.",
    why_c2_t:"ગુણવત્તાયુક્ત ખાતર", why_c2_b:"યુરિયા, ડીએપી, એનપીકે, પોટાશ, સલ્ફર અને અન્ય કૃષિ ખાતરોની ગુણવત્તાયુક્ત શ્રેણી.",
    why_c3_t:"ખેડૂતોનો વિશ્વાસ", why_c3_b:"ખેડૂતોના વિશ્વાસ અને સંતોષને પ્રાથમિકતા આપતી લાંબા સમયથી વિશ્વસનીય કૃષિ સેવાઓ.",
    why_c4_t:"યોગ્ય કૃષિ ઉકેલ", why_c4_b:"પાક અને જમીનની જરૂરિયાત મુજબ યોગ્ય બિયારણ, ખાતર અને પોષણ સંબંધિત ઉકેલો ઉપલબ્ધ.",
    why_c5_t:"સારું ઉત્પાદન", why_c5_b:"સારા બિયારણ અને સંતુલિત પોષણ દ્વારા પાકની ગુણવત્તા અને ઉત્પાદન વધારવામાં સહયોગ.",
    why_c6_t:"વિશ્વસનીય સેવા", why_c6_b:"ખેડૂતોને યોગ્ય ઉત્પાદન, યોગ્ય માર્ગદર્શન અને સારી સેવા આપવા માટે હંમેશા પ્રતિબદ્ધ.",
    reviews_heading:"અમારા ખેડૂતોનો અભિપ્રાય",
    rev1_t:"સારું બિયારણ, સારો પાક!", rev1_q:"શ્રી શ્યામ ફર્ટિલાઇઝર્સ પાસેથી લીધેલા બિયારણની ગુણવત્તા ખૂબ સારી રહી. પાકનું અંકુરણ અને ઉત્પાદન બંને સારા મળ્યા.",
    rev2_t:"ખાતરની ગુણવત્તા શાનદાર!", rev2_q:"અહીં બધા મુખ્ય ખાતર અને ઉર્વરક સારી ગુણવત્તાના મળી જાય છે. યોગ્ય પાક માટે યોગ્ય ઉત્પાદનની સલાહ પણ મળે છે.",
    rev3_t:"ખેડૂતો માટે વિશ્વસનીય દુકાન", rev3_q:"શ્રી શ્યામ ફર્ટિલાઇઝર્સ પાસેથી હંમેશા સારી ગુણવત્તાના બિયારણ અને ખાતર મળ્યા છે. વ્યવહાર અને સેવા પણ ખૂબ સારી છે.",
    rev4_t:"યોગ્ય સલાહ અને યોગ્ય ઉત્પાદન", rev4_q:"પાકની જરૂરિયાત મુજબ યોગ્ય ખાતર અને બિયારણ પસંદ કરવામાં સારી સલાહ મળે છે. આ જ કારણથી શ્રી શ્યામ ફર્ટિલાઇઝર્સ પર વિશ્વાસ બન્યો છે.",
    btn_google_review:"Google પર તમારો Review આપો",

    crop_intro:"શ્રી શ્યામ ફર્ટિલાઇઝર્સ પર આ પાક સાથે સંકળાયેલ બિયારણ અને ખાતર શ્રેણીઓ નીચે આપેલી છે. ચોક્કસ માત્રા અને સૂચન માટે અમારો વ્યક્તિગત રીતે સંપર્ક કરો.",
    crop_related_seeds:"સંબંધિત બિયારણ", crop_related_fert:"સંબંધિત ખાતર", crop_related_pest:"સંબંધિત જંતુનાશક",
    btn_view_seeds:"બિયારણ જુઓ →", btn_view_fert:"ખાતર જુઓ →", btn_view_pest:"જંતુનાશક જુઓ →", btn_view_more:"વિગત જુઓ →",

    fert_hero_heading:"પાકની જરૂરિયાત મુજબ પોષણ",
    fert_hero_body:"ખાતર પાકને જરૂરી પોષક તત્વો પૂરા પાડવામાં મદદ કરે છે. અહીં NPK, DAP, યુરિયા, પોટાશ, સલ્ફર અને અન્ય પોષણ ઉત્પાદનોની યાદી આપી છે જેથી ખેડૂતો પોતાની જરૂરિયાત મુજબ વિકલ્પો જોઈ શકે.",
    fert_tip_tag:"યોગ્ય પસંદગી", fert_tip_heading:"જમીન અને પાકને ધ્યાનમાં રાખો",
    fert_tip_body:"ઉત્પાદનની પસંદગી હંમેશા પાક, જમીનની સ્થિતિ અને પેકેટ પરની લેબલ સૂચના મુજબ કરો. માત્રા કે મિશ્રણ માટે અધિકૃત લેબલ અને કૃષિ નિષ્ણાતની સલાહને પ્રાથમિકતા આપો.",
    fert_cat_heading:"ખાતર શ્રેણીઓ",
    cat_img_note:"નીચે આપેલી શ્રેણીની તસવીરો વાસ્તવિક કૃષિ/ખાતર ફોટોગ્રાફી છે. જ્યાં અધિકૃત બ્રાન્ડેડ ઉત્પાદનનો ફોટો ઉપલબ્ધ નથી, ત્યાં શ્રેણી સંબંધિત સામાન્ય ફોટો દર્શાવવામાં આવ્યો છે — કોઈપણ બ્રાન્ડેડ પેકેટની કલ્પના કરવામાં આવી નથી.",

    kit_hero_heading:"પાક જીવાત, રોગ અને નીંદણ વ્યવસ્થાપન",
    kit_hero_body:"જંતુનાશક પેજ પર જંતુનાશક, ફૂગનાશક, નીંદણનાશક અને અન્ય crop-protection ઉત્પાદનોની યાદી આપી છે. ઉપલબ્ધ ઉત્પાદનોમાં Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado અને અન્ય શામેલ છે.",
    kit_tip_tag:"લેબલ આધારિત ઉપયોગ", kit_tip_heading:"યોગ્ય ઉત્પાદન, યોગ્ય પાક",
    kit_tip_body:"ઉત્પાદનની પસંદગી હંમેશા પાક અને સમસ્યા મુજબ કરો. માત્રા, મિશ્રણ, પાકની અવસ્થા અને waiting period માટે હંમેશા સંબંધિત ઉત્પાદનનું અધિકૃત લેબલ/leaflet અને સ્થાનિક કૃષિ નિષ્ણાતની સલાહ માનો.",
    chip_insecticide:"જંતુનાશક", chip_fungicide:"ફૂગનાશક", chip_herbicide:"નીંદણનાશક",
    kit_cat_heading:"જંતુનાશક અને પાક સુરક્ષા ઉત્પાદનો",

    cat_fert_title:"ખાતર / Fertilizers", cat_fert_desc:"NPK, DAP, યુરિયા, પોટાશ અને પાકની જરૂરિયાત મુજબ પોષણ ઉત્પાદનો.",
    cat_pest_title:"જંતુનાશક / Crop Protection", cat_pest_desc:"જીવાત, રોગ અને નીંદણ વ્યવસ્થાપન માટે પસંદગીના કૃષિ સુરક્ષા ઉત્પાદનો.",
    cat_seeds_title:"બિયારણ / Seeds", cat_seeds_desc:"ઘઉં, સોયાબીન, મકાઈ, કઠોળ અને શાકભાજી માટે ગુણવત્તાયુક્ત બિયારણ.",
    home_seasons_serving:"સીઝનથી ખેડૂતોની સેવામાં",

    products_info_heading:"અમારા ઉત્પાદનોની માહિતી",
    products_fert_sub:"NPK, DAP, યુરિયા અને અન્ય", products_fert_desc:"પાકની પોષણ જરૂરિયાત મુજબ NPK, DAP, યુરિયા, પોટાશ, સલ્ફર અને અન્ય ખાતર વિકલ્પો ઉપલબ્ધ છે. ઉત્પાદન પસંદ કરતી વખતે જમીન, પાક અને પેકેટની લેબલ સૂચનાઓ ધ્યાનમાં રાખો.",
    products_pest_sub:"જીવાત, રોગ અને નીંદણ વ્યવસ્થાપન", products_pest_desc:"Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado, Xelora અને અન્ય crop-protection ઉત્પાદનોની યાદી જુઓ. ઉપયોગ હંમેશા અધિકૃત લેબલ મુજબ કરો.",
    products_seeds_sub:"ફિલ્ડ ક્રોપ અને શાકભાજી બિયારણ", products_seeds_desc:"ઘઉં, સોયાબીન, મકાઈ, મગફળી, ચણા, ધાણા, મેથી સાથે ટામેટા, મરચાં, રીંગણ, ભીંડા અને અન્ય શાકભાજીના બિયારણ ઉપલબ્ધ છે.",

    seeds_hero_heading:"યોગ્ય બિયારણ, મજબૂત શરૂઆત",
    seeds_hero_body:"શ્રી શ્યામ ફર્ટિલાઇઝર્સ પર ફિલ્ડ ક્રોપ અને શાકભાજી પાકો માટે વિવિધ બિયારણ વિકલ્પો મળે છે. ઘઉં, સોયાબીન, મકાઈ, ચણા, મગફળી, ધાણા, મેથી અને અનેક શાકભાજી પાકો માટે ઉપલબ્ધતા મુજબ વિકલ્પ પસંદ કરો.",
    seeds_tip_heading:"પાક મુજબ પસંદગીમાં સહાય",
    seeds_tip_body:"જાત, ઋતુ, જમીન અને સ્થાનિક ખેતીની સ્થિતિ મુજબ બિયારણ પસંદ કરવા માટે અમારી ટીમની સલાહ લો. કોઈપણ ઉત્પાદનની વાસ્તવિક પેકિંગ અને લેબલ સૂચનાને પ્રાથમિકતા આપો.",
    seeds_field_heading:"ખેતરના પાકના બિયારણ",

    product_loading:"ઉત્પાદન વિગત લોડ થઈ રહી છે...", product_related_heading:"સંબંધિત ઉત્પાદનો",
    btn_details:"વિગત", product_available:"ઉપલબ્ધ / Available", btn_whatsapp_ask:"WhatsApp પર પૂછો",
    btn_back_to_list:"યાદી પર પાછા જાઓ", product_info_heading:"ઉત્પાદનની માહિતી",
    product_label_note:"ઉપયોગ, માત્રા, પાક અને સુરક્ષા સૂચનાઓ માટે પેકેટ પરના અધિકૃત લેબલ/leaflet ને પ્રાથમિકતા આપો.",
    product_not_found_title:"ઉત્પાદન મળ્યું નથી", product_not_found_short:"મળ્યું નથી",
    product_not_found_heading:"આ ઉત્પાદન ઉપલબ્ધ નથી", product_not_found_body:"લિંક ખોટી હોઈ શકે છે — કૃપા કરી સંપૂર્ણ યાદી જુઓ.",
    list_view_suffix:"યાદી જુઓ",
    cat_field_crop:"ફિલ્ડ ક્રોપ", cat_veg:"શાકભાજી", cat_field_seeds:"ફિલ્ડ ક્રોપ બિયારણ", cat_veg_seeds:"શાકભાજી બિયારણ", cat_crop_care:"Crop Care",
    thankyou_title:"આભાર!", thankyou_msg:"તમારો સંદેશ અમને સફળતાપૂર્વક મળ્યો છે. અમારી ટીમ ટૂંક સમયમાં તમારો સંપર્ક કરશે.", thankyou_btn:"હોમ પેજ પર પાછા જાઓ",
  },
  pa: {
    nav_home:"ਹੋਮ", nav_about:"ਸਾਡੇ ਬਾਰੇ", nav_products:"ਉਤਪਾਦ", nav_seeds:"ਬੀਜ", nav_fertilizers:"ਖਾਦ", nav_kitnashak:"ਕੀਟਨਾਸ਼ਕ", nav_crop:"ਫਸਲ ਹੱਲ", nav_gallery:"ਗੈਲਰੀ",
    nav_contact:"ਸੰਪਰਕ ਕਰੋ", nav_search_ph:"ਬੀਜ ਜਾਂ ਖਾਦ ਖੋਜੋ...",

    hero_eyebrow:"ਤੁਹਾਡੀ ਫਸਲ, ਸਾਡੀ ਤਰਜੀਹ",
    hero_heading_1: "ਕਿਸਾਨਾਂ ਦੇ ਭਰੋਸੇ ਦੀ",
    hero_heading_2: "ਪੂੰਜੀ",    hero_brand:"ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ",
    hero_sub:"ਵਧੀਆ ਬੀਜ • ਬਿਹਤਰ ਖਾਦ • ਬਿਹਤਰ ਫਸਲ",
    btn_view_products:"ਉਤਪਾਦ ਵੇਖੋ", btn_contact:"ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ", btn_whatsapp:"WhatsApp ਕਰੋ",
    hero_card_caption:"ਖੇਤ ਤੋਂ ਤੁਹਾਡੇ ਹੱਥਾਂ ਤੱਕ — ਭਰੋਸੇਯੋਗ ਗੁਣਵੱਤਾ",

    home_products_heading:"ਸਾਡੇ ਮੁੱਖ ਉਤਪਾਦ",
    seeds_title:"ਬੀਜ", seeds_desc:"ਵੱਖ-ਵੱਖ ਫਸਲਾਂ ਅਤੇ ਸਬਜ਼ੀਆਂ ਲਈ ਬੀਜਾਂ ਦੀ ਵਿਸ਼ਾਲ ਸ਼੍ਰੇਣੀ।", seeds_btn:"ਬੀਜ ਵੇਖੋ →",
    fert_title:"ਖਾਦ", fert_desc:"ਫਸਲ ਦੀ ਲੋੜ ਅਨੁਸਾਰ ਵੱਖ-ਵੱਖ ਕਿਸਮ ਦੀਆਂ ਖਾਦਾਂ।", fert_btn:"ਖਾਦ ਵੇਖੋ →",

    crop_heading:"ਆਪਣੀ ਫਸਲ ਚੁਣੋ",
    about_heading:"ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ",
    about_body:"ਹੈਟਪਿਪਲਿਆ ਵਿੱਚ ਸਥਿਤ ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ ਕਿਸਾਨਾਂ ਨੂੰ ਵਧੀਆ ਬੀਜ ਅਤੇ ਭਰੋਸੇਯੋਗ ਖਾਦ ਪ੍ਰਦਾਨ ਕਰਨ ਲਈ ਸਮਰਪਿਤ ਹੈ। ਅਸੀਂ ਤੁਹਾਨੂੰ ਫਸਲ ਦੀ ਲੋੜ ਅਨੁਸਾਰ ਸਹੀ ਉਤਪਾਦ ਚੁਣਨ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਾਂ।",
    about_btn:"ਸਾਡੇ ਬਾਰੇ ਜਾਣੋ",

    farmer_quote:"ਬਿਹਤਰ ਫਸਲ ਦੀ ਸ਼ੁਰੂਆਤ ਸਹੀ ਚੋਣ ਨਾਲ ਹੁੰਦੀ ਹੈ।",

    seeds_hero_h:"ਚੰਗੀ ਸ਼ੁਰੂਆਤ, ਸਹੀ ਬੀਜ ਨਾਲ",
    fert_hero_h:"ਫਸਲ ਨੂੰ ਦਿਓ ਸਹੀ ਪੋਸ਼ਣ",

    filter_all:"ਸਾਰੇ", filter_field:"ਫੀਲਡ ਕਰੌਪ", filter_veg:"ਸਬਜ਼ੀ",
    availability:"ਉਪਲਬਧ", details_btn:"ਵੇਰਵੇ", enquire_btn:"ਪੁੱਛਗਿੱਛ",

    products_overview_h:"ਸਾਡੇ ਉਤਪਾਦ",
    products_overview_sub:"ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ ਸਿਰਫ਼ ਦੋ ਸ਼੍ਰੇਣੀਆਂ 'ਤੇ ਧਿਆਨ ਦਿੰਦਾ ਹੈ — ਬੀਜ ਅਤੇ ਖਾਦ।",

    crop_solutions_h:"ਫਸਲ ਹੱਲ", crop_solutions_sub:"ਆਪਣੀ ਫਸਲ ਚੁਣੋ ਅਤੇ ਸੰਬੰਧਿਤ ਬੀਜ ਤੇ ਖਾਦ ਸ਼੍ਰੇਣੀ ਵੇਖੋ।",

    gallery_h:"ਗੈਲਰੀ", gallery_sub:"ਸਾਡੇ ਖੇਤਾਂ, ਕਿਸਾਨਾਂ, ਬੀਜ, ਖਾਦ ਅਤੇ ਦੁਕਾਨ ਦੀਆਂ ਝਲਕੀਆਂ।",

    contact_h:"ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ", contact_visit_h:"ਸਾਡੀ ਦੁਕਾਨ 'ਤੇ ਆਓ",
    form_name:"ਨਾਮ", form_phone:"ਫੋਨ ਨੰਬਰ", form_msg:"ਸੁਨੇਹਾ", form_submit:"ਸੁਨੇਹਾ ਭੇਜੋ",
    form_success:"ਧੰਨਵਾਦ! ਤੁਹਾਡਾ ਸੁਨੇਹਾ ਮਿਲ ਗਿਆ ਹੈ, ਅਸੀਂ ਜਲਦੀ ਸੰਪਰਕ ਕਰਾਂਗੇ।",
    maps_btn:"Google Maps 'ਤੇ ਰਸਤਾ ਵੇਖੋ",
    lbl_phone:"ਫੋਨ", lbl_whatsapp:"WhatsApp", lbl_address:"ਪਤਾ", lbl_hours:"ਵਪਾਰ ਸਮਾਂ",
    hours_val:"ਸੋਮ–ਸ਼ਨਿ, ਸਵੇਰੇ 9– ਸ਼ਾਮ 7",

    footer_tag:"ਵਧੀਆ ਬੀਜ • ਬਿਹਤਰ ਫਸਲ — ਹੈਟਪਿਪਲਿਆ, ਮੱਧ ਪ੍ਰਦੇਸ਼ ਦੇ ਕਿਸਾਨਾਂ ਦਾ ਭਰੋਸੇਯੋਗ ਸਾਥੀ।",
    footer_links:"ਤੁਰੰਤ ਲਿੰਕ", footer_products:"ਉਤਪਾਦ", footer_contact:"ਸੰਪਰਕ", footer_lang:"ਭਾਸ਼ਾਵਾਂ",
    footer_rights:"ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",

    error_404_h:"ਇਹ ਪੇਜ ਉਪਲਬਧ ਨਹੀਂ ਹੈ", error_404_sub:"ਮਾਫ਼ ਕਰੋ, ਜਿਸ ਪੇਜ ਦੀ ਤੁਸੀਂ ਭਾਲ ਕਰ ਰਹੇ ਹੋ ਉਹ ਨਹੀਂ ਮਿਲਿਆ।",
    btn_home:"ਹੋਮ 'ਤੇ ਜਾਓ",

    back_top:"ਉੱਪਰ ਜਾਓ",
    search_no_results:"ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ।",

    footer_lang:"ਭਾਸ਼ਾਵਾਂ",
    about_stat1:"ਉਤਪਾਦ ਸ਼੍ਰੇਣੀਆਂ — ਖਾਦ, ਕੀਟਨਾਸ਼ਕ ਅਤੇ ਬੀਜ", about_stat2:"ਉਪਲਬਧ ਫਸਲ ਕਿਸਮਾਂ", about_stat3:"ਸਥਾਨਕ ਦੁਕਾਨ — ਹਾਟਪੀਪਲਿਆ",
    about_offer_heading:"ਬੀਜ ਅਤੇ ਖਾਦ 'ਤੇ ਪੂਰਾ ਧਿਆਨ",
    about_offer_body:"ਅਸੀਂ ਸਿਰਫ਼ ਦੋ ਸ਼੍ਰੇਣੀਆਂ 'ਤੇ ਧਿਆਨ ਕੇਂਦਰਿਤ ਕਰਦੇ ਹਾਂ — ਬੀਜ ਅਤੇ ਖਾਦ — ਤਾਂ ਜੋ ਅਸੀਂ ਹਰ ਉਤਪਾਦ ਅਤੇ ਹਰ ਕਿਸਾਨ ਦੀ ਲੋੜ ਨੂੰ ਬਿਹਤਰ ਢੰਗ ਨਾਲ ਸਮਝ ਸਕੀਏ। ਫੀਲਡ ਫਸਲ ਅਤੇ ਸਬਜ਼ੀ ਦੋਵਾਂ ਲਈ ਬੀਜ, ਨਾਲ ਹੀ NPK, DAP, ਯੂਰੀਆ, ਜੈਵਿਕ ਅਤੇ ਬਾਇਓ ਖਾਦ ਇੱਥੇ ਉਪਲਬਧ ਹਨ।",
    why_tag:"ਸਾਨੂੰ ਕਿਉਂ ਚੁਣੋ", why_title_prefix:"ਕਿਉਂ ਚੁਣੋ",
    why_subtitle:"ਬਿਹਤਰ ਬੀਜ, ਗੁਣਵੱਤਾ ਵਾਲੀ ਖਾਦ ਅਤੇ ਕਿਸਾਨਾਂ ਦੀ ਲੋੜ ਮੁਤਾਬਕ ਸਹੀ ਖੇਤੀ ਹੱਲਾਂ ਨਾਲ ਅਸੀਂ ਹਰ ਕਿਸਾਨ ਨੂੰ ਬਿਹਤਰ ਉਤਪਾਦਨ ਅਤੇ ਬਿਹਤਰ ਨਤੀਜਿਆਂ ਲਈ ਭਰੋਸੇਯੋਗ ਸੇਵਾਵਾਂ ਪ੍ਰਦਾਨ ਕਰਦੇ ਹਾਂ।",
    why_c1_t:"ਉੱਚ ਗੁਣਵੱਤਾ ਵਾਲੇ ਬੀਜ", why_c1_b:"ਵੱਖ-ਵੱਖ ਫਸਲਾਂ ਲਈ ਬਿਹਤਰ ਗੁਣਵੱਤਾ ਵਾਲੇ ਪ੍ਰਮਾਣਿਤ ਅਤੇ ਭਰੋਸੇਯੋਗ ਬੀਜਾਂ ਦੀ ਵਿਸ਼ਾਲ ਰੇਂਜ।",
    why_c2_t:"ਗੁਣਵੱਤਾ ਵਾਲੀ ਖਾਦ", why_c2_b:"ਯੂਰੀਆ, ਡੀਏਪੀ, ਐਨਪੀਕੇ, ਪੋਟਾਸ਼, ਸਲਫਰ ਅਤੇ ਹੋਰ ਖੇਤੀ ਖਾਦਾਂ ਦੀ ਗੁਣਵੱਤਾ ਵਾਲੀ ਰੇਂਜ।",
    why_c3_t:"ਕਿਸਾਨਾਂ ਦਾ ਭਰੋਸਾ", why_c3_b:"ਕਿਸਾਨਾਂ ਦੇ ਭਰੋਸੇ ਅਤੇ ਸੰਤੁਸ਼ਟੀ ਨੂੰ ਤਰਜੀਹ ਦਿੰਦੇ ਹੋਏ ਲੰਬੇ ਸਮੇਂ ਤੋਂ ਭਰੋਸੇਯੋਗ ਖੇਤੀ ਸੇਵਾਵਾਂ।",
    why_c4_t:"ਸਹੀ ਖੇਤੀ ਹੱਲ", why_c4_b:"ਫਸਲ ਅਤੇ ਮਿੱਟੀ ਦੀ ਲੋੜ ਮੁਤਾਬਕ ਸਹੀ ਬੀਜ, ਖਾਦ ਅਤੇ ਪੋਸ਼ਣ ਸੰਬੰਧੀ ਹੱਲ ਉਪਲਬਧ।",
    why_c5_t:"ਬਿਹਤਰ ਉਤਪਾਦਨ", why_c5_b:"ਬਿਹਤਰ ਬੀਜ ਅਤੇ ਸੰਤੁਲਿਤ ਪੋਸ਼ਣ ਰਾਹੀਂ ਫਸਲ ਦੀ ਗੁਣਵੱਤਾ ਅਤੇ ਉਤਪਾਦਨ ਵਧਾਉਣ ਵਿੱਚ ਸਹਿਯੋਗ।",
    why_c6_t:"ਭਰੋਸੇਯੋਗ ਸੇਵਾ", why_c6_b:"ਕਿਸਾਨਾਂ ਨੂੰ ਸਹੀ ਉਤਪਾਦ, ਸਹੀ ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਬਿਹਤਰ ਸੇਵਾ ਦੇਣ ਲਈ ਹਮੇਸ਼ਾ ਵਚਨਬੱਧ।",
    reviews_heading:"ਸਾਡੇ ਕਿਸਾਨਾਂ ਦੀ ਰਾਏ",
    rev1_t:"ਬਿਹਤਰ ਬੀਜ, ਬਿਹਤਰ ਫਸਲ!", rev1_q:"ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ ਤੋਂ ਲਏ ਬੀਜ ਦੀ ਗੁਣਵੱਤਾ ਬਹੁਤ ਵਧੀਆ ਰਹੀ। ਫਸਲ ਦਾ ਉਗਣਾ ਅਤੇ ਉਤਪਾਦਨ ਦੋਵੇਂ ਬਿਹਤਰ ਮਿਲੇ।",
    rev2_t:"ਖਾਦ ਦੀ ਗੁਣਵੱਤਾ ਸ਼ਾਨਦਾਰ!", rev2_q:"ਇੱਥੇ ਸਾਰੀਆਂ ਮੁੱਖ ਖਾਦਾਂ ਅਤੇ ਉਰਵਰਕ ਚੰਗੀ ਗੁਣਵੱਤਾ ਦੇ ਮਿਲ ਜਾਂਦੇ ਹਨ। ਸਹੀ ਫਸਲ ਲਈ ਸਹੀ ਉਤਪਾਦ ਦੀ ਸਲਾਹ ਵੀ ਮਿਲਦੀ ਹੈ।",
    rev3_t:"ਕਿਸਾਨਾਂ ਲਈ ਭਰੋਸੇਯੋਗ ਦੁਕਾਨ", rev3_q:"ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ ਤੋਂ ਹਮੇਸ਼ਾ ਚੰਗੀ ਗੁਣਵੱਤਾ ਦੇ ਬੀਜ ਅਤੇ ਖਾਦ ਮਿਲੇ ਹਨ। ਵਿਵਹਾਰ ਅਤੇ ਸੇਵਾ ਵੀ ਬਹੁਤ ਵਧੀਆ ਹੈ।",
    rev4_t:"ਸਹੀ ਸਲਾਹ ਅਤੇ ਸਹੀ ਉਤਪਾਦ", rev4_q:"ਫਸਲ ਦੀ ਲੋੜ ਮੁਤਾਬਕ ਸਹੀ ਖਾਦ ਅਤੇ ਬੀਜ ਚੁਣਨ ਵਿੱਚ ਚੰਗੀ ਸਲਾਹ ਮਿਲਦੀ ਹੈ। ਇਸੇ ਕਰਕੇ ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ 'ਤੇ ਭਰੋਸਾ ਬਣਿਆ ਹੋਇਆ ਹੈ।",
    btn_google_review:"Google 'ਤੇ ਆਪਣਾ Review ਦਿਓ",

    crop_intro:"ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ 'ਤੇ ਇਸ ਫਸਲ ਨਾਲ ਜੁੜੀਆਂ ਬੀਜ ਅਤੇ ਖਾਦ ਸ਼੍ਰੇਣੀਆਂ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ। ਸਹੀ ਮਾਤਰਾ ਅਤੇ ਸੁਝਾਅ ਲਈ ਸਾਡੇ ਨਾਲ ਨਿੱਜੀ ਤੌਰ 'ਤੇ ਸੰਪਰਕ ਕਰੋ।",
    crop_related_seeds:"ਸੰਬੰਧਿਤ ਬੀਜ", crop_related_fert:"ਸੰਬੰਧਿਤ ਖਾਦ", crop_related_pest:"ਸੰਬੰਧਿਤ ਕੀਟਨਾਸ਼ਕ",
    btn_view_seeds:"ਬੀਜ ਵੇਖੋ →", btn_view_fert:"ਖਾਦ ਵੇਖੋ →", btn_view_pest:"ਕੀਟਨਾਸ਼ਕ ਵੇਖੋ →", btn_view_more:"ਵੇਰਵਾ ਵੇਖੋ →",

    fert_hero_heading:"ਫਸਲ ਦੀ ਲੋੜ ਮੁਤਾਬਕ ਪੋਸ਼ਣ",
    fert_hero_body:"ਖਾਦ ਫਸਲ ਨੂੰ ਲੋੜੀਂਦੇ ਪੋਸ਼ਕ ਤੱਤ ਦੇਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ। ਇੱਥੇ NPK, DAP, ਯੂਰੀਆ, ਪੋਟਾਸ਼, ਸਲਫਰ ਅਤੇ ਹੋਰ ਪੋਸ਼ਣ ਉਤਪਾਦਾਂ ਦੀ ਸੂਚੀ ਦਿੱਤੀ ਗਈ ਹੈ ਤਾਂ ਜੋ ਕਿਸਾਨ ਆਪਣੀ ਲੋੜ ਮੁਤਾਬਕ ਵਿਕਲਪ ਵੇਖ ਸਕਣ।",
    fert_tip_tag:"ਸਹੀ ਚੋਣ", fert_tip_heading:"ਮਿੱਟੀ ਅਤੇ ਫਸਲ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖੋ",
    fert_tip_body:"ਉਤਪਾਦ ਦੀ ਚੋਣ ਹਮੇਸ਼ਾ ਫਸਲ, ਮਿੱਟੀ ਦੀ ਸਥਿਤੀ ਅਤੇ ਪੈਕੇਟ 'ਤੇ ਦਿੱਤੇ ਲੇਬਲ ਨਿਰਦੇਸ਼ ਮੁਤਾਬਕ ਕਰੋ। ਮਾਤਰਾ ਜਾਂ ਮਿਸ਼ਰਣ ਲਈ ਅਧਿਕਾਰਤ ਲੇਬਲ ਅਤੇ ਖੇਤੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਨੂੰ ਤਰਜੀਹ ਦਿਓ।",
    fert_cat_heading:"ਖਾਦ ਸ਼੍ਰੇਣੀਆਂ",
    cat_img_note:"ਹੇਠਾਂ ਦਿੱਤੀ ਗਈ ਸ਼੍ਰੇਣੀ ਦੀ ਤਸਵੀਰ ਅਸਲ ਖੇਤੀ/ਖਾਦ ਫੋਟੋਗ੍ਰਾਫੀ ਹੈ। ਜਿੱਥੇ ਅਧਿਕਾਰਤ ਬ੍ਰਾਂਡਡ ਉਤਪਾਦ ਫੋਟੋ ਉਪਲਬਧ ਨਹੀਂ ਹੈ, ਉੱਥੇ ਸ਼੍ਰੇਣੀ ਨਾਲ ਸੰਬੰਧਿਤ ਆਮ ਫੋਟੋ ਦਿਖਾਈ ਗਈ ਹੈ — ਕਿਸੇ ਵੀ ਬ੍ਰਾਂਡਡ ਪੈਕੇਟ ਦੀ ਕਲਪਨਾ ਨਹੀਂ ਕੀਤੀ ਗਈ।",

    kit_hero_heading:"ਫਸਲ ਕੀਟ, ਰੋਗ ਅਤੇ ਨਦੀਨ ਪ੍ਰਬੰਧਨ",
    kit_hero_body:"ਕੀਟਨਾਸ਼ਕ ਪੇਜ 'ਤੇ ਕੀਟਨਾਸ਼ਕ, ਉੱਲੀਨਾਸ਼ਕ, ਨਦੀਨਨਾਸ਼ਕ ਅਤੇ ਹੋਰ crop-protection ਉਤਪਾਦਾਂ ਦੀ ਸੂਚੀ ਦਿੱਤੀ ਗਈ ਹੈ। ਉਪਲਬਧ ਉਤਪਾਦਾਂ ਵਿੱਚ Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado ਅਤੇ ਹੋਰ ਸ਼ਾਮਲ ਹਨ।",
    kit_tip_tag:"ਲੇਬਲ ਅਧਾਰਿਤ ਵਰਤੋਂ", kit_tip_heading:"ਸਹੀ ਉਤਪਾਦ, ਸਹੀ ਫਸਲ",
    kit_tip_body:"ਉਤਪਾਦ ਦੀ ਚੋਣ ਹਮੇਸ਼ਾ ਫਸਲ ਅਤੇ ਸਮੱਸਿਆ ਮੁਤਾਬਕ ਕਰੋ। ਮਾਤਰਾ, ਮਿਸ਼ਰਣ, ਫਸਲ-ਅਵਸਥਾ ਅਤੇ waiting period ਲਈ ਹਮੇਸ਼ਾ ਸੰਬੰਧਿਤ ਉਤਪਾਦ ਦਾ ਅਧਿਕਾਰਤ ਲੇਬਲ/leaflet ਅਤੇ ਸਥਾਨਕ ਖੇਤੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਮੰਨੋ।",
    chip_insecticide:"ਕੀਟਨਾਸ਼ਕ", chip_fungicide:"ਉੱਲੀਨਾਸ਼ਕ", chip_herbicide:"ਨਦੀਨਨਾਸ਼ਕ",
    kit_cat_heading:"ਕੀਟਨਾਸ਼ਕ ਅਤੇ ਫਸਲ ਸੁਰੱਖਿਆ ਉਤਪਾਦ",

    cat_fert_title:"ਖਾਦ / Fertilizers", cat_fert_desc:"NPK, DAP, ਯੂਰੀਆ, ਪੋਟਾਸ਼ ਅਤੇ ਫਸਲ ਦੀ ਲੋੜ ਮੁਤਾਬਕ ਪੋਸ਼ਣ ਉਤਪਾਦ।",
    cat_pest_title:"ਕੀਟਨਾਸ਼ਕ / Crop Protection", cat_pest_desc:"ਕੀਟ, ਰੋਗ ਅਤੇ ਨਦੀਨ ਪ੍ਰਬੰਧਨ ਲਈ ਚੁਣੇ ਹੋਏ ਖੇਤੀ ਸੁਰੱਖਿਆ ਉਤਪਾਦ।",
    cat_seeds_title:"ਬੀਜ / Seeds", cat_seeds_desc:"ਕਣਕ, ਸੋਇਆਬੀਨ, ਮੱਕੀ, ਦਾਲਾਂ ਅਤੇ ਸਬਜ਼ੀਆਂ ਲਈ ਗੁਣਵੱਤਾ ਵਾਲੇ ਬੀਜ।",
    home_seasons_serving:"ਸੀਜ਼ਨ ਤੋਂ ਕਿਸਾਨਾਂ ਦੀ ਸੇਵਾ ਵਿੱਚ",

    products_info_heading:"ਸਾਡੇ ਉਤਪਾਦਾਂ ਦੀ ਜਾਣਕਾਰੀ",
    products_fert_sub:"NPK, DAP, ਯੂਰੀਆ ਅਤੇ ਹੋਰ", products_fert_desc:"ਫਸਲ ਦੀ ਪੋਸ਼ਣ ਲੋੜ ਮੁਤਾਬਕ NPK, DAP, ਯੂਰੀਆ, ਪੋਟਾਸ਼, ਸਲਫਰ ਅਤੇ ਹੋਰ ਖਾਦ ਵਿਕਲਪ ਉਪਲਬਧ ਹਨ। ਉਤਪਾਦ ਚੁਣਦੇ ਸਮੇਂ ਮਿੱਟੀ, ਫਸਲ ਅਤੇ ਪੈਕੇਟ ਦੇ ਲੇਬਲ ਨਿਰਦੇਸ਼ ਧਿਆਨ ਵਿੱਚ ਰੱਖੋ।",
    products_pest_sub:"ਕੀਟ, ਰੋਗ ਅਤੇ ਨਦੀਨ ਪ੍ਰਬੰਧਨ", products_pest_desc:"Ampligo, Coragen, Antracol, Celcron, Dekel, Furio, Prabhavi, Tornado, Xelora ਅਤੇ ਹੋਰ crop-protection ਉਤਪਾਦਾਂ ਦੀ ਸੂਚੀ ਵੇਖੋ। ਵਰਤੋਂ ਹਮੇਸ਼ਾ ਅਧਿਕਾਰਤ ਲੇਬਲ ਮੁਤਾਬਕ ਕਰੋ।",
    products_seeds_sub:"ਖੇਤ ਫਸਲ ਅਤੇ ਸਬਜ਼ੀ ਬੀਜ", products_seeds_desc:"ਕਣਕ, ਸੋਇਆਬੀਨ, ਮੱਕੀ, ਮੂੰਗਫਲੀ, ਛੋਲੇ, ਧਨੀਆ, ਮੇਥੀ ਦੇ ਨਾਲ ਟਮਾਟਰ, ਮਿਰਚ, ਬੈਂਗਣ, ਭਿੰਡੀ ਅਤੇ ਹੋਰ ਸਬਜ਼ੀਆਂ ਦੇ ਬੀਜ ਉਪਲਬਧ ਹਨ।",

    seeds_hero_heading:"ਸਹੀ ਬੀਜ, ਮਜ਼ਬੂਤ ਸ਼ੁਰੂਆਤ",
    seeds_hero_body:"ਸ਼੍ਰੀ ਸ਼ਿਆਮ ਫਰਟੀਲਾਈਜ਼ਰਸ 'ਤੇ ਖੇਤ ਫਸਲ ਅਤੇ ਸਬਜ਼ੀ ਫਸਲਾਂ ਲਈ ਵੱਖ-ਵੱਖ ਬੀਜ ਵਿਕਲਪ ਮਿਲਦੇ ਹਨ। ਕਣਕ, ਸੋਇਆਬੀਨ, ਮੱਕੀ, ਛੋਲੇ, ਮੂੰਗਫਲੀ, ਧਨੀਆ, ਮੇਥੀ ਅਤੇ ਕਈ ਸਬਜ਼ੀ ਫਸਲਾਂ ਲਈ ਉਪਲਬਧਤਾ ਮੁਤਾਬਕ ਵਿਕਲਪ ਚੁਣੋ।",
    seeds_tip_heading:"ਫਸਲ ਮੁਤਾਬਕ ਚੋਣ ਵਿੱਚ ਮਦਦ",
    seeds_tip_body:"ਕਿਸਮ, ਮੌਸਮ, ਮਿੱਟੀ ਅਤੇ ਸਥਾਨਕ ਖੇਤੀ ਸਥਿਤੀ ਮੁਤਾਬਕ ਬੀਜ ਚੁਣਨ ਲਈ ਸਾਡੀ ਟੀਮ ਤੋਂ ਸਲਾਹ ਲਓ। ਕਿਸੇ ਵੀ ਉਤਪਾਦ ਦੀ ਅਸਲ ਪੈਕਿੰਗ ਅਤੇ ਲੇਬਲ ਨਿਰਦੇਸ਼ ਨੂੰ ਪਹਿਲ ਦਿਓ।",
    seeds_field_heading:"ਖੇਤ ਫਸਲ ਦੇ ਬੀਜ",

    product_loading:"ਉਤਪਾਦ ਵੇਰਵਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...", product_related_heading:"ਸੰਬੰਧਿਤ ਉਤਪਾਦ",
    btn_details:"ਵੇਰਵਾ", product_available:"ਉਪਲਬਧ / Available", btn_whatsapp_ask:"WhatsApp 'ਤੇ ਪੁੱਛੋ",
    btn_back_to_list:"ਸੂਚੀ 'ਤੇ ਵਾਪਸ ਜਾਓ", product_info_heading:"ਉਤਪਾਦ ਦੀ ਜਾਣਕਾਰੀ",
    product_label_note:"ਵਰਤੋਂ, ਮਾਤਰਾ, ਫਸਲ ਅਤੇ ਸੁਰੱਖਿਆ ਨਿਰਦੇਸ਼ਾਂ ਲਈ ਪੈਕੇਟ 'ਤੇ ਦਿੱਤੇ ਅਧਿਕਾਰਤ ਲੇਬਲ/leaflet ਨੂੰ ਤਰਜੀਹ ਦਿਓ।",
    product_not_found_title:"ਉਤਪਾਦ ਨਹੀਂ ਮਿਲਿਆ", product_not_found_short:"ਨਹੀਂ ਮਿਲਿਆ",
    product_not_found_heading:"ਇਹ ਉਤਪਾਦ ਉਪਲਬਧ ਨਹੀਂ ਹੈ", product_not_found_body:"ਲਿੰਕ ਗਲਤ ਹੋ ਸਕਦਾ ਹੈ — ਕਿਰਪਾ ਕਰਕੇ ਪੂਰੀ ਸੂਚੀ ਵੇਖੋ।",
    list_view_suffix:"ਸੂਚੀ ਵੇਖੋ",
    cat_field_crop:"ਫੀਲਡ ਫਸਲ", cat_veg:"ਸਬਜ਼ੀ", cat_field_seeds:"ਫੀਲਡ ਫਸਲ ਬੀਜ", cat_veg_seeds:"ਸਬਜ਼ੀ ਬੀਜ", cat_crop_care:"Crop Care",
    thankyou_title:"ਧੰਨਵਾਦ!", thankyou_msg:"ਤੁਹਾਡਾ ਸੁਨੇਹਾ ਸਾਨੂੰ ਸਫਲਤਾਪੂਰਵਕ ਮਿਲ ਗਿਆ ਹੈ। ਸਾਡੀ ਟੀਮ ਜਲਦੀ ਹੀ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੇਗੀ।", thankyou_btn:"ਹੋਮ ਪੇਜ 'ਤੇ ਵਾਪਸ ਜਾਓ",
  },
};

const LANG_NAMES = { hi:"हिन्दी", en:"English", mr:"मराठी", gu:"ગુજરાતી", pa:"ਪੰਜਾਬੀ" };

function getLang(){
  return localStorage.getItem("ssf_lang") || "hi";
}

function applyLanguage(lang){
  if(!TRANSLATIONS[lang]) lang = "hi";
  localStorage.setItem("ssf_lang", lang);
  document.documentElement.setAttribute("lang", lang);
  document.body.classList.toggle("lang-hi", lang === "hi");

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    const key = el.getAttribute("data-i18n");
    if(dict[key] !== undefined){ el.textContent = dict[key]; }
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
    const key = el.getAttribute("data-i18n-ph");
    if(dict[key] !== undefined){ el.setAttribute("placeholder", dict[key]); }
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){
    const key = el.getAttribute("data-i18n-html");
    if(dict[key] !== undefined){ el.innerHTML = dict[key]; }
  });
  document.querySelectorAll(".lang-select").forEach(function(sel){ sel.value = lang; });
  document.querySelectorAll(".lang-btn").forEach(function(btn){
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  document.dispatchEvent(new CustomEvent("languagechange", { detail:{ lang: lang, dict: dict } }));
}

document.addEventListener("DOMContentLoaded", function(){
  applyLanguage(getLang());
  document.querySelectorAll(".lang-select").forEach(function(sel){
    sel.addEventListener("change", function(){ applyLanguage(this.value); });
  });
  document.querySelectorAll(".lang-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      applyLanguage(this.getAttribute("data-lang"));
      // Close the mobile menu after picking a language, same as tapping a nav link.
      const panel = document.querySelector(".mobile-panel");
      const burger = document.querySelector(".hamburger");
      if(panel) panel.classList.remove("open");
      if(burger) burger.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
});
