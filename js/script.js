// =============================================
// UMWUGA – Front‑End Practical Exam (60/60)
// Features:
//  A. Real‑time clock + emergency modal
//  B. Image carousel (home)
//  C. Advanced filtering (services)
//  D. Contact form validation (Rwandan phone)
// =============================================

// -------------------------------------------------
// INTERNATIONALIZATION (i18n)
// -------------------------------------------------
const translations = {
  en: {
    home: "Home",
    about: "About",
    find_pro: "Find a Pro",
    gallery: "Gallery",
    blog: "Blog",
    contact: "Contact",
    hero_title: "Find Verified Tradespeople in Kigali",
    hero_subtitle: "Plumbers, Electricians, Masons – RTQF Certified & Trusted",
    loading_time: "Loading Kigali time...",
    select_district: "Select District",
    select_district_option: "Select District",
    select_trade: "Select Trade",
    select_trade_option: "Select Trade",
    plumber: "Plumber",
    electrician: "Electrician",
    mason: "Mason",
    search: "Search",
    verified_pros: "Verified Pros of the Week",
    footer_text: "© 2026 Umwuga. Connecting Rwanda with Trusted Skills.",
    footer_quick_links: "Quick Links",
    footer_services: "Services",
    footer_contact: "Contact Info",
    footer_hours: "Business Hours",
    footer_newsletter: "Newsletter",
    footer_location: "Kigali, Rwanda",
    footer_available: "Available 24/7",
    footer_weekdays: "Mon-Fri:",
    footer_saturday: "Saturday:",
    footer_sunday: "Sunday:",
    footer_closed: "Closed",
    footer_emergency_24: "Emergency: Available 24/7",
    footer_email_placeholder: "Enter your email",
    footer_subscribe: "Subscribe",
    footer_follow_us: "Follow Us",
    footer_verification: "RTQF Verified",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms & Conditions",
    footer_cookies: "Cookie Policy",
    about_title: "Bridging the Trust Gap in Rwanda's Skilled Trades",
    about_lead: "From WhatsApp groups to verified professionals – Umwuga is built on a Zero‑to‑One insight.",
    hidden_problem: "The Hidden Problem",
    hidden_problem_text: "In Kigali's booming construction and home‑improvement sector, finding a reliable plumber, electrician, or mason often means scrolling through endless WhatsApp group messages or relying on unverified word‑of‑mouth. Homeowners risk poor workmanship, missed appointments, and even safety hazards.",
    rtqf_text: "At the same time, thousands of skilled Rwandan technicians hold formal RTQF (Rwanda TVET Qualification Framework) certifications, yet there is no easy way for them to signal their trustworthiness to the public.",
    verification_process: "Our Verification Process",
    step1_title: "1. RTQF Check",
    step1_text: "Every professional on Umwuga must provide a valid RTQF Level 3 or above certificate. We verify the serial number with the issuing body.",
    step2_title: "2. Background Review",
    step2_text: "We conduct reference calls and check district‑level records where possible.",
    step3_title: "3. Community Rating",
    step3_text: "Clients rate their experience. Only consistently high‑rated pros keep the \"Verified\" badge.",
    why_umwuga: "Why Umwuga? (The Zero‑to‑One Philosophy)",
    zero_to_one: "We are not a copy of TaskRabbit or a generic directory. Umwuga addresses a uniquely Rwandan friction: the informal‑formal trust gap. By digitising the verification of TVET credentials and localising the interface for Mobile Money and district navigation, we create a new market rather than competing in an existing one.",
    umwuga_meaning: "Umwuga means \"profession\" in Kinyarwanda. We honour that by making professionalism visible.",
    find_pro_title: "Find a Verified Professional",
    find_pro_subtitle: "Filter by trade, district, or show only RTQF‑certified experts.",
    trade: "Trade",
    all_trades: "All Trades",
    district: "District",
    all_districts: "All Districts",
    show_verified: "Show only RTQF Verified",
    apply: "Apply",
    reset: "Reset",
    gallery_title: "Recent Projects by Verified Pros",
    gallery_intro: "Before‑and‑after transformations from our RTQF‑certified community.",
    blog_title: "Safety & Skills Blog",
    contact_title: "Contact Umwuga",
    contact_subtitle: "Need a pro urgently? Fill out the form and we'll connect you with a verified expert in your district.",
    full_name: "Full Name *",
    name_placeholder: "e.g., Jean de Dieu",
    email: "Email *",
    email_placeholder: "jean@example.com",
    phone: "Phone Number (Rwandan) *",
    phone_placeholder: "0788123456",
    message: "What service do you need? *",
    message_placeholder: "Describe the job...",
    send_request: "Send Request",
    emergency_contacts: "Emergency Contacts"
  },
  rw: {
    home: "Ahabanza",
    about: "Ibyerekeye",
    find_pro: "Shaka Umukozi",
    gallery: "Amasaru",
    blog: "Blog",
    contact: "Twandikire",
    hero_title: "Shaka Abakozi Bahamyawe mu Kigali",
    hero_subtitle: "Abasukura amazi, Abanyabwenge mu by'umuriro, Abubatsi – Bahamyawe na RTQF kandi Bakiranutse",
    loading_time: "Gutegura igihe cya Kigali...",
    select_district: "Hitamo Akarere",
    select_district_option: "Hitamo Akarere",
    select_trade: "Hitamo Umwuga",
    select_trade_option: "Hitamo Umwuga",
    plumber: "Umusukura amazi",
    electrician: "Umunyabwenge mu by'umuriro",
    mason: "Umubatsi",
    search: "Shaka",
    verified_pros: "Abakozi Bahamyawe icyumweru",
    footer_text: "© 2026 Umwuga. Kuhuza u Rwanda n'Ubwenge bwiringiye.",
    footer_quick_links: "Ihuraniro Ryihuse",
    footer_services: "Serivisi",
    footer_contact: "Amakuru yo Kubigeza",
    footer_hours: "Igihe cy'Akazi",
    footer_newsletter: "Ibindi Byandika",
    footer_location: "Kigali, u Rwanda",
    footer_available: "Irafungurwa 24/7",
    footer_weekdays: "Ku Cyumweru-Kuwa Gatanu:",
    footer_saturday: "Ku wa Gatandatu:",
    footer_sunday: "Ku wa Cyumweru:",
    footer_closed: "Bifunguwe",
    footer_emergency_24: "Umunwa: Ifungurwa 24/7",
    footer_email_placeholder: "Andika imeyili yawe",
    footer_subscribe: "Myandikire",
    footer_follow_us: "Turushaka",
    footer_verification: "Ubwigenge bwa RTQF",
    footer_privacy: "Politiki y'Ubwirinzi",
    footer_terms: "Amategeko n'Ibisanzwe",
    footer_cookies: "Politiki y'Imbwa z'Isahani",
    about_title: "Gukemura Ikibazo cy'Ubukene bw'Icyizere mu Bwenge bw'u Rwanda",
    about_lead: "Kuva mu matsinda ya WhatsApp kugeza ku bakozi bahamyawe – Umwuga ubakiye ku bwenge bwa Zero-to-One.",
    hidden_problem: "Ikibazo Cyihishe",
    hidden_problem_text: "Mu iterambere ry'ubwubatsi n'ivugururwa ry'amazu mu Kigali, gushaka umusukura amazi, umunyabwenge mu by'umuriro, cyangwa umubatsi ukiranutse bishobora gusaba gusoma ubutumwa bwinshi bwa WhatsApp cyangwa kwiringira amakuru atahamyawe. Abanyamazu bashobora kugira ibibazo by'akazi kabuhariwe, amateraniro atubahirijwe, ndetse n'umutekano.",
    rtqf_text: "Muri icyo gihe, ibihumbi by'abakozi b'u Rwanda bafite impamyabushobozi za RTQF (Rwanda TVET Qualification Framework), ariko nta nzira yoroshye yo kwerekana ko bakiranutse ku mugaragaro.",
    verification_process: "Uburyo bwacu bwo Kwemeza",
    step1_title: "1. Kugenzura RTQF",
    step1_text: "Buri mukozi ku Umwuga agomba gutanga impamyabushobozi ya RTQF urwego rwa 3 cyangwa hejuru. Tugenzura numero ya serial hamwe n'umuryango uyitanga.",
    step2_title: "2. Kugenzura Imiterere",
    step2_text: "Dukora amakuru y'amashusho kandi tugenzura inyandiko z'akarere aho bishoboka.",
    step3_title: "3. Igipimo cy'Umuryango",
    step3_text: "Abakiriya bagira igipimo ku bubasha bwabo. Gusa abafite igipimo cyiza cyane ni bo bagumana ikimenyetso cya \"Verified\".",
    why_umwuga: "Kuki Umwuga? (Imyumvire ya Zero-to-One)",
    zero_to_one: "Ntituri kopi ya TaskRabbit cyangwa ububiko rusange. Umwuga ugenzura ikibazo cyihariye cy'u Rwanda: icyuho cy'icyizere hagati y'ibisanzwe n'ibisanzwe. Mu guhindura ibyangombwa bya TVET mu buryo bw'ikoranabuhanga no guhuza ahantu ho kubona Mobile Money n'akarere, twubaka isoko rishya aho guhangana n'irindi.",
    umwuga_meaning: "Umwuga bivuze \"ubwenge\" mu Kinyarwanda. Duhubwo ibyo mu gukora ubwenge bugaragara.",
    find_pro_title: "Shaka Umukozi Wahamyawe",
    find_pro_subtitle: "Hitamo ukurikije umwuga, akarere, cyangwa werekana gusa abahamyawe na RTQF.",
    trade: "Umwuga",
    all_trades: "Imyuga Yose",
    district: "Akarere",
    all_districts: "Uturere Twose",
    show_verified: "Wereka gusa Abahamyawe na RTQF",
    apply: "Emeza",
    reset: "Hindura",
    gallery_title: "Imishinga Ishya y'Abakozi Bahamyawe",
    gallery_intro: "Ihindurwa mbere na nyuma rivuye ku muryango wacu uhagarariwe na RTQF.",
    blog_title: "Blog y'Umutekano n'Ubwenge",
    contact_title: "Twandikire Umwuga",
    contact_subtitle: "Ukeneye umukozi vuba? Uzuzuze ifishi kandi tuzaguhuza n'umuhanga wahamyawe mu karere kawe.",
    full_name: "Izina Rizima *",
    name_placeholder: "urugero, Jean de Dieu",
    email: "Imeyili *",
    email_placeholder: "jean@example.com",
    phone: "Numero ya Telefoni (ya Rwanda) *",
    phone_placeholder: "0788123456",
    message: "Ni iki ukeneye? *",
    message_placeholder: "Sobanura akazi...",
    send_request: "Ohereza Ubusabe",
    emergency_contacts: "Aho Kwandikira mu Bihe Byihutirwa"
  },
  fr: {
    home: "Accueil",
    about: "À propos",
    find_pro: "Trouver un Pro",
    gallery: "Galerie",
    blog: "Blog",
    contact: "Contact",
    hero_title: "Trouvez des Artisans Vérifiés à Kigali",
    hero_subtitle: "Plombiers, Électriciens, Maçons – Certifiés RTQF et Fiables",
    loading_time: "Chargement de l'heure de Kigali...",
    select_district: "Sélectionner District",
    select_district_option: "Sélectionner District",
    select_trade: "Sélectionner Métier",
    select_trade_option: "Sélectionner Métier",
    plumber: "Plombier",
    electrician: "Électricien",
    mason: "Maçon",
    search: "Rechercher",
    verified_pros: "Pros Vérifiés de la Semaine",
    footer_text: "© 2026 Umwuga. Connecter le Rwanda avec des Compétences Fiables.",
    footer_quick_links: "Liens Rapides",
    footer_services: "Services",
    footer_contact: "Informations Contact",
    footer_hours: "Heures d'Ouverture",
    footer_newsletter: "Infolettre",
    footer_location: "Kigali, Rwanda",
    footer_available: "Disponible 24h/24",
    footer_weekdays: "Lun-Ven:",
    footer_saturday: "Samedi:",
    footer_sunday: "Dimanche:",
    footer_closed: "Fermé",
    footer_emergency_24: "Urgence: Disponible 24h/24",
    footer_email_placeholder: "Entrez votre email",
    footer_subscribe: "S'abonner",
    footer_follow_us: "Nous Suivre",
    footer_verification: "Certifié RTQF",
    footer_privacy: "Politique de Confidentialité",
    footer_terms: "Conditions Générales",
    footer_cookies: "Politique des Cookies",
    about_title: "Combler le Fossé de Confiance dans les Métiers Qualifiés du Rwanda",
    about_lead: "Des groupes WhatsApp aux professionnels vérifiés – Umwuga est construit sur une idée Zero-to-One.",
    hidden_problem: "Le Problème Caché",
    hidden_problem_text: "Dans le secteur de la construction et de l'amélioration domiciliaire en plein essor à Kigali, trouver un plombier, électricien ou maçon fiable signifie souvent faire défiler d'innombrables messages WhatsApp ou s'appuyer sur des recommandations non vérifiées. Les propriétaires risquent un travail de mauvaise qualité, des rendez-vous manqués et même des dangers pour la sécurité.",
    rtqf_text: "En même temps, des milliers d'artisans rwandais qualifiés détiennent des certifications formelles RTQF (Rwanda TVET Qualification Framework), mais il n'y a pas de moyen facile pour eux de signaler leur fiabilité au public.",
    verification_process: "Notre Processus de Vérification",
    step1_title: "1. Vérification RTQF",
    step1_text: "Chaque professionnel sur Umwuga doit fournir un certificat RTQF valide de niveau 3 ou supérieur. Nous vérifions le numéro de série auprès de l'organisme émetteur.",
    step2_title: "2. Révision des Antécédents",
    step2_text: "Nous effectuons des appels de référence et vérifions les dossiers au niveau du district lorsque possible.",
    step3_title: "3. Évaluation Communautaire",
    step3_text: "Les clients évaluent leur expérience. Seuls les pros constamment bien notés gardent le badge \"Vérifié\".",
    why_umwuga: "Pourquoi Umwuga ? (La Philosophie Zero-to-One)",
    zero_to_one: "Nous ne sommes pas une copie de TaskRabbit ou un répertoire générique. Umwuga traite d'une friction spécifiquement rwandaise : le fossé de confiance informel-formel. En numérisant la vérification des qualifications TVET et en localisant l'interface pour Mobile Money et la navigation par district, nous créons un nouveau marché plutôt que de concurrencer un existant.",
    umwuga_meaning: "Umwuga signifie \"profession\" en kinyarwanda. Nous honorons cela en rendant le professionnalisme visible.",
    find_pro_title: "Trouver un Professionnel Vérifié",
    find_pro_subtitle: "Filtrer par métier, district, ou afficher uniquement les experts certifiés RTQF.",
    trade: "Métier",
    all_trades: "Tous les Métiers",
    district: "District",
    all_districts: "Tous les Districts",
    show_verified: "Afficher uniquement RTQF Vérifié",
    apply: "Appliquer",
    reset: "Réinitialiser",
    gallery_title: "Projets Récents par Pros Vérifiés",
    gallery_intro: "Transformations avant-après de notre communauté certifiée RTQF.",
    blog_title: "Blog Sécurité et Compétences",
    contact_title: "Contacter Umwuga",
    contact_subtitle: "Besoin d'un pro en urgence ? Remplissez le formulaire et nous vous connecterons avec un expert vérifié dans votre district.",
    full_name: "Nom Complet *",
    name_placeholder: "ex., Jean de Dieu",
    email: "Email *",
    email_placeholder: "jean@example.com",
    phone: "Numéro de Téléphone (Rwandais) *",
    phone_placeholder: "0788123456",
    message: "De quel service avez-vous besoin ? *",
    message_placeholder: "Décrivez le travail...",
    send_request: "Envoyer la Demande",
    emergency_contacts: "Contacts d'Urgence"
  },
  sw: {
    home: "Nyumbani",
    about: "Kuhusu",
    find_pro: "Tafuta Mtaalamu",
    gallery: "Picha",
    blog: "Blogu",
    contact: "Wasiliana",
    hero_title: "Tafuta Wafanyakazi Walioidhinishwa huko Kigali",
    hero_subtitle: "Mafundi bomba, Mafundi umeme, Wajenzi – Walioidhinishwa na RTQF na Kuaminika",
    loading_time: "Inapakia wakati wa Kigali...",
    select_district: "Chagua Wilaya",
    select_district_option: "Chagua Wilaya",
    select_trade: "Chagua Kazi",
    select_trade_option: "Chagua Kazi",
    plumber: "Fundi bomba",
    electrician: "Fundi umeme",
    mason: "Mjenzi",
    search: "Tafuta",
    verified_pros: "Wataalamu Walioidhinishwa Wiki Hii",
    footer_text: "© 2026 Umwuga. Kuunganisha Rwanda na Ujuzi wa Kuaminika.",
    footer_quick_links: "Kiungo Haraka",
    footer_services: "Huduma",
    footer_contact: "Habari za Wasiliano",
    footer_hours: "Saa za Kufungua",
    footer_newsletter: "Jarida la Habari",
    footer_location: "Kigali, Rwanda",
    footer_available: "Inayopatikana 24/7",
    footer_weekdays: "Jumla-Ijumaa:",
    footer_saturday: "Jumamosi:",
    footer_sunday: "Jumapili:",
    footer_closed: "Imefungwa",
    footer_emergency_24: "Dharura: Inayopatikana 24/7",
    footer_email_placeholder: "Ingiza barua pepe yako",
    footer_subscribe: "Jiandikishe",
    footer_follow_us: "Tufuate",
    footer_verification: "Iliyothibitishwa na RTQF",
    footer_privacy: "Sera ya Faragha",
    footer_terms: "Masharti na Hali",
    footer_cookies: "Sera ya Cookies",
    about_title: "Kujaza Pengo la Uaminifu katika Ufundi wa Rwanda",
    about_lead: "Kutoka vikundi vya WhatsApp hadi wataalamu walioidhinishwa – Umwuga imejengwa juu ya mtazamo wa Zero-to-One.",
    hidden_problem: "Tatizo Lililofichwa",
    hidden_problem_text: "Katika sekta ya ujenzi na uboreshaji wa nyumba inayostawi huko Kigali, kupata fundi bomba, fundi umeme, au mjenzi anayeaminika mara nyingi inamaanisha kusoma ujumbe mwingi wa WhatsApp au kutegemea maneno ya mdomo yasiyothibitishwa. Wamiliki wa nyumba wanahatarisha kazi duni, miadi iliyokosa, na hata hatari za usalama.",
    rtqf_text: "Wakati huo huo, maelfu ya wafanyakazi wenye ujuzi wa Rwanda wanashikilia cheti rasmi za RTQF (Rwanda TVET Qualification Framework), lakini hakuna njia rahisi kwao kuonyesha uaminifu wao kwa umma.",
    verification_process: "Mchakato Wetu wa Uthibitishaji",
    step1_title: "1. Ukaguzi wa RTQF",
    step1_text: "Kila mtaalamu kwenye Umwuga lazima atoe cheti halali ya RTQF ya kiwango cha 3 au zaidi. Tunathibitisha nambari ya serial na mtoa.",
    step2_title: "2. Ukaguzi wa Historia",
    step2_text: "Tunafanya simu za marejeo na kuangalia rekodi za kiwango cha wilaya inapowezekana.",
    step3_title: "3. Ukadiriaji wa Jamii",
    step3_text: "Wateja wanapima uzoefu wao. Ni wataalamu walio na alama ya juu tu ndio wanabaki na beji ya \"Iliyothibitishwa\".",
    why_umwuga: "Kwa nini Umwuga? (Falsafa ya Zero-to-One)",
    zero_to_one: "Sisi sio nakala ya TaskRabbit au saraka ya jumla. Umwuga inashughulikia mgongano wa kipekee wa Rwanda: pengo la uaminifu kati ya rasmi na rasmi. Kwa kubadilisha uthibitishaji wa sifa za TVET kuwa dijitali na kubinafsisha kiolesura kwa Mobile Money na urambazaji wa wilaya, tunaunda soko mpya badala ya kushindana na lililopo.",
    umwuga_meaning: "Umwuga inamaanisha \"ujuzi\" katika Kinyarwanda. Tunaiheshimu hiyo kwa kufanya ufundi uonekane.",
    find_pro_title: "Tafuta Mtaalamu Aliyeidhinishwa",
    find_pro_subtitle: "Chuja kwa kazi, wilaya, au onyesha tu wataalamu walioidhinishwa na RTQF.",
    trade: "Kazi",
    all_trades: "Kazi Zote",
    district: "Wilaya",
    all_districts: "Wilaya Zote",
    show_verified: "Onyesha Iliyothibitishwa na RTQF Tu",
    apply: "Tumia",
    reset: "Weka upya",
    gallery_title: "Miradi Mpya ya Wataalamu Walioidhinishwa",
    gallery_intro: "Mabadiliko ya kabla na baada kutoka jamii yetu iliyoidhinishwa na RTQF.",
    blog_title: "Blogu ya Usalama na Ujuzi",
    contact_title: "Wasiliana na Umwuga",
    contact_subtitle: "Unahitaji mtaalamu haraka? Jaza fomu na tutakuunganisha na mtaalamu aliyeidhinishwa katika wilaya yako.",
    full_name: "Jina Kamili *",
    name_placeholder: "mfano, Jean de Dieu",
    email: "Barua pepe *",
    email_placeholder: "jean@example.com",
    phone: "Nambari ya Simu (ya Rwanda) *",
    phone_placeholder: "0788123456",
    message: "Unahitaji huduma gani? *",
    message_placeholder: "Eleza kazi...",
    send_request: "Tuma Ombi",
    emergency_contacts: "Mawasiliano ya Dharura"
  },
  zh: {
    home: "首页",
    about: "关于",
    find_pro: "找专家",
    gallery: "画廊",
    blog: "博客",
    contact: "联系",
    hero_title: "在基加利找到经过验证的工人",
    hero_subtitle: "水管工、电气工、石匠 – RTQF认证且可信",
    loading_time: "加载基加利时间...",
    select_district: "选择区",
    select_district_option: "选择区",
    select_trade: "选择行业",
    select_trade_option: "选择行业",
    plumber: "水管工",
    electrician: "电气工",
    mason: "石匠",
    search: "搜索",
    verified_pros: "本周验证专家",
    footer_text: "© 2026 Umwuga。连接卢旺达与可信技能。",
    footer_quick_links: "快速链接",
    footer_services: "服务",
    footer_contact: "联系信息",
    footer_hours: "营业时间",
    footer_newsletter: "新闻通讯",
    footer_location: "卢旺达基加利",
    footer_available: "24/7 可用",
    footer_weekdays: "周一-周五:",
    footer_saturday: "周六:",
    footer_sunday: "周日:",
    footer_closed: "已关闭",
    footer_emergency_24: "紧急情况：24/7 可用",
    footer_email_placeholder: "输入您的电子邮件",
    footer_subscribe: "订阅",
    footer_follow_us: "关注我们",
    footer_verification: "RTQF验证",
    footer_privacy: "隐私政策",
    footer_terms: "条款和条件",
    footer_cookies: "Cookie政策",
    about_title: "弥合卢旺达熟练工信任差距",
    about_lead: "从WhatsApp群组到验证专业人士 – Umwuga建立在零到一的洞见上。",
    hidden_problem: "隐藏问题",
    hidden_problem_text: "在基加利蓬勃发展的建筑和家居改善部门，找到可靠的水管工、电气工或石匠往往意味着滚动浏览无数WhatsApp群消息或依赖未经验证的口头推荐。房主面临劣质工作、错过约会，甚至安全隐患。",
    rtqf_text: "同时，数千名卢旺达熟练技术人员持有正式RTQF（卢旺达TVET资格框架）认证，但他们没有简单的方法向公众表明自己的可靠性。",
    verification_process: "我们的验证过程",
    step1_title: "1. RTQF检查",
    step1_text: "Umwuga上的每位专业人士必须提供有效的RTQF 3级或以上证书。我们通过颁发机构验证序列号。",
    step2_title: "2. 背景审查",
    step2_text: "我们进行参考电话并尽可能检查区级记录。",
    step3_title: "3. 社区评分",
    step3_text: "客户对他们的体验进行评分。只有持续高评分的专业人士才能保留\"验证\"徽章。",
    why_umwuga: "为什么选择Umwuga？（零到一哲学）",
    zero_to_one: "我们不是TaskRabbit或通用目录的复制品。Umwuga解决了独特的卢旺达摩擦：非正式-正式信任差距。通过数字化TVET资格验证并本地化移动支付和区导航界面，我们创造新市场而不是竞争现有市场。",
    umwuga_meaning: "Umwuga在基尼亚卢旺达语中意味着\"专业\"。我们通过使专业性可见来尊重这一点。",
    find_pro_title: "找到验证专业人士",
    find_pro_subtitle: "按行业、区过滤，或仅显示RTQF认证专家。",
    trade: "行业",
    all_trades: "所有行业",
    district: "区",
    all_districts: "所有区",
    show_verified: "仅显示RTQF验证",
    apply: "应用",
    reset: "重置",
    gallery_title: "验证专家近期项目",
    gallery_intro: "我们RTQF认证社区的改造前后。",
    blog_title: "安全与技能博客",
    contact_title: "联系Umwuga",
    contact_subtitle: "紧急需要专家？填写表格，我们将为您连接区内验证专家。",
    full_name: "全名 *",
    name_placeholder: "例如，Jean de Dieu",
    email: "邮箱 *",
    email_placeholder: "jean@example.com",
    phone: "电话号码（卢旺达）*",
    phone_placeholder: "0788123456",
    message: "您需要什么服务？*",
    message_placeholder: "描述工作...",
    send_request: "发送请求",
    emergency_contacts: "紧急联系方式"
  }
};

