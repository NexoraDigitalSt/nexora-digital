
:root {
  --bg: #08090D;
  --surface: #101219;
  --surface-light: #151925;
  --blue: #648AFF;
  --ice: #A9BEFF;
  --violet: #9871FF;
  --white: #F2F4FA;
  --muted: #9298A8;
  --border: rgba(255,255,255,.09);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  background: var(--bg);
  color: var(--white);
  font-family: "DM Sans", sans-serif;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
}

.container {
  width: min(1160px, calc(100% - 48px));
  margin: auto;
}

.section {
  padding: 120px 0;
  position: relative;
}

/* HEADER */

.site-header {
  height: 82px;
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(8,9,13,.82);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}

.nav-wrapper,
.navigation,
.brand {
  display: flex;
  align-items: center;
}

.nav-wrapper {
  height: 100%;
  justify-content: space-between;
}

.brand {
  gap: 11px;
  font-family: "Space Grotesk", sans-serif;
  font-weight: 700;
  letter-spacing: 2px;
  font-size: 17px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  border: 1px solid rgba(100,138,255,.6);
  border-radius: 10px;
  color: var(--ice);
  background: rgba(100,138,255,.1);
  box-shadow: 0 0 25px rgba(100,138,255,.12);
}

.brand-accent {
  color: var(--blue);
}

.navigation {
  gap: 32px;
}

.navigation a {
  color: var(--muted);
  font-size: 13px;
  transition: .25s;
}

.navigation a:hover {
  color: var(--white);
}

.navigation .nav-contact {
  color: var(--white);
  border: 1px solid rgba(100,138,255,.5);
  padding: 11px 17px;
  border-radius: 7px;
}

.navigation .nav-contact:hover {
  background: rgba(100,138,255,.13);
}

.menu-toggle {
  display: none;
  background: transparent;
  border: 0;
  cursor: pointer;
}

/* HERO */

.hero {
  min-height: 720px;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.eyebrow,
.section-index,
.project-category,
.hero-bottom,
.project-status,
.portfolio-note,
.footer-discord,
.footer-bottom {
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: 700;
}

.eyebrow {
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
}

.status-dot,
.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #7DDDA8;
  box-shadow: 0 0 12px rgba(125,221,168,.7);
}

.hero-title,
.section-heading h2,
.about-heading h2,
.contact-content h2 {
  font-family: "Space Grotesk", sans-serif;
  font-weight: 600;
  letter-spacing: -3px;
}

.hero-title {
  font-size: clamp(54px, 8vw, 100px);
  line-height: 1.04;
  max-width: 950px;
}

.gradient-text {
  background: linear-gradient(100deg, #A9BEFF, #648AFF 55%, #9871FF);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-description {
  color: var(--muted);
  line-height: 1.9;
  max-width: 520px;
  margin-top: 28px;
  font-size: 15px;
}

.hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 35px;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  padding: 15px 20px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 700;
  transition: .3s;
}

.button-primary {
  background: linear-gradient(110deg, #648AFF, #806DFF);
  color: white;
  box-shadow: 0 8px 30px rgba(100,138,255,.17);
}

.button-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(100,138,255,.3);
}

.button-secondary {
  border: 1px solid var(--border);
  color: var(--white);
}

.button-secondary:hover {
  border-color: var(--blue);
  background: rgba(100,138,255,.07);
}

.hero-bottom {
  display: flex;
  align-items: center;
  gap: 15px;
  color: #717889;
  margin-top: 100px;
}

.hero-line {
  height: 1px;
  width: 35px;
  background: var(--border);
}

.hero-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
}

.orb-one {
  width: 400px;
  height: 400px;
  background: rgba(68,94,200,.12);
  right: -80px;
  top: 80px;
}

.orb-two {
  width: 250px;
  height: 250px;
  background: rgba(130,80,220,.08);
  right: 30%;
  bottom: -100px;
}

.hero-grid {
  position: absolute;
  inset: 0;
  opacity: .12;
  background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
  background-size: 65px 65px;
  mask-image: linear-gradient(to right, transparent, black);
}

/* MARQUEE */

.marquee-section {
  overflow: hidden;
  padding: 20px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: rgba(255,255,255,.015);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 28s linear infinite;
}

.marquee-track span {
  white-space: nowrap;
  color: #737B8E;
  font-family: "Space Grotesk", sans-serif;
  font-size: 12px;
  letter-spacing: 4px;
  padding-right: 45px;
}

@keyframes marquee {
  to { transform: translateX(-50%); }
}

