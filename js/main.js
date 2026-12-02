/* ==========================================================================
   Rhadeya Setiawan Executive Portfolio — Interactive & Bilingual Controller
   ========================================================================== */

(() => {
  "use strict";

  const TRANSLATIONS = {
    en: {
      nav_brand_sub: "SCIENTIFIC REGULATORY & STRATEGIC ADVISORY",
      nav_about: "About",
      nav_advisory: "Advisory",
      nav_career: "Track Record",
      nav_leadership: "Leadership",
      nav_insights: "Insights",
      nav_cv: "Executive CV",
      nav_contact: "Contact Us",

      hero_eyebrow: "EST. MCMXCVII · JAKARTA & ASEAN",
      hero_title: "The Architect<br /><em>of</em> Regulatory<br />Authority.",
      hero_subtitle:
        "Redefining market entry and scientific leadership across ASEAN—bridging 28+ years of C-suite stewardship at L'Oréal, GSK, and Coca-Cola with strategic advisory in Indonesia.",
      hero_cta_primary: "Start a Strategic Conversation",
      hero_cta_secondary: "Explore Career Journey",

      proven_eyebrow: "PROVEN AT SCALE",
      proven_thesis:
        "A disciplined approach to scientific governance and market entry, steering multi-category portfolios across beauty, consumer healthcare, and FMCG through regulatory intelligence and commercial precision.",
      proven_cta: "Learn About My Journey",
      metric_1: "Years Cross-Sector Executive & Quality Leadership",
      metric_2: "Tier-1 Global MNCs (L'Oréal, GSK, Coca-Cola)",
      metric_3: "Local & Overseas Plants Halal/Quality Certified",
      metric_4: "Regulated Industry Verticals Steered",
      trust_caption: "Stewardship & Institutional Affiliations",

      advisory_eyebrow: "CURRENT VENTURES",
      badge_1_role: "Founder & Managing Partner",
      badge_1_meta: "Nov 2024 – Current · Jakarta",
      badge_2_role: "Korea–Indonesia Partner",
      badge_2_meta: "Korean Business Entry Support",
      badge_3_role: "Strategic Advisor",
      badge_3_meta: "Packaging & Sustainability",
      badge_4_role: "Senior Committee",
      badge_4_meta: "Health & Beauty Association",

      advisory_heading: "The Strategic Framework <em>for</em> Indonesian Market Entry",
      advisory_lead:
        "Through PT Suwargo Nobel Raya and cross-border advisory mandates, I partner with international brands, investors, and industrial leaders to move seamlessly from regulatory licensing to shelf execution.",

      pillar_1_title: "Regulatory & Market-Entry Pathway",
      pillar_1_tag: "APPROVE · BKPM · BPOM · BPJPH",
      pillar_1_desc:
        "Structuring corporate licensing via Risk-Based OSS (BKPM/NIB), accelerating BPOM product registration (including the 90-working-day reliance pathway), designing Halal certification roadmaps (BPJPH/MUI), and ensuring compliance with Kemenkes, Komdigi, advertising, and pharmacovigilance mandates.",
      pillar_2_title: "Cross-Border B2B & Channel Partnerships",
      pillar_2_tag: "PARTNER · KOSME KOREA · DISTRIBUTORS",
      pillar_2_desc:
        "Working directly in partnership with KOSME (Korea SMEs and Startups Agency) and B2B forums by KITA in Seoul to enable Korean beauty, oral care, and healthcare companies to establish vetted local distributors, pharmaceutical wholesalers (PBF), modern retail listings, and official marketplace storefronts.",
      pillar_3_title: "Go-to-Market & O2O AI Packaging",
      pillar_3_tag: "LAUNCH · CLINICAL CLAIMS · WHATSAPP AI",
      pillar_3_desc:
        "Executing focused city or channel pilot launches tracked by P&L and KPIs from day one—augmented by clinical claim substantiation and next-generation O2O packaging connecting physical QR shelf labels directly to a WhatsApp AI Beauty & Healthcare Advisor.",
      pillar_4_title: "Sustainable Packaging & Sourcing",
      pillar_4_tag: "SOURCE & ADVISE · VALUPAK · NATURAL INPUTS",
      pillar_4_desc:
        "Serving as Strategic Advisor to PT Valupak Rekatama on packaging innovation, EPR environmental sustainability readiness, and industrial cost-saving initiatives—paired with Indonesian natural raw-material sourcing, supplier qualification, and export facilitation.",

      spot_1_eyebrow: "PORTFOLIO & O2O INNOVATION",
      spot_1_title: "Consumer Healthcare & WhatsApp AI Packaging",
      spot_1_text:
        "Bridging pharmacy POS displays and smart QR product labels directly into a zero-app WhatsApp AI Advisor for verified dosage, suitability, and personalized skin-health guidance.",
      spot_2_eyebrow: "KOREA–INDONESIA CORRIDOR",
      spot_2_title: "KOSME & KITA Seoul B2B Execution",
      spot_2_text:
        "On-the-ground feasibility, buyer matching, and regulatory readiness supporting Korean SMEs and specialty brands entering Indonesia's US$10B+ beauty and health market.",

      manifesto_eyebrow: "EXECUTIVE PHILOSOPHY",
      manifesto_quote:
        "&ldquo;Indonesia is an opportunity — <em>not an automatic success.</em> Enduring market leadership is forged where scientific rigor, regulatory trust, and disciplined execution converge.&rdquo;",
      manifesto_attrib:
        "RHADEYA SETIAWAN — FOUNDER & MANAGING PARTNER, PT SUWARGO NOBEL RAYA",

      career_eyebrow: "CAREER ARCHITECTURE",
      career_rail_note:
        "1997 – 2026: From US manufacturing quality engineering to C-suite scientific and regulatory stewardship across ASEAN.",
      career_heading: "Three Decades <em>of</em> Institutional Stewardship",
      career_lead:
        "Select any chapter below to examine verified regulatory breakthroughs, Halal governance systems, and commercial scale-ups.",
      career_expand_all: "Expand All Chapters",
      career_collapse_all: "Collapse All",

      c1_period: "Jan 2019 – Jun 2026",
      c1_role: "Chief Scientific & Regulatory Affairs Officer · ASEAN VP Scientific Affairs",
      c1_h1_t: "Iconic Brand Launches in Indonesia",
      c1_h1_d:
        "Directed regulatory compliance and scientific positioning to spearhead Indonesian launches of global dermocosmetic & beauty leaders including La Roche-Posay, CeraVe, 3CE, and Dr. G.",
      c1_h2_t: "ASEAN Scientific Diplomacy (2021–2023)",
      c1_h2_d:
        "Served as ASEAN Vice President – Scientific Affairs at the ASEAN Cosmetics Association, representing regional industry in ACSB and ASEAN Bilateral Meetings.",
      c1_h3_t: "Power BI Intelligence & Emerging Claims",
      c1_h3_d:
        "Deployed Power BI regulatory dashboards for executive risk mitigation; partnered early with R&I and Marketing on Mental Wellness, Acne, Inclusivity, Green Sciences, and Microbiome claims plus KOL/Influencer digital guardrails.",
      c1_h4_t: "PERDOSKI–UI Research Grant & EU Advocacy",
      c1_h4_d:
        "Led the L'Oréal Hair & Skin Research Grant with PERDOSKI & Universitas Indonesia; initiated EuroCham–BPOM–EU Commission webinars on CMR/contaminant testing and UMKM digital capacity programs with PERKOSMI & Kemenperin.",

      c2_role: "Head of Regulatory Affairs & Indonesia Leadership Team Member",
      c2_h1_t: "Historic Panadol Halal Breakthrough & 11 Plants",
      c2_h1_d:
        "Made Panadol the first Halal-certified branded paracetamol medicine in Indonesia. Established HAS 23000 (LPPOM MUI) across 11 local and overseas toll-manufacturing/supplier facilities in India, Malaysia, Thailand, Ireland, and Indonesia.",
      c2_h2_t: "Presidential-Level Investment Facilitation",
      c2_h2_d:
        "Navigated Ministry of Trade import rules during manufacturing site transfers and supported BKPM in arranging a strategic meeting between President Joko Widodo and the GSK CEO in London.",
      c2_h3_t: "Multi-Category Portfolio & BPOM Panel Shift",
      c2_h3_d:
        "Managed registrations and TVC claim approvals across OTC drugs (Panadol, Voltaren), oral care (Sensodyne), medical devices (Polident), cosmetics (Physiogel), supplements (Scott's Emulsion), and nutrition (Horlicks)—securing breakthrough claims that shifted BPOM scientific panel perspectives.",
      c2_h4_t: "E2E Supply Chain Audit & Public Health",
      c2_h4_d:
        "Led the 2013 Corporate Manufacturing Internal Audit (MIA) for End-to-End Supply Chain to a 'Pass' result; coordinated pediatric micronutrient FGDs and the SUN Movement with Kemenkes, IDAI, PERSAGI, and BPOM.",

      c3_role: "Scientific Regulatory Affairs & Product Commercialisation Manager",
      c3_h1_t: "National 'Single MD' BPOM Exemption",
      c3_h1_d:
        "Led the industry association to win a landmark BPOM exemption granting one product registration number (Single MD) across all CCAI bottling plants—drastically reducing costs and speeding NPD launches.",
      c3_h2_t: "2004 National Sweetener Regulation Reform",
      c3_h2_d:
        "Partnered with the Low Calorie Control Council (USA) to deliver scientific evidence to BPOM, expanding approved sweeteners in Indonesia from 4 to 13 with broader application.",
      c3_h3_t: "Commercialization Across Indonesia & PNG",
      c3_h3_d:
        "Launched Fanta Lemon with Vitamin C, Minute Maid Pulpy Orange, Frestea, Powerade (hypotonic/isotonic/hypertonic), energy drinks, and Coca-Cola Zero; shifted PNG beverage base sourcing from Europe to the Jakarta plant.",
      c3_h4_t: "BPOM Official Advisor & Task Force Member",
      c3_h4_d:
        "Appointed by BPOM RI as Advisor for ISO Certification and Member of the Food Additives Task Force alongside ASRIM, GAPPMI, IPB SEAFAST Centre, UI, and ILSI.",

      c4_role: "Quality Assurance Manager",
      c4_h1_t: "Top 30 Global Coca-Cola Operation (2002)",
      c4_h1_d:
        "Achieved The Coca-Cola Quality System (TCCQS) Phase III Certification & Trophy—ranking Jakarta #30 out of ~1,300 Coca-Cola operations worldwide and #8 among 27 global concentrate plants.",
      c4_h2_t: "ISO 17025 Lab & SPC Supplier Audits",
      c4_h2_d:
        "Earned the highest rating for the ISO 17025 QA laboratory in the 2002 TCCQS audit while leading local ingredient/packaging supplier audits and operator SPC process-improvement teams.",

      c5_role: "Senior Quality Engineer (Mattel) · Quality Analyst Intern (Maytag USA)",
      c5_h1_t: "#1 SPC Quality System Audit at PT Mattel",
      c5_h1_d:
        "Established quality specifications for Barbie doll parts, deployed SPC and Design of Experiment (DoE) across rotocast/injection moulding lines, managed ISO 9000, and won Best Champion in 'Build on Basic'.",
      c5_h2_t: "US Engineering Mentorship at Maytag",
      c5_h2_d:
        "Implemented Taguchi & Shainin (Motorola) quality improvement methodologies in Herrin, Illinois—collaborating with quality pioneer Keki R. Bhote (author of World Class Quality) and IRCA lead auditor Dr. Marion E. Hall.",

      leader_eyebrow: "TRIPLE-HELIX LEADERSHIP",
      bio_quote:
        "&ldquo;Can-do attitude, strong confidence yet optimistic to share positive values and influence the network.&rdquo;",
      bio_text:
        "Trained as an Applied Physicist at Universitas Indonesia and a Manufacturing Systems Engineer in the United States, my career has centered on uniting three worlds that rarely speak the same language: multinational R&D teams, national regulators, and academic medical researchers. Today, I also serve on the UI Alumni Board bridging industry–university innovation.",
      edu_ms_deg: "M.S. in Manufacturing System",
      edu_bs_deg: "B.S. in Applied Physics",
      bio_caption_role: "Jakarta, Indonesia · 28+ Years Experience",

      gallery_heading: "Government, Academic <em>&amp;</em> Global Engagements",
      gallery_sub: "Click any photograph to view full engagement details.",
      filter_all: "All",
      filter_gov: "Government & Policy",
      filter_acad: "Academic & Medical",
      filter_global: "Global B2B & Associations",

      gal_1_cat: "GOVERNMENT DIPLOMACY",
      gal_1_title: "Coordinating Ministry for Economic Affairs",
      gal_1_desc: "High-level ministerial engagement celebrating L'Oréal Indonesia's 45-year milestone and portfolio expansion.",
      gal_2_cat: "MINISTERIAL POLICY",
      gal_2_title: "Minister of Industry — Halal Indo",
      gal_2_desc: "Advancing national cosmetic & industrial competitiveness alongside the Ministry of Industry.",
      gal_3_cat: "REGULATORY AUTHORITY",
      gal_3_title: "Indonesia FDA (BPOM RI) Leadership",
      gal_3_desc: "Sustained scientific collaboration with BPOM Chairman and Deputies to modernize regulatory frameworks.",
      gal_4_cat: "INTERNATIONAL CONFERENCE",
      gal_4_title: "Keynote Speaker — The 8th ISMART 2023",
      gal_4_desc: "Bridging applied science and commercial innovation for international academics at FMIPA UI.",
      gal_5_cat: "ACADEMIC BRIDGE",
      gal_5_title: "UI, UGM & Universitas Pertamina",
      gal_5_desc: "Guest lectures, International Summer Course, and PERDOSKI–UI Hair & Skin Research Grant jury stewardship.",
      gal_6_cat: "INDUSTRY ASSOCIATION",
      gal_6_title: "APK2I Halal Regulatory Forum 2026",
      gal_6_desc: "Guiding health and beauty entrepreneurs through BPJPH Halal implementation ahead of the 2028 mandate.",

      dist_eyebrow: "DISTINCTIONS & INSIGHTS",
      dist_heading: "Honors, Trophies <em>&amp;</em> Regulatory Intelligence",
      aw_1_t: "Highest Performance Rating in Southeast Asia (SEA)",
      aw_2_t: "Global Regulatory Affairs Recognition Award",
      aw_2_m: "Global GSK — Resilience bridging business and key external stakeholders for all Indonesia innovation projects",
      aw_3_t: "Global Rara Award & GSK Trophy",
      aw_3_m: "Global GSK Consumer Healthcare — Highest contribution securing imported finished products amid regulatory change",
      aw_4_t: "Special Recognition & Trophy from Badan POM RI",
      aw_4_m: "BPOM RI — Inspiring & training BPOM staff on ISO 9000:2000 & GMP through SAI Global certification",
      aw_5_t: "TCCQS Phase III Trophy (#30 Global / #8 Concentrate Plant) & Best QA Lab 17025",
      aw_6_t: "Two Executive Committee Awards & Repeated Highest Appraisal Ratings",
      aw_7_t: "Best Champion 'Build on Basic' & #1 SPC Quality System Audit Result",
      tr_bpom: "BPOM RI Trophy (2005)",
      tr_gsk: "GSK Global Trophy (2013)",
      tr_coke: "Coca-Cola Executive & TCCQS Global Trophies",

      briefs_eyebrow: "SUWARGO 2026–2028 MARKET INTELLIGENCE",
      b1_k: "MACRO & DIGITAL DEMAND",
      b1_t: "Online-Led Growth & City Clusters",
      b1_1: "Indonesia Q3 2026 Real GDP +5.47% y/y with US$119B digital economy (+16% y/y).",
      b1_2: "Online beauty reached Rp42.5T in H1 2026 (+20.8% y/y); beauty supplements surged +41%.",
      b1_3: "South Jakarta (#1) and Jabodetabek lead non-food purchasing power alongside digital-ready Yogyakarta & Bali.",
      b2_k: "COMPLIANCE TIMELINE 2026–2028",
      b2_t: "Navigating BPOM & BPJPH Clocks",
      b2_1: "BPOM Reg. 23/2025 cuts reliance drug review to 90 working days (from 120 WD).",
      b2_2: "Pharmacovigilance (Reg. 4/2026, Feb 2027) & Promotion/Ads (Reg. 7/2026, Apr 2027) tighten post-market rules.",
      b2_3: "Mandatory Nutri-Level for beverages (Jun 2028) & Halal for cosmetics/supplements (Oct 2028).",
      b3_k: "DISCIPLINED ENTRY MODEL",
      b3_t: "3-Gate Capital Discipline",
      b3_1: "Gate 1 — Validate (~90 days): Test online or via vetted distributor; prove unit economics after fees & FX.",
      b3_2: "Gate 2 — Establish: Local entity (OSS-RBA), BPOM dossier, Halal plan, & Permendag 19/2026 compliance.",
      b3_3: "Gate 3 — Scale: Release local manufacturing or JV capex once TKDN & trigger thresholds hold.",

      beyond_eyebrow: "BEYOND THE BOARDROOM",
      beyond_heading: "Harmony <em>in</em> Music &amp; Culinary Craft",
      beyond_lead:
        "Outside regulatory councils and executive boardrooms, creative discipline continues on stage as a live keyboardist and in the kitchen through local culinary craft.",
      p1_tag: "LIVE MUSICIAN",
      p1_title: "Stage Keyboardist & Ensemble",
      p1_desc:
        "Performing live across corporate galas and intimate recitals on Yamaha PSR-SX900 and Roland digital pianos in full-band arrangements.",
      p2_tag: "DUET & CULINARY VENTURE",
      p2_title: "Classical Duets & 'nCef-Wan'",
      p2_desc:
        "Pairing acoustic piano–violin collaborations with an enduring passion for cooking under the creative persona 'nCef-Wan' and local South Jakarta culinary venture Kedai Wanta.",

      footer_eyebrow: "STRATEGIC ADVISORY & SPEAKING INQUIRIES",
      footer_heading: "Let&rsquo;s Architect Your Next Chapter <em>in</em> Indonesia.",
      footer_sub:
        "Available for C-suite regulatory advisory, Indonesia market-entry feasibility, cross-border Korea/ASEAN brand partnerships, board advisory roles, and academic keynotes.",
      footer_wa: "WhatsApp Executive Desk",
      footer_email: "Email Consultation",
      footer_cp: "Suwargo Profile (PDF)",
      c_label_biz: "Official Advisory Desk (PT Suwargo Nobel Raya)",
      c_label_per: "Direct Personal Email",
      c_label_phone: "Mobile & WhatsApp",
      c_label_loc: "Base of Operations",
      c_val_loc: "Jakarta, Indonesia · ASEAN Corridor",
      footer_tagline: "Founder & Managing Partner, PT Suwargo Nobel Raya"
    },

    id: {
      nav_brand_sub: "REGULASI SAINTIFIK & PENASIHAT STRATEGIS",
      nav_about: "Profil",
      nav_advisory: "Layanan",
      nav_career: "Rekam Jejak",
      nav_leadership: "Kepemimpinan",
      nav_insights: "Wawasan",
      nav_cv: "Unduh CV",
      nav_contact: "Hubungi Kami",

      hero_eyebrow: "SEJAK 1997 · JAKARTA & ASEAN",
      hero_title: "Arsitek<br /><em>Otoritas</em> Regulasi<br />&amp; Pasar.",
      hero_subtitle:
        "Menghubungkan strategi masuk pasar dan kepemimpinan saintifik di ASEAN—menggabungkan 28+ tahun pengalaman eksekutif C-suite di L'Oréal, GSK, dan Coca-Cola dengan konsultansi strategis di Indonesia.",
      hero_cta_primary: "Mulai Diskusi Strategis",
      hero_cta_secondary: "Jelajahi Rekam Jejak",

      proven_eyebrow: "TERBUKTI DI SKALA BESAR",
      proven_thesis:
        "Pendekatan terukur dalam tata kelola sains dan ekspansi pasar—mengawal portofolio multikategori di industri kecantikan, kesehatan konsumen, dan FMCG melalui intelijen regulasi serta ketepatan komersial.",
      proven_cta: "Pelajari Perjalanan Karier",
      metric_1: "Tahun Kepemimpinan Eksekutif & Mutu Lintas Sektor",
      metric_2: "Korporasi Global Tier-1 (L'Oréal, GSK, Coca-Cola)",
      metric_3: "Pabrik Lokal & Mancanegara Tersertifikasi Halal/Mutu",
      metric_4: "Sektor Industri Teregulasi yang Dikawal",
      trust_caption: "Rekam Jejak & Afiliasi Institusional",

      advisory_eyebrow: "PERAN & BISNIS SAAT INI",
      badge_1_role: "Founder & Managing Partner",
      badge_1_meta: "Nov 2024 – Sekarang · Jakarta",
      badge_2_role: "Mitra Korea–Indonesia",
      badge_2_meta: "Dukungan Ekspansi Bisnis Korea",
      badge_3_role: "Strategic Advisor",
      badge_3_meta: "Inovasi Kemasan & Sustainability",
      badge_4_role: "Senior Committee",
      badge_4_meta: "Asosiasi Pengusaha Kesehatan & Kecantikan",

      advisory_heading: "Kerangka Strategis <em>untuk</em> Ekspansi Pasar Indonesia",
      advisory_lead:
        "Melalui PT Suwargo Nobel Raya dan mandat penasihat lintas negara, saya mendampingi brand global, investor, dan pelaku industri mulai dari perizinan regulasi hingga eksekusi di ritel.",

      pillar_1_title: "Jalur Regulasi & Perizinan Masuk Pasar",
      pillar_1_tag: "APPROVE · BKPM · BPOM · BPJPH",
      pillar_1_desc:
        "Penataan izin badan usaha melalui OSS-RBA (BKPM/NIB), percepatan registrasi produk BPOM (termasuk jalur reliance 90 hari kerja), peta jalan sertifikasi Halal BPJPH/MUI, serta kepatuhan Kemenkes, Komdigi, iklan, dan farmakovigilans.",
      pillar_2_title: "Kemitraan B2B Lintas Negara & Kanal Distribusi",
      pillar_2_tag: "PARTNER · KOSME KOREA · DISTRIBUTOR",
      pillar_2_desc:
        "Bermitra resmi dengan KOSME (Korea SMEs and Startups Agency) serta forum B2B KITA di Seoul untuk membantu perusahaan kecantikan, perawatan gigi, dan kesehatan Korea memperoleh distributor/PBF tepercaya, ritel modern, dan toko resmi e-commerce.",
      pillar_3_title: "Go-to-Market & Inovasi Kemasan AI O2O",
      pillar_3_tag: "LAUNCH · KLAIM KLINIS · WHATSAPP AI",
      pillar_3_desc:
        "Eksekusi peluncuran percontohan (pilot launch) berbasis KPI dan P&L sejak hari pertama—diperkuat substansiasi klaim klinis serta kemasan pintar O2O dengan QR label yang terhubung langsung ke WhatsApp AI Beauty & Healthcare Advisor.",
      pillar_4_title: "Kemasan Berkelanjutan & Sourcing Bahan Alami",
      pillar_4_tag: "SOURCE & ADVISE · VALUPAK · BAHAN ALAMI",
      pillar_4_desc:
        "Bertindak sebagai Strategic Advisor PT Valupak Rekatama untuk inovasi kemasan, kesiapan regulasi lingkungan EPR, dan efisiensi biaya industri—disertai kualifikasi pemasok serta fasilitasi ekspor bahan baku alami Indonesia.",

      spot_1_eyebrow: "PORTOFOLIO & INOVASI O2O",
      spot_1_title: "Consumer Healthcare & Kemasan WhatsApp AI",
      spot_1_text:
        "Menghubungkan materi display apotek dan QR code label kemasan langsung ke layanan WhatsApp AI Advisor tanpa unduh aplikasi tambahan untuk verifikasi dosis dan kesesuaian produk.",
      spot_2_eyebrow: "KORIDOR KOREA–INDONESIA",
      spot_2_title: "Eksekusi B2B KOSME & KITA Seoul",
      spot_2_text:
        "Studi kelayakan, kurasi buyer, dan kesiapan regulasi lapangan bagi UKM serta brand spesialis Korea yang memasuki pasar kecantikan dan kesehatan Indonesia bernilai US$10M+.",

      manifesto_eyebrow: "FILOSOFI EKSEKUTIF",
      manifesto_quote:
        "&ldquo;Indonesia adalah sebuah peluang — <em>bukan keberhasilan otomatis.</em> Kepemimpinan pasar yang langgeng lahir saat ketelitian sains, kepercayaan regulator, dan eksekusi disiplin berpadu.&rdquo;",
      manifesto_attrib:
        "RHADEYA SETIAWAN — FOUNDER & MANAGING PARTNER, PT SUWARGO NOBEL RAYA",

      career_eyebrow: "ARSITEKTUR KARIER",
      career_rail_note:
        "1997 – 2026: Dari rekayasa mutu manufaktur di Amerika Serikat hingga kepemimpinan C-suite bidang sains dan regulasi tingkat ASEAN.",
      career_heading: "Tiga Dekade <em>Dedikasi</em> Kepemimpinan Institusional",
      career_lead:
        "Klik setiap babak karier di bawah untuk melihat terobosan regulasi, tata kelola Halal global, dan pertumbuhan komersial yang terverifikasi.",
      career_expand_all: "Buka Semua Babak",
      career_collapse_all: "Tutup Semua",

      c1_period: "Jan 2019 – Jun 2026",
      c1_role: "Chief Scientific & Regulatory Affairs Officer · ASEAN VP Scientific Affairs",
      c1_h1_t: "Peluncuran Brand Global Ikonik di Indonesia",
      c1_h1_d:
        "Mengawal kepatuhan regulasi dan positioning saintifik untuk menyukseskan peluncuran brand global di Indonesia seperti La Roche-Posay, CeraVe, 3CE, dan Dr. G.",
      c1_h2_t: "Diplomasi Saintifik Tingkat ASEAN (2021–2023)",
      c1_h2_d:
        "Menjabat ASEAN Vice President – Scientific Affairs pada ASEAN Cosmetics Association, mewakili industri kawasan di sidang ACSB dan Pertemuan Bilateral ASEAN.",
      c1_h3_t: "Intelijen Power BI & Kerangka Klaim Baru",
      c1_h3_d:
        "Membangun dashboard Power BI untuk mitigasi risiko manajemen; berkolaborasi dengan R&I dan Marketing pada tren Mental Wellness, Acne, Inclusivity, Green Sciences, dan Microbiome serta panduan komunikasi KOL/Influencer.",
      c1_h4_t: "Riset PERDOSKI–UI & Advokasi Uni Eropa",
      c1_h4_d:
        "Memimpin program L'Oréal Hair & Skin Research Grant bersama PERDOSKI & Universitas Indonesia; menginisiasi webinar EuroCham–BPOM–EU Commission terkait uji CMR/kontaminan serta pembinaan UMKM bersama PERKOSMI & Kemenperin.",

      c2_role: "Head of Regulatory Affairs & Anggota Indonesia Leadership Team",
      c2_h1_t: "Sejarah Panadol Halal Pertama & 11 Pabrik",
      c2_h1_d:
        "Menjadikan Panadol sebagai obat bermerek berbahan parasetamol pertama bersertifikat Halal di Indonesia. Membangun Sistem Jaminan Halal HAS 23000 (LPPOM MUI) di 11 fasilitas produksi & bahan baku di India, Malaysia, Thailand, Irlandia, dan Indonesia.",
      c2_h2_t: "Fasilitasi Investasi Tingkat Presiden",
      c2_h2_d:
        "Mengamankan izin impor khusus di tengah perubahan regulasi Kemendag saat transfer lokasi pabrik serta mendukung BKPM mengatur pertemuan Presiden Joko Widodo dan CEO GSK di London.",
      c2_h3_t: "Portofolio Multikategori & Terobosan Panel BPOM",
      c2_h3_d:
        "Mengelola registrasi dan izin iklan TVC lintas OTC (Panadol, Voltaren), oral care (Sensodyne), alkes (Polident), kosmetik (Physiogel), suplemen (Scott's Emulsion), dan nutrisi (Horlicks)—meraih persetujuan klaim inovatif yang menggeser perspektif panel ilmiah BPOM.",
      c2_h4_t: "Audit Rantai Pasok E2E & Kesehatan Anak",
      c2_h4_d:
        "Memimpin persiapan Corporate Manufacturing Internal Audit (MIA) E2E Supply Chain tahun 2013 dengan hasil 'Pass'; mengoordinasikan FGD pakar mikronutrien anak & gerakan SUN bersama Kemenkes, IDAI, PERSAGI, dan BPOM.",

      c3_role: "Scientific Regulatory Affairs & Product Commercialisation Manager",
      c3_h1_t: "Terobosan Nasional Izin Edar 'Single MD' BPOM",
      c3_h1_d:
        "Memimpin asosiasi industri meraih pengecualian khusus BPOM berupa satu nomor izin edar (Single MD) untuk seluruh pabrik pembotolan CCAI—memangkas biaya dan mempercepat peluncuran produk baru.",
      c3_h2_t: "Reformasi Regulasi Pemanis Nasional 2004",
      c3_h2_d:
        "Bekerja sama dengan Low Calorie Control Council (USA) menyusun bukti ilmiah bagi BPOM hingga memperluas regulasi pemanis nasional dari 4 menjadi 13 jenis pemanis.",
      c3_h3_t: "Komersialisasi Produk di Indonesia & Papua Nugini",
      c3_h3_d:
        "Meluncurkan Fanta Lemon Vitamin C, Minute Maid Pulpy Orange, Frestea, Powerade (hipotonik/isotonik/hipertonik), minuman energi, dan Coca-Cola Zero; mengalihkan pasokan beverage base untuk PNG dari Eropa ke pabrik Jakarta.",
      c3_h4_t: "Penasihat Resmi & Gugus Tugas BPOM RI",
      c3_h4_d:
        "Ditunjuk BPOM RI sebagai Advisor Program Sertifikasi ISO dan Anggota Gugus Tugas Bahan Tambahan Pangan bersama ASRIM, GAPPMI, IPB SEAFAST Centre, UI, dan ILSI.",

      c4_role: "Quality Assurance Manager",
      c4_h1_t: "Peringkat #30 Operasi Coca-Cola Dunia (2002)",
      c4_h1_d:
        "Meraih sertifikasi & trofi TCCQS Phase III—menempatkan pabrik konsentrat Jakarta di Peringkat #30 dari ~1.300 operasi Coca-Cola sedunia dan #8 dari 27 pabrik konsentrat global.",
      c4_h2_t: "Laboratorium ISO 17025 & Audit Pemasok SPC",
      c4_h2_d:
        "Meraih predikat nilai terbaik untuk Laboratorium QA ISO 17025 pada audit TCCQS 2002 sembari memimpin audit pemasok bahan lokal & kemasan serta tim peningkatan mutu berbasis SPC.",

      c5_role: "Senior Quality Engineer (Mattel) · Quality Analyst Intern (Maytag USA)",
      c5_h1_t: "Audit Sistem Mutu SPC Terbaik #1 di PT Mattel",
      c5_h1_d:
        "Menyusun spesifikasi mutu komponen boneka Barbie, mengimplementasikan SPC dan Design of Experiment (DoE) di mesin rotocast/injection moulding, mengelola ISO 9000, serta meraih Best Champion 'Build on Basic'.",
      c5_h2_t: "Fondasi Rekayasa Mutu di Maytag Amerika Serikat",
      c5_h2_d:
        "Menerapkan metode peningkatan mutu Taguchi & Shainin (Motorola) di Herrin, Illinois—berdiskusi langsung dengan pakar kualitas legendaris Keki R. Bhote (penulis World Class Quality) dan lead auditor IRCA Dr. Marion E. Hall.",

      leader_eyebrow: "KEPEMIMPINAN TRIPLE-HELIX",
      bio_quote:
        "&ldquo;Sikap optimis dan pantang menyerah, penuh keyakinan diri namun tetap positif untuk membagikan nilai baik serta memberi pengaruh positif bagi jejaring.&rdquo;",
      bio_text:
        "Berlatar pendidikan Fisika Terapan di Universitas Indonesia dan Sistem Manufaktur di Amerika Serikat, perjalanan karier saya berfokus menyatukan tiga dunia: tim R&D multinasional, regulator pemerintah, dan akademisi/peneliti medis. Kini saya juga aktif di jajaran pengurus alumni UI yang menjembatani riset industri–universitas.",
      edu_ms_deg: "M.S. in Manufacturing System",
      edu_bs_deg: "S.Si. Fisika Terapan",
      bio_caption_role: "Jakarta, Indonesia · Pengalaman 28+ Tahun",

      gallery_heading: "Diplomasi Pemerintah, Akademik <em>&amp;</em> Global",
      gallery_sub: "Klik foto mana saja untuk melihat keterangan lengkap aktivitas.",
      filter_all: "Semua",
      filter_gov: "Pemerintah & Regulasi",
      filter_acad: "Akademik & Medis",
      filter_global: "B2B Global & Asosiasi",

      gal_1_cat: "DIPLOMASI PEMERINTAH",
      gal_1_title: "Kementerian Koordinator Bidang Perekonomian",
      gal_1_desc: "Audiensi tingkat tinggi bersama Menko Perekonomian dan jajaran pimpinan L'Oréal Indonesia pada perayaan 45 tahun.",
      gal_2_cat: "KEBIJAKAN INDUSTRI",
      gal_2_title: "Menteri Perindustrian — Halal Indo",
      gal_2_desc: "Dialog pengembangan daya saing industri kosmetik nasional bersama Menteri Perindustrian RI.",
      gal_3_cat: "OTORITAS REGULASI",
      gal_3_title: "Pimpinan Badan POM RI",
      gal_3_desc: "Kolaborasi berkelanjutan dengan Kepala dan Deputi BPOM RI untuk memodernisasi ekosistem regulasi.",
      gal_4_cat: "KONFERENSI INTERNASIONAL",
      gal_4_title: "Pembicara Utama — The 8th ISMART 2023",
      gal_4_desc: "Berbagi wawasan hilirisasi sains ke industri bagi akademisi internasional di FMIPA Universitas Indonesia.",
      gal_5_cat: "JEMBATAN AKADEMIK",
      gal_5_title: "UI, UGM & Universitas Pertamina",
      gal_5_desc: "Kuliah tamu mahasiswa, International Summer Course, dan juri hibah riset medis PERDOSKI–FKUI.",
      gal_6_cat: "ASOSIASI INDUSTRI",
      gal_6_title: "Forum Regulasi Halal APK2I 2026",
      gal_6_desc: "Mengawal pelaku usaha kesehatan dan kecantikan dalam implementasi sertifikasi Halal BPJPH menuju mandat 2028.",

      dist_eyebrow: "PENGHARGAAN & WAWASAN",
      dist_heading: "Penghargaan, Trofi <em>&amp;</em> Intelijen Regulasi",
      aw_1_t: "Highest Performance Rating se-Asia Tenggara (SEA)",
      aw_2_t: "Global Regulatory Affairs Recognition Award",
      aw_2_m: "Global GSK — Resiliensi menjembatani bisnis dan pemangku kepentingan eksternal untuk proyek inovasi Indonesia",
      aw_3_t: "Global Rara Award & Trofi GSK",
      aw_3_m: "Global GSK Consumer Healthcare — Kontribusi tertinggi mengamankan izin impor di tengah transisi regulasi",
      aw_4_t: "Penghargaan Khusus & Trofi dari Badan POM RI",
      aw_4_m: "BPOM RI — Menginspirasi dan melatih staf BPOM pada implementasi ISO 9000:2000 & GMP hingga tersertifikasi SAI Global",
      aw_5_t: "Trofi TCCQS Phase III (#30 Dunia / #8 Pabrik Konsentrat) & Best QA Lab 17025",
      aw_6_t: "Dua Executive Committee Awards & Nilai Kinerja Tertinggi Berulang",
      aw_7_t: "Best Champion 'Build on Basic' & Peringkat #1 Audit SPC",
      tr_bpom: "Trofi BPOM RI (2005)",
      tr_gsk: "Trofi Global GSK (2013)",
      tr_coke: "Trofi Eksekutif & TCCQS Global Coca-Cola",

      briefs_eyebrow: "INTELIJEN PASAR SUWARGO 2026–2028",
      b1_k: "MAKRO & PERMINTAAN DIGITAL",
      b1_t: "Pertumbuhan Online & Kota Prioritas",
      b1_1: "PDB Riil Indonesia Q3 2026 tumbuh +5,47% y/y dengan ekonomi digital US$119M (+16% y/y).",
      b1_2: "Penjualan kecantikan online mencapai Rp42,5T pada H1 2026 (+20,8% y/y); suplemen kecantikan naik +41%.",
      b1_3: "Jakarta Selatan (#1) dan Jabodetabek memimpin daya beli non-pangan bersama kota digital Yogyakarta & Bali.",
      b2_k: "LINIMASA REGULASI 2026–2028",
      b2_t: "Navigasi Jadwal BPOM & BPJPH",
      b2_1: "PerBPOM 23/2025 memangkas jalur reliance obat baru menjadi 90 hari kerja (dari sebelumnya 120 hari).",
      b2_2: "Aturan Farmakovigilans (PerBPOM 4/2026, Feb 2027) & Promosi/Iklan (PerBPOM 7/2026, Apr 2027) memperketat pengawasan.",
      b2_3: "Mandat Nutri-Level minuman (Jun 2028) & wajib Halal kosmetik/suplemen (Okt 2028).",
      b3_k: "MODEL EKSPANSI TERUKUR",
      b3_t: "Disiplin Modal 3-Gerbang (Stage-Gate)",
      b3_1: "Gate 1 — Validasi (~90 hari): Uji permintaan via online atau distributor tepercaya; validasi ekonomi unit.",
      b3_2: "Gate 2 — Pendirian: Badan hukum lokal (OSS-RBA), dossier BPOM, peta jalan Halal, & kepatuhan Permendag 19/2026.",
      b3_3: "Gate 3 — Skala Penuh: Eksekusi pabrik lokal atau JV saat syarat TKDN dan pemicu ekonomi terpenuhi.",

      beyond_eyebrow: "DI LUAR RUANG RAPAT",
      beyond_heading: "Harmoni <em>dalam</em> Musik &amp; Karya Kuliner",
      beyond_lead:
        "Di luar forum regulasi dan dewan direksi, disiplin kreatif terus hidup di atas panggung sebagai musisi keyboard serta eksplorasi kuliner lokal.",
      p1_tag: "MUSISI PANGGUNG",
      p1_title: "Keyboardis Panggung & Ansambel",
      p1_desc:
        "Aktif tampil secara live di berbagai acara korporat maupun resital intim menggunakan workstation Yamaha PSR-SX900 dan piano digital Roland.",
      p2_tag: "DUET KLASIK & KULINER",
      p2_title: "Duet Biola–Piano & 'nCef-Wan'",
      p2_desc:
        "Memadukan kolaborasi musik klasik piano–biola dengan hobi memasak lewat persona kreatif 'nCef-Wan' serta usaha kuliner lokal Kedai Wanta di Jakarta Selatan.",

      footer_eyebrow: "KONSULTANSI STRATEGIS & UNDANGAN PEMBICARA",
      footer_heading: "Mari Rancang Langkah Ekspansi Anda <em>di</em> Indonesia.",
      footer_sub:
        "Terbuka untuk konsultansi regulasi tingkat eksekutif, studi kelayakan ekspansi pasar Indonesia, kemitraan brand Korea/ASEAN, peran penasihat dewan/komisaris, dan pembicara kunci.",
      footer_wa: "WhatsApp Eksekutif",
      footer_email: "Konsultasi Email",
      footer_cp: "Profil Suwargo (PDF)",
      c_label_biz: "Meja Konsultansi Resmi (PT Suwargo Nobel Raya)",
      c_label_per: "Email Pribadi Langsung",
      c_label_phone: "Telepon & WhatsApp",
      c_label_loc: "Basis Operasi",
      c_val_loc: "Jakarta, Indonesia · Koridor ASEAN",
      footer_tagline: "Founder & Managing Partner, PT Suwargo Nobel Raya"
    }
  };

  let currentLang = "en";

  const applyLanguage = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = TRANSLATIONS[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    // Update Expand/Collapse button label based on current state
    updateExpandBtnLabel();
  };

  // Language switcher listeners
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Sticky Navbar state
  const siteNav = document.getElementById("siteNav");
  const onScrollNav = () => {
    siteNav.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  // Mobile Menu Drawer
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const closeDrawer = () => {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("is-open");
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // Career Chapters Accordion
  const chapters = Array.from(document.querySelectorAll(".career-chapter"));
  const toggleAllBtn = document.getElementById("toggleAllChapters");

  const updateExpandBtnLabel = () => {
    const allOpen = chapters.every((ch) => ch.classList.contains("is-open"));
    const key = allOpen ? "career_collapse_all" : "career_expand_all";
    toggleAllBtn.textContent = TRANSLATIONS[currentLang][key];
  };

  chapters.forEach((chapter) => {
    const trigger = chapter.querySelector(".career-chapter__trigger");
    trigger.addEventListener("click", () => {
      const isOpen = chapter.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      updateExpandBtnLabel();
    });
  });

  toggleAllBtn.addEventListener("click", () => {
    const shouldOpen = !chapters.every((ch) => ch.classList.contains("is-open"));
    chapters.forEach((ch) => {
      ch.classList.toggle("is-open", shouldOpen);
      ch.querySelector(".career-chapter__trigger").setAttribute("aria-expanded", String(shouldOpen));
    });
    updateExpandBtnLabel();
  });

  // Gallery Category Filter
  const filterPills = document.querySelectorAll(".filter-pill");
  const galleryCards = document.querySelectorAll(".gallery-card");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      galleryCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // Documentary Photo Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => {
      lightboxImg.src = card.dataset.img;
      lightboxImg.alt = card.querySelector(".gallery-card__title").textContent;
      lightboxTitle.textContent = card.querySelector(".gallery-card__title").textContent;
      lightboxDesc.textContent = card.querySelector(".gallery-card__desc").textContent;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