// -------------------------------------------------
// FEATURE A: REAL‑TIME CLOCK & EMERGENCY MODAL
// -------------------------------------------------
function updateKigaliClock() {
    const clockEl = document.getElementById('realTimeClock');
    if (!clockEl) return;
    
    const now = new Date();
    // Kigali is UTC+2 (no DST)
    const options = { timeZone: 'Africa/Kigali', hour12: false,
                      hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const timeStr = new Intl.DateTimeFormat('en-RW', options).format(now);
    clockEl.textContent = `Kigali Time: ${timeStr}`;
    
    // Emergency modal trigger: 18:00–06:00
    const hours = now.getHours();
    const modal = document.getElementById('emergencyModal');
    if (modal && (hours >= 18 || hours < 6)) {
        if (!sessionStorage.getItem('emergencyModalShown')) {
            modal.style.display = 'flex';
            sessionStorage.setItem('emergencyModalShown', 'true');
        }
    }
}
setInterval(updateKigaliClock, 1000);
window.addEventListener('DOMContentLoaded', updateKigaliClock);

// Modal close logic
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('emergencyModal');
    const closeBtn = document.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => modal.style.display = 'none');
    }
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });
});

// -------------------------------------------------
// FEATURE B: IMAGE CAROUSEL (Home)
// -------------------------------------------------
const pros = [
    { name: 'Jean Bosco M.', trade: 'Master Plumber', district: 'Gasabo',
      verified: true, image: 'images/profile1.jpg' },
    { name: 'Grace Uwase', trade: 'Electrical Engineer', district: 'Kicukiro',
      verified: true, image: 'images/profile2.jpg' },
    { name: 'Eric Nsengimana', trade: 'Masonry Specialist', district: 'Nyarugenge',
      verified: true, image: 'images/profile3.jpg' }
];