/* SECTION HEADINGS */

.section-heading {
  margin-bottom: 55px;
}

.section-index {
  color: var(--blue);
  margin-bottom: 20px;
}

.section-heading h2,
.about-heading h2,
.contact-content h2 {
  font-size: clamp(38px, 5vw, 62px);
  line-height: 1.1;
}

.section-heading p {
  color: var(--muted);
  font-size: 14px;
  margin-top: 18px;
  line-height: 1.8;
}

/* SERVICES */

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.service-card {
  position: relative;
  background: linear-gradient(145deg, #141722, #0D0F15);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 32px;
  min-height: 275px;
  transition: .35s;
}

.service-card:hover {
  transform: translateY(-7px);
  border-color: rgba(100,138,255,.4);
  box-shadow: 0 15px 45px rgba(0,0,0,.2);
}

.service-number {
  color: #626B7F;
  font-size: 11px;
  letter-spacing: 2px;
}

.service-icon {
  font-size: 30px;
  color: var(--ice);
  margin: 30px 0 22px;
}

.service-card h3 {
  font-family: "Space Grotesk", sans-serif;
  font-size: 20px;
  margin-bottom: 12px;
}

.service-card p {
  color: var(--muted);
  line-height: 1.8;
  font-size: 13px;
}

.service-arrow {
  position: absolute;
  right: 30px;
  top: 30px;
  color: var(--blue);
}

/* WORK */

.work-section {
  background: linear-gradient(180deg, transparent, rgba(100,138,255,.025), transparent);
}

.project-card {
  display: block;
  color: inherit;
  border: 1px solid var(--border);
  background: var(--surface);
  border-radius: 14px;
  overflow: hidden;
  transition: transform .35s, border-color .35s, box-shadow .35s;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: rgba(100,138,255,.5);
  box-shadow: 0 20px 60px rgba(0,0,0,.28), 0 0 35px rgba(100,138,255,.07);
}

.project-card:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 5px;
}

.project-visual {
  height: 390px;
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 50%, rgba(85,116,225,.22), transparent 55%),
    linear-gradient(135deg, #111626, #080A11);
}

.project-visual::before,
.project-visual::after {
  content: "";
  position: absolute;
  width: 460px;
  height: 460px;
  border: 1px solid rgba(169,190,255,.1);
  border-radius: 50%;
  transition: transform .7s;
}

.project-visual::after {
  width: 340px;
  height: 340px;
}

.project-card:hover .project-visual::before {
  transform: scale(1.12) rotate(20deg);
}

.project-card:hover .project-visual::after {
  transform: scale(1.15) rotate(-20deg);
}

.project-visual-glow {
  position: absolute;
  width: 200px;
  height: 200px;
  background: rgba(100,138,255,.2);
  filter: blur(90px);
}

.sync-preview {
  text-align: center;
  position: relative;
  z-index: 2;
  transition: transform .4s;
}

.project-card:hover .sync-preview {
  transform: scale(1.04);
}

.sync-preview-label,
.sync-preview-caption {
  font-size: 9px;
  color: #A9BEFF;
  letter-spacing: 4px;
}

.sync-preview-letter {
  font-family: "Space Grotesk", sans-serif;
  font-size: clamp(100px, 20vw, 180px);
  line-height: 1;
  font-weight: 700;
  color: transparent;
  -webkit-text-stroke: 2px #A9BEFF;
  text-shadow: 0 0 50px rgba(100,138,255,.4);
}

.sync-preview-name {
  font-family: "Space Grotesk", sans-serif;
  font-size: 25px;
  font-weight: 700;
  letter-spacing: 12px;
}

.sync-preview-name span {
  color: var(--blue);
}

.sync-preview-caption {
  margin-top: 12px;
}

.project-visit {
  position: absolute;
  right: 25px;
  bottom: 25px;
  color: var(--ice);
  font-size: 10px;
  letter-spacing: 2px;
  opacity: .7;
  transition: .3s;
}

.project-card:hover .project-visit {
  opacity: 1;
  transform: translateX(-5px);
}

.project-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  padding: 30px;
}

.project-category {
  color: var(--blue);
  font-size: 9px;
  margin-bottom: 12px;
}

.project-info h3 {
  font-family: "Space Grotesk", sans-serif;
  font-size: 28px;
}

.project-arrow {
  color: var(--blue);
  font-size: 18px;
  opacity: 0;
  transition: .3s;
}

.project-card:hover .project-arrow {
  opacity: 1;
}

