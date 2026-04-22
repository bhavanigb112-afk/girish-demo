import { useState, useEffect, useRef, useCallback } from "react";

// ─────────────────────────────────────────────────────────────
// ALL IMAGES / DATA
// ─────────────────────────────────────────────────────────────
const BASE = "https://images.squarespace-cdn.com/content/v1/57fd667559cc6868d08c8880/";

const IMGS = {
  heroFallback: BASE + "1574857745595-DT0QPQV1PFRBSNT1XINO/IMG_0586.JPG",
  conference_bg: BASE + "1477131073246-H326N5HK4IOHR50A4OPH/Capturar.4.JPG",
  entertainment_bg: BASE + "1477090234315-7F1DDYN7Y6ZZC4IFA2SQ/DSC_0531.JPG",
  production_bg: BASE + "1477132780518-NN9W9HYBMQSQC88XMEOO/Capturar.5.JPG",
  avs_bg: BASE + "1477135463696-EX7MF83BBPQILXTEQ9NC/Capturar.9.JPG",
  conf1: BASE + "1477131376073-7UU3XLOU39YHX2KBZKBF/P6120004.JPG",
  conf2: BASE + "1477150687527-AVTAI27SR7CDLJ13M9OV/DSC_0399.JPG",
  ent1: BASE + "1477220880970-H8Z4J8GFYNBLIO9ZZWLC/P8300320.JPG",
  ent2: BASE + "1477136705460-LKSRXQB9OBE1PSJKWNGY/_MG_0025.JPG",
  ent3: BASE + "1477221366045-WNM99EQU2CXDS7UZIR1P/4667.jpg",
  ent4: BASE + "1477220292538-7C7AJKG3S4NOVY3XMWSM/D01_7538.MOV.Still001.jpg",
  ent5: BASE + "1477220653565-1CMP4DAOKKUIQ7ULAJV9/426300_371001459596752_1725039928_n.jpg",
  ent6: BASE + "1477220480780-1OD9P5YU0GRHOPTJENNO/MVI_0240.MOV.Still001.jpg",
  ent7: BASE + "1477220465753-MGROI37EZ1V77C9RN7IM/Linda.jpg",
  ent8: BASE + "1477094246672-NW52FD7786OL1GQ0ECU3/10699965_10204676897339838_1194849561954786167_o.jpg",
  ent9: BASE + "1477220661366-JGK6ND9YURH3UVGBUAFL/P8300319.JPG",
  ent10: BASE + "1477220445190-L9V4P67PF1CAJJDG2I9P/IMG_9362.JPG",
  ent11: BASE + "1477220772754-WWKMMKLSE5GTGM48YLV0/IMG_9398.JPG",
  ent12: BASE + "1477221329066-1QR80PUNFHFQS6FK266N/4643.jpg",
  live1: BASE + "1477130826911-YRIKTQH9R47DP4EQJK3J/Capturar.3.JPG",
  live2: BASE + "1477094736628-5JKQ23VKE4T7MR98UHGW/11755184_690152711115539_3517423751696682615_n.jpg",
  walkabout1: BASE + "1477130318635-HUILBH4PPAYSALFKXN2L/Capturar.2.JPG",
  marquee: BASE + "1477133327200-M1GOOFLYP508A3E3OKQN/MARQUEE+SULUTIONS.JPG",
  production2: BASE + "1477133732682-3S0O4OCQRLYCURRFSAH4/Capturar.7.JPG",
  decor: BASE + "1477134379807-F2CIA7QMGY4RGWID4RNN/image-asset.png",
  lighting_booth: BASE + "1477162959915-WZLFK0SDWYD6QLFNQ8UD/Trade-Show-lighting-booth.jpg",
  audio: BASE + "1477162779896-FM5J001L0R5Z3JMXKOWK/rental.jpg",
  clients: BASE + "1632314638166-1CLTLDR8ZQYH0UW9LR0B/logos+2022.jpg",
};

const SECTIONS = [
  { id: "overview",   label: "WE MAKE IT HAPPEN" },
  { id: "stats",      label: "CONFERENCE & CONGRESS" },
  { id: "titles",     label: "ENTERTAINMENT" },
  { id: "production", label: "PRODUCTION" },
  { id: "avs",        label: "AVs & SPECIAL EFFECTS" },
  { id: "clients",    label: "OUR CLIENTS" },
];