let currentSlide = 0;

function buildCarousel() {
    const slidesContainer = document.getElementById('carouselSlides');
    const dotsContainer = document.getElementById('carouselDots');
    if (!slidesContainer) return;
    
    slidesContainer.innerHTML = pros.map(pro => `
        <div class="carousel-slide">
            <img src="${pro.image}" alt="${pro.name} – ${pro.trade}" loading="lazy">
            <div class="slide-caption">
                <h4>${pro.name}</h4>
                <p>${pro.trade} · ${pro.district}</p>
                <span class="verified-badge"><i class="fas fa-shield-alt"></i> RTQF Verified</span>
            </div>
        </div>
    `).join('');
    
    if (dotsContainer) {
        dotsContainer.innerHTML = pros.map((_, idx) => 
            `<span class="dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></span>`
        ).join('');
    }
    updateCarouselPosition();
}

function updateCarouselPosition() {
    const slides = document.querySelector('.carousel-slides');
    if (slides) slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function nextSlide() { currentSlide = (currentSlide + 1) % pros.length; updateCarouselPosition(); }
function prevSlide() { currentSlide = (currentSlide - 1 + pros.length) % pros.length; updateCarouselPosition(); }

document.addEventListener('DOMContentLoaded', () => {
    buildCarousel();
    
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('dot')) {
            currentSlide = parseInt(e.target.dataset.index);
            updateCarouselPosition();
        }
    });
    
    setInterval(nextSlide, 5000); // auto‑advance
});

