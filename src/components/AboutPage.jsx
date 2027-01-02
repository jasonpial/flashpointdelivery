import React from 'react';
import {
  Shield, ShieldCheck, Lock, Radio, MapPin, Award, Users, ArrowRight, CheckCircle
} from 'lucide-react';
import aboutHeroImg from '../assets/images/fp_about_hero_yellow_1798889713564.jpg';
import aboutBgImg from '../assets/images/about_bg_backdrop_1798887246812.jpg';
import nakaseroHqImg from '../assets/images/fp_about_hq_yellow_1798889712272.jpg';
import securityTeamImg from '../assets/images/fp_about_personnel_1798889707737.jpg';

export default function AboutPage({ onBookClick, onNavigateToServices, onNavigateToContact }) {
  const protocols = [
    {
      icon: <Lock size={20} color="#000000" />,
      title: 'Tamper-Proof Double Seals',
      text: 'Every package receives serialized dual-verification seals inspected at pickup and broken only upon verified recipient sign-off.'
    },
    {
      icon: <Shield size={20} color="#000000" />,
      title: 'Vetted Security Escorts',
      text: 'All handlers and armed escort teams undergo thorough Uganda Police vetting, clearance background checks, and tactical route training.'
    },
    {
      icon: <Radio size={20} color="#000000" />,
      title: 'Encrypted Radio Overwatch',
      text: 'Live dispatch monitoring from our Nakasero Central Command maintains constant encrypted radio and GPS links on every transit.'
    },
    {
      icon: <Users size={20} color="#000000" />,
      title: 'Merchant & Corporate Integration',
      text: 'We integrate directly with verified Ugandan businesses, banks, legal firms, and marketplace sellers for end-to-end fulfillment.'
    }
  ];

  const stats = [
    { value: '20+', label: 'Armored Escort Units' },
    { value: '100%', label: 'Intact Seal Record' },
    { value: '12 min', label: 'Avg. Kampala Response' },
    { value: '24/7', label: 'Nakasero Overwatch' }
  ];

  return (
    <div style={styles.page} className="slide-up">
      {/* Page Hero Header */}
      <section style={styles.heroBand} className="page-hero-band">
        <img
          src={aboutHeroImg}
          alt="Flashpoint Delivery operations headquarters and armored fleet overlooking Kampala"
          referrerPolicy="no-referrer"
          style={styles.heroBgImage}
        />
        <div style={styles.heroOverlay} aria-hidden="true" />
        <div className="container" style={styles.heroInner}>
          <span className="badge badge-yellow" style={{ marginBottom: '16px' }}>
            <ShieldCheck size={14} />
            <span>ABOUT FLASHPOINT DELIVERY</span>
          </span>
          <h1 style={styles.pageTitle}>
            UGANDA&apos;S PRIMARY <span style={{ color: '#facc15' }}>HIGH-SECURITY CARRIER</span>
          </h1>
          <p style={styles.pageSubtitle}>
            Established to provide armored transport, vaulting, and classified carriage logistics, Flashpoint Delivery operates Uganda&apos;s most vetted courier network from Nakasero Base HQ.
          </p>
        </div>
      </section>

      {/* Below-Hero Atmospheric Background Wrapper */}
      <div style={styles.contentBackdropWrap}>
        <div style={styles.backdropTrack} aria-hidden="true">
          <div style={styles.backdropSticky}>
            <img
              src={aboutBgImg}
              alt=""
              referrerPolicy="no-referrer"
              style={styles.backdropImg}
            />
            <div style={styles.backdropScrim} />
          </div>
        </div>

        <div style={styles.contentForeground}>
          {/* Key Metrics Strip */}
          <section style={styles.statsBand}>
        <div className="container">
          <div style={styles.statsGrid} className="about-4-col">
            {stats.map((stat) => (
              <div key={stat.label} className="card fp-dark-card" style={styles.statCard}>
                <span style={styles.statVal}>{stat.value}</span>
                <span style={styles.statLbl}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Story & Mission */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.storyGrid} className="about-2-col">
            <div className="card fp-dark-card" style={styles.storyTextCol}>
              <span style={styles.eyebrow}>OUR MISSION</span>
              <h2 style={styles.heading}>Built for Accountability, Speed &amp; Zero Compromise</h2>
              <div style={styles.accentBar} />
              <p style={styles.paragraph}>
                Flashpoint Delivery Ltd integrates directly into your personal or corporate logistics chain. From our Nakasero Base HQ in Kampala Central, our dispatch networks manage hundreds of secured runs across Kampala, Greater Wakiso, Entebbe, and the wider Central Region.
              </p>
              <p style={styles.paragraph}>
                Whether dispatching an urgent sealed legal envelope via express rider, assigning a shielded courier agent for high-value electronics, or deploying a full tactical armored escort team, we guarantee real-time visibility and transparent handler communication at every checkpoint.
              </p>

              <div style={styles.checklist}>
                <div style={styles.checkRow}>
                  <CheckCircle size={16} color="#facc15" />
                  <span>Direct Nakasero Base Command coordination &amp; instant UGX invoicing</span>
                </div>
                <div style={styles.checkRow}>
                  <CheckCircle size={16} color="#facc15" />
                  <span>Seamless Relworx Mobile Money (MTN &amp; Airtel) &amp; ATM Card settlements</span>
                </div>
                <div style={styles.checkRow}>
                  <CheckCircle size={16} color="#facc15" />
                  <span>Dedicated multi-role portals for clients, corporate accounts, and verified sellers</span>
                </div>
              </div>
            </div>

            <div className="card fp-dark-card" style={styles.hqCard}>
              <div style={styles.hqImageWrap}>
                <img
                  src={nakaseroHqImg}
                  alt="Flashpoint Delivery Nakasero Operations Headquarters in Kampala"
                  referrerPolicy="no-referrer"
                  style={styles.hqImage}
                />
                <div style={styles.hqBadgeFloat}>
                  <Award size={15} color="#000000" />
                  <span>NAKASERO BASE HQ</span>
                </div>
              </div>
              <div style={styles.hqBody}>
                <h3 style={styles.hqTitle}>Nakasero Operations Base</h3>
                <p style={styles.hqDesc}>
                  Strategically positioned in central Kampala to ensure rapid dispatch mobilization across all five Kampala divisions and direct highway corridors to Entebbe, Mukono, Luwero, Mityana, and Masaka.
                </p>
                <div style={styles.hqMetaBox}>
                  <div style={styles.hqMetaRow}>
                    <MapPin size={15} color="#facc15" />
                    <span>Plot 12 Acacia Avenue, Nakasero Road, Kampala</span>
                  </div>
                  <div style={styles.hqMetaRow}>
                    <ShieldCheck size={15} color="#facc15" />
                    <span>Licensed Ugandan Security Carrier &amp; Courier</span>
                  </div>
                </div>
                <div style={styles.hqActions}>
                  <button className="btn btn-primary" onClick={onBookClick} style={{ width: '100%' }}>
                    <span>Book a Secured Delivery</span>
                    <ArrowRight size={15} color="#000000" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vetted Operations Protocol */}
      <section style={styles.altSection}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <span style={styles.eyebrow}>HOW WE PROTECT YOUR CARGO</span>
            <h2 style={styles.sectionTitle}>Vetted Operations Protocol</h2>
            <div style={{ ...styles.accentBar, margin: '14px auto 0 auto' }} />
          </div>

          <div className="card fp-dark-card about-2-col" style={styles.teamFeatureCard}>
            <div style={styles.teamImgWrap}>
              <img
                src={securityTeamImg}
                alt="Flashpoint Delivery vetted Ugandan logistics and security operations specialists"
                referrerPolicy="no-referrer"
                style={styles.teamImg}
              />
            </div>
            <div style={styles.teamBody}>
              <span style={styles.cardEyebrow}>VETTED PERSONNEL</span>
              <h3 style={styles.teamTitle}>Trained Specialists Behind Every Checkpoint</h3>
              <p style={styles.teamText}>
                Every courier, handler, and tactical escort officer at Flashpoint Delivery completes strict clearance vetting, digital custody logging training, and live radio-response drills. When you hand over a parcel, you know exactly who is responsible for it from pickup to final signature.
              </p>
              <div style={styles.teamBadgesRow}>
                <span style={styles.teamPill}>Police-Vetted Handlers</span>
                <span style={styles.teamPill}>Digital Manifest Audits</span>
                <span style={styles.teamPill}>24/7 Radio Link</span>
              </div>
            </div>
          </div>

          <div style={styles.protocolsGrid} className="about-2-col">
            {protocols.map((item) => (
              <div key={item.title} className="card fp-dark-card" style={styles.protocolCard}>
                <div style={styles.iconBox}>{item.icon}</div>
                <div>
                  <h4 style={styles.protocolTitle}>{item.title}</h4>
                  <p style={styles.protocolText}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.footerCtaRow}>
            <button className="btn btn-primary" onClick={onNavigateToServices}>
              <span>Explore Our Services</span>
              <ArrowRight size={15} color="#000000" />
            </button>
            <button className="btn btn-secondary" onClick={onNavigateToContact} style={styles.backdropSecondaryBtn}>
              <span>Contact Operations HQ</span>
            </button>
          </div>
        </div>
      </section>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: 'var(--bg-primary)',
    minHeight: 'calc(100vh - 68px)'
  },
  heroBand: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#09090b',
    color: '#ffffff',
    minHeight: '540px',
    padding: '120px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottom: '3px solid #facc15'
  },
  heroBgImage: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    zIndex: 0
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.58) 0%, rgba(9, 9, 11, 0.72) 55%, rgba(9, 9, 11, 0.88) 100%)',
    zIndex: 1
  },
  heroInner: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '860px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  pageTitle: {
    fontSize: '46px',
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: '-0.02em',
    marginBottom: '20px',
    lineHeight: '1.15',
    textShadow: '0 2px 16px rgba(0, 0, 0, 0.65)'
  },
  pageSubtitle: {
    fontSize: '16.5px',
    color: '#e4e4e7',
    lineHeight: '1.75',
    maxWidth: '680px',
    textShadow: '0 1px 10px rgba(0, 0, 0, 0.7)'
  },
  contentBackdropWrap: {
    position: 'relative',
    backgroundColor: '#09090b'
  },
  backdropTrack: {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    pointerEvents: 'none'
  },
  backdropSticky: {
    position: 'sticky',
    top: 0,
    width: '100%',
    height: '100vh',
    maxHeight: '100%',
    overflow: 'hidden'
  },
  backdropImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    display: 'block'
  },
  backdropScrim: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.72) 0%, rgba(9, 9, 11, 0.62) 50%, rgba(9, 9, 11, 0.78) 100%)'
  },
  contentForeground: {
    position: 'relative',
    zIndex: 1
  },
  statsBand: {
    padding: '44px 0 0 0',
    backgroundColor: 'transparent'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px'
  },
  statCard: {
    padding: '24px 20px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  statVal: {
    fontSize: '30px',
    fontWeight: '900',
    color: '#facc15',
    lineHeight: '1.1'
  },
  statLbl: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#d4d4d8',
    textTransform: 'uppercase',
    letterSpacing: '0.8px'
  },
  section: {
    padding: '64px 0',
    backgroundColor: 'transparent'
  },
  altSection: {
    padding: '64px 0',
    backgroundColor: 'rgba(9, 9, 11, 0.38)',
    backdropFilter: 'blur(3px)',
    borderTop: '1px solid rgba(250, 204, 21, 0.16)'
  },
  storyGrid: {
    display: 'grid',
    gridTemplateColumns: '1.35fr 1fr',
    gap: '36px',
    alignItems: 'start'
  },
  storyTextCol: {
    display: 'flex',
    flexDirection: 'column',
    padding: '32px'
  },
  eyebrow: {
    fontSize: '11px',
    fontWeight: '800',
    color: '#facc15',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '8px'
  },
  cardEyebrow: {
    fontSize: '11px',
    fontWeight: '800',
    color: '#facc15',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '2px'
  },
  heading: {
    fontSize: '26px',
    fontWeight: '900',
    color: '#ffffff',
    lineHeight: '1.25'
  },
  accentBar: {
    width: '56px',
    height: '3px',
    backgroundColor: '#facc15',
    borderRadius: '2px',
    margin: '14px 0 20px 0'
  },
  paragraph: {
    fontSize: '14.5px',
    color: '#e4e4e7',
    lineHeight: '1.75',
    marginBottom: '16px'
  },
  checklist: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: '8px'
  },
  checkRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13.5px',
    fontWeight: '600',
    color: '#f4f4f5'
  },
  hqCard: {
    padding: 0,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  },
  hqImageWrap: {
    position: 'relative',
    width: '100%',
    height: '220px',
    overflow: 'hidden',
    backgroundColor: '#09090b'
  },
  hqImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    display: 'block'
  },
  hqBadgeFloat: {
    position: 'absolute',
    bottom: '12px',
    left: '14px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '8px',
    backgroundColor: '#facc15',
    color: '#000000',
    fontSize: '10.5px',
    fontWeight: '900',
    letterSpacing: '0.8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.35)'
  },
  hqBody: {
    padding: '24px 28px 28px 28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  hqTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#ffffff'
  },
  hqDesc: {
    fontSize: '13.5px',
    color: '#d4d4d8',
    lineHeight: '1.65'
  },
  hqMetaBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '14px',
    borderRadius: '10px',
    backgroundColor: 'rgba(250, 204, 21, 0.08)',
    border: '1px solid rgba(250, 204, 21, 0.25)'
  },
  hqMetaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12.5px',
    fontWeight: '600',
    color: '#f4f4f5'
  },
  hqActions: {
    marginTop: '6px'
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#ffffff',
    textShadow: '0 2px 12px rgba(0, 0, 0, 0.5)'
  },
  protocolsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px'
  },
  teamFeatureCard: {
    display: 'grid',
    gridTemplateColumns: '1.05fr 1fr',
    overflow: 'hidden',
    padding: 0,
    marginBottom: '28px'
  },
  teamImgWrap: {
    width: '100%',
    minHeight: '300px',
    overflow: 'hidden',
    backgroundColor: '#09090b'
  },
  teamImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 18%',
    display: 'block'
  },
  teamBody: {
    padding: '32px 36px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '12px'
  },
  teamTitle: {
    fontSize: '23px',
    fontWeight: '900',
    color: '#ffffff',
    lineHeight: '1.25'
  },
  teamText: {
    fontSize: '14px',
    color: '#d4d4d8',
    lineHeight: '1.7'
  },
  teamBadgesRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '6px'
  },
  teamPill: {
    fontSize: '11.5px',
    fontWeight: '700',
    padding: '6px 12px',
    borderRadius: '8px',
    backgroundColor: 'rgba(250, 204, 21, 0.1)',
    border: '1px solid rgba(250, 204, 21, 0.28)',
    color: '#facc15'
  },
  protocolCard: {
    padding: '24px',
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start'
  },
  iconBox: {
    width: '42px',
    height: '42px',
    borderRadius: '10px',
    backgroundColor: '#facc15',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  protocolTitle: {
    fontSize: '15px',
    fontWeight: '800',
    color: '#facc15',
    marginBottom: '6px'
  },
  protocolText: {
    fontSize: '13.5px',
    color: '#d4d4d8',
    lineHeight: '1.6'
  },
  footerCtaRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '14px',
    flexWrap: 'wrap',
    marginTop: '36px'
  },
  backdropSecondaryBtn: {
    color: '#ffffff',
    backgroundColor: 'rgba(9, 9, 11, 0.65)',
    borderColor: 'rgba(255, 255, 255, 0.35)'
  }
};

if (typeof document !== 'undefined') {
  const styleId = 'flashpoint-about-page-styles';
  if (!document.getElementById(styleId)) {
    const styleSheet = document.createElement('style');
    styleSheet.id = styleId;
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
      @media (max-width: 900px) {
        .about-4-col {
          grid-template-columns: repeat(2, 1fr) !important;
        }
        .about-2-col {
          grid-template-columns: 1fr !important;
        }
      }
      @media (max-width: 768px) {
        .page-hero-band {
          min-height: 400px !important;
          padding: 84px 0 !important;
        }
        .page-hero-band h1 {
          font-size: 32px !important;
        }
      }
      @media (max-width: 500px) {
        .about-4-col {
          grid-template-columns: 1fr !important;
        }
      }
    `;
    document.head.appendChild(styleSheet);
  }
}