// ─────────────────────────────────────────────────────────────
// CSS — exact replica of squarespace styles
// ─────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;font-size:16px;}
body{
  font-family:'Montserrat',sans-serif;
  background:#1a1a1a;
  color:#fff;
  overflow-x:hidden;
  line-height:1.6;
}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:#111;}
::-webkit-scrollbar-thumb{background:#555;border-radius:2px;}

/* ═══ ANNOUNCEMENT BAR ═══ */
.ann-bar{
  background:#1a1a1a;
  border-bottom:1px solid rgba(255,255,255,0.1);
  text-align:center;
  padding:9px 20px;
  font-size:11px;
  letter-spacing:0.08em;
  color:#aaa;
  position:relative;
  z-index:1001;
}
.ann-bar a{color:#fff;text-decoration:none;}
.ann-bar a:hover{text-decoration:underline;}

/* ═══ NAVBAR ═══ */
.navbar{
  position:fixed;
  top:0; left:0; right:0;
  z-index:1000;
  height:70px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 40px;
  background:#1a1a1a;
  border-bottom:1px solid rgba(255,255,255,0.07);
  transition:background 0.4s ease, box-shadow 0.4s ease;
}
.navbar.scrolled{
  background:rgba(26,26,26,0.97);
  box-shadow:0 2px 20px rgba(0,0,0,0.5);
}

.nav-logo{
  font-size:20px;
  font-weight:700;
  letter-spacing:0.38em;
  color:#fff;
  text-decoration:none;
  cursor:pointer;
  white-space:nowrap;
  flex-shrink:0;
}

.nav-links{
  display:flex;
  list-style:none;
  gap:0;
  margin:0;
  padding:0;
}
.nav-links li a{
  display:block;
  padding:0 16px;
  font-size:10.5px;
  font-weight:600;
  letter-spacing:0.15em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.55);
  text-decoration:none;
  transition:color 0.25s;
  line-height:70px;
}
.nav-links li a:hover{color:#fff;}

/* hamburger */
.hamburger{
  display:none;
  flex-direction:column;
  gap:5px;
  cursor:pointer;
  padding:4px;
  flex-shrink:0;
}
.hamburger span{
  display:block;
  width:24px; height:1.5px;
  background:#fff;
  transition:all 0.3s ease;
}
.hamburger.open span:nth-child(1){transform:rotate(45deg) translate(4.5px,4.5px);}
.hamburger.open span:nth-child(2){opacity:0; transform:translateX(-8px);}
.hamburger.open span:nth-child(3){transform:rotate(-45deg) translate(4.5px,-4.5px);}

/* mobile dropdown */
.mobile-menu{
  position:fixed;
  top:70px; left:0; right:0;
  background:#1a1a1a;
  border-top:1px solid rgba(255,255,255,0.08);
  z-index:999;
  padding:0;
  max-height:0;
  overflow:hidden;
  transition:max-height 0.35s ease, padding 0.35s ease;
}
.mobile-menu.open{max-height:400px; padding:12px 0;}
.mobile-menu a{
  display:block;
  padding:12px 40px;
  font-size:10px;
  font-weight:600;
  letter-spacing:0.2em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.6);
  text-decoration:none;
  transition:color 0.2s;
  border-bottom:1px solid rgba(255,255,255,0.04);
}
.mobile-menu a:hover{color:#fff;}

/* ═══ SIDE DOT NAV ═══ */
.dot-nav{
  position:fixed;
  right:22px;
  top:50%;
  transform:translateY(-50%);
  z-index:800;
  display:flex;
  flex-direction:column;
  gap:18px;
  pointer-events:all;
}
.dot-nav-item{
  display:flex;
  align-items:center;
  justify-content:flex-end;
  gap:10px;
  cursor:pointer;
}
.dot-label{
  font-size:9px;
  font-weight:600;
  letter-spacing:0.15em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.0);
  white-space:nowrap;
  transition:color 0.3s, opacity 0.3s;
  pointer-events:none;
  text-shadow:none;
}
.dot-nav-item:hover .dot-label{color:rgba(255,255,255,0.7);}
.dot-nav-item.active .dot-label{color:rgba(255,255,255,0.85);}
.dot{
  width:8px; height:8px;
  border-radius:50%;
  border:1.5px solid rgba(255,255,255,0.45);
  background:transparent;
  transition:all 0.3s ease;
  flex-shrink:0;
}
.dot-nav-item:hover .dot{border-color:rgba(255,255,255,0.8);}
.dot-nav-item.active .dot{
  background:#fff;
  border-color:#fff;
}

/* ═══ HERO — fullscreen video ═══ */
.hero-section{
  position:relative;
  width:100%; height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  overflow:hidden;
}
.hero-video-bg{
  position:absolute;
  inset:0;
  overflow:hidden;
  z-index:0;
}
.hero-video-fallback{
  position:absolute; inset:0;
  background-image:url('https://images.squarespace-cdn.com/content/v1/57fd667559cc6868d08c8880/1574857745595-DT0QPQV1PFRBSNT1XINO/IMG_0586.JPG');
  background-size:cover;
  background-position:center;
}
.hero-video{
  position:absolute;
  top:50%; left:50%;
  transform:translate(-50%,-50%);
  min-width:100%; min-height:100%;
  width:auto; height:auto;
  object-fit:cover;
}
.hero-overlay{
  position:absolute; inset:0;
  background:rgba(0,0,0,0.42);
  z-index:1;
}
.hero-content{
  position:relative; z-index:2;
  text-align:center;
  padding:0 20px;
}
.hero-title{
  font-size:clamp(36px, 8.5vw, 90px);
  font-weight:700;
  letter-spacing:0.14em;
  text-transform:uppercase;
  color:#fff;
  line-height:1;
  animation:fadeUpHero 1.2s ease both;
}
@keyframes fadeUpHero{
  from{opacity:0; transform:translateY(45px);}
  to{opacity:1; transform:translateY(0);}
}
.hero-scroll-hint{
  position:absolute;
  bottom:36px; left:50%;
  transform:translateX(-50%);
  z-index:2;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:8px;
  cursor:pointer;
  animation:fadeUpHero 1s 1.2s ease both;
}
.hero-scroll-text{
  font-size:9px;
  font-weight:700;
  letter-spacing:0.28em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.5);
}
.hero-scroll-line{
  width:1px;
  height:52px;
  background:linear-gradient(to bottom, rgba(255,255,255,0.5), transparent);
  animation:scrollPulse 2.2s ease-in-out infinite;
}
@keyframes scrollPulse{
  0%,100%{opacity:1; transform:scaleY(1);}
  50%{opacity:0.25; transform:scaleY(0.4);}
}