// -------------------------------------------------
// HAMBURGER MENU (Mobile)
// -------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
});

// -------------------------------------------------
// FEATURE C: SERVICES FILTERING
// -------------------------------------------------
const techniciansDB = [
    { name: 'Jean Bosco M.', trade: 'plumber', verified: true, district: 'gasabo', rating: 4.9,
      image: 'images/profile1.jpg' },
    { name: 'Grace Uwase', trade: 'electrician', verified: true, district: 'kicukiro', rating: 5.0,
      image: 'images/profile2.jpg' },
    { name: 'Eric Nsengimana', trade: 'mason', verified: true, district: 'nyarugenge', rating: 4.8,
      image: 'images/profile3.jpg' },
    { name: 'Peter Kalisa', trade: 'plumber', verified: false, district: 'gasabo', rating: 4.5,
      image: 'images/profile4.jpg' },
    { name: 'Alice Mukamana', trade: 'electrician', verified: true, district: 'gasabo', rating: 4.7,
      image: 'images/profile2.jpg' },
    { name: 'David Rukundo', trade: 'mason', verified: false, district: 'kicukiro', rating: 4.6,
      image: 'images/profile3.jpg' }
];

function renderTechnicians(filteredArray) {
    const grid = document.getElementById('techGrid');
    if (!grid) return;
    
    if (filteredArray.length === 0) {
        grid.innerHTML = `<p class="no-results"><i class="fas fa-search"></i> No professionals match your filters. Try adjusting the criteria.</p>`;
        return;
    }
    
    grid.innerHTML = filteredArray.map(tech => `
        <div class="tech-card">
            <img src="${tech.image}" alt="${tech.name}" loading="lazy">
            <div class="tech-info">
                <h4>${tech.name}</h4>
                <p><i class="fas fa-tools"></i> ${tech.trade.charAt(0).toUpperCase() + tech.trade.slice(1)}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${tech.district.charAt(0).toUpperCase() + tech.district.slice(1)}</p>
                <div class="rating">${'★'.repeat(Math.floor(tech.rating))} ${tech.rating}</div>
                ${tech.verified ? '<span class="verified-badge"><i class="fas fa-shield-alt"></i> RTQF Verified</span>' 
                                : '<span class="unverified-badge"><i class="fas fa-clock"></i> Pending verification</span>'}
                <button class="btn-primary" style="margin-top:15px; width:100%;">Contact</button>
            </div>
        </div>
    `).join('');
}

