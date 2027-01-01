import React, { useState, useEffect, useRef } from 'react';
import './style/Home.css';
import homeback from '../assets/home.jpg';
import logo from '../assets/logo.jpeg';
import trophy from '../assets/tropy.png';
import char1 from '../assets/characters/character (1).png';
import char4 from '../assets/characters/character (4).png';
import char5 from '../assets/characters/character (5).png';
import char6 from '../assets/characters/character (6).png';
import char7 from '../assets/characters/character (7).png';
import char8 from '../assets/characters/character (8).png';
import char9 from '../assets/characters/character (9).png';
import char10 from '../assets/characters/character (10).png';
import char11 from '../assets/characters/character (11).png';
import char12 from '../assets/characters/character (12).png';
import char13 from '../assets/characters/character (13).png';
import char14 from '../assets/characters/character (14).png';
import char15 from '../assets/characters/character (15).png';
import char16 from '../assets/characters/character (16).png';

// character (2) & character (3) நீக்கப்பட்டுள்ளன — நீங்கள் விரும்பும் புதிய இமேஜ்களை இங்கு மாற்றிக்கொள்ளலாம்
const altChar2 = null; // எ.கா: import altChar2 from '../assets/characters/custom-2.png';
const altChar3 = null; // எ.கா: import altChar3 from '../assets/characters/custom-3.png';

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lang, setLang] = useState('en'); // 'en' | 'ta'

  const docShellRef = useRef(null);

  useEffect(() => {
    if (!docShellRef.current) return;

    const targets = docShellRef.current.querySelectorAll('.am-text-popup, .am-char-popup');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('am-in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      if (!docShellRef.current) return;
      const rect = docShellRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) {
        setScrollProgress(100);
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      setScrollProgress(Math.round((scrolled / totalScrollable) * 100));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [lang]);

  const handleDownloadAndRegister = () => {
    window.open(
      'https://play.google.com/store/apps/details?id=com.mathbook',
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  // Character box with text badge placed ABOVE the character box
  const renderMediaPanel = (src, alt, badgeText, isCompact = false) => {
    if (!src) return null;
    return (
      <div className={`am-node-media am-char-popup ${isCompact ? 'am-media-compact' : ''}`}>
        {badgeText && <span className="am-side-badge">{badgeText}</span>}
        <div className="am-node-media-card">
          <img src={src} alt={alt} className="am-node-media-img" />
        </div>
      </div>
    );
  };

  const finaleStagesEn = [
    {
      title: 'GRAND FINALE – STAGE 1',
      points: [
        'Participants: All 5 finalists.',
        'Total Questions: 50.',
        'Duration: 30 Minutes.',
        'Selection: Top 4 scorers.',
      ],
      desc: 'All five finalists will participate in this stage. The four highest-scoring participants will advance to Stage 2.',
    },
    {
      title: 'GRAND FINALE – STAGE 2',
      points: [
        'Participants: 4 qualifiers.',
        'Total Questions: 30.',
        'Duration: 20 Minutes.',
        'Selection: Top 3 scorers.',
      ],
      desc: 'The three highest-scoring participants will advance to Stage 3.',
    },
    {
      title: 'GRAND FINALE – STAGE 3',
      points: [
        'Participants: 3 qualifiers.',
        'Total Questions: 10.',
        'Duration: 10 Minutes.',
        'Selection: Top 2 scorers.',
      ],
      desc: 'The two highest-scoring participants will advance to the final championship stage.',
    },
    {
      title: 'GRAND FINALE – STAGE 4',
      points: [
        'Participants: 2 finalists.',
        'Total Questions: 10.',
        'Duration: 10 Minutes.',
        'Selection: 1 Title Winner.',
      ],
      desc: 'The two finalists will compete in the ultimate stage of AlphaMaster 2027.',
    },
  ];

  const finaleStagesTa = [
    {
      title: 'மாபெரும் இறுதிப்போட்டி – நிலை 1',
      points: [
        'போட்டியாளர்கள்: 5 இறுதிப் போட்டியாளர்களும்',
        'மொத்த கேள்விகள்: 50',
        'கால அளவு: 30 நிமிடங்கள்',
        'தேர்வு: முதல் 4 மதிப்பெண் பெற்றவர்கள்.',
      ],
      desc: 'ஐந்து இறுதிப் போட்டியாளர்களும் இந்த நிலையில் பங்கேற்பார்கள். அதிக மதிப்பெண் பெறும் முதல் நான்கு பேர் நிலை 2-க்கு முன்னேறுவார்கள்.',
    },
    {
      title: 'மாபெரும் இறுதிப்போட்டி – நிலை 2',
      points: [
        'போட்டியாளர்கள்: 4 தகுதி பெற்றவர்கள்',
        'மொத்த கேள்விகள்: 30',
        'கால அளவு: 20 நிமிடங்கள்',
        'தேர்வு: முதல் 3 மதிப்பெண் பெற்றவர்கள்.',
      ],
      desc: 'அதிக மதிப்பெண் பெறும் முதல் மூன்று பேர் நிலை 3-க்கு முன்னேறுவார்கள்.',
    },
    {
      title: 'மாபெரும் இறுதிப்போட்டி – நிலை 3',
      points: [
        'போட்டியாளர்கள்: 3 தகுதி பெற்றவர்கள்',
        'மொத்த கேள்விகள்: 10',
        'கால அளவு: 10 நிமிடங்கள்',
        'தேர்வு: முதல் 2 மதிப்பெண் பெற்றவர்கள்.',
      ],
      desc: 'அதிக மதிப்பெண் பெறும் முதல் இரண்டு பேர் இறுதி சாம்பியன்ஷிப் நிலைக்கு முன்னேறுவார்கள்.',
    },
    {
      title: 'மாபெரும் இறுதிப்போட்டி – நிலை 4',
      points: [
        'போட்டியாளர்கள்: 2 இறுதிப் போட்டியாளர்கள்',
        'மொத்த கேள்விகள்: 10',
        'கால அளவு: 10 நிமிடங்கள்',
        'தேர்வு: 1 சாம்பியன்.',
      ],
      desc: 'இரண்டு இறுதிப் போட்டியாளர்களும் ஆல்ஃபாமாஸ்டர் 2027-இன் உச்சகட்ட இறுதி நிலையில் போட்டியிடுவார்கள்.',
    },
  ];

  const renderFinaleAutoScroll = (stages) => (
    <div className="am-finale-marquee">
      <div className="am-finale-track">
        {[...stages, ...stages].map((stage, idx) => (
          <div key={idx} className="am-doc-sub-card am-finale-card">
            <h4>{stage.title}</h4>
            <ul className="am-doc-branch-list">
              {stage.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <p>{stage.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const isTa = lang === 'ta';

  return (
    <div className="home-page-wrapper" style={{ backgroundImage: `url(${homeback})` }}>
      <div className="am-doc-progress-track am-progress-left" aria-hidden="true">
        <div
          className="am-doc-progress-fill am-snake-slider"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>
      <div className="am-doc-progress-track am-progress-right" aria-hidden="true">
        <div
          className="am-doc-progress-fill am-snake-slider"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>

      <div className="am-container am-container-full">
        <div ref={docShellRef} className="am-doc-shell am-doc-full-width am-shell-entrance">
          {/* Small Right-Side Top Language Dropdown */}
          <div className="am-lang-top-right">
            <select
              aria-label="Translate Language"
              className="am-lang-dropdown"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              <option value="en">English</option>
              <option value="ta">தமிழ்</option>
            </select>
          </div>

          <div className="am-doc-hero" onMouseMove={handleCardMouseMove}>
            <div className="am-doc-kicker">
              {isTa
                ? 'நாவிக் எடுடெக் பிரைவேட் லிமிடெட் (Naavic Edutech Private Limited) நிறுவனத்தின் முன்முயற்சி'
                : 'An Initiative of Naavic Edutech Private Limited'}
            </div>
            <h2 className="am-title-reveal">
              {isTa ? 'ஆல்ஃபாமாஸ்டர் 2027 (ALPHAMASTER 2027)' : 'ALPHAMASTER 2027'}
            </h2>
            <p className="am-doc-sub">
              {isTa ? 'தேசிய கணித சாம்பியன்ஷிப்' : 'NATIONAL MATHEMATICS CHAMPIONSHIP'}
            </p>
            <div className="am-doc-tag am-pulse-glow">
              {isTa ? 'அதிகாரப்பூர்வ நிகழ்வு அறிவிப்பு' : 'OFFICIAL EVENT ANNOUNCEMENT'}
            </div>

            <div className="am-visual-banner am-float-slow">
              <svg viewBox="0 0 780 144" className="am-math-svg" role="img" aria-label="AlphaMaster 2027 Championship Visual">
                <defs>
                  <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00b8ff" />
                    <stop offset="50%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#00d4ff" />
                  </linearGradient>
                  <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#dcfce7" />
                    <stop offset="100%" stopColor="#e0f2fe" />
                  </radialGradient>
                  <clipPath id="amLogoCircleClip">
                    <circle cx="84" cy="72" r="34" />
                  </clipPath>
                </defs>

                <rect x="8" y="8" width="764" height="128" rx="20" fill="#f4fbf7" stroke="url(#neonGrad)" strokeWidth="2.5" />

                <circle cx="84" cy="72" r="44" fill="none" stroke="#00b8ff" strokeWidth="1.6" strokeDasharray="6 5" className="am-svg-orbit" />
                <circle cx="84" cy="72" r="35" fill="#ffffff" stroke="#22c55e" strokeWidth="2.4" />
                <image
                  href={logo}
                  x="50"
                  y="38"
                  width="68"
                  height="68"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#amLogoCircleClip)"
                />

                <text x="390" y="58" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800">
                  {isTa
                    ? '4 சுற்றுகள் • 30,000 புள்ளிகள் • நாமக்கல் '
                    : '4 ROUNDS • 30,000 POINTS • NAMAKKAL '}
                </text>
                <text x="390" y="90" textAnchor="middle" fill="#15803d" fontSize="15.5" fontWeight="800">
                  {isTa
                    ? 'இறுதிப்போட்டி: 22 டிசம்பர் 2027 • அதிகபட்சம் ₹10,00,000 நிதியுதவி'
                    : 'GRAND FINALE: 22 DEC 2027 • UPTO ₹10,00,000 SPONSORSHIP'}
                </text>

                <circle cx="696" cy="72" r="44" fill="none" stroke="#22c55e" strokeWidth="1.6" strokeDasharray="6 5" className="am-svg-orbit-rev" />
                <circle cx="696" cy="72" r="34" fill="url(#orbGlow)" stroke="#00b8ff" strokeWidth="2.2" />
                <text x="696" y="81" textAnchor="middle" fill="#15803d" fontSize="25" fontWeight="800">∑</text>
              </svg>
            </div>

            <div className="am-doc-key-grid">
              <div className="am-doc-key-item am-text-popup" style={{ '--stagger': 0 }}>
                <span>{isTa ? 'அறிவிப்பு தேதி' : 'Announcement Date'}</span>
                <strong className="am-date-chip">{isTa ? '1 ஜனவரி 2027' : '1 January 2027'}</strong>
              </div>
              <div className="am-doc-key-item am-text-popup" style={{ '--stagger': 1 }}>
                <span>{isTa ? 'சாம்பியன்ஷிப் தொடக்கம்' : 'Championship Commencement'}</span>
                <strong className="am-date-chip">{isTa ? '5 டிசம்பர் 2027' : '5 December 2027'}</strong>
              </div>
              <div className="am-doc-key-item am-text-popup" style={{ '--stagger': 2 }}>
                <span>{isTa ? 'மாபெரும் இறுதிப்போட்டி (தேசிய கணித தினம்)' : 'Grand Finale (National Mathematics Day)'}</span>
                <strong className="am-date-chip">{isTa ? '22 டிசம்பர் 2027' : '22 December 2027'}</strong>
              </div>
              <div className="am-doc-key-item am-text-popup" style={{ '--stagger': 3 }}>
                <span>{isTa ? 'அதிகாரப்பூர்வ இணையதளம்' : 'Official Website'}</span>
                <strong>www.alphamaster.in</strong>
              </div>
              <div className="am-doc-key-item am-text-popup" style={{ '--stagger': 4 }}>
                <span>{isTa ? 'நிகழ்வு ஏற்பாட்டாளர்' : 'Organiser'}</span>
                <strong>{isTa ? 'நாவிக் எடுடெக் பிரைவேட் லிமிடெட்' : 'Naavic Edutech Private Limited'}</strong>
              </div>
            </div>

            <div className="am-doc-hero-action">
              <button
                type="button"
                onClick={handleDownloadAndRegister}
                className="am-doc-primary-btn am-shimmer-btn"
              >
                <span>
                  {isTa ? 'மேத்புக் செயலியைப் பதிவிறக்குக & பதிவு செய்க' : 'Download Mathbook App & Register Now'}
                </span>
              </button>
            </div>
          </div>

          {!isTa ? (
            /* ================= ENGLISH CONTENT ================= */
            <>
              <div className="am-doc-tree">
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">1</span>
                    <h3>ABOUT ALPHAMASTER</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <p>AlphaMaster is a national-level mathematics championship organised by Naavic Edutech Private Limited through its educational platform, Mathbook.</p>
                      <p>The championship is designed to identify, encourage and recognise individuals with exceptional mathematical knowledge, calculation speed, accuracy, problem-solving abilities and mental mathematical skills.</p>
                      <p>AlphaMaster aims to create a platform where mathematics learners can demonstrate their abilities, compete with other talented participants and achieve national-level recognition.</p>
                      <p>The championship will progress through four competitive rounds, beginning with online examinations and culminating in a physical grand finale.</p>
                      <p>The ultimate objective is to identify one outstanding participant as the <strong className="am-key-phrase">ALPHAMASTER 2027 – NATIONAL MATHEMATICS CHAMPION</strong>.</p>
                    </div>
                    {renderMediaPanel(char1, 'AlphaMaster Math Champion Guide', 'CHAMPION MENTOR')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">2</span>
                    <h3>EVENT OVERVIEW</h3>
                  </div>
                  <div className={`am-doc-node-body ${altChar2 ? 'am-node-split am-split-left' : ''}`}>
                    <div className="am-node-text am-text-popup">
                      <p>AlphaMaster 2027 will consist of four rounds:</p>
                      <div className="am-doc-table-scroll">
                        <table className="am-doc-table">
                          <thead>
                            <tr>
                              <th>Round</th>
                              <th>Date</th>
                              <th>Mode</th>
                              <th>Selection</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><strong>Round 1</strong></td>
                              <td><span className="am-date-chip">5 December 2027</span></td>
                              <td>Online</td>
                              <td><strong>Top 500</strong></td>
                            </tr>
                            <tr>
                              <td><strong>Round 2</strong></td>
                              <td><span className="am-date-chip">12 December 2027</span></td>
                              <td>Online</td>
                              <td><strong>Top 50</strong></td>
                            </tr>
                            <tr>
                              <td><strong>Round 3</strong></td>
                              <td><span className="am-date-chip">19 December 2027</span></td>
                              <td>Physical – Namakkal</td>
                              <td><strong>Top 5</strong></td>
                            </tr>
                            <tr>
                              <td><strong>Grand Finale</strong></td>
                              <td><span className="am-date-chip">22 December 2027</span></td>
                              <td>Physical</td>
                              <td><strong className="am-key-phrase">1 Title Winner + 4 Runners</strong></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p>All rounds will be conducted according to the official examination and competition rules.</p>
                    </div>
                    {renderMediaPanel(altChar2, 'Custom Event Overview Visual', 'EVENT ROADMAP')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">3</span>
                    <h3>ELIGIBILITY CRITERIA</h3>
                  </div>
                  <div className={`am-doc-node-body ${altChar3 ? 'am-node-split am-split-right' : ''}`}>
                    <div className="am-node-text am-text-popup">
                      <p>Participation in AlphaMaster 2027 is open to eligible Mathbook learners who fulfil the following requirements:</p>
                      <ul className="am-doc-branch-list">
                        <li>Participants must be registered learners of Mathbook.</li>
                        <li>Participants must have accumulated a minimum of <strong className="am-key-phrase">30,000 Premium Points</strong> in their Mathbook account on or before <span className="am-date-chip">30 November 2027</span>.</li>
                        <li>Only eligible and verified Premium Points recorded in the official Mathbook system will be considered.</li>
                        <li>Participants must have a valid and active Mathbook account, subject to the official eligibility verification process.</li>
                        <li>Participants must provide accurate personal and contact information required for championship participation.</li>
                        <li>Participants must comply with the official AlphaMaster rules and regulations.</li>
                      </ul>
                      <div className="am-doc-highlight-line">
                        <strong>Eligibility Cut-off Date:</strong> <span className="am-date-chip">30 November 2027</span> — Only participants satisfying the eligibility requirements by the specified cut-off date will qualify for the championship.
                      </div>
                    </div>
                    {renderMediaPanel(altChar3, 'Custom Eligibility Visual', '30,000 POINTS RULE')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">4</span>
                    <h3>ROUND 1 – NATIONAL ONLINE QUALIFICATION ROUND</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-meta-strip">
                        <span><strong>Date:</strong> <span className="am-date-chip">5 December 2027</span></span>
                        <span><strong>Mode:</strong> Online</span>
                        <span><strong>Duration:</strong> 2 Hours</span>
                        <span><strong>Total Questions:</strong> 100</span>
                        <span><strong>Selection:</strong> <strong>Top 500 Participants</strong></span>
                      </div>
                      <h4>Examination Structure</h4>
                      <p>The first round will be conducted through an online examination.</p>
                      <ul className="am-doc-branch-list">
                        <li>Each participant will be required to answer 100 mathematics questions.</li>
                        <li>The total examination duration will be 2 hours.</li>
                        <li>Participants will be evaluated based on their examination performance.</li>
                        <li>The <strong>top 500 scorers</strong> will qualify for Round 2.</li>
                      </ul>
                      <h4>Participation Recognition</h4>
                      <p>Every participant who takes part in Round 1 will receive a <strong className="am-key-phrase">Digital Participation Certificate</strong> issued by the organiser.</p>
                      <p>The certificate will recognise the participant's participation in AlphaMaster 2027 – Round 1.</p>
                    </div>
                    {renderMediaPanel(char4, 'Round 1 Online Exam Explainer', 'ROUND 1 QUALIFIER')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">5</span>
                    <h3>ROUND 2 – NATIONAL ADVANCED ONLINE ROUND</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-meta-strip">
                        <span><strong>Date:</strong> <span className="am-date-chip">12 December 2027</span></span>
                        <span><strong>Mode:</strong> Online</span>
                        <span><strong>Duration:</strong> 2 Hours</span>
                        <span><strong>Total Questions:</strong> 100</span>
                        <span><strong>Selection:</strong> <strong>Top 50 Participants</strong></span>
                      </div>
                      <h4>Examination Structure</h4>
                      <p>The 500 qualified participants from Round 1 will compete in the second online examination.</p>
                      <ul className="am-doc-branch-list">
                        <li>Total questions: 100.</li>
                        <li>Examination duration: 2 hours.</li>
                        <li>Participants will be evaluated based on their examination performance.</li>
                        <li>The <strong>top 50 scorers</strong> will qualify for the physical third round.</li>
                      </ul>
                      <h4>Participation Recognition</h4>
                      <p>All participants who appear for Round 2 will receive a <strong className="am-key-phrase">Physical Participation Certificate</strong> issued by Naavic Edutech Private Limited.</p>
                      <p>The certificate will recognise their achievement in qualifying for and participating in the second round of the national championship.</p>
                    </div>
                    {renderMediaPanel(char5, 'Round 2 Advanced Exam Explainer', 'ROUND 2 ADVANCED')}
                  </div>
                </section>

                {/* SECTION 6 — COMPACT IMAGE */}
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">6</span>
                    <h3>ROUND 3 – NATIONAL PHYSICAL CHAMPIONSHIP ROUND</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-meta-strip">
                        <span><strong>Date:</strong> <span className="am-date-chip">19 December 2027</span></span>
                        <span><strong>Venue:</strong> <strong>Namakkal, Tamil Nadu</strong></span>
                        <span><strong>Mode:</strong> Physical Examination</span>
                        <span><strong>Participants:</strong> Top 50 qualifiers from Round 2</span>
                        <span><strong>Final Selection:</strong> <strong>Top 5 Participants</strong></span>
                      </div>
                      <p>The third round will be conducted as a physical mathematics championship at a designated venue in Namakkal.</p>
                      <p>This round will consist of three examination stages.</p>
                      <div className="am-doc-sub-cards">
                        <div className="am-doc-sub-card">
                          <h4>Stage 1</h4>
                          <ul className="am-doc-branch-list">
                            <li>Total Questions: 50</li>
                            <li>Duration: 1 Hour</li>
                          </ul>
                        </div>
                        <div className="am-doc-sub-card">
                          <h4>Stage 2</h4>
                          <ul className="am-doc-branch-list">
                            <li>Total Questions: 50</li>
                            <li>Duration: 1 Hour</li>
                          </ul>
                        </div>
                        <div className="am-doc-sub-card">
                          <h4>Stage 3</h4>
                          <ul className="am-doc-branch-list">
                            <li>Total Questions: 10</li>
                            <li>Duration: 10 Minutes</li>
                          </ul>
                        </div>
                      </div>
                      <h4>Combined Scoring and Selection</h4>
                      <p>The scores obtained by each participant across all three stages will be combined to determine their overall performance in Round 3.</p>
                      <p>Based on the combined scores, the <strong>top five participants</strong> will qualify for the AlphaMaster 2027 Grand Finale.</p>
                      <h4>Travel, Accommodation and Food Arrangements</h4>
                      <p>Naavic Edutech Private Limited or the authorised event organiser will provide and bear the expenses for all 50 qualified participants and one accompanying family member per participant for attending Round 3 at Namakkal.</p>
                      <p>The covered expenses will include:</p>
                      <ul className="am-doc-branch-list">
                        <li>Full travel expenses for the participant and one accompanying family member.</li>
                        <li>Accommodation arrangements for the participant and one accompanying family member.</li>
                        <li>Food expenses for the participant and one accompanying family member during the event-related stay.</li>
                      </ul>
                      <p>These arrangements will be provided by the organiser for the purpose of participation in the third-round event.</p>
                      <p>The detailed travel, accommodation, reporting and logistical arrangements will be communicated to the selected participants through official communication channels.</p>
                      <h4>Participation Recognition</h4>
                      <p>All participants appearing in Round 3 will receive a <strong className="am-key-phrase">Physical Participation Certificate</strong> from Naavic Edutech Private Limited.</p>
                      <p>The five participants qualifying for the Grand Finale will receive confirmation of their selection through official communication.</p>
                    </div>
                    {renderMediaPanel(char6, 'Round 3 Namakkal Physical Round Explainer', 'NAMAKKAL ROUND 3', true)}
                  </div>
                </section>

                {/* SECTION 7 — AUTO-SCROLL MARQUEE & COMPACT IMAGE */}
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">7</span>
                    <h3>GRAND FINALE – ALPHAMASTER 2027</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-meta-strip">
                        <span><strong>Date:</strong> <span className="am-date-chip">22 December 2027</span></span>
                        <span><strong>Occasion:</strong> <strong>National Mathematics Day</strong></span>
                        <span><strong>Mode:</strong> Physical Championship</span>
                        <span><strong>Participants:</strong> Top 5 Qualifiers from Round 3</span>
                        <span><strong>Venue:</strong> To be officially announced</span>
                      </div>
                      <p>The Grand Finale will be the final and most prestigious stage of AlphaMaster 2027.</p>
                      <p>The five finalists will compete through four successive examination stages to determine the National Mathematics Champion.</p>

                      {renderFinaleAutoScroll(finaleStagesEn)}

                      <div className="am-doc-highlight-line">
                        <p>The participant achieving the highest final-stage score, according to the official championship rules, will be declared:</p>
                        <strong className="am-key-phrase">ALPHAMASTER 2027 – NATIONAL MATHEMATICS CHAMPION</strong>
                        <p>The other four finalists will be recognised as the <strong>AlphaMaster 2027 Runners</strong>.</p>
                      </div>
                    </div>
                    {renderMediaPanel(char7, 'Grand Finale Elimination Explainer', 'GRAND FINALE • 22 DEC', true)}
                  </div>
                </section>

                {/* SECTION 8 — COMPACT IMAGE, LARGE WINNER BANNER & TROPHY IMAGE */}
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">8</span>
                    <h3>AWARDS AND RECOGNITION</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <div className="am-trophy-banner am-winner-spotlight-banner am-float-slow">
                        <svg viewBox="0 0 880 156" className="am-math-svg" role="img" aria-label="Championship Trophy and upto ₹10,00,000 Sponsorship">
                          <defs>
                            <linearGradient id="trophyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#00d4ff" />
                              <stop offset="50%" stopColor="#22c55e" />
                              <stop offset="100%" stopColor="#00b8ff" />
                            </linearGradient>
                            <linearGradient id="winnerPillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#0284c7" />
                              <stop offset="100%" stopColor="#16a34a" />
                            </linearGradient>
                          </defs>
                          <rect x="6" y="6" width="868" height="144" rx="22" fill="#f0fdf4" stroke="url(#trophyGrad)" strokeWidth="3.5" />
                          <rect x="14" y="14" width="852" height="128" rx="18" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" />

                          <circle cx="88" cy="78" r="46" fill="none" stroke="#00b8ff" strokeWidth="2" strokeDasharray="6 5" className="am-svg-orbit" />
                          <circle cx="88" cy="78" r="36" fill="#fef08a" stroke="#16a34a" strokeWidth="2.8" />
                          <text x="88" y="88" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="800">🏆</text>

                          <rect x="146" y="28" width="445" height="34" rx="10" fill="url(#winnerPillGrad)" />
                          <text x="368" y="51" textAnchor="middle" fill="#ffffff" fontSize="18.5" fontWeight="800" letterSpacing="0.5">
                            ALPHAMASTER 2027 TITLE WINNER
                          </text>

                          <text x="146" y="92" fill="#0369a1" fontSize="21" fontWeight="800">
                            UPTO ₹10,00,000 SPONSORSHIP
                          </text>
                          <text x="146" y="121" fill="#15803d" fontSize="15.5" fontWeight="800">
                            + CHAMPIONSHIP MEDAL + TROPHY + WINNER CERTIFICATE
                          </text>
                        </svg>
                      </div>

                      <div className="am-trophy-showcase">
                        <img src={trophy} alt="AlphaMaster 2027 Championship Trophy" className="tropy-img" />
                      </div>

                      <p>AlphaMaster 2027 will recognise the five Grand Finale participants for their exceptional mathematical performance.</p>

                      <h4>8.1 ALPHAMASTER 2027 – TITLE WINNER</h4>
                      <p>The title winner will receive:</p>
                      <ul className="am-doc-branch-list">
                        <li>Official AlphaMaster 2027 Winner Certificate.</li>
                        <li>Championship Medal.</li>
                        <li>Championship Trophy.</li>
                        <li><strong className="am-key-phrase">Higher Education or Career Development Sponsorship worth upto ₹10,00,000 (Rupees Ten Lakh Only).</strong></li>
                      </ul>

                      <h4>Higher Education / Career Development Sponsorship</h4>
                      <p>The <strong>upto ₹10,00,000</strong> sponsorship is intended to support the educational or career development of the title winner.</p>
                      <p>The sponsorship may be utilised for eligible higher-education or career-development purposes by:</p>
                      <ul className="am-doc-branch-list">
                        <li>The title winner personally; or</li>
                        <li>One of the title winner's blood-related family members.</li>
                      </ul>
                      <p>The sponsorship will be administered by Naavic Edutech Private Limited or the authorised organiser under the applicable sponsorship terms and verification process.</p>
                      <p>The beneficiary must satisfy the applicable eligibility and documentation requirements. The detailed utilisation, approval and disbursement procedure will be published in the final championship rules.</p>
                      <p>The sponsorship is intended for educational or career development and is not an unrestricted cash prize.</p>

                      <h4>8.2 ALPHAMASTER 2027 – RUNNERS</h4>
                      <p>The remaining four Grand Finale participants will each receive:</p>
                      <ul className="am-doc-branch-list">
                        <li>Official AlphaMaster 2027 Runners Certificate.</li>
                        <li>Championship Trophy.</li>
                      </ul>
                      <p>All five finalists will be officially recognised for reaching the Grand Finale of AlphaMaster 2027.</p>
                    </div>
                    {renderMediaPanel(char8, 'Awards and Sponsorship Explainer', 'UPTO ₹10,00,000 SPONSORSHIP', true)}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">9</span>
                    <h3>CHAMPIONSHIP PROGRESSION SUMMARY</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-table-scroll">
                        <table className="am-doc-table">
                          <thead>
                            <tr>
                              <th>Stage</th>
                              <th>Participants</th>
                              <th>Questions</th>
                              <th>Duration</th>
                              <th>Selected</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>Round 1</td>
                              <td>Eligible learners</td>
                              <td>100</td>
                              <td>120 min</td>
                              <td><strong>500</strong></td>
                            </tr>
                            <tr>
                              <td>Round 2</td>
                              <td>500</td>
                              <td>100</td>
                              <td>120 min</td>
                              <td><strong>50</strong></td>
                            </tr>
                            <tr>
                              <td>Round 3 – Stage 1</td>
                              <td>50</td>
                              <td>50</td>
                              <td>60 min</td>
                              <td>Combined scoring</td>
                            </tr>
                            <tr>
                              <td>Round 3 – Stage 2</td>
                              <td>50</td>
                              <td>50</td>
                              <td>60 min</td>
                              <td>Combined scoring</td>
                            </tr>
                            <tr>
                              <td>Round 3 – Stage 3</td>
                              <td>50</td>
                              <td>10</td>
                              <td>10 min</td>
                              <td><strong>5</strong></td>
                            </tr>
                            <tr>
                              <td>Finale – Stage 1</td>
                              <td>5</td>
                              <td>50</td>
                              <td>30 min</td>
                              <td><strong>4</strong></td>
                            </tr>
                            <tr>
                              <td>Finale – Stage 2</td>
                              <td>4</td>
                              <td>30</td>
                              <td>20 min</td>
                              <td><strong>3</strong></td>
                            </tr>
                            <tr>
                              <td>Finale – Stage 3</td>
                              <td>3</td>
                              <td>10</td>
                              <td>10 min</td>
                              <td><strong>2</strong></td>
                            </tr>
                            <tr>
                              <td>Finale – Stage 4</td>
                              <td>2</td>
                              <td>10</td>
                              <td>10 min</td>
                              <td><strong className="am-key-phrase">1 winner</strong></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    {renderMediaPanel(char9, 'Progression Summary Explainer', 'PROGRESSION FLOW')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">10</span>
                    <h3>CERTIFICATES</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <p>Naavic Edutech Private Limited will issue participation and achievement certificates according to the following structure:</p>
                      <div className="am-doc-table-scroll">
                        <table className="am-doc-table">
                          <thead>
                            <tr>
                              <th>Event Stage</th>
                              <th>Certificate</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>Round 1</td>
                              <td>Digital Participation Certificate</td>
                            </tr>
                            <tr>
                              <td>Round 2</td>
                              <td>Physical Participation Certificate</td>
                            </tr>
                            <tr>
                              <td>Round 3</td>
                              <td>Physical Participation Certificate</td>
                            </tr>
                            <tr>
                              <td>Grand Finale – Winner</td>
                              <td><strong className="am-key-phrase">Winner Certificate</strong></td>
                            </tr>
                            <tr>
                              <td>Grand Finale – Other 4 Finalists</td>
                              <td>Runners Certificates</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p>All certificates will be issued in the name of the respective eligible participants.</p>
                    </div>
                    {renderMediaPanel(char10, 'Certificates Explainer', 'OFFICIAL CERTIFICATES')}
                  </div>
                </section>

                {/* SECTION 11 — COMPACT IMAGE */}
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">11</span>
                    <h3>OFFICIAL EVENT RULES AND REGULATIONS</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <p>The championship will be conducted under the official rules and regulations published by Naavic Edutech Private Limited.</p>
                      <p>Participants will be required to comply with the applicable examination procedures, identity verification requirements, examination discipline, participation conditions and event instructions.</p>
                      <p>The organiser will establish the detailed procedures relating to:</p>
                      <ul className="am-doc-branch-list">
                        <li>Examination access and login.</li>
                        <li>Participant identification and verification.</li>
                        <li>Examination conduct and discipline.</li>
                        <li>Permitted and prohibited activities.</li>
                        <li>Evaluation and scoring methodology.</li>
                        <li>Tie-breaking procedures.</li>
                        <li>Disqualification and misconduct.</li>
                        <li>Certificate issuance and verification.</li>
                        <li>Travel and accommodation arrangements.</li>
                        <li>Sponsorship eligibility and utilisation.</li>
                        <li>Appeals and dispute handling.</li>
                      </ul>
                      <p>All participants must comply with the final published rules.</p>
                    </div>
                    {renderMediaPanel(char11, 'Rules and Discipline Explainer', 'RULES & FAIR PLAY', true)}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">12</span>
                    <h3>OFFICIAL RULES, SCHEDULE MODIFICATIONS AND ADDITIONAL REWARDS</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <p>The present announcement provides the core event structure and proposed championship schedule for AlphaMaster 2027.</p>
                      <p>The organiser will publish the complete and final championship rules, detailed examination guidelines, operational procedures, any modifications to dates or schedules, venue information, additional rewards and other relevant event announcements on:</p>
                      <p><span className="am-date-chip">24 October 2027</span></p>
                      <p><strong>Official Website: www.alphamaster.in</strong></p>
                      <p>All such final announcements and rules published by the organiser on the official website on <span className="am-date-chip">24 October 2027</span> will constitute the final event guidelines for AlphaMaster 2027 and will supersede inconsistent preliminary information in this announcement, subject to applicable law.</p>
                      <p>Participants are responsible for checking the official website for updates and announcements.</p>
                    </div>
                    {renderMediaPanel(char12, 'Final Schedule Updates Explainer', '24 OCT 2027 UPDATES')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">13</span>
                    <h3>ORGANISER'S AUTHORITY</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <p>Naavic Edutech Private Limited, as the organiser of AlphaMaster 2027, will be responsible for conducting and managing the championship.</p>
                      <p>The organiser will establish the examination procedures, verification mechanisms, evaluation standards, participant selection processes and award administration procedures.</p>
                      <p>The organiser reserves the right to take appropriate action in cases of proven examination misconduct, fraudulent participation, identity misuse, manipulation of results or violation of the official championship rules.</p>
                      <p>Any material modification, postponement or cancellation will be communicated through the official website and other appropriate communication channels.</p>
                    </div>
                    {renderMediaPanel(char13, 'Organiser Authority Explainer', 'ORGANISER GOVERNANCE')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">14</span>
                    <h3>OUR VISION</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <p>AlphaMaster is more than a mathematics competition.</p>
                      <p>It is a national platform to identify mathematical talent, encourage continuous learning, recognise achievement and inspire individuals to develop confidence in mathematics.</p>
                      <p>We believe that every learner has the potential to achieve excellence through practice, dedication and determination.</p>
                      <p>Through AlphaMaster, Naavic Edutech Private Limited aims to celebrate mathematical excellence and create opportunities for talented learners to move towards greater educational and career achievements.</p>
                    </div>
                    {renderMediaPanel(char14, 'Our Vision Explainer', 'VISION FOR LEARNERS')}
                  </div>
                </section>
              </div>

              <div className="am-doc-closing" onMouseMove={handleCardMouseMove}>
                <div className="am-node-split am-split-right am-closing-split">
                  <div className="am-node-text am-text-popup">
                    <h3>ALPHAMASTER 2027</h3>
                    <p className="am-doc-motto">THINK. CALCULATE. COMPETE. CONQUER.</p>
                    <p>Organised by <strong>NAAVIC EDUTECH PRIVATE LIMITED</strong></p>
                    <p>Official Championship Website: <strong>www.alphamaster.in</strong></p>
                    <p>Official Learning Platform: <strong>www.mathbook.in</strong></p>
                    <p>Announcement Date: <span className="am-date-chip">1 January 2027</span></p>
                    <p className="am-doc-footnote">
                      This document is the preliminary official event announcement for AlphaMaster 2027. The detailed and final rules, procedures, schedules and additional rewards will be published on <strong>24 October 2027</strong> through the official website.
                    </p>
                  </div>
                  <div className="am-node-media am-closing-duo am-char-popup">
                    <span className="am-side-badge">THINK • COMPETE • CONQUER</span>
                    <div className="am-node-media-card">
                      <img src={char15} alt="Think Calculate Compete Character" className="am-node-media-img" />
                    </div>
                    <div className="am-node-media-card">
                      <img src={char16} alt="Conquer Championship Character" className="am-node-media-img" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* ================= TAMIL CONTENT ================= */
            <>
              <div className="am-doc-tree">
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">1</span>
                    <h3>ஆல்ஃபாமாஸ்டர் (ALPHAMASTER) பற்றி</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <p>ஆல்ஃபாமாஸ்டர் என்பது நாவிக் எடுடெக் பிரைவேட் லிமிடெட் நிறுவனம் தனது கல்வித் தளமான மேத்புக் (Mathbook) மூலம் நடத்தும் தேசிய அளவிலான கணித சாம்பியன்ஷிப் போட்டியாகும்.</p>
                      <p>அசாதாரண கணித அறிவு, கணக்கீட்டு வேகம், துல்லியம், சிக்கல் தீர்க்கும் திறன் மற்றும் மனக்கணிதத் திறன் கொண்டவர்களைக் கண்டறிந்து, ஊக்குவித்து, அங்கீகரிப்பதே இந்த சாம்பியன்ஷிப் போட்டியின் நோக்கமாகும்.</p>
                      <p>கணிதம் கற்பவர்கள் தங்கள் திறமைகளை வெளிப்படுத்தவும், பிற திறமையான போட்டியாளர்களுடன் போட்டியிடவும், தேசிய அளவிலான அங்கீகாரத்தைப் பெறவும் ஒரு தளத்தை உருவாக்குவதை ஆல்ஃபாமாஸ்டர் நோக்கமாகக் கொண்டுள்ளது.</p>
                      <p>இந்த சாம்பியன்ஷிப் போட்டி நான்கு போட்டிச் சுற்றுகள் வழியாக நடைபெறும்; ஆன்லைன் தேர்வுகளுடன் தொடங்கி, நேரடி மாபெரும் இறுதிப்போட்டியுடன் நிறைவடையும்.</p>
                      <p>மிகச்சிறந்த ஒரு போட்டியாளரை <strong className="am-key-phrase">'ஆல்ஃபாமாஸ்டர் 2027 – தேசிய கணித சாம்பியன் (ALPHAMASTER 2027 – NATIONAL MATHEMATICS CHAMPION)'</strong> ஆகத் தேர்ந்தெடுப்பதே இதன் இறுதி நோக்கமாகும்.</p>
                    </div>
                    {renderMediaPanel(char1, 'ஆல்ஃபாமாஸ்டர் வழிகாட்டி', 'சாம்பியன் வழிகாட்டி')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">2</span>
                    <h3>நிகழ்வு கண்ணோட்டம்</h3>
                  </div>
                  <div className={`am-doc-node-body ${altChar2 ? 'am-node-split am-split-left' : ''}`}>
                    <div className="am-node-text am-text-popup">
                      <p>ஆல்ஃபாமாஸ்டர் 2027 நான்கு சுற்றுகளைக் கொண்டிருக்கும்:</p>
                      <div className="am-doc-table-scroll">
                        <table className="am-doc-table">
                          <thead>
                            <tr>
                              <th>சுற்று</th>
                              <th>தேதி</th>
                              <th>நடைபெறும் முறை</th>
                              <th>தேர்வு செய்யப்படுவோர்</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><strong>சுற்று 1</strong></td>
                              <td><span className="am-date-chip">5 டிசம்பர் 2027</span></td>
                              <td>ஆன்லைன்</td>
                              <td><strong>முதல் 500 பேர்</strong></td>
                            </tr>
                            <tr>
                              <td><strong>சுற்று 2</strong></td>
                              <td><span className="am-date-chip">12 டிசம்பர் 2027</span></td>
                              <td>ஆன்லைன்</td>
                              <td><strong>முதல் 50 பேர்</strong></td>
                            </tr>
                            <tr>
                              <td><strong>சுற்று 3</strong></td>
                              <td><span className="am-date-chip">19 டிசம்பர் 2027</span></td>
                              <td>நேரடி – நாமக்கல்</td>
                              <td><strong>முதல் 5 பேர்</strong></td>
                            </tr>
                            <tr>
                              <td><strong>மாபெரும் இறுதிப்போட்டி</strong></td>
                              <td><span className="am-date-chip">22 டிசம்பர் 2027</span></td>
                              <td>நேரடி</td>
                              <td><strong className="am-key-phrase">1 சாம்பியன் + 4 ரன்னர்கள்</strong></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p>அனைத்து சுற்றுகளும் அதிகாரப்பூர்வ தேர்வு மற்றும் போட்டி விதிகளின்படி நடத்தப்படும்.</p>
                    </div>
                    {renderMediaPanel(altChar2, 'நிகழ்வு அட்டவணை வழிகாட்டி', '4 சுற்று அட்டவணை')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">3</span>
                    <h3>தகுதி வரம்புகள்</h3>
                  </div>
                  <div className={`am-doc-node-body ${altChar3 ? 'am-node-split am-split-right' : ''}`}>
                    <div className="am-node-text am-text-popup">
                      <p>பின்வரும் நிபந்தனைகளைப் பூர்த்தி செய்யும் தகுதியுள்ள மேத்புக் (Mathbook) மாணவர்கள் ஆல்ஃபாமாஸ்டர் 2027 போட்டியில் பங்கேற்கலாம்:</p>
                      <ul className="am-doc-branch-list">
                        <li>போட்டியாளர்கள் மேத்புக் தளத்தில் பதிவு செய்த மாணவர்களாக இருக்க வேண்டும்.</li>
                        <li>போட்டியாளர்கள் <span className="am-date-chip">30 நவம்பர் 2027</span> அன்று அல்லது அதற்கு முன்னர் தங்கள் மேத்புக் கணக்கில் குறைந்தபட்சம் <strong className="am-key-phrase">30,000 பிரீமியம் புள்ளிகளை (Premium Points)</strong> சேகரித்திருக்க வேண்டும்.</li>
                        <li>அதிகாரப்பூர்வ மேத்புக் அமைப்பில் பதிவு செய்யப்பட்டு சரிபார்க்கப்பட்ட தகுதியுள்ள பிரீமியம் புள்ளிகள் மட்டுமே கணக்கில் எடுத்துக்கொள்ளப்படும்.</li>
                        <li>போட்டியாளர்கள் அதிகாரப்பூர்வ தகுதி சரிபார்ப்பு நடைமுறைக்கு உட்பட்ட செல்லுபடியாகும் மற்றும் செயல்பாட்டில் உள்ள மேத்புக் கணக்கைக் கொண்டிருக்க வேண்டும்.</li>
                        <li>சாம்பியன்ஷிப் பங்கேற்புக்குத் தேவையான துல்லியமான தனிப்பட்ட மற்றும் தொடர்புத் தகவல்களைப் போட்டியாளர்கள் வழங்க வேண்டும்.</li>
                        <li>போட்டியாளர்கள் அதிகாரப்பூர்வ ஆல்ஃபாமாஸ்டர் விதிமுறைகள் மற்றும் ஒழுங்குமுறைகளுக்குக் கட்டுப்பட வேண்டும்.</li>
                      </ul>
                      <div className="am-doc-highlight-line">
                        <strong>தகுதி பெறுவதற்கான கடைசி தேதி:</strong> <span className="am-date-chip">30 நவம்பர் 2027</span> — குறிப்பிடப்பட்ட கடைசி தேதிக்குள் தகுதி நிபந்தனைகளைப் பூர்த்தி செய்யும் போட்டியாளர்கள் மட்டுமே சாம்பியன்ஷிப் போட்டிக்குத் தகுதி பெறுவார்கள்.
                      </div>
                    </div>
                    {renderMediaPanel(altChar3, 'தகுதி புள்ளிகள் வழிகாட்டி', '30,000 புள்ளிகள் விதி')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">4</span>
                    <h3>சுற்று 1 – தேசிய ஆன்லைன் தகுதிச் சுற்று</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-meta-strip">
                        <span><strong>தேதி:</strong> <span className="am-date-chip">5 டிசம்பர் 2027</span></span>
                        <span><strong>நடைபெறும் முறை:</strong> ஆன்லைன்</span>
                        <span><strong>கால அளவு:</strong> 2 மணி நேரம்</span>
                        <span><strong>மொத்த கேள்விகள்:</strong> 100</span>
                        <span><strong>தேர்வு:</strong> <strong>முதல் 500 போட்டியாளர்கள்</strong></span>
                      </div>
                      <h4>தேர்வு அமைப்பு</h4>
                      <p>முதல் சுற்று ஆன்லைன் தேர்வு மூலம் நடத்தப்படும்.</p>
                      <ul className="am-doc-branch-list">
                        <li>ஒவ்வொரு போட்டியாளரும் 100 கணிதக் கேள்விகளுக்குப் பதிலளிக்க வேண்டும்.</li>
                        <li>மொத்தத் தேர்வு கால அளவு 2 மணி நேரம் ஆகும்.</li>
                        <li>போட்டியாளர்கள் அவர்களின் தேர்வுச் செயல்திறன் அடிப்படையில் மதிப்பீடு செய்யப்படுவார்கள்.</li>
                        <li>அதிக மதிப்பெண் பெறும் <strong>முதல் 500 பேர்</strong> சுற்று 2-க்குத் தகுதி பெறுவார்கள்.</li>
                      </ul>
                      <h4>பங்கேற்பு அங்கீகாரம்</h4>
                      <p>சுற்று 1-இல் பங்கேற்கும் ஒவ்வொரு போட்டியாளருக்கும் ஏற்பாட்டாளரால் வழங்கப்படும் <strong className="am-key-phrase">டிஜிட்டல் பங்கேற்புச் சான்றிதழ் (Digital Participation Certificate)</strong> வழங்கப்படும்.</p>
                      <p>இந்தச் சான்றிதழ் ஆல்ஃபாமாஸ்டர் 2027 – சுற்று 1-இல் போட்டியாளரின் பங்கேற்பை அங்கீகரிக்கும்.</p>
                    </div>
                    {renderMediaPanel(char4, 'சுற்று 1 தேர்வு வழிகாட்டி', 'சுற்று 1 விவரம்')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">5</span>
                    <h3>சுற்று 2 – தேசிய மேம்பட்ட ஆன்லைன் சுற்று</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-meta-strip">
                        <span><strong>தேதி:</strong> <span className="am-date-chip">12 டிசம்பர் 2027</span></span>
                        <span><strong>நடைபெறும் முறை:</strong> ஆன்லைன்</span>
                        <span><strong>கால அளவு:</strong> 2 மணி நேரம்</span>
                        <span><strong>மொத்த கேள்விகள்:</strong> 100</span>
                        <span><strong>தேர்வு:</strong> <strong>முதல் 50 போட்டியாளர்கள்</strong></span>
                      </div>
                      <h4>தேர்வு அமைப்பு</h4>
                      <p>சுற்று 1-இல் தகுதி பெற்ற 500 போட்டியாளர்கள் இரண்டாவது ஆன்லைன் தேர்வில் போட்டியிடுவார்கள்.</p>
                      <ul className="am-doc-branch-list">
                        <li>மொத்த கேள்விகள்: 100.</li>
                        <li>தேர்வு கால அளவு: 2 மணி நேரம்.</li>
                        <li>போட்டியாளர்கள் அவர்களின் தேர்வுச் செயல்திறன் அடிப்படையில் மதிப்பீடு செய்யப்படுவார்கள்.</li>
                        <li>அதிக மதிப்பெண் பெறும் <strong>முதல் 50 பேர்</strong> நேரடி மூன்றாவது சுற்றுக்குத் தகுதி பெறுவார்கள்.</li>
                      </ul>
                      <h4>பங்கேற்பு அங்கீகாரம்</h4>
                      <p>சுற்று 2-இல் பங்கேற்கும் அனைத்துப் போட்டியாளர்களுக்கும் நாவிக் எடுடெக் பிரைவேட் லிமிடெட் வழங்கும் <strong className="am-key-phrase">அச்சிடப்பட்ட நேரடிப் பங்கேற்புச் சான்றிதழ் (Physical Participation Certificate)</strong> வழங்கப்படும்.</p>
                      <p>தேசிய சாம்பியன்ஷிப்பின் இரண்டாவது சுற்றுக்குத் தகுதி பெற்று பங்கேற்ற அவர்களின் சாதனையை இந்தச் சான்றிதழ் அங்கீகரிக்கும்.</p>
                    </div>
                    {renderMediaPanel(char5, 'சுற்று 2 தேர்வு வழிகாட்டி', 'சுற்று 2 விவரம்')}
                  </div>
                </section>

                {/* SECTION 6 — COMPACT IMAGE */}
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">6</span>
                    <h3>சுற்று 3 – தேசிய நேரடி சாம்பியன்ஷிப் சுற்று</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-meta-strip">
                        <span><strong>தேதி:</strong> <span className="am-date-chip">19 டிசம்பர் 2027</span></span>
                        <span><strong>இடம்:</strong> <strong>நாமக்கல், தமிழ்நாடு</strong></span>
                        <span><strong>நடைபெறும் முறை:</strong> நேரடித் தேர்வு</span>
                        <span><strong>போட்டியாளர்கள்:</strong> சுற்று 2-இன் முதல் 50 பேர்</span>
                        <span><strong>இறுதித் தேர்வு:</strong> <strong>முதல் 5 பேர்</strong></span>
                      </div>
                      <p>மூன்றாவது சுற்று நாமக்கல்லில் உள்ள ஒரு குறிப்பிட்ட அரங்கில் நேரடி கணித சாம்பியன்ஷிப்பாக நடத்தப்படும்.</p>
                      <p>இந்தச் சுற்று மூன்று தேர்வு நிலைகளைக் கொண்டிருக்கும்:</p>
                      <div className="am-doc-sub-cards">
                        <div className="am-doc-sub-card">
                          <h4>நிலை 1 (Stage 1)</h4>
                          <ul className="am-doc-branch-list">
                            <li>மொத்த கேள்விகள்: 50</li>
                            <li>கால அளவு: 1 மணி நேரம்</li>
                          </ul>
                        </div>
                        <div className="am-doc-sub-card">
                          <h4>நிலை 2 (Stage 2)</h4>
                          <ul className="am-doc-branch-list">
                            <li>மொத்த கேள்விகள்: 50</li>
                            <li>கால அளவு: 1 மணி நேரம்</li>
                          </ul>
                        </div>
                        <div className="am-doc-sub-card">
                          <h4>நிலை 3 (Stage 3)</h4>
                          <ul className="am-doc-branch-list">
                            <li>மொத்த கேள்விகள்: 10</li>
                            <li>கால அளவு: 10 நிமிடங்கள்</li>
                          </ul>
                        </div>
                      </div>
                      <h4>ஒருங்கிணைந்த மதிப்பெண் மற்றும் தேர்வு</h4>
                      <p>மூன்று நிலைகளிலும் ஒவ்வொரு போட்டியாளரும் பெறும் மதிப்பெண்கள் ஒன்றிணைக்கப்பட்டு, சுற்று 3-இல் அவர்களின் ஒட்டுமொத்தச் செயல்திறன் தீர்மானிக்கப்படும்.</p>
                      <p>ஒருங்கிணைந்த மதிப்பெண்களின் அடிப்படையில், <strong>முதல் ஐந்து போட்டியாளர்கள்</strong> ஆல்ஃபாமாஸ்டர் 2027 மாபெரும் இறுதிப்போட்டிக்குத் தகுதி பெறுவார்கள்.</p>
                      <h4>பயணம், தங்குமிடம் மற்றும் உணவு ஏற்பாடுகள்</h4>
                      <p>நாமக்கல்லில் நடைபெறும் சுற்று 3-இல் கலந்துகொள்ளும் தகுதி பெற்ற 50 போட்டியாளர்கள் மற்றும் ஒவ்வொரு போட்டியாளருடன் வரும் ஒரு குடும்ப உறுப்பினருக்கான செலவுகளை நாவிக் எடுடெக் பிரைவேட் லிமிடெட் அல்லது அங்கீகரிக்கப்பட்ட நிகழ்வு ஏற்பாட்டாளர் ஏற்பாடு செய்து ஏற்றுக்கொள்வார்.</p>
                      <p>ஏற்கப்படும் செலவுகள் பின்வருமாறு:</p>
                      <ul className="am-doc-branch-list">
                        <li>போட்டியாளர் மற்றும் அவருடன் வரும் ஒரு குடும்ப உறுப்பினருக்கான முழுப் பயணச் செலவுகள்.</li>
                        <li>போட்டியாளர் மற்றும் அவருடன் வரும் ஒரு குடும்ப உறுப்பினருக்கான தங்குமிட ஏற்பாடுகள்.</li>
                        <li>நிகழ்வு தொடர்பான தங்கும் காலத்தில் போட்டியாளர் மற்றும் அவருடன் வரும் ஒரு குடும்ப உறுப்பினருக்கான உணவுச் செலவுகள்.</li>
                      </ul>
                      <p>மூன்றாவது சுற்று நிகழ்வில் பங்கேற்பதற்காக இந்த ஏற்பாடுகள் ஏற்பாட்டாளரால் வழங்கப்படும்.</p>
                      <p>விரிவான பயணம், தங்குமிடம், வருகைப் பதிவு மற்றும் தளவாட ஏற்பாடுகள் அதிகாரப்பூர்வ தொடர்பு வழிகள் மூலம் தேர்ந்தெடுக்கப்பட்ட போட்டியாளர்களுக்குத் தெரிவிக்கப்படும்.</p>
                      <h4>பங்கேற்பு அங்கீகாரம்</h4>
                      <p>சுற்று 3-இல் பங்கேற்கும் அனைத்துப் போட்டியாளர்களுக்கும் நாவிக் எடுடெக் பிரைவேட் லிமிடெட் வழங்கும் <strong className="am-key-phrase">நேரடிப் பங்கேற்புச் சான்றிதழ்</strong> வழங்கப்படும்.</p>
                      <p>மாபெரும் இறுதிப்போட்டிக்குத் தகுதி பெறும் ஐந்து போட்டியாளர்களுக்கும் அவர்களின் தேர்வு குறித்த உறுதிப்படுத்தல் அதிகாரப்பூர்வ தகவல் தொடர்பு மூலம் வழங்கப்படும்.</p>
                    </div>
                    {renderMediaPanel(char6, 'நாமக்கல் நேரடி சுற்று வழிகாட்டி', 'நாமக்கல் நேரடிச் சுற்று', true)}
                  </div>
                </section>

                {/* SECTION 7 — AUTO-SCROLL MARQUEE & COMPACT IMAGE */}
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">7</span>
                    <h3>மாபெரும் இறுதிப்போட்டி – ஆல்ஃபாமாஸ்டர் 2027</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-meta-strip">
                        <span><strong>தேதி:</strong> <span className="am-date-chip">22 டிசம்பர் 2027</span></span>
                        <span><strong>சிறப்பு தினம்:</strong> <strong>தேசிய கணித தினம்</strong></span>
                        <span><strong>நடைபெறும் முறை:</strong> நேரடி சாம்பியன்ஷிப்</span>
                        <span><strong>போட்டியாளர்கள்:</strong> சுற்று 3-இன் முதல் 5 பேர்</span>
                        <span><strong>இடம்:</strong> அதிகாரப்பூர்வமாக அறிவிக்கப்படும்</span>
                      </div>
                      <p>மாபெரும் இறுதிப்போட்டி என்பது ஆல்ஃபாமாஸ்டர் 2027 போட்டியின் இறுதி மற்றும் மிகவும் மதிப்புமிக்க கட்டமாகும்.</p>
                      <p>தேசிய கணித சாம்பியனைத் தீர்மானிக்க ஐந்து இறுதிப் போட்டியாளர்களும் அடுத்தடுத்து நான்கு தேர்வு நிலைகளில் போட்டியிடுவார்கள்.</p>

                      {renderFinaleAutoScroll(finaleStagesTa)}

                      <div className="am-doc-highlight-line">
                        <p>அதிகாரப்பூர்வ சாம்பியன்ஷிப் விதிகளின்படி இறுதி நிலையில் அதிக மதிப்பெண் பெறும் போட்டியாளர் பின்வருமாறு அறிவிக்கப்படுவார்:</p>
                        <strong className="am-key-phrase">ஆல்ஃபாமாஸ்டர் 2027 – தேசிய கணித சாம்பியன்</strong>
                        <p>மற்ற நான்கு இறுதிப் போட்டியாளர்களும் <strong>'ஆல்ஃபாமாஸ்டர் 2027 ரன்னர்கள் (Runners)'</strong> என அங்கீகரிக்கப்படுவார்கள்.</p>
                      </div>
                    </div>
                    {renderMediaPanel(char7, 'மாபெரும் இறுதிப்போட்டி வழிகாட்டி', 'இறுதிப்போட்டி • 22 டிசம்பர்', true)}
                  </div>
                </section>

                {/* SECTION 8 — COMPACT IMAGE, LARGE WINNER BANNER & TROPHY IMAGE */}
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">8</span>
                    <h3>விருதுகள் மற்றும் அங்கீகாரம்</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <div className="am-trophy-banner am-winner-spotlight-banner am-float-slow">
                        <svg viewBox="0 0 880 156" className="am-math-svg" role="img" aria-label="Championship Trophy and upto ₹10,00,000 Sponsorship">
                          <defs>
                            <linearGradient id="trophyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#00d4ff" />
                              <stop offset="50%" stopColor="#22c55e" />
                              <stop offset="100%" stopColor="#00b8ff" />
                            </linearGradient>
                            <linearGradient id="winnerPillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#0284c7" />
                              <stop offset="100%" stopColor="#16a34a" />
                            </linearGradient>
                          </defs>
                          <rect x="6" y="6" width="868" height="144" rx="22" fill="#f0fdf4" stroke="url(#trophyGrad)" strokeWidth="3.5" />
                          <rect x="14" y="14" width="852" height="128" rx="18" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" />

                          <circle cx="88" cy="78" r="46" fill="none" stroke="#00b8ff" strokeWidth="2" strokeDasharray="6 5" className="am-svg-orbit" />
                          <circle cx="88" cy="78" r="36" fill="#fef08a" stroke="#16a34a" strokeWidth="2.8" />
                          <text x="88" y="88" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="800">🏆</text>

                          <rect x="146" y="28" width="445" height="34" rx="10" fill="url(#winnerPillGrad)" />
                          <text x="368" y="51" textAnchor="middle" fill="#ffffff" fontSize="18.5" fontWeight="800" letterSpacing="0.5">
                            ஆல்ஃபாமாஸ்டர் 2027 சாம்பியன் விருது
                          </text>

                          <text x="146" y="92" fill="#0369a1" fontSize="21" fontWeight="800">
                            அதிகபட்சம் ₹10,00,000 நிதியுதவி
                          </text>
                          <text x="146" y="121" fill="#15803d" fontSize="15.5" fontWeight="800">
                            + சாம்பியன்ஷிப் பதக்கம் + கோப்பை + சான்றிதழ்
                          </text>
                        </svg>
                      </div>

                      <div className="am-trophy-showcase">
                        <img src={trophy} alt="ஆல்ஃபாமாஸ்டர் 2027 சாம்பியன்ஷிப் கோப்பை" className="tropy-img" />
                      </div>

                      <p>ஆல்ஃபாமாஸ்டர் 2027 மாபெரும் இறுதிப்போட்டியில் பங்கேற்கும் ஐந்து போட்டியாளர்களும் அவர்களின் அசாதாரண கணிதத் திறமைக்காக அங்கீகரிக்கப்படுவார்கள்.</p>

                      <h4>8.1 ஆல்ஃபாமாஸ்டர் 2027 – சாம்பியன் (TITLE WINNER)</h4>
                      <p>சாம்பியன் பட்டம் வெல்பவருக்கு வழங்கப்படுபவை:</p>
                      <ul className="am-doc-branch-list">
                        <li>அதிகாரப்பூர்வ ஆல்ஃபாமாஸ்டர் 2027 வெற்றியாளர் சான்றிதழ் (Winner Certificate).</li>
                        <li>சாம்பியன்ஷிப் பதக்கம் (Championship Medal).</li>
                        <li>சாம்பியன்ஷிப் கோப்பை (Championship Trophy).</li>
                        <li><strong className="am-key-phrase">அதிகபட்சம் ₹10,00,000 (ரூபாய் பத்து லட்சம் மட்டும்) மதிப்புள்ள உயர்கல்வி அல்லது தொழில் மேம்பாட்டு நிதியுதவி (Higher Education or Career Development Sponsorship).</strong></li>
                      </ul>

                      <h4>உயர்கல்வி / தொழில் மேம்பாட்டு நிதியுதவி</h4>
                      <p><strong>அதிகபட்சம் ₹10,00,000</strong> நிதியுதவியானது சாம்பியன் பட்டம் வென்றவரின் கல்வி அல்லது தொழில் மேம்பாட்டிற்கு ஆதரவளிக்கும் நோக்கம் கொண்டது.</p>
                      <p>இந்த நிதியுதவியைத் தகுதியான உயர்கல்வி அல்லது தொழில் மேம்பாட்டு நோக்கங்களுக்காகப் பின்வருபவர்கள் பயன்படுத்திக் கொள்ளலாம்:</p>
                      <ul className="am-doc-branch-list">
                        <li>சாம்பியன் பட்டம் வென்றவர் தனிப்பட்ட முறையில்; அல்லது</li>
                        <li>சாம்பியன் பட்டம் வென்றவரின் இரத்த உறவுடைய குடும்ப உறுப்பினர்களில் ஒருவர்.</li>
                      </ul>
                      <p>இந்த நிதியுதவி, பொருந்தக்கூடிய நிதியுதவி விதிமுறைகள் மற்றும் சரிபார்ப்பு நடைமுறைகளின் கீழ் நாவிக் எடுடெக் பிரைவேட் லிமிடெட் அல்லது அங்கீகரிக்கப்பட்ட ஏற்பாட்டாளரால் நிர்வகிக்கப்படும்.</p>
                      <p>பயனாளி பொருந்தக்கூடிய தகுதி மற்றும் ஆவணத் தேவைகளைப் பூர்த்தி செய்ய வேண்டும். விரிவான பயன்பாடு, ஒப்புதல் மற்றும் வழங்கல் நடைமுறைகள் இறுதி சாம்பியன்ஷிப் விதிகளில் வெளியிடப்படும்.</p>
                      <p>இந்த நிதியுதவி கல்வி அல்லது தொழில் மேம்பாட்டிற்காக மட்டுமே வழங்கப்படுவது; இது கட்டுப்பாடற்ற ரொக்கப் பரிசு அல்ல.</p>

                      <h4>8.2 ஆல்ஃபாமாஸ்டர் 2027 – ரன்னர்கள் (RUNNERS)</h4>
                      <p>மாபெரும் இறுதிப்போட்டியில் பங்கேற்ற மற்ற நான்கு போட்டியாளர்களுக்கும் தலா வழங்கப்படுபவை:</p>
                      <ul className="am-doc-branch-list">
                        <li>அதிகாரப்பூர்வ ஆல்ஃபாமாஸ்டர் 2027 ரன்னர்கள் சான்றிதழ் (Runners Certificate).</li>
                        <li>சாம்பியன்ஷிப் கோப்பை (Championship Trophy).</li>
                      </ul>
                      <p>ஆல்ஃபாமாஸ்டர் 2027 மாபெரும் இறுதிப்போட்டியை எட்டியதற்காக ஐந்து இறுதிப் போட்டியாளர்களும் அதிகாரப்பூர்வமாக அங்கீகரிக்கப்படுவார்கள்.</p>
                    </div>
                    {renderMediaPanel(char8, 'விருதுகள் மற்றும் நிதியுதவி வழிகாட்டி', 'அதிகபட்சம் ₹10,00,000 நிதியுதவி', true)}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">9</span>
                    <h3>சாம்பியன்ஷிப் முன்னேற்றச் சுருக்கம்</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <div className="am-doc-table-scroll">
                        <table className="am-doc-table">
                          <thead>
                            <tr>
                              <th>கட்டம் / நிலை</th>
                              <th>போட்டியாளர்கள்</th>
                              <th>கேள்விகள்</th>
                              <th>கால அளவு</th>
                              <th>தேர்வு</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>சுற்று 1</td>
                              <td>தகுதியுள்ள மாணவர்கள்</td>
                              <td>100</td>
                              <td>120 நிமிடங்கள்</td>
                              <td><strong>500</strong></td>
                            </tr>
                            <tr>
                              <td>சுற்று 2</td>
                              <td>500</td>
                              <td>100</td>
                              <td>120 நிமிடங்கள்</td>
                              <td><strong>50</strong></td>
                            </tr>
                            <tr>
                              <td>சுற்று 3 – நிலை 1</td>
                              <td>50</td>
                              <td>50</td>
                              <td>60 நிமிடங்கள்</td>
                              <td>ஒருங்கிணைந்த மதிப்பெண்</td>
                            </tr>
                            <tr>
                              <td>சுற்று 3 – நிலை 2</td>
                              <td>50</td>
                              <td>50</td>
                              <td>60 நிமிடங்கள்</td>
                              <td>ஒருங்கிணைந்த மதிப்பெண்</td>
                            </tr>
                            <tr>
                              <td>சுற்று 3 – நிலை 3</td>
                              <td>50</td>
                              <td>10</td>
                              <td>10 நிமிடங்கள்</td>
                              <td><strong>5</strong></td>
                            </tr>
                            <tr>
                              <td>இறுதிப்போட்டி – நிலை 1</td>
                              <td>5</td>
                              <td>50</td>
                              <td>30 நிமிடங்கள்</td>
                              <td><strong>4</strong></td>
                            </tr>
                            <tr>
                              <td>இறுதிப்போட்டி – நிலை 2</td>
                              <td>4</td>
                              <td>30</td>
                              <td>20 நிமிடங்கள்</td>
                              <td><strong>3</strong></td>
                            </tr>
                            <tr>
                              <td>இறுதிப்போட்டி – நிலை 3</td>
                              <td>3</td>
                              <td>10</td>
                              <td>10 நிமிடங்கள்</td>
                              <td><strong>2</strong></td>
                            </tr>
                            <tr>
                              <td>இறுதிப்போட்டி – நிலை 4</td>
                              <td>2</td>
                              <td>10</td>
                              <td>10 நிமிடங்கள்</td>
                              <td><strong className="am-key-phrase">1 வெற்றியாளர்</strong></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    {renderMediaPanel(char9, 'முன்னேற்ற சுருக்கம் வழிகாட்டி', 'முன்னேற்ற நிலைகள்')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">10</span>
                    <h3>சான்றிதழ்கள்</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <p>நாவிக் எடுடெக் பிரைவேட் லிமிடெட் பின்வரும் கட்டமைப்பின்படி பங்கேற்பு மற்றும் சாதனைச் சான்றிதழ்களை வழங்கும்:</p>
                      <div className="am-doc-table-scroll">
                        <table className="am-doc-table">
                          <thead>
                            <tr>
                              <th>நிகழ்வு கட்டம்</th>
                              <th>சான்றிதழ்</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>சுற்று 1</td>
                              <td>டிஜிட்டல் பங்கேற்புச் சான்றிதழ் (Digital Participation Certificate)</td>
                            </tr>
                            <tr>
                              <td>சுற்று 2</td>
                              <td>நேரடிப் பங்கேற்புச் சான்றிதழ் (Physical Participation Certificate)</td>
                            </tr>
                            <tr>
                              <td>சுற்று 3</td>
                              <td>நேரடிப் பங்கேற்புச் சான்றிதழ் (Physical Participation Certificate)</td>
                            </tr>
                            <tr>
                              <td>மாபெரும் இறுதிப்போட்டி – வெற்றியாளர்</td>
                              <td><strong className="am-key-phrase">வெற்றியாளர் சான்றிதழ் (Winner Certificate)</strong></td>
                            </tr>
                            <tr>
                              <td>மாபெரும் இறுதிப்போட்டி – மற்ற 4 இறுதிப் போட்டியாளர்கள்</td>
                              <td>ரன்னர்கள் சான்றிதழ்கள் (Runners Certificates)</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p>அனைத்து சான்றிதழ்களும் தகுதியுடைய அந்தந்தப் போட்டியாளர்களின் பெயரில் வழங்கப்படும்.</p>
                    </div>
                    {renderMediaPanel(char10, 'சான்றிதழ் வழிகாட்டி', 'சான்றிதழ் விவரம்')}
                  </div>
                </section>

                {/* SECTION 11 — COMPACT IMAGE */}
                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">11</span>
                    <h3>அதிகாரப்பூர்வ நிகழ்வு விதிகள் மற்றும் ஒழுங்குமுறைகள்</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <p>இந்த சாம்பியன்ஷிப் போட்டி நாவிக் எடுடெக் பிரைவேட் லிமிடெட் வெளியிடும் அதிகாரப்பூர்வ விதிகள் மற்றும் ஒழுங்குமுறைகளின் கீழ் நடத்தப்படும்.</p>
                      <p>போட்டியாளர்கள் பொருந்தக்கூடிய தேர்வு நடைமுறைகள், அடையாளச் சரிபார்ப்புத் தேவைகள், தேர்வு ஒழுக்கம், பங்கேற்பு நிபந்தனைகள் மற்றும் நிகழ்வு வழிமுறைகளுக்குக் கட்டுப்பட வேண்டும்.</p>
                      <p>பின்வருவன தொடர்பான விரிவான நடைமுறைகளை ஏற்பாட்டாளர் வகுப்பார்:</p>
                      <ul className="am-doc-branch-list">
                        <li>தேர்வு அணுகல் மற்றும் உள்நுழைவு (Login).</li>
                        <li>போட்டியாளர் அடையாளம் மற்றும் சரிபார்ப்பு.</li>
                        <li>தேர்வு நடத்தை மற்றும் ஒழுக்கம்.</li>
                        <li>அனுமதிக்கப்பட்ட மற்றும் தடைசெய்யப்பட்ட செயல்பாடுகள்.</li>
                        <li>மதிப்பீடு மற்றும் மதிப்பெண் வழங்கும் முறை.</li>
                        <li>சம மதிப்பெண் தீர்க்கும் நடைமுறைகள் (Tie-breaking procedures).</li>
                        <li>தகுதி நீக்கம் மற்றும் தவறான நடத்தை.</li>
                        <li>சான்றிதழ் வழங்குதல் மற்றும் சரிபார்ப்பு.</li>
                        <li>பயணம் மற்றும் தங்குமிட ஏற்பாடுகள்.</li>
                        <li>நிதியுதவி தகுதி மற்றும் பயன்பாடு.</li>
                        <li>மேல்முறையீடுகள் மற்றும் சர்ச்சைகளைக் கையாளுதல்.</li>
                      </ul>
                      <p>அனைத்துப் போட்டியாளர்களும் இறுதியாக வெளியிடப்படும் விதிகளுக்குக் கட்டுப்பட வேண்டும்.</p>
                    </div>
                    {renderMediaPanel(char11, 'விதிகள் மற்றும் ஒழுங்குமுறை வழிகாட்டி', 'விதிகள் & ஒழுக்கம்', true)}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">12</span>
                    <h3>அதிகாரப்பூர்வ விதிகள், அட்டவணை மாற்றங்கள் மற்றும் கூடுதல் பரிசுகள்</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <p>இந்த அறிவிப்பு ஆல்ஃபாமாஸ்டர் 2027-க்கான முக்கிய நிகழ்வு அமைப்பு மற்றும் உத்தேச சாம்பியன்ஷிப் அட்டவணையை வழங்குகிறது.</p>
                      <p>முழுமையான மற்றும் இறுதி சாம்பியன்ஷிப் விதிகள், விரிவான தேர்வு வழிகாட்டுதல்கள், செயல்பாட்டு நடைமுறைகள், தேதிகள் அல்லது அட்டவணைகளில் ஏதேனும் மாற்றங்கள், நிகழ்வு நடைபெறும் இடம் குறித்த தகவல்கள், கூடுதல் பரிசுகள் மற்றும் பிற தொடர்புடைய நிகழ்வு அறிவிப்புகளை ஏற்பாட்டாளர் பின்வரும் தேதியில் வெளியிடுவார்:</p>
                      <p><span className="am-date-chip">24 அக்டோபர் 2027</span></p>
                      <p><strong>அதிகாரப்பூர்வ இணையதளம்: www.alphamaster.in</strong></p>
                      <p><span className="am-date-chip">24 அக்டோபர் 2027</span> அன்று அதிகாரப்பூர்வ இணையதளத்தில் ஏற்பாட்டாளரால் வெளியிடப்படும் அத்தகைய இறுதி அறிவிப்புகள் மற்றும் விதிகள் அனைத்தும் ஆல்ஃபாமாஸ்டர் 2027-க்கான இறுதி நிகழ்வு வழிகாட்டுதல்களாக அமையும்; பொருந்தக்கூடிய சட்டத்திற்கு உட்பட்டு, இந்த அறிவிப்பில் உள்ள முரண்பாடான முதற்கட்டத் தகவல்களை அவை மேலோங்கி நிற்கும்.</p>
                      <p>புதுப்பிப்புகள் மற்றும் அறிவிப்புகளுக்கு அதிகாரப்பூர்வ இணையதளத்தைத் தொடர்ந்து பார்ப்பது போட்டியாளர்களின் பொறுப்பாகும்.</p>
                    </div>
                    {renderMediaPanel(char12, 'இறுதி விதிகள் தேதி வழிகாட்டி', '24 அக்டோபர் 2027')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">13</span>
                    <h3>ஏற்பாட்டாளரின் அதிகாரம்</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-right">
                    <div className="am-node-text am-text-popup">
                      <p>ஆல்ஃபாமாஸ்டர் 2027-இன் ஏற்பாட்டாளராக நாவிக் எடுடெக் பிரைவேட் லிமிடெட் நிறுவனம் இந்த சாம்பியன்ஷிப்பை நடத்துவதற்கும் நிர்வகிப்பதற்கும் பொறுப்பாகும்.</p>
                      <p>தேர்வு நடைமுறைகள், சரிபார்ப்பு வழிமுறைகள், மதிப்பீட்டுத் தரநிலைகள், போட்டியாளர் தேர்வு செயல்முறைகள் மற்றும் விருது நிர்வாக நடைமுறைகளை ஏற்பாட்டாளர் வகுப்பார்.</p>
                      <p>நிரூபிக்கப்பட்ட தேர்வு முறைகேடு, மோசடியான பங்கேற்பு, அடையாளத் தவறான பயன்பாடு, முடிவுகளில் கையாளுதல் அல்லது அதிகாரப்பூர்வ சாம்பியன்ஷிப் விதிகளை மீறுதல் போன்ற நிகழ்வுகளில் தகுந்த நடவடிக்கை எடுக்க ஏற்பாட்டாளருக்கு முழு உரிமை உண்டு.</p>
                      <p>முக்கிய மாற்றங்கள், ஒத்திவைப்பு அல்லது ரத்து செய்தல் ஆகியவை அதிகாரப்பூர்வ இணையதளம் மற்றும் பிற பொருத்தமான தகவல் தொடர்பு வழிகள் மூலம் தெரிவிக்கப்படும்.</p>
                    </div>
                    {renderMediaPanel(char13, 'ஏற்பாட்டாளர் அதிகாரம் வழிகாட்டி', 'ஏற்பாட்டாளர் பொறுப்பு')}
                  </div>
                </section>

                <section className="am-doc-node" onMouseMove={handleCardMouseMove}>
                  <div className="am-doc-node-head">
                    <span className="am-doc-step">14</span>
                    <h3>எமது தொலைநோக்கு (OUR VISION)</h3>
                  </div>
                  <div className="am-doc-node-body am-node-split am-split-left">
                    <div className="am-node-text am-text-popup">
                      <p>ஆல்ஃபாமாஸ்டர் என்பது வெறும் கணிதப் போட்டி மட்டுமல்ல.</p>
                      <p>இது கணிதத் திறமைகளைக் கண்டறியவும், தொடர்ச்சியான கற்றலை ஊக்குவிக்கவும், சாதனைகளை அங்கீகரிக்கவும், கணிதத்தில் தன்னம்பிக்கையை வளர்த்துக்கொள்ள தனிநபர்களை ஊக்கப்படுத்தவும் உருவாக்கப்பட்ட ஒரு தேசியத் தளமாகும்.</p>
                      <p>பயிற்சி, அர்ப்பணிப்பு மற்றும் மனஉறுதி ஆகியவற்றின் மூலம் ஒவ்வொரு மாணவரும் சிறப்பை அடையக்கூடிய திறன் கொண்டவர் என்று நாங்கள் நம்புகிறோம்.</p>
                      <p>ஆல்ஃபாமாஸ்டர் மூலம் கணிதச் சிறப்பைக் கொண்டாடுவதையும், திறமையான மாணவர்கள் உயர்ந்த கல்வி மற்றும் தொழில் சாதனைகளை நோக்கி முன்னேறுவதற்கான வாய்ப்புகளை உருவாக்குவதையும் நாவிக் எடுடெக் பிரைவேட் லிமிடெட் நோக்கமாகக் கொண்டுள்ளது.</p>
                    </div>
                    {renderMediaPanel(char14, 'தொலைநோக்கு வழிகாட்டி', 'எமது தொலைநோக்கு')}
                  </div>
                </section>
              </div>

              <div className="am-doc-closing" onMouseMove={handleCardMouseMove}>
                <div className="am-node-split am-split-right am-closing-split">
                  <div className="am-node-text am-text-popup">
                    <h3>ஆல்ஃபாமாஸ்டர் 2027 (ALPHAMASTER 2027)</h3>
                    <p className="am-doc-motto">சிந்தியுங்கள். கணக்கிடுங்கள். போட்டியிடுங்கள். வெல்லுங்கள்.</p>
                    <p>ஏற்பாட்டாளர்: <strong>நாவிக் எடுடெக் பிரைவேட் லிமிடெட் (NAAVIC EDUTECH PRIVATE LIMITED)</strong></p>
                    <p>அதிகாரப்பூர்வ சாம்பியன்ஷிப் இணையதளம்: <strong>www.alphamaster.in</strong></p>
                    <p>அதிகாரப்பூர்வ கற்றல் தளம்: <strong>www.mathbook.in</strong></p>
                    <p>அறிவிப்பு தேதி: <span className="am-date-chip">1 ஜனவரி 2027</span></p>
                    <p className="am-doc-footnote">
                      குறிப்பு: இந்த ஆவணம் ஆல்ஃபாமாஸ்டர் 2027-க்கான முதற்கட்ட அதிகாரப்பூர்வ நிகழ்வு அறிவிப்பாகும். விரிவான மற்றும் இறுதி விதிகள், நடைமுறைகள், அட்டவணைகள் மற்றும் கூடுதல் பரிசுகள் <strong>24 அக்டோபர் 2027</strong> அன்று அதிகாரப்பூர்வ இணையதளம் மூலம் வெளியிடப்படும்.
                    </p>
                  </div>
                  <div className="am-node-media am-closing-duo am-char-popup">
                    <span className="am-side-badge">சிந்தியுங்கள் • வெல்லுங்கள்</span>
                    <div className="am-node-media-card">
                      <img src={char15} alt="சிந்தியுங்கள் கணக்கிடுங்கள்" className="am-node-media-img" />
                    </div>
                    <div className="am-node-media-card">
                      <img src={char16} alt="போட்டியிடுங்கள் வெல்லுங்கள்" className="am-node-media-img" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================= INTEGRATED DOWNLOAD MATHBOOK SECTION ================= */}
          <section className="am-download-inline am-text-popup" onMouseMove={handleCardMouseMove}>
            <span className="am-download-badge">
              {isTa ? 'மொபைல் செயலி' : 'Mobile App'}
            </span>
            <h3>
              {isTa ? 'மேத்புக் (MathBook) செயலியைப் பதிவிறக்குக' : 'Download MathBook App'}
            </h3>
            <p className="am-download-desc">
              {isTa
                ? 'உங்கள் கணிதத் திறனை மேம்படுத்துங்கள். ஆல்ஃபாமாஸ்டர் சாம்பியன்ஷிப், தினசரி வினாடி வினாக்கள் மற்றும் பிரீமியம் அம்சங்களைப் பெற மேத்புக் செயலியைப் பதிவிறக்குங்கள்.'
                : 'Unlock your mathematical potential. Download the MathBook App to access the AlphaMaster championship, interactive quizzes, and premium features on the go.'}
            </p>
            <div className="am-download-buttons">
              <a
                href="https://play.google.com/store/apps/details?id=com.mathbook"
                target="_blank"
                rel="noopener noreferrer"
                className="am-app-btn"
              >
                <div className="app-btn-icon">
                  <svg viewBox="0 0 512 512" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
                    <path
                      fill="#00e6ff"
                      d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"
                    />
                  </svg>
                </div>
                <div className="app-btn-text">
                  <span className="small-text">GET IT ON</span>
                  <span className="big-text">Google Play</span>
                </div>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
