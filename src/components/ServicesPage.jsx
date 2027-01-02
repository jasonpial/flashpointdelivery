import React from 'react';
import {
  Shield, ShieldCheck, Truck, Zap, Clock, MapPin, ArrowRight,
  FileText, Cpu, Shirt, CupSoda, Wrench, ShieldAlert, CheckCircle, ShoppingBag
} from 'lucide-react';
import { CARRIER_MODES, ITEM_CATEGORIES, UGANDA_LOCATIONS } from '../deliveryData';
import servicesHeroImg from '../assets/images/fp_services_hero_yellow_1798889708157.jpg';
import servicesBgImg from '../assets/images/services_bg_backdrop_1798887245647.jpg';
import vaultSealingImg from '../assets/images/services_vault_sealing_1798886931672.jpg';
import courierDispatchImg from '../assets/images/fp_services_courier_yellow_1798889711579.jpg';

export default function ServicesPage({ onBookClick, onNavigateToMarketplace, onNavigateToContact }) {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'FileText': return <FileText size={20} color="#000000" />;
      case 'Cpu': return <Cpu size={20} color="#000000" />;
      case 'Shirt': return <Shirt size={20} color="#000000" />;
      case 'CupSoda': return <CupSoda size={20} color="#000000" />;
      case 'Wrench': return <Wrench size={20} color="#000000" />;
      case 'ShieldAlert': return <ShieldAlert size={20} color="#000000" />;
      case 'Truck': return <Truck size={20} color="#000000" />;
      default: return <Shield size={20} color="#000000" />;
    }
  };

  return (
    <div style={styles.page} className="slide-up">
      {/* Page Hero Header */}
      <section style={styles.heroBand} className="page-hero-band">
        <img
          src={servicesHeroImg}
          alt="Flashpoint Delivery armored security van and express courier dispatch bay"
          referrerPolicy="no-referrer"
          style={styles.heroBgImage}
        />
        <div style={styles.heroOverlay} aria-hidden="true" />
        <div className="container" style={styles.heroInner}>
          <span className="badge badge-yellow" style={{ marginBottom: '16px' }}>
            <ShieldCheck size={14} />
            <span>FLASHPOINT LOGISTICS & ESCORT</span>
          </span>
          <h1 style={styles.pageTitle}>
            SECURED CARRIER & <span style={{ color: '#facc15' }}>DELIVERY SERVICES</span>
          </h1>
          <p style={styles.pageSubtitle}>
            From rapid Kampala city courier runs to armored tactical escorts for gold, electronics, legal documents, and sensitive cargo across Uganda&apos;s Central Region.
          </p>
          <div style={styles.heroActions}>
            <button className="btn btn-primary" onClick={onBookClick}>
              <Shield size={16} color="#000000" />
              <span>Book Security Carrier</span>
              <ArrowRight size={15} color="#000000" />
            </button>
            <button className="btn btn-secondary" onClick={onNavigateToMarketplace} style={styles.heroSecondaryBtn}>
              <ShoppingBag size={16} />
              <span>Browse Marketplace</span>
            </button>
          </div>
        </div>
      </section>

      {/* Below-Hero Atmospheric Background Wrapper */}
      <div style={styles.contentBackdropWrap}>
        <div style={styles.backdropTrack} aria-hidden="true">
          <div style={styles.backdropSticky}>
            <img
              src={servicesBgImg}
              alt=""
              referrerPolicy="no-referrer"
              style={styles.backdropImg}
            />
            <div style={styles.backdropScrim} />
          </div>
        </div>

        <div style={styles.contentForeground}>
          {/* Section 1: Security Carrier Tiers */}
          <section style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <span style={styles.sectionEyebrow}>CARRIER CLEARANCE LEVELS</span>
            <h2 style={styles.sectionTitle}>Choose Your Protection Tier</h2>
            <div style={styles.accentBar} />
          </div>

          <div style={styles.tiersGrid} className="services-3-col">
            {CARRIER_MODES.map((mode) => {
              const isTactical = mode.id === 'tactical_escort';
              return (
                <div key={mode.id} className="card fp-dark-card" style={{ ...styles.tierCard, ...(isTactical ? styles.tacticalCard : {}) }}>
                  <div style={styles.tierTopRow}>
                    <span
                      style={{
                        ...styles.tierBadge,
                        backgroundColor: isTactical ? 'rgba(239, 68, 68, 0.18)' : 'rgba(250, 204, 21, 0.16)',
                        color: isTactical ? '#f87171' : '#facc15',
                        borderColor: isTactical ? 'rgba(248, 113, 113, 0.4)' : 'rgba(250, 204, 21, 0.4)'
                      }}
                    >
                      {mode.badgeText}
                    </span>
                    <span style={styles.tierMultiplier}>{mode.multiplier}x Rate</span>
                  </div>

                  <h3 style={styles.tierName}>{mode.name}</h3>
                  <span style={styles.tierSecurity}>{mode.securityLevel}</span>
                  <p style={styles.tierDesc}>{mode.description}</p>

                  <div style={styles.tierPriceRow}>
                    <span style={styles.tierPriceLabel}>Escort Surcharge</span>
                    <span style={styles.tierPriceVal}>
                      {mode.surcharge > 0 ? `+ ${mode.surcharge.toLocaleString()} UGX` : 'Included'}
                    </span>
                  </div>

                  <button className="btn btn-primary" onClick={onBookClick} style={{ width: '100%', marginTop: 'auto' }}>
                    <span>Select &amp; Book</span>
                    <ArrowRight size={14} color="#000000" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Supported Cargo Categories */}
      <section style={styles.altSection}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <span style={styles.sectionEyebrow}>SPECIALIZED HANDLING</span>
            <h2 style={styles.sectionTitle}>Cargo &amp; Deliverable Categories</h2>
            <div style={styles.accentBar} />
          </div>

          <div className="card fp-dark-card services-2-col" style={styles.featureSplitCard}>
            <div style={styles.featureImgWrap}>
              <img
                src={vaultSealingImg}
                alt="Flashpoint security handler fastening a yellow tamper-evident lock onto a metal cargo case"
                referrerPolicy="no-referrer"
                style={styles.featureImg}
              />
            </div>
            <div style={styles.featureBody}>
              <span style={styles.cardEyebrow}>SERIALIZED CHAIN OF CUSTODY</span>
              <h3 style={styles.featureHeading}>Tamper-Evident Sealing for Every Sensitive Dispatch</h3>
              <p style={styles.featureText}>
                Before any high-value electronics, legal brief, bullion parcel, or corporate document leaves your premises, our handlers inspect, log, and lock it inside serialized tamper-evident casing—broken only upon verified recipient sign-off.
              </p>
              <div style={styles.featureHighlights}>
                <div style={styles.featureBullet}>
                  <CheckCircle size={15} color="#facc15" />
                  <span>Serialized yellow security locks logged on dispatch manifest</span>
                </div>
                <div style={styles.featureBullet}>
                  <CheckCircle size={15} color="#facc15" />
                  <span>Shock-protected hard cases for laptops, jewelry &amp; fragile tech</span>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.categoriesGrid} className="services-3-col">
            {ITEM_CATEGORIES.map((category) => (
              <div key={category.id} className="card fp-dark-card" style={styles.categoryCard}>
                <div style={styles.categoryHeaderRow}>
                  <div style={styles.iconBox}>
                    {getCategoryIcon(category.icon)}
                  </div>
                  <h3 style={styles.categoryName}>{category.name}</h3>
                </div>
                <p style={styles.categoryDesc}>{category.description}</p>
                <div style={styles.sampleList}>
                  {category.items.slice(0, 5).map((item) => (
                    <span key={item} style={styles.sampleTag}>{item}</span>
                  ))}
                  {category.items.length > 5 && (
                    <span style={styles.moreTag}>+{category.items.length - 5} more</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Coverage Zones & Base Rates */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <span style={styles.sectionEyebrow}>OPERATIONAL FOOTPRINT</span>
            <h2 style={styles.sectionTitle}>Coverage Zones &amp; Base Rates (UGX)</h2>
            <div style={styles.accentBar} />
          </div>

          <div className="card fp-dark-card services-2-col" style={styles.featureSplitCard}>
            <div style={styles.featureBody}>
              <span style={styles.cardEyebrow}>RAPID URBAN &amp; REGIONAL FLEET</span>
              <h3 style={styles.featureHeading}>Express Kampala Riders &amp; Central Region Vans</h3>
              <p style={styles.featureText}>
                Our GPS-tracked express bikes navigate Kampala traffic corridors—from Acacia Avenue and Nakasero to Kololo, Bugolobi, and Ntinda—while our dedicated security vans run scheduled and on-demand highways to Entebbe, Mukono, Wakiso, and Masaka.
              </p>
              <div style={styles.featureHighlights}>
                <div style={styles.featureBullet}>
                  <Clock size={15} color="#facc15" />
                  <span>15–35 min express city turnaround across Kampala divisions</span>
                </div>
                <div style={styles.featureBullet}>
                  <MapPin size={15} color="#facc15" />
                  <span>Live route telemetry &amp; direct handler check-ins on every zone</span>
                </div>
              </div>
            </div>
            <div style={styles.featureImgWrap}>
              <img
                src={courierDispatchImg}
                alt="Flashpoint express security courier riding along a Kampala boulevard with a lockable cargo box"
                referrerPolicy="no-referrer"
                style={styles.featureImg}
              />
            </div>
          </div>

          <div style={styles.zonesGrid} className="services-2-col">
            <div className="card fp-dark-card" style={styles.zoneCard}>
              <div style={styles.zoneCardHeader}>
                <MapPin size={18} color="#facc15" />
                <h3 style={styles.zoneTitle}>Kampala City Divisions</h3>
              </div>
              <div style={styles.zoneList}>
                {UGANDA_LOCATIONS.KAMPALA_DIVISIONS.map((loc) => (
                  <div key={loc.name} style={styles.zoneRow}>
                    <div>
                      <div style={styles.zoneName}>{loc.name}</div>
                      <div style={styles.zoneMeta}>
                        <Clock size={11} />
                        <span>Est. {loc.estMins} mins</span>
                      </div>
                    </div>
                    <span style={styles.zoneRate}>{loc.baseRate.toLocaleString()} UGX</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card fp-dark-card" style={styles.zoneCard}>
              <div style={styles.zoneCardHeader}>
                <Truck size={18} color="#facc15" />
                <h3 style={styles.zoneTitle}>Central Region Districts</h3>
              </div>
              <div style={styles.zoneList}>
                {UGANDA_LOCATIONS.CENTRAL_REGION.map((loc) => (
                  <div key={loc.name} style={styles.zoneRow}>
                    <div>
                      <div style={styles.zoneName}>{loc.name}</div>
                      <div style={styles.zoneMeta}>
                        <Clock size={11} />
                        <span>Est. {loc.estMins} mins</span>
                      </div>
                    </div>
                    <span style={styles.zoneRate}>{loc.baseRate.toLocaleString()} UGX</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Service Guarantees CTA */}
      <section style={styles.altSection}>
        <div className="container">
          <div style={styles.guaranteesGrid} className="services-2-col">
            <div className="card fp-dark-card" style={styles.guaranteeCard}>
              <div style={styles.iconBox}>
                <Zap size={20} color="#000000" />
              </div>
              <div>
                <h4 style={styles.guaranteeTitle}>MAKING YOUR LIFE EASIER</h4>
                <p style={styles.guaranteeText}>
                  Select cargo from our vetted catalog or declare custom deliverables. Our Nakasero dispatchers coordinate direct routes and instant UGX billing.
                </p>
              </div>
            </div>

            <div className="card fp-dark-card" style={styles.guaranteeCard}>
              <div style={styles.iconBox}>
                <CheckCircle size={20} color="#000000" />
              </div>
              <div>
                <h4 style={styles.guaranteeTitle}>COMPROMISE-FREE TRANSIT</h4>
                <p style={styles.guaranteeText}>
                  Every run is backed by tamper-evident seals, GPS route telemetry, and dedicated handler radio channels from pickup to recipient sign-off.
                </p>
              </div>
            </div>
          </div>

          <div style={styles.bottomCtaBox} className="card fp-dark-card">
            <div>
              <h3 style={styles.ctaTitle}>Need a Custom Corporate or Armored Contract?</h3>
              <p style={styles.ctaText}>
                Speak directly with our Nakasero Central Operations desk for recurring business dispatches or high-value escorts.
              </p>
            </div>
              <div style={styles.ctaBtns}>
                <button className="btn btn-primary" onClick={onBookClick}>
                  <span>Schedule Dispatch</span>
                </button>
                <button className="btn btn-secondary" onClick={onNavigateToContact} style={styles.darkSecondaryBtn}>
                  <span>Contact Operations</span>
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
    background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.58) 0%, rgba(9, 9, 11, 0.7) 55%, rgba(9, 9, 11, 0.88) 100%)',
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
    marginBottom: '34px',
    textShadow: '0 1px 10px rgba(0, 0, 0, 0.7)'
  },
  heroActions: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  heroSecondaryBtn: {
    color: '#ffffff',
    backgroundColor: 'rgba(9, 9, 11, 0.6)',
    borderColor: 'rgba(255, 255, 255, 0.35)'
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
  section: {
    padding: '64px 0',
    backgroundColor: 'transparent'
  },
  altSection: {
    padding: '64px 0',
    backgroundColor: 'rgba(9, 9, 11, 0.36)',
    backdropFilter: 'blur(3px)',
    borderTop: '1px solid rgba(250, 204, 21, 0.16)',
    borderBottom: '1px solid rgba(250, 204, 21, 0.16)'
  },
  sectionHeader: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '40px'
  },
  sectionEyebrow: {
    fontSize: '11px',
    fontWeight: '800',
    color: '#facc15',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '6px'
  },
  cardEyebrow: {
    fontSize: '11px',
    fontWeight: '800',
    color: '#facc15',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '2px'
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#ffffff',
    textShadow: '0 2px 12px rgba(0, 0, 0, 0.5)'
  },
  accentBar: {
    width: '56px',
    height: '3px',
    backgroundColor: '#facc15',
    borderRadius: '2px',
    marginTop: '14px'
  },
  tiersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px'
  },
  tierCard: {
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  tacticalCard: {
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55), 0 0 26px rgba(250, 204, 21, 0.16)'
  },
  tierTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px'
  },
  tierBadge: {
    fontSize: '10px',
    fontWeight: '800',
    padding: '4px 10px',
    borderRadius: '999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  tierMultiplier: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#a1a1aa'
  },
  tierName: {
    fontSize: '19px',
    fontWeight: '800',
    color: '#ffffff',
    marginTop: '4px'
  },
  tierSecurity: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#facc15'
  },
  tierDesc: {
    fontSize: '13.5px',
    color: '#d4d4d8',
    lineHeight: '1.6',
    marginBottom: '8px'
  },
  tierPriceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 14px',
    borderRadius: '10px',
    backgroundColor: 'rgba(250, 204, 21, 0.08)',
    border: '1px solid rgba(250, 204, 21, 0.25)',
    marginBottom: '12px'
  },
  tierPriceLabel: {
    fontSize: '12px',
    color: '#d4d4d8',
    fontWeight: '600'
  },
  tierPriceVal: {
    fontSize: '13px',
    fontWeight: '800',
    color: '#facc15'
  },
  categoriesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px'
  },
  featureSplitCard: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    overflow: 'hidden',
    marginBottom: '32px',
    padding: 0
  },
  featureImgWrap: {
    width: '100%',
    height: '100%',
    minHeight: '280px',
    overflow: 'hidden',
    backgroundColor: '#09090b'
  },
  featureImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    display: 'block'
  },
  featureBody: {
    padding: '32px 36px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '12px'
  },
  featureHeading: {
    fontSize: '22px',
    fontWeight: '900',
    color: '#ffffff',
    lineHeight: '1.25'
  },
  featureText: {
    fontSize: '14px',
    color: '#d4d4d8',
    lineHeight: '1.7'
  },
  featureHighlights: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '6px'
  },
  featureBullet: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#f4f4f5'
  },
  categoryCard: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  categoryHeaderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  iconBox: {
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    backgroundColor: '#facc15',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  categoryName: {
    fontSize: '15px',
    fontWeight: '800',
    color: '#ffffff'
  },
  categoryDesc: {
    fontSize: '13px',
    color: '#d4d4d8',
    lineHeight: '1.5'
  },
  sampleList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: 'auto',
    paddingTop: '4px'
  },
  sampleTag: {
    fontSize: '11px',
    fontWeight: '600',
    textTransform: 'capitalize',
    padding: '3px 8px',
    borderRadius: '6px',
    backgroundColor: 'rgba(250, 204, 21, 0.1)',
    border: '1px solid rgba(250, 204, 21, 0.25)',
    color: '#f4f4f5'
  },
  moreTag: {
    fontSize: '11px',
    fontWeight: '700',
    padding: '3px 8px',
    borderRadius: '6px',
    color: '#facc15'
  },
  zonesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px'
  },
  zoneCard: {
    padding: '26px'
  },
  zoneCardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    paddingBottom: '14px',
    marginBottom: '14px',
    borderBottom: '1px solid rgba(250, 204, 21, 0.24)'
  },
  zoneTitle: {
    fontSize: '16px',
    fontWeight: '800',
    color: '#ffffff'
  },
  zoneList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  zoneRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    paddingBottom: '10px',
    borderBottom: '1px dashed rgba(250, 204, 21, 0.2)'
  },
  zoneName: {
    fontSize: '13.5px',
    fontWeight: '700',
    color: '#ffffff'
  },
  zoneMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '11px',
    color: '#a1a1aa',
    marginTop: '2px'
  },
  zoneRate: {
    fontSize: '13px',
    fontWeight: '800',
    color: '#facc15',
    whiteSpace: 'nowrap'
  },
  guaranteesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
    marginBottom: '28px'
  },
  guaranteeCard: {
    padding: '24px',
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start'
  },
  guaranteeTitle: {
    fontSize: '14px',
    fontWeight: '800',
    color: '#facc15',
    marginBottom: '6px',
    letterSpacing: '0.5px'
  },
  guaranteeText: {
    fontSize: '13px',
    color: '#d4d4d8',
    lineHeight: '1.6'
  },
  bottomCtaBox: {
    padding: '28px 32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    flexWrap: 'wrap'
  },
  ctaTitle: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: '4px'
  },
  ctaText: {
    fontSize: '13.5px',
    color: '#d4d4d8'
  },
  ctaBtns: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  },
  darkSecondaryBtn: {
    color: '#facc15',
    backgroundColor: 'rgba(250, 204, 21, 0.08)',
    borderColor: 'rgba(250, 204, 21, 0.45)'
  }
};

if (typeof document !== 'undefined') {
  const styleId = 'flashpoint-services-page-styles';
  if (!document.getElementById(styleId)) {
    const styleSheet = document.createElement('style');
    styleSheet.id = styleId;
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
      @media (max-width: 960px) {
        .services-3-col {
          grid-template-columns: 1fr !important;
        }
      }
      @media (max-width: 768px) {
        .services-2-col {
          grid-template-columns: 1fr !important;
        }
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