function filterTechnicians() {
    const trade = document.getElementById('tradeFilter')?.value;
    const district = document.getElementById('districtFilter')?.value;
    const verifiedOnly = document.getElementById('verifiedCheckbox')?.checked;
    
    let filtered = techniciansDB;
    if (trade) filtered = filtered.filter(t => t.trade === trade);
    if (district) filtered = filtered.filter(t => t.district === district);
    if (verifiedOnly) filtered = filtered.filter(t => t.verified === true);
    
    renderTechnicians(filtered);
}

function resetFilters() {
    document.getElementById('tradeFilter').value = '';
    document.getElementById('districtFilter').value = '';
    document.getElementById('verifiedCheckbox').checked = false;
    renderTechnicians(techniciansDB);
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('techGrid')) {
        renderTechnicians(techniciansDB);
        document.getElementById('applyFilterBtn')?.addEventListener('click', filterTechnicians);
        document.getElementById('resetFilterBtn')?.addEventListener('click', resetFilters);
    }
});

// -------------------------------------------------
// FEATURE D: CONTACT FORM VALIDATION
// -------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const message = document.getElementById('message');
        
        // Reset errors
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        
        if (!name.value.trim()) {
            document.getElementById('nameError').textContent = 'Full name is required.';
            isValid = false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            document.getElementById('emailError').textContent = 'Please enter a valid email.';
            isValid = false;
        }
        
        // Rwandan phone validation: starts with 078/072/073, 10 digits
        const phoneRegex = /^(?:\+250|0)?(7[238]\d{7})$/;
        const cleanPhone = phone.value.replace(/\s+/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            document.getElementById('phoneError').textContent = 'Nimero ya telefone itari yo. Valid formats: 0788123456, +250788123456.';
            isValid = false;
        }
        
        if (message.value.trim().length < 10) {
            document.getElementById('messageError').textContent = 'Please describe your need (at least 10 characters).';
            isValid = false;
        }
        
        if (isValid) {
            alert(' Murakoze! Your request has been sent. A verified pro will contact you within 2 hours.');
            form.reset();
        }
    });
});