.project-info p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
  max-width: 560px;
  margin-top: 10px;
}

.project-status {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #7DDDA8;
  white-space: nowrap;
}

.portfolio-note {
  display: flex;
  justify-content: space-between;
  color: #70788A;
  margin-top: 28px;
  font-size: 9px;
}

/* PROCESS */

.process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.process-item {
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.process-item > span {
  color: var(--blue);
  font-family: "Space Grotesk", sans-serif;
  font-size: 13px;
}

.process-item h3 {
  font-family: "Space Grotesk", sans-serif;
  font-size: 20px;
  margin: 25px 0 12px;
}

.process-item p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* ABOUT */

.about-section {
  background: #0C0E14;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.about-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 90px;
}

.about-content p {
  color: var(--muted);
  font-size: 14px;
  line-height: 2;
  margin-bottom: 20px;
}

.about-content .about-lead {
  color: var(--white);
  font-size: 19px;
  line-height: 1.7;
}

.text-link {
  display: inline-flex;
  gap: 20px;
  align-items: center;
  color: var(--ice);
  font-size: 13px;
  margin-top: 12px;
}

.text-link:hover {
  color: white;
}

/* CONTACT */

.contact-section {
  text-align: center;
}

.contact-content h2 {
  margin: 25px 0;
}

.contact-content p {
  color: var(--muted);
  font-size: 14px;
  margin-bottom: 30px;
  line-height: 1.8;
}

.contact-content .section-index {
  color: var(--blue);
}

/* FOOTER */

.site-footer {
  border-top: 1px solid var(--border);
  background: #07080B;
}

.footer-top {
  min-height: 115px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-bottom: 1px solid var(--border);
}

.footer-top p {
  color: var(--muted);
  font-size: 12px;
}

.footer-discord {
  color: var(--ice);
  font-size: 9px;
}

.footer-bottom {
  min-height: 65px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #6E7483;
  font-size: 9px;
}

.footer-bottom a:hover {
  color: var(--ice);
}

/* REVEAL ANIMATIONS */

.reveal {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity .8s ease, transform .8s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* CURSOR GLOW */

.cursor-glow {
  position: fixed;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: rgba(100,138,255,.045);
  filter: blur(60px);
  pointer-events: none;
  z-index: 0;
  transform: translate(-50%, -50%);
}

/* RESPONSIVE */

@media (max-width: 850px) {
  .navigation {
    gap: 18px;
  }

  .navigation a {
    font-size: 11px;
  }

  .services-grid {
    grid-template-columns: 1fr 1fr;
  }

  .process-grid {
    grid-template-columns: 1fr 1fr;
    row-gap: 40px;
  }

  .about-layout {
    gap: 40px;
  }
}

@media (max-width: 650px) {
  .container {
    width: min(100% - 36px, 1160px);
  }

  .section {
    padding: 85px 0;
  }

  .site-header {
    height: 72px;
  }

  .menu-toggle {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 10px;
    z-index: 102;
  }

  .menu-toggle span {
    width: 23px;
    height: 2px;
    background: white;
    transition: .3s;
  }

  .navigation {
    position: absolute;
    top: 71px;
    left: 0;
    right: 0;
    padding: 25px 24px;
    background: rgba(8,9,13,.98);
    border-bottom: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: .3s;
  }

  .navigation.open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .navigation a {
    padding: 15px 0;
    font-size: 14px;
    border-bottom: 1px solid var(--border);
  }

  .navigation .nav-contact {
    text-align: center;
    margin-top: 15px;
  }

  .hero {
    min-height: 670px;
  }

  .hero-title {
    letter-spacing: -2px;
  }

  .hero-description {
    font-size: 14px;
  }

  .hero-bottom {
    margin-top: 75px;
    font-size: 8px;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }

  .service-card {
    min-height: 240px;
  }

  .project-visual {
    height: 270px;
  }

  .project-info {
    align-items: flex-start;
    flex-direction: column;
    padding: 24px;
  }

  .project-status {
    margin-top: 5px;
  }

  .portfolio-note {
    flex-direction: column;
    gap: 10px;
  }

  .process-grid {
    grid-template-columns: 1fr 1fr;
    gap: 30px 18px;
  }

  .about-layout {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .contact-content h2 {
    letter-spacing: -2px;
  }

  .footer-top {
    align-items: flex-start;
    flex-direction: column;
    padding: 30px 0;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    justify-content: center;
    gap: 15px;
    padding: 20px 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }
}
