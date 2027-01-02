import React, { useState } from 'react';
import {
  MapPin, Phone, Radio, Mail, Clock, Send, ShieldCheck, AlertTriangle, Building2, ArrowRight
} from 'lucide-react';
import contactHeroImg from '../assets/images/contact_hero_1798886088282.jpg';
import contactBgImg from '../assets/images/contact_bg_backdrop_1798887246109.jpg';
import receptionDeskImg from '../assets/images/contact_reception_desk_1798886932323.jpg';
import regionalHubImg from '../assets/images/fp_contact_hub_yellow_1798889712514.jpg';

export default function ContactPage({ onBookClick }) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderPhone, setSenderPhone] = useState('+256 ');
  const [inquiryType, setInquiryType] = useState('General Dispatch Inquiry');
  const [senderMessage, setSenderMessage] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [formError, setFormError] = useState('');

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!senderName.trim() || !senderMessage.trim()) {
      setFormError('Please fill in your name and message before transmitting.');
      return;
    }

    setFormSuccess('Secure transmission sent! Nakasero base command ledger has recorded your inquiry and a dispatch officer will respond shortly.');
    setSenderName('');
    setSenderEmail('');
    setSenderPhone('+256 ');
    setInquiryType('General Dispatch Inquiry');
    setSenderMessage('');
  };

  return (
    <div style={styles.page} className="slide-up">
      {/* Page Hero Header */}
      <section style={styles.heroBand} className="page-hero-band">
        <img
          src={contactHeroImg}
          alt="Flashpoint Delivery 24/7 Nakasero operations dispatch and tracking command center"
          referrerPolicy="no-referrer"
          style={styles.heroBgImage}
        />
        <div style={styles.heroOverlay} aria-hidden="true" />
        <div className="container" style={styles.heroInner}>
          <span className="badge badge-yellow" style={{ marginBottom: '16px' }}>
            <Radio size={14} />
            <span>NAKASERO CENTRAL COMMAND</span>
          </span>
          <h1 style={styles.pageTitle}>
            CONTACT <span style={{ color: '#facc15' }}>SECURE OPERATIONS</span>
          </h1>
          <p style={styles.pageSubtitle}>
            Reach our 24/7 Kampala dispatch center for urgent security escorts, shipment tracking inquiries, merchant onboarding, or corporate logistics contracts.
          </p>
        </div>
      </section>

      {/* Below-Hero Atmospheric Background Wrapper */}
      <div style={styles.contentBackdropWrap}>
        <div style={styles.backdropTrack} aria-hidden="true">
          <div style={styles.backdropSticky}>
            <img
              src={contactBgImg}
              alt=""
              referrerPolicy="no-referrer"
              style={styles.backdropImg}
            />
            <div style={styles.backdropScrim} />
          </div>
        </div>

        <div style={styles.contentForeground}>
          {/* Main Contact Grid */}
          <section style={styles.section}>
        <div className="container">
          <div style={styles.contactGrid} className="contact-2-col">
            {/* Left Column: Operations HQ Coordinates */}
            <div style={styles.leftCol}>
              <div className="card fp-dark-card" style={styles.infoCard}>
                <div style={styles.receptionImgWrap}>
                  <img
                    src={receptionDeskImg}
                    alt="Flashpoint Delivery Kampala reception and secure parcel drop-off counter"
                    referrerPolicy="no-referrer"
                    style={styles.receptionImg}
                  />
                  <div style={styles.receptionBadge}>NAKASERO DROP-OFF DESK</div>
                </div>

                <div style={styles.infoCardBody}>
                  <h2 style={styles.cardTitle}>Central Operations HQ</h2>
                  <p style={styles.cardSubtitle}>
                    Access to base vault premises is restricted to active security personnel and authorized clients. Use the verified channels below for immediate response.
                  </p>

                  <div style={styles.coordinatesList}>
                    <div style={styles.coordinateRow}>
                      <div style={styles.iconBox}>
                        <MapPin size={18} color="#000000" />
                      </div>
                      <div>
                        <strong style={styles.coordLabel}>Operational Location</strong>
                        <p style={styles.coordValue}>Plot 12 Acacia Avenue, Nakasero Road, Kampala Central, Uganda</p>
                      </div>
                    </div>

                    <div style={styles.coordinateRow}>
                      <div style={styles.iconBox}>
                        <Phone size={18} color="#000000" />
                      </div>
                      <div>
                        <strong style={styles.coordLabel}>24/7 Secure Hotline</strong>
                        <p style={styles.coordValue}>+256 123 456 789 (Base Command)</p>
                      </div>
                    </div>

                    <div style={styles.coordinateRow}>
                      <div style={styles.iconBox}>
                        <Mail size={18} color="#000000" />
                      </div>
                      <div>
                        <strong style={styles.coordLabel}>Encrypted Comms E-mail</strong>
                        <p style={styles.coordValue}>ops@flashpoint.co.ug / finance@flashpointdelivery.co.ug</p>
                      </div>
                    </div>

                    <div style={styles.coordinateRow}>
                      <div style={styles.iconBox}>
                        <Radio size={18} color="#000000" />
                      </div>
                      <div>
                        <strong style={styles.coordLabel}>Radio Link Frequency</strong>
                        <p style={styles.coordValue}>142.85 MHz (Classified Channel 4)</p>
                      </div>
                    </div>

                    <div style={styles.coordinateRow}>
                      <div style={styles.iconBox}>
                        <Clock size={18} color="#000000" />
                      </div>
                      <div>
                        <strong style={styles.coordLabel}>Operating Hours</strong>
                        <p style={styles.coordValue}>Mon – Sun: 24/7 Tactical Dispatch &amp; Terminal Desk (7:00 AM – 9:00 PM EAT)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Secure Messaging Form */}
            <div className="card fp-dark-card" style={styles.formCard}>
              <h2 style={styles.cardTitle}>Secure Messaging Unit</h2>
              <p style={styles.cardSubtitle}>
                Send an encrypted message directly to our Nakasero Operations Desk.
              </p>

              {formSuccess && (
                <div style={styles.successBanner}>
                  <ShieldCheck size={18} style={{ flexShrink: 0 }} />
                  <span>{formSuccess}</span>
                </div>
              )}

              {formError && (
                <div style={styles.errorBanner}>
                  <AlertTriangle size={18} style={{ flexShrink: 0 }} />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name / Identifier *</label>
                  <input
                    type="text"
                    placeholder="e.g. Officer Okello / Merchant John"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div style={styles.twoColInputs} className="contact-2-col">
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@company.co.ug"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="text"
                      placeholder="+256 700 000 000"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Inquiry Type</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="form-input"
                  >
                    <option value="General Dispatch Inquiry">General Dispatch Inquiry</option>
                    <option value="Tactical Armored Escort Quote">Tactical Armored Escort Quote</option>
                    <option value="Shipment Tracking Support">Shipment Tracking Support</option>
                    <option value="Merchant / Seller Registration">Merchant / Seller Registration</option>
                    <option value="Corporate Account Partnership">Corporate Account Partnership</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Message Details *</label>
                  <textarea
                    rows="5"
                    placeholder="Describe your delivery requirements, route, or support request..."
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    className="form-input"
                    style={{ resize: 'vertical' }}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
                  <Send size={15} color="#000000" />
                  <span>Transmit Secure Query</span>
                </button>
              </form>
            </div>
          </div>

          {/* Regional Dispatch Terminals Visual Showcase */}
          <div className="card fp-dark-card contact-2-col" style={styles.hubShowcaseCard}>
            <div style={styles.hubImgWrap}>
              <img
                src={regionalHubImg}
                alt="Flashpoint Deliveries regional dispatch terminal and yellow-and-black security van fleet in Uganda"
                referrerPolicy="no-referrer"
                style={styles.hubImg}
              />
            </div>
            <div style={styles.hubBody}>
              <div style={styles.branchHeader}>
                <Building2 size={19} color="#facc15" />
                <h3 style={styles.branchHeading}>Regional Dispatch Terminals</h3>
              </div>
              <p style={styles.hubDesc}>
                Drop off or schedule direct relay transfers through any of our verified staging hubs across Kampala, Entebbe, and Greater Central Uganda.
              </p>
              <div style={styles.branchList}>
                <div style={styles.branchItem}>
                  <strong style={styles.branchName}>Kampala Central Terminal</strong>
                  <span>Nakasero Road Main Vault &amp; Drop-off</span>
                </div>
                <div style={styles.branchItem}>
                  <strong style={styles.branchName}>Entebbe Airport Desk</strong>
                  <span>Air Cargo Clearance &amp; Escort Hub</span>
                </div>
                <div style={styles.branchItem}>
                  <strong style={styles.branchName}>Wakiso &amp; Mukono Relay</strong>
                  <span>Greater Metro Fast Courier Staging</span>
                </div>
              </div>
              <button className="btn btn-primary" onClick={onBookClick} style={{ marginTop: '18px', alignSelf: 'flex-start' }}>
                <span>Book a Delivery Directly</span>
                <ArrowRight size={15} color="#000000" />
              </button>
            </div>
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
    background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.68) 0%, rgba(9, 9, 11, 0.56) 50%, rgba(9, 9, 11, 0.76) 100%)'
  },
  contentForeground: {
    position: 'relative',
    zIndex: 1
  },
  section: {
    padding: '64px 0',
    backgroundColor: 'transparent'
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.15fr',
    gap: '30px',
    alignItems: 'start'
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  infoCard: {
    padding: 0,
    overflow: 'hidden'
  },
  receptionImgWrap: {
    position: 'relative',
    width: '100%',
    height: '220px',
    overflow: 'hidden',
    backgroundColor: '#09090b'
  },
  receptionImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 25%',
    display: 'block'
  },
  receptionBadge: {
    position: 'absolute',
    bottom: '12px',
    left: '14px',
    padding: '5px 11px',
    borderRadius: '8px',
    backgroundColor: '#facc15',
    color: '#000000',
    fontSize: '10.5px',
    fontWeight: '900',
    letterSpacing: '0.8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.35)'
  },
  infoCardBody: {
    padding: '26px 28px 28px 28px'
  },
  formCard: {
    padding: '32px'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: '8px'
  },
  cardSubtitle: {
    fontSize: '13.5px',
    color: '#d4d4d8',
    lineHeight: '1.6',
    marginBottom: '24px'
  },
  coordinatesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  coordinateRow: {
    display: 'flex',
    gap: '14px',
    alignItems: 'flex-start'
  },
  iconBox: {
    width: '38px',
    height: '38px',
    borderRadius: '8px',
    backgroundColor: '#facc15',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  coordLabel: {
    display: 'block',
    fontSize: '12px',
    fontWeight: '800',
    color: '#facc15',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '2px'
  },
  coordValue: {
    fontSize: '13.5px',
    color: '#e4e4e7',
    lineHeight: '1.5'
  },
  hubShowcaseCard: {
    marginTop: '34px',
    display: 'grid',
    gridTemplateColumns: '1.15fr 1fr',
    overflow: 'hidden',
    padding: 0
  },
  hubImgWrap: {
    width: '100%',
    minHeight: '300px',
    overflow: 'hidden',
    backgroundColor: '#09090b'
  },
  hubImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    display: 'block'
  },
  hubBody: {
    padding: '30px 34px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  },
  hubDesc: {
    fontSize: '13.5px',
    color: '#d4d4d8',
    lineHeight: '1.6',
    marginBottom: '16px'
  },
  branchHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
    paddingBottom: '12px',
    borderBottom: '1px solid rgba(250, 204, 21, 0.24)'
  },
  branchHeading: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#ffffff'
  },
  branchList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  branchItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    fontSize: '13px',
    color: '#d4d4d8'
  },
  branchName: {
    color: '#facc15',
    fontSize: '13.5px'
  },
  twoColInputs: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '14px'
  },
  successBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 16px',
    borderRadius: '10px',
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    border: '1px solid rgba(52, 211, 153, 0.35)',
    color: '#34d399',
    fontSize: '13px',
    fontWeight: '600',
    marginBottom: '20px'
  },
  errorBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 16px',
    borderRadius: '10px',
    backgroundColor: 'rgba(239, 68, 68, 0.14)',
    border: '1px solid rgba(248, 113, 113, 0.35)',
    color: '#f87171',
    fontSize: '13px',
    fontWeight: '600',
    marginBottom: '20px'
  }
};

if (typeof document !== 'undefined') {
  const styleId = 'flashpoint-contact-page-styles';
  if (!document.getElementById(styleId)) {
    const styleSheet = document.createElement('style');
    styleSheet.id = styleId;
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
      @media (max-width: 860px) {
        .contact-2-col {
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
    `;
    document.head.appendChild(styleSheet);
  }
}