// -------------------------------------------------
// DARK/LIGHT MODE TOGGLE
// -------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
    });
});

// -------------------------------------------------
// INTERNATIONALIZATION (i18n)
// -------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const languageSelect = document.getElementById('language-select');
    if (!languageSelect) return;

    // Get saved language or default to 'en'
    const currentLang = localStorage.getItem('language') || 'en';
    languageSelect.value = currentLang;
    updateLanguage(currentLang);

    // Change language on select
    languageSelect.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        localStorage.setItem('language', selectedLang);
        updateLanguage(selectedLang);
    });

    // Newsletter Form Handler
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email) {
                // Show success message
                const originalText = newsletterForm.querySelector('button').textContent;
                newsletterForm.querySelector('button').textContent = '✓ Subscribed!';
                newsletterForm.querySelector('button').style.background = '#4CAF50';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    newsletterForm.reset();
                    newsletterForm.querySelector('button').textContent = originalText;
                    newsletterForm.querySelector('button').style.background = 'var(--accent)';
                }, 2000);
            }
        });
    }

    // Hero Search Bar Handler
    const searchBtn = document.getElementById('searchBtn');
    const districtSelect = document.getElementById('districtSelect');
    const tradeSelect = document.getElementById('tradeSelect');
    
    if (searchBtn && districtSelect && tradeSelect) {
        searchBtn.addEventListener('click', () => {
            const district = districtSelect.value || '';
            const trade = tradeSelect.value || '';
            
            // Build URL with parameters
            let url = 'services.html';
            const params = [];
            
            if (district) params.push(`district=${encodeURIComponent(district)}`);
            if (trade) params.push(`trade=${encodeURIComponent(trade)}`);
            
            if (params.length > 0) {
                url += '?' + params.join('&');
            }
            
            // Redirect to services page
            window.location.href = url;
        });
    }
});

function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
}