/* ═══ SECTION BANNERS — fullscreen with parallax bg ═══ */
.section-fullscreen{
  position:relative;
  min-height:100vh;
  display:flex;
  flex-direction:column;
}
.section-banner{
  position:relative;
  height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  overflow:hidden;
  flex-shrink:0;
}
.section-banner-bg{
  position:absolute; inset:0;
  background-size:cover;
  background-position:center;
  background-attachment:fixed;
  transition:opacity 0.3s;
}
.section-banner-overlay{
  position:absolute; inset:0;
  background:rgba(0,0,0,0.5);
}
.section-banner-title{
  position:relative; z-index:1;
  font-size:clamp(32px, 7vw, 80px);
  font-weight:700;
  letter-spacing:0.14em;
  text-transform:uppercase;
  color:#fff;
  text-align:center;
  padding:0 24px;
  animation:fadeUpHero 0.9s ease both;
}

/* ═══ CONTENT PANELS ═══ */
.content-panel{
  background:#1a1a1a;
  padding:60px 40px;
}
.content-panel.dark{background:#111;}
.content-panel.darker{background:#0d0d0d;}
.content-inner{
  max-width:940px;
  margin:0 auto;
  text-align:center;
}
/* hero text blockquotes */
.content-inner blockquote{
  font-size:clamp(16px, 2.2vw, 22px);
  font-weight:300;
  color:rgba(255,255,255,0.82);
  line-height:1.85;
  margin:0 auto 16px;
  padding:0;
  border:none;
  max-width:860px;
  font-style:normal;
}
.content-inner blockquote strong{
  font-weight:600;
  letter-spacing:0.06em;
}
.content-inner h2{
  font-size:clamp(13px, 1.8vw, 18px);
  font-weight:600;
  letter-spacing:0.2em;
  text-transform:uppercase;
  color:#fff;
  margin-bottom:22px;
}
.content-inner h3{
  font-size:clamp(12px, 1.5vw, 15px);
  font-weight:600;
  letter-spacing:0.18em;
  text-transform:uppercase;
  color:#fff;
  margin-bottom:14px;
}
.content-inner p{
  font-size:clamp(14px, 1.4vw, 17px);
  font-weight:300;
  color:rgba(255,255,255,0.65);
  line-height:1.95;
  max-width:820px;
  margin:0 auto;
}

/* ═══ SLIDESHOW ═══ */
.slideshow-wrap{
  position:relative;
  width:100%;
  background:#111;
  overflow:hidden;
}
.slideshow-track{
  display:flex;
  transition:transform 0.65s cubic-bezier(0.25,0.46,0.45,0.94);
}
.slideshow-slide{
  flex-shrink:0;
  width:100%;
}
.slideshow-slide img{
  width:100%;
  display:block;
  object-fit:cover;
}
.ss-btn{
  position:absolute;
  top:50%; transform:translateY(-50%);
  background:rgba(0,0,0,0.38);
  border:none;
  color:#fff;
  width:42px; height:42px;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:20px;
  cursor:pointer;
  z-index:5;
  transition:background 0.2s;
  border-radius:0;
}
.ss-btn:hover{background:rgba(0,0,0,0.72);}
.ss-btn.prev{left:14px;}
.ss-btn.next{right:14px;}
.ss-dots{
  position:absolute;
  bottom:14px; left:50%;
  transform:translateX(-50%);
  display:flex; gap:8px;
}
.ss-dot{
  width:7px; height:7px;
  border-radius:50%;
  background:rgba(255,255,255,0.35);
  cursor:pointer;
  transition:background 0.25s;
  border:none;
}
.ss-dot.active{background:#fff;}

/* ═══ PHOTO GALLERY GRID ═══ */
.photo-grid{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:0;
}
.photo-grid img{
  width:100%;
  aspect-ratio:4/3;
  object-fit:cover;
  display:block;
  filter:brightness(0.88) saturate(0.92);
  transition:filter 0.4s ease, transform 0.4s ease;
}
.photo-grid img:hover{
  filter:brightness(1.05) saturate(1.05);
  transform:scale(1.03);
  z-index:1;
  position:relative;
}

/* ═══ TWO-COL LAYOUT ═══ */
.two-col{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:60px;
  max-width:980px;
  margin:0 auto;
  text-align:left;
}
.two-col h3{
  font-size:13px;
  font-weight:600;
  letter-spacing:0.2em;
  text-transform:uppercase;
  color:#fff;
  margin-bottom:14px;
}
.two-col p{
  font-size:15px;
  font-weight:300;
  color:rgba(255,255,255,0.6);
  line-height:1.95;
}

/* ═══ FULL-WIDTH IMAGE ═══ */
.fw-img{
  display:block;
  width:100%;
  max-height:500px;
  object-fit:cover;
}
.fw-img-contain{
  display:block;
  width:100%;
  max-height:380px;
  object-fit:contain;
  background:#0d0d0d;
  padding:30px;
}

/* ═══ SOCIAL ICON ROW ═══ */
.social-row{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:28px;
  padding:28px 40px;
  background:#0d0d0d;
}
.social-row a{
  display:flex;
  align-items:center;
  gap:8px;
  font-size:10px;
  font-weight:600;
  letter-spacing:0.18em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.38);
  text-decoration:none;
  transition:color 0.25s;
}
.social-row a:hover{color:#fff;}
.social-icon{font-size:18px;}

/* ═══ CLIENTS ═══ */
.clients-wrap{
  background:#111;
  padding:70px 40px;
  text-align:center;
}
.clients-title{
  font-size:clamp(30px,6vw,72px);
  font-weight:700;
  letter-spacing:0.14em;
  text-transform:uppercase;
  color:#fff;
  margin-bottom:50px;
}
.clients-img{
  max-width:900px;
  width:100%;
  display:block;
  margin:0 auto;
  border-radius:3px;
  opacity:0.85;
}

/* ═══ CONTACT SECTION ═══ */
.contact-wrap{
  background:#1a1a1a;
  padding:70px 40px 80px;
}
.contact-inner{
  max-width:760px;
  margin:0 auto;
}
.contact-title{
  font-size:13px;
  font-weight:700;
  letter-spacing:0.25em;
  text-transform:uppercase;
  text-align:center;
  color:#fff;
  margin-bottom:48px;
}
.contact-info-row{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:30px;
  margin-bottom:48px;
  text-align:center;
}
.contact-info-item .ci-label{
  font-size:9px;
  font-weight:600;
  letter-spacing:0.22em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.3);
  margin-bottom:8px;
}
.contact-info-item .ci-val{
  font-size:13px;
  font-weight:300;
  color:rgba(255,255,255,0.65);
  line-height:1.7;
}
.contact-info-item .ci-val a{
  color:inherit; text-decoration:none;
}
.contact-info-item .ci-val a:hover{color:#fff;}
.divider-line{height:1px;background:rgba(255,255,255,0.08);margin-bottom:46px;}

/* form */
.cform{display:flex;flex-direction:column;gap:0;}
.cform-row{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:0;}
.cform-field{
  display:flex;
  flex-direction:column;
  gap:5px;
  padding-bottom:28px;
}
.cform-field label{
  font-size:9px;
  font-weight:600;
  letter-spacing:0.22em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.35);
}
.cform-field input,
.cform-field textarea,
.cform-field select{
  background:transparent;
  border:none;
  border-bottom:1px solid rgba(255,255,255,0.18);
  padding:8px 0;
  color:#fff;
  font-family:'Montserrat',sans-serif;
  font-size:14px;
  font-weight:300;
  outline:none;
  width:100%;
  transition:border-color 0.25s;
  -webkit-appearance:none;
}
.cform-field input:focus,
.cform-field textarea:focus,
.cform-field select:focus{
  border-bottom-color:#fff;
}
.cform-field input::placeholder,
.cform-field textarea::placeholder{
  color:rgba(255,255,255,0.2);
  font-weight:300;
}
.cform-field select option{background:#1a1a1a; color:#fff;}
.cform-field textarea{resize:vertical; min-height:90px; line-height:1.6;}
.cform-field .err{font-size:9px;color:#ff6b6b;letter-spacing:0.1em;margin-top:3px;}
.cform-submit{
  display:block;
  width:100%;
  margin-top:10px;
  padding:14px 32px;
  background:transparent;
  border:1px solid rgba(255,255,255,0.35);
  color:#fff;
  font-family:'Montserrat',sans-serif;
  font-size:10px;
  font-weight:600;
  letter-spacing:0.22em;
  text-transform:uppercase;
  cursor:pointer;
  transition:all 0.28s;
}
.cform-submit:hover{background:#fff; color:#1a1a1a; border-color:#fff;}
.form-sent{
  background:rgba(255,255,255,0.05);
  border:1px solid rgba(255,255,255,0.12);
  padding:28px;
  text-align:center;
  margin-top:10px;
}
.form-sent p{
  font-size:13px;
  font-weight:300;
  color:rgba(255,255,255,0.7);
  line-height:1.7;
}
.form-sent strong{color:#fff; font-weight:600;}

/* ═══ FOOTER ═══ */
.site-footer{
  background:#111;
  border-top:1px solid rgba(255,255,255,0.07);
  padding:20px 40px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:12px;
}
.footer-copy{
  font-size:9.5px;
  font-weight:400;
  letter-spacing:0.08em;
  color:rgba(255,255,255,0.3);
}
.footer-nav{display:flex;gap:24px;}
.footer-nav a{
  font-size:9px;
  font-weight:600;
  letter-spacing:0.2em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.38);
  text-decoration:none;
  transition:color 0.2s;
}
.footer-nav a:hover{color:#fff;}
.back-to-top{
  font-size:9px;
  font-weight:600;
  letter-spacing:0.2em;
  text-transform:uppercase;
  color:rgba(255,255,255,0.38);
  cursor:pointer;
  transition:color 0.2s;
  display:flex;
  align-items:center;
  gap:5px;
}
.back-to-top:hover{color:#fff;}

/* ═══ SECTION DIVIDER ═══ */
.section-divider{
  height:1px;
  background:rgba(255,255,255,0.07);
}

/* ═══ RESPONSIVE ═══ */
@media(max-width:1024px){
  .photo-grid{grid-template-columns:repeat(3,1fr);}
}
@media(max-width:768px){
  .navbar{padding:0 20px; height:60px;}
  .nav-links{display:none;}
  .hamburger{display:flex;}
  .dot-nav{display:none;}
  .mobile-menu a{padding:12px 20px;}
  .photo-grid{grid-template-columns:repeat(2,1fr);}
  .two-col{grid-template-columns:1fr; gap:32px;}
  .contact-info-row{grid-template-columns:1fr; gap:20px;}
  .cform-row{grid-template-columns:1fr;}
  .content-panel{padding:44px 20px;}
  .clients-wrap{padding:50px 20px;}
  .contact-wrap{padding:50px 20px 60px;}
  .site-footer{padding:18px 20px; flex-direction:column; align-items:center; text-align:center; gap:14px;}
  .hero-section{height:calc(var(--vh,1vh)*100);}
  .section-banner{height:calc(var(--vh,1vh)*100);}
  .section-banner-bg{background-attachment:scroll;}
}
@media(max-width:480px){
  .nav-logo{font-size:15px; letter-spacing:0.25em;}
  .photo-grid{grid-template-columns:repeat(2,1fr);}
  .footer-nav{flex-direction:column; gap:10px; align-items:center;}
}
`;

// ─────────────────────────────────────────────────────────────
// SLIDESHOW COMPONENT
// ─────────────────────────────────────────────────────────────
function Slideshow({ images, height = "480px", autoplay = true }) {
  const [idx, setIdx] = useState(0);
  const len = images.length;
  const prev = useCallback(() => setIdx(i => (i - 1 + len) % len), [len]);
  const next = useCallback(() => setIdx(i => (i + 1) % len), [len]);

  useEffect(() => {
    if (!autoplay || len < 2) return;
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [autoplay, len, next]);

  return (
    <div className="slideshow-wrap" style={{ height }}>
      <div
        className="slideshow-track"
        style={{ transform: `translateX(-${idx * 100}%)`, height }}
      >
        {images.map((src, i) => (
          <div key={i} className="slideshow-slide" style={{ height }}>
            <img
              src={src}
              alt=""
              loading="lazy"
              style={{ width: "100%", height, objectFit: "cover", display: "block" }}
            />
          </div>
        ))}
      </div>
      {len > 1 && (
        <>
          <button className="ss-btn prev" onClick={prev} aria-label="Previous">&#8249;</button>
          <button className="ss-btn next" onClick={next} aria-label="Next">&#8250;</button>
          <div className="ss-dots">
            {images.map((_, i) => (
              <button
                key={i}
                className={`ss-dot ${i === idx ? "active" : ""}`}
                onClick={() => setIdx(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CONTACT FORM
// ─────────────────────────────────────────────────────────────
function ContactForm() {
  const init = { name: "", email: "", phone: "", eventType: "", date: "", guests: "", message: "" };
  const [form, setForm] = useState(init);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const upd = f => e => {
    setForm(p => ({ ...p, [f]: e.target.value }));
    if (errors[f]) setErrors(p => ({ ...p, [f]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = ev => {
    ev.preventDefault();
    if (!validate()) return;
    setSent(true);
    setTimeout(() => { setSent(false); setForm(init); }, 6000);
  };

  if (sent) return (
    <div className="form-sent">
      <p style={{ fontSize: "22px", marginBottom: "12px" }}>✉️</p>
      <p><strong>Thank you!</strong><br />Your message has been sent. We'll be in touch within 24 hours.</p>
    </div>
  );

  return (
    <form className="cform" onSubmit={submit} noValidate>
      <div className="cform-row">
        <div className="cform-field">
          <label>Your Name *</label>
          <input value={form.name} onChange={upd("name")} placeholder="Full name" />
          {errors.name && <span className="err">{errors.name}</span>}
        </div>
        <div className="cform-field">
          <label>Email *</label>
          <input type="email" value={form.email} onChange={upd("email")} placeholder="your@email.com" />
          {errors.email && <span className="err">{errors.email}</span>}
        </div>
      </div>
      <div className="cform-row">
        <div className="cform-field">
          <label>Phone</label>
          <input value={form.phone} onChange={upd("phone")} placeholder="+351 xxx xxx xxx" />
        </div>
        <div className="cform-field">
          <label>Event Type</label>
          <select value={form.eventType} onChange={upd("eventType")}>
            <option value="">Select…</option>
            {["Conference / Congress", "Entertainment Event", "Wedding", "Corporate Event", "Gala Dinner", "Concert / Festival", "Brand Launch", "Private Party", "Other"].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="cform-row">
        <div className="cform-field">
          <label>Event Date</label>
          <input type="date" value={form.date} onChange={upd("date")} min={new Date().toISOString().split("T")[0]} />
        </div>
        <div className="cform-field">
          <label>Expected Guests</label>
          <input type="number" value={form.guests} onChange={upd("guests")} placeholder="e.g. 200" min="1" />
        </div>
      </div>
      <div className="cform-field">
        <label>Message *</label>
        <textarea
          value={form.message}
          onChange={upd("message")}
          placeholder="Tell us about your vision, venue preferences, budget range and any special requirements…"
          rows={5}
        />
        {errors.message && <span className="err">{errors.message}</span>}
      </div>
      <button type="submit" className="cform-submit">Send Message</button>
    </form>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const sectionEls = useRef({});
  const topRef = useRef(null);

  // Inject CSS
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = CSS;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  // Fix mobile 100vh
  useEffect(() => {
    const setVh = () => document.documentElement.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
    setVh();
    window.addEventListener("resize", setVh);
    return () => window.removeEventListener("resize", setVh);
  }, []);

  // Scroll listener for nav + active section
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      // find active section
      let current = "overview";
      SECTIONS.forEach(({ id }) => {
        const el = sectionEls.current[id];
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= window.innerHeight * 0.45) current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ref = id => el => { sectionEls.current[id] = el; };

  const scrollTo = id => {
    const el = sectionEls.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  const NAV = [
    { label: "IMAGEIN",           id: "overview" },
    { label: "THE EVENTS AGENCY", id: "stats" },
    { label: "GALLERY",           id: "titles" },
    { label: "VIDEO",             id: "production" },
    { label: "EXCLUSIVE VENUES",  id: "avs" },
    { label: "CONTACT",           id: "contact" },
  ];

  return (
    <>
      {/* ── Announcement bar ── */}
      <div className="ann-bar">
        <a href="mailto:hello@imagein-events.com">hello@imagein-portugal.com</a>
      </div>

      {/* ── Navbar ── */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`} ref={topRef}>
        <a className="nav-logo" onClick={scrollTop} style={{ cursor: "pointer" }}>
          I&nbsp;M&nbsp;A&nbsp;G&nbsp;E&nbsp;I&nbsp;N
        </a>
        <ul className="nav-links">
          {NAV.map(n => (
            <li key={n.id}>
              <a onClick={() => scrollTo(n.id)} style={{ cursor: "pointer" }}>{n.label}</a>
            </li>
          ))}
        </ul>
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(m => !m)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV.map(n => (
          <a key={n.id} onClick={() => scrollTo(n.id)} style={{ cursor: "pointer" }}>{n.label}</a>
        ))}
      </div>

      {/* ── Side dot nav ── */}
      <nav className="dot-nav" aria-label="Section navigation">
        {SECTIONS.map(s => (
          <div
            key={s.id}
            className={`dot-nav-item ${activeSection === s.id ? "active" : ""}`}
            onClick={() => scrollTo(s.id)}
            role="button"
            aria-label={s.label}
          >
            <span className="dot-label">{s.label}</span>
            <span className="dot" />
          </div>
        ))}
      </nav>

      {/* ══════════════════════════════════════════════════
          § 1  WE MAKE IT HAPPEN — hero with video
      ══════════════════════════════════════════════════ */}
      <section id="overview" ref={ref("overview")} className="hero-section">
        <div className="hero-video-bg">
          <div className="hero-video-fallback" />
          <video
            className="hero-video"
            autoPlay muted loop playsInline preload="auto"
            poster={IMGS.heroFallback}
          >
            {/* Vimeo direct mp4 links (free event footage) */}
            <source src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2155dc09a86a9b2b90b95ef84cf7d795023&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
            <source src="https://player.vimeo.com/external/291648067.sd.mp4?s=7f9ee1f8ec1e5376027e4a6d1d05d5738b2fbb29&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
          </video>
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">WE MAKE IT HAPPEN</h1>
        </div>
        <div className="hero-scroll-hint" onClick={() => scrollTo("stats")}>
          <span className="hero-scroll-text">SCROLL DOWN</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      {/* Hero body copy */}
      <div className="content-panel dark">
        <div className="content-inner">
          <blockquote>
            IMAGEIN has the history, the know-how and the innovative spirit to put together genuinely unique events.
          </blockquote>
          <blockquote>
            No ask is too great, no act is out of reach and no venue unobtainable
          </blockquote>
          <blockquote>
            <strong>WE MAKE IT HAPPEN!</strong>
          </blockquote>
        </div>
      </div>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════════════
          § 2  CONFERENCE & CONGRESS
      ══════════════════════════════════════════════════ */}
      <section id="stats" ref={ref("stats")} className="section-fullscreen">
        <div className="section-banner">
          <div className="section-banner-bg" style={{ backgroundImage: `url(${IMGS.conference_bg})` }} />
          <div className="section-banner-overlay" />
          <h2 className="section-banner-title">CONFERENCE &amp; CONGRESS</h2>
        </div>
      </section>

      <div className="content-panel">
        <div className="content-inner">
          <h2>CONFERENCE &amp; CONGRESS</h2>
          <p>
            Successful conferences take a lot of strategy, planning and work behind the scenes to ensure all the pieces
            are in place. It's time-consuming work and requires specialized knowledge, and you're stretched thin already.
            Imagine if you could leave all your conference details to experts? You can with IMAGEIN conference management
            solutions. We build foundations that provide conference hosts and their committees a historical background and
            a platform to launch from. We understand the value of partnership.
          </p>
        </div>
      </div>

      <Slideshow
        images={[IMGS.conf1, IMGS.conf2]}
        height="55vw"
        autoplay
      />

      <div className="section-divider" />

      {/* ══════════════════════════════════════════════════
          § 3  ENTERTAINMENT
      ══════════════════════════════════════════════════ */}
      <section id="titles" ref={ref("titles")} className="section-fullscreen">
        <div className="section-banner">
          <div className="section-banner-bg" style={{ backgroundImage: `url(${IMGS.entertainment_bg})` }} />
          <div className="section-banner-overlay" />
          <h2 className="section-banner-title">ENTERTAINMENT</h2>
        </div>
      </section>

      {/* Entertainment photo grid */}
      <div className="photo-grid">
        {[IMGS.ent1, IMGS.ent2, IMGS.ent3, IMGS.ent4, IMGS.ent5, IMGS.ent6, IMGS.ent7, IMGS.ent8, IMGS.ent9, IMGS.ent10, IMGS.ent11, IMGS.ent12].map((src, i) => (
          <img key={i} src={src} alt="" loading="lazy" />
        ))}
      </div>

      {/* Live Music */}
      <div className="content-panel dark">
        <div className="content-inner">
          <h2>LIVE MUSIC | BANDS | DJs</h2>
          <p>
            Without doubt the best way to get a party going is to turn the music up. Musical mega-stars aside we can also
            book world-class live music in the form of shining show bands and dazzling DJs to suit any occasion.
          </p>
        </div>
      </div>

      <Slideshow images={[IMGS.live1, IMGS.live2]} height="52vw" autoplay />

      {/* Walkabout */}
      <div className="content-panel darker">
        <div className="content-inner">
          <h2>WALKABOUT &amp; INTERACTIVE</h2>
          <p>
            Let us entertain your guests with a selection of table-side and interactive acts. Magicians, acrobats and
            clowns wandering freely, a gag here and some slight-of-hand there.
          </p>
        </div>
      </div>

      <Slideshow images={[IMGS.walkabout1]} height="50vw" autoplay={false} />

      {/* Bespoke */}
      <div className="content-panel dark">
        <div className="content-inner">
          <h2>BESPOKE PERFORMANCES</h2>
          <p>
            Let us suggest something entirely new, something not yet seen, something to make your party a truly
            once-in-a-lifetime event.
          </p>
        </div>
      </div>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════════════
          § 4  PRODUCTION
      ══════════════════════════════════════════════════ */}
      <section id="production" ref={ref("production")} className="section-fullscreen">
        <div className="section-banner">
          <div className="section-banner-bg" style={{ backgroundImage: `url(${IMGS.production_bg})` }} />
          <div className="section-banner-overlay" />
          <h2 className="section-banner-title">PRODUCTION</h2>
        </div>
      </section>

      <div className="content-panel">
        <div className="content-inner">
          <h2>FULL SERVICE EVENT MANAGEMENT</h2>
          <p>
            Our team will craft you an entirely bespoke space, one that caters perfectly to your special event.
            Cater to your every culinary want, sit back and enjoy your perfect event. Fill it with an awe-inspiring
            light show or book your most beloved artist to take center stage — our service is truly without limit and
            of course comes with the peace-of-mind of our complete and unwavering expertise.
          </p>
        </div>
      </div>

      <img className="fw-img" src={IMGS.marquee} alt="Marquee Solutions" loading="lazy" />

      <div className="content-panel darker">
        <div className="content-inner">
          <div className="two-col">
            <div>
              <h3>TEMPORARY STRUCTURES</h3>
              <p>
                Design your own space in a unique marquee or even have an entire film set remade just for you and your
                guests. We have the team, the knowledge and the experience to build you a unique setting for your event.
                Let us take you somewhere incredible.
              </p>
            </div>
            <div>
              <h3>MARQUEE SOLUTIONS</h3>
              <p>
                Making every occasion special — whether you are holding a garden party, a wedding or a corporate function,
                our Marquee team are here to ensure that your needs are dealt with in a professional and enthusiastic manner.
                The distinctive style of our marquees is complemented by our wide range of interiors that will reflect and
                enhance the atmosphere and image of the occasion, creating an unforgettable experience for guests and hosts alike.
              </p>
            </div>
          </div>
        </div>
      </div>

      <img className="fw-img" src={IMGS.production2} alt="Production setup" loading="lazy" />

      <div className="content-panel dark">
        <div className="content-inner">
          <h2>DÉCOR</h2>
          <p>
            IMAGEIN Decoration crew is specialised in design. Venue decoration, Gala Dinner, Exhibitions, Weddings,
            Cocktail parties, Christmas events, Themed events and stage sets — providing our clients with innovative
            styling and décor.
          </p>
        </div>
      </div>

      <img
        className="fw-img-contain"
        src={IMGS.decor}
        alt="Decor collage"
        loading="lazy"
      />

      <div className="content-panel darker">
        <div className="content-inner">
          <h2>STAGING &amp; SCENIC DESIGN</h2>
          <p>
            With our bespoke staging and scenery design service we will not only give your event an incredible focal
            point but theme the entire space, to allow you and your guests to escape into a wonderland.
          </p>
        </div>
      </div>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════════════
          § 5  AVs & SPECIAL EFFECTS
      ══════════════════════════════════════════════════ */}
      <section id="avs" ref={ref("avs")} className="section-fullscreen">
        <div className="section-banner">
          <div className="section-banner-bg" style={{ backgroundImage: `url(${IMGS.avs_bg})` }} />
          <div className="section-banner-overlay" />
          <h2 className="section-banner-title">AVs &amp; SPECIAL EFFECTS</h2>
        </div>
      </section>

      <div className="content-panel dark">
        <div className="content-inner">
          <h2>VISUAL &amp; SPECIAL EFFECTS</h2>
          <p>
            Pyrotechnics, projection mapping, LED displays, flying objects, fire leaping from water —
            as with so many things, if you can dream it our team of specialists can make it happen!
          </p>
        </div>
      </div>

      <img className="fw-img" src={IMGS.lighting_booth} alt="Trade show lighting" loading="lazy" />

      <div className="content-panel darker">
        <div className="content-inner">
          <h2>DRAMATIC LIGHTING</h2>
          <p>
            Our lighting team transform spaces. Using the latest equipment we fill venues with individuality and
            energy — automated lasers, dynamic mood-lighting or sultry tones. It's all about the atmosphere.
          </p>
        </div>
      </div>

      <img className="fw-img" src={IMGS.audio} alt="Audio equipment" loading="lazy" />

      <div className="content-panel dark">
        <div className="content-inner">
          <h2>AUDIO SOLUTIONS (AUDIO PERFECTION)</h2>
          <p>
            Our audio equipment surpasses all industry standards and is frequently used by the world's most iconic
            stars, DJs and bands. We're proud of our incredible audio team and their breadth of knowledge.
          </p>
        </div>
      </div>

      {/* Social links row */}
      <div className="social-row">
        {[
          { icon: "📘", label: "FACEBOOK",  href: "https://www.facebook.com/imageinpt" },
          { icon: "📷", label: "INSTAGRAM", href: "https://www.instagram.com/imagein.pt/" },
          { icon: "✉️", label: "EMAIL",     href: "mailto:info@imagein-events.com" },
        ].map(s => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
            <span className="social-icon">{s.icon}</span>
            {s.label}
          </a>
        ))}
      </div>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════════════
          § 6  OUR CLIENTS
      ══════════════════════════════════════════════════ */}
      <section id="clients" ref={ref("clients")}>
        <div className="clients-wrap">
          <h2 className="clients-title">OUR CLIENTS</h2>
          <img className="clients-img" src={IMGS.clients} alt="Our Clients" loading="lazy" />
        </div>
      </section>

      <div className="section-divider" />

      {/* ══════════════════════════════════════════════════
          § 7  CONTACT
      ══════════════════════════════════════════════════ */}
      <section id="contact" ref={ref("contact")}>
        <div className="contact-wrap">
          <div className="contact-inner">
            <h2 className="contact-title">GET IN TOUCH</h2>

            {/* Info row */}
            <div className="contact-info-row">
              <div className="contact-info-item">
                <div className="ci-label">ADDRESS</div>
                <div className="ci-val">
                  Avenida Fontes Pereira de Melo<br />
                  Lisboa, Portugal
                </div>
              </div>
              <div className="contact-info-item">
                <div className="ci-label">PHONE</div>
                <div className="ci-val">
                  <a href="tel:+351210999357">(+351) 210 999 357</a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="ci-label">EMAIL</div>
                <div className="ci-val">
                  <a href="mailto:info@imagein-events.com">info@imagein-events.com</a>
                </div>
              </div>
            </div>

            <div className="divider-line" />
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════ */}
      <footer className="site-footer">
        <span className="footer-copy">Eventique, Comunicação e Imagem, Lda</span>
        <div className="footer-nav">
          <a href="https://www.instagram.com/imagein.pt/" target="_blank" rel="noreferrer">INSTAGRAM</a>
          <a href="https://www.facebook.com/imageinpt"     target="_blank" rel="noreferrer">FACEBOOK</a>
          <a href="mailto:info@imagein-events.com">EMAIL</a>
        </div>
        <div className="back-to-top" onClick={scrollTop} role="button">
          ↑ TOP
        </div>
      </footer>
    </>
  );
}
