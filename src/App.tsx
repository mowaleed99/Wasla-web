import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Briefcase,
  Check,
  ChevronDown,
  FileSpreadsheet,
  FileText,
  Globe,
  Menu,
  MessageCircle,
  Package,
  Printer,
  QrCode,
  Receipt,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  WASLA_CONFIG,
  buildWhatsAppUrl,
  type CurrencyCode,
  type Lang,
} from './config';
import { TRANSLATIONS } from './translations';

type ScreenTab = 'pos' | 'stock' | 'zreport' | 'invoice';
const CURRENCIES: CurrencyCode[] = ['OMR', 'SAR', 'AED', 'EGP', 'USD'];

function FeatureIcon({ kind }: { kind: string }) {
  switch (kind) {
    case 'pos': return <ShoppingCart size={20} />;
    case 'stock': return <Package size={20} />;
    case 'customers': return <Users size={20} />;
    case 'suppliers': return <Truck size={20} />;
    case 'repairs': return <Wrench size={20} />;
    case 'quotes': return <FileText size={20} />;
    case 'reports': return <BarChart3 size={20} />;
    default: return <Briefcase size={20} />;
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [currency, setCurrency] = useState<CurrencyCode>('OMR');
  const [activeTab, setActiveTab] = useState<ScreenTab>('pos');
  const [menuOpen, setMenuOpen] = useState(false);

  const t = TRANSLATIONS[lang];
  const curPricing = WASLA_CONFIG.prices[currency];
  const curSymbol = lang === 'ar' ? curPricing.symbolAr : curPricing.symbolEn;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>

      <header className="site-header" id="top">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="Wasla POS">
            <img src="./assets/logo.jpeg" alt="Wasla Logo" className="brand-logo" width={38} height={38} />
            <span className="brand-text">
              <strong>{t.brandName}</strong>
              <small>WASLA POS</small>
            </span>
          </a>

          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} id="mainNav" aria-label="Main navigation">
            <a href="#preview" onClick={() => setMenuOpen(false)}>{t.navPreview}</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>{t.navFeatures}</a>
            <a href="#security" onClick={() => setMenuOpen(false)}>{t.navSecurity}</a>
            <a href="#migration" onClick={() => setMenuOpen(false)}>{t.navMigration}</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>{t.navPricing}</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>{t.navFaq}</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              aria-label="Switch language"
            >
              <Globe size={15} />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <a
              className="btn btn-primary btn-sm"
              href={buildWhatsAppUrl('demo', lang, currency)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} />
              <span>{t.ctaHeader}</span>
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mainNav"
              aria-label="Menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <ShieldCheck size={15} />
                <span>{t.heroEyebrow}</span>
              </div>
              <h1>{t.heroTitle}</h1>
              <p className="hero-lead">
                <strong>{t.heroLeadBrand}</strong>
                {t.heroLeadRest}
              </p>

              <div className="hero-actions">
                <a
                  className="btn btn-primary btn-lg"
                  href={buildWhatsAppUrl('demo', lang, currency)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} />
                  <span>{t.heroCtaPrimary}</span>
                </a>
                <a className="btn btn-ghost btn-lg" href="#preview">
                  {t.heroCtaSecondary}
                </a>
              </div>

              <dl className="hero-facts">
                {t.facts.map((f) => (
                  <div key={f.title}>
                    <dt>{f.title}</dt>
                    <dd>{f.desc}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Interactive Desktop Preview */}
            <div className="hero-visual">
              <div className="app-frame">
                <div className="app-titlebar">
                  <div className="app-titlebar-brand">
                    <img src="./assets/logo.jpeg" alt="" width={20} height={20} />
                    <span>{t.appTitle}</span>
                  </div>
                  <div className="app-window-dots" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                </div>

                <div className="app-ribbon" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'pos'}
                    className={`ribbon-tab${activeTab === 'pos' ? ' is-active' : ''}`}
                    onClick={() => setActiveTab('pos')}
                  >
                    <ShoppingCart size={14} />
                    <span>{t.tabs.pos}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'stock'}
                    className={`ribbon-tab${activeTab === 'stock' ? ' is-active' : ''}`}
                    onClick={() => setActiveTab('stock')}
                  >
                    <Package size={14} />
                    <span>{t.tabs.stock}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'zreport'}
                    className={`ribbon-tab${activeTab === 'zreport' ? ' is-active' : ''}`}
                    onClick={() => setActiveTab('zreport')}
                  >
                    <BarChart3 size={14} />
                    <span>{t.tabs.zreport}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'invoice'}
                    className={`ribbon-tab${activeTab === 'invoice' ? ' is-active' : ''}`}
                    onClick={() => setActiveTab('invoice')}
                  >
                    <Receipt size={14} />
                    <span>{t.tabs.invoice}</span>
                  </button>
                </div>

                {activeTab === 'pos' && (
                  <div className="app-screen">
                    <div className="pos-bar">
                      <div className="pos-field">
                        <span>{t.posMock.custLabel}</span>
                        <strong>
                          <span>{t.posMock.custVal}</span>
                          <ChevronDown size={13} />
                        </strong>
                      </div>
                      <div className="pos-field">
                        <span>{t.posMock.itemLabel}</span>
                        <strong>{lang === 'ar' ? 'شاشة مكتبية 27 بوصة IPS' : '27-inch IPS Office Monitor'}</strong>
                      </div>
                      <div className="pos-field">
                        <span>{t.posMock.payLabel}</span>
                        <strong>{t.posMock.payVal}</strong>
                      </div>
                    </div>

                    <table className="mock-table">
                      <thead>
                        <tr>
                          <th>{t.posMock.colItem}</th>
                          <th>{t.posMock.colQty}</th>
                          <th>{t.posMock.colPrice}</th>
                          <th>{t.posMock.colTotal}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>{lang === 'ar' ? 'شاشة مكتبية 27 بوصة IPS' : '27-inch IPS Office Monitor'}</td>
                          <td>1</td>
                          <td>85.000</td>
                          <td><strong>85.000</strong></td>
                        </tr>
                        <tr>
                          <td>{t.posMock.line2}</td>
                          <td>1</td>
                          <td>15.000</td>
                          <td><strong>15.000</strong></td>
                        </tr>
                        <tr>
                          <td>{t.posMock.line3}</td>
                          <td>1</td>
                          <td>20.000</td>
                          <td><strong>20.000</strong></td>
                        </tr>
                      </tbody>
                    </table>

                    <div className="pos-footer">
                      <div className="pos-actions-mock">
                        <span className="pill pill-green">{t.posMock.btnSave}</span>
                        <span className="pill pill-teal">
                          <FileSpreadsheet size={13} />
                          <span>PDF / Excel / PNG</span>
                        </span>
                        <span className="pill pill-slate">
                          <QrCode size={13} />
                          <span>80mm + QR</span>
                        </span>
                      </div>
                      <div className="pos-total">
                        <span>{t.posMock.grandLabel}</span>
                        <strong>
                          120.000 <small>{t.posMock.cur}</small>
                        </strong>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'stock' && (
                  <div className="app-screen">
                    <div className="mock-banner-warn">
                      <AlertCircle size={16} />
                      <span>{t.stockMock.banner}</span>
                    </div>
                    <table className="mock-table">
                      <thead>
                        <tr>
                          <th>{t.stockMock.colItem}</th>
                          <th>{t.stockMock.colBuy}</th>
                          <th>{t.stockMock.colSell}</th>
                          <th>{t.stockMock.colStock}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>{lang === 'ar' ? 'شاشة مكتبية 27 بوصة IPS' : '27-inch IPS Office Monitor'}</td>
                          <td>62.000</td>
                          <td>85.000</td>
                          <td><span className="badge-ok">12</span></td>
                        </tr>
                        <tr>
                          <td>{lang === 'ar' ? 'طابعة إيصالات حرارية 80mm' : '80mm Thermal Receipt Printer'}</td>
                          <td>24.000</td>
                          <td>36.000</td>
                          <td><span className="badge-ok">8</span></td>
                        </tr>
                        <tr>
                          <td>{lang === 'ar' ? 'قارئ باركود USB سريع' : 'USB Barcode Scanner'}</td>
                          <td>12.000</td>
                          <td>20.000</td>
                          <td><span className="badge-ok">15</span></td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="pos-footer">
                      <span className="muted-note">{t.stockMock.note}</span>
                      <span className="pill pill-amber">
                        <Check size={13} />
                        <span>{t.stockMock.btnSettle}</span>
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'zreport' && (
                  <div className="app-screen">
                    <div className="z-grid">
                      <div className="z-card">
                        <span>{t.zMock.gross}</span>
                        <strong>642.500</strong>
                      </div>
                      <div className="z-card">
                        <span>{t.zMock.cash}</span>
                        <strong className="text-teal">498.000</strong>
                      </div>
                      <div className="z-card">
                        <span>{t.zMock.exp}</span>
                        <strong className="text-red">34.500</strong>
                      </div>
                      <div className="z-card z-card-accent">
                        <span>{t.zMock.drawer}</span>
                        <strong>463.500</strong>
                      </div>
                    </div>
                    <div className="pos-footer">
                      <span className="muted-note">{t.zMock.note}</span>
                      <span className="pill pill-slate">
                        <Printer size={13} />
                        <span>{t.zMock.btnPrint}</span>
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'invoice' && (
                  <div className="app-screen">
                    <div className="mini-invoice">
                      <div className="mini-inv-top">
                        <div>
                          <strong>{t.invMock.title}</strong>
                          <small>INV-1042 • 2026-12-17</small>
                        </div>
                        <div className="mini-inv-shop">
                          <img src="./assets/logo.jpeg" alt="" width={28} height={28} />
                          <span>{t.invMock.shopName}</span>
                        </div>
                      </div>
                      <div className="mini-inv-body">
                        <div className="mini-inv-row">
                          <span>{lang === 'ar' ? 'شاشة مكتبية 27 بوصة IPS + ملحقات' : '27-inch IPS Office Monitor + Accessories'}</span>
                          <strong>120.000</strong>
                        </div>
                        <div className="mini-inv-words">
                          <div>فقط مائة وعشرون ريالاً عُمانياً لا غير</div>
                          <small>OMR One Hundred Twenty Only</small>
                        </div>
                      </div>
                      <div className="mini-inv-foot">
                        <span>{t.invMock.qrNote}</span>
                        <span className="qr-box">
                          <QrCode size={14} />
                          <span>TLV</span>
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Core Value Bento */}
        <section className="section section-surface" id="preview">
          <div className="wrap">
            <div className="section-head">
              <span className="section-tag">{t.whyTag}</span>
              <h2>{t.whyTitle}</h2>
              <p>{t.whyLead}</p>
            </div>

            <div className="bento-grid">
              {t.bento.map((b) => (
                <article key={b.title} className={`card${b.wide ? ' card-wide' : ''}`}>
                  <div className="card-kicker">{b.kicker}</div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* All Modules */}
        <section className="section" id="features">
          <div className="wrap">
            <div className="section-head">
              <span className="section-tag">{t.featTag}</span>
              <h2>{t.featTitle}</h2>
            </div>

            <div className="features-grid">
              {t.features.map((f) => (
                <div className="feat-item" key={f.title}>
                  <div className="feat-icon-box">
                    <FeatureIcon kind={f.icon} />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security & Anti-Fraud */}
        <section className="section section-dark" id="security">
          <div className="wrap security-grid">
            <div className="security-copy">
              <span className="section-tag tag-light">{t.secTag}</span>
              <h2>{t.secTitle}</h2>
              <p>{t.secLead}</p>

              <ul className="check-list">
                {t.secItems.map((item) => (
                  <li key={item}>
                    <Check size={17} className="check-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="security-panel">
              <div className="panel-header">
                <ShieldCheck size={16} />
                <span>{t.auditTitle}</span>
              </div>
              {t.audits.map((row) => (
                <div className="audit-row" key={row.title}>
                  <span className={`audit-badge badge-${row.tone}`}>{row.badge}</span>
                  <div>
                    <strong>{row.title}</strong>
                    <small>{row.sub}</small>
                  </div>
                  <time>{row.time}</time>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Data Import */}
        <section className="section section-surface" id="migration">
          <div className="wrap migration-box">
            <div className="migration-copy">
              <span className="section-tag">{t.migTag}</span>
              <h2>{t.migTitle}</h2>
              <p>{t.migLead}</p>
            </div>
            <div className="migration-steps">
              {t.migSteps.map((st) => (
                <div className="step-card" key={st.num}>
                  <span>{st.num}</span>
                  <strong>{st.title}</strong>
                  <p>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section" id="pricing">
          <div className="wrap">
            <div className="section-head section-head-row">
              <div>
                <span className="section-tag">{t.priceTag}</span>
                <h2>{t.priceTitle}</h2>
                <p>{t.priceLead}</p>
              </div>
              <div className="currency-switch" role="group" aria-label="Currency">
                {CURRENCIES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`cur-btn${currency === code ? ' is-active' : ''}`}
                    onClick={() => setCurrency(code)}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="pricing-grid">
              {/* Annual */}
              <article className="price-card">
                <div className="price-head">
                  <h3>{t.plans.annual.name}</h3>
                  <p>{t.plans.annual.sub}</p>
                </div>
                <div className="price-val">
                  <strong>{curPricing.annual}</strong>
                  <span className="price-cur">{curSymbol}</span>
                  <small>{t.plans.annual.unit}</small>
                </div>
                <ul className="price-list">
                  {t.plans.annual.items.map((item) => (
                    <li key={item}>
                      <Check size={16} className="price-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="btn btn-outline btn-block"
                  href={buildWhatsAppUrl('annual', lang, currency)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} />
                  <span>{t.plans.annual.cta}</span>
                </a>
              </article>

              {/* Lifetime */}
              <article className="price-card price-card-featured">
                <div className="popular-badge">{t.plans.lifetime.badge}</div>
                <div className="price-head">
                  <h3>{t.plans.lifetime.name}</h3>
                  <p>{t.plans.lifetime.sub}</p>
                </div>
                <div className="price-val">
                  <strong>{curPricing.lifetime}</strong>
                  <span className="price-cur">{curSymbol}</span>
                  <small>{t.plans.lifetime.unit}</small>
                </div>
                <ul className="price-list">
                  {t.plans.lifetime.items.map((item) => (
                    <li key={item}>
                      <Check size={16} className="price-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="btn btn-primary btn-block"
                  href={buildWhatsAppUrl('lifetime', lang, currency)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} />
                  <span>{t.plans.lifetime.cta}</span>
                </a>
              </article>

              {/* Enterprise */}
              <article className="price-card">
                <div className="price-head">
                  <h3>{t.plans.enterprise.name}</h3>
                  <p>{t.plans.enterprise.sub}</p>
                </div>
                <div className="price-val">
                  <strong>{t.plans.enterprise.price}</strong>
                  <small>{t.plans.enterprise.note}</small>
                </div>
                <ul className="price-list">
                  {t.plans.enterprise.items.map((item) => (
                    <li key={item}>
                      <Check size={16} className="price-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="btn btn-outline btn-block"
                  href={buildWhatsAppUrl('enterprise', lang, currency)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} />
                  <span>{t.plans.enterprise.cta}</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section-surface" id="faq">
          <div className="wrap faq-wrap">
            <div className="section-head">
              <span className="section-tag">{t.faqTag}</span>
              <h2>{t.faqTitle}</h2>
            </div>

            <div className="faq-list">
              {t.faqs.map((faq, idx) => (
                <details key={faq.q} open={idx === 0}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section section-cta">
          <div className="wrap cta-box">
            <div>
              <h2>{t.finalTitle}</h2>
              <p>{t.finalLead}</p>
            </div>
            <a
              className="btn btn-white btn-lg"
              href={buildWhatsAppUrl('demo', lang, currency)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              <span>{t.finalBtn}</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <img src="./assets/logo.jpeg" alt="Wasla" width={34} height={34} />
            <div>
              <strong>{t.brandName} — WASLA POS</strong>
              <small>{t.footerTag}</small>
            </div>
          </div>
          <div className="footer-links">
            <a href="#preview">{t.navPreview}</a>
            <a href="#features">{t.navFeatures}</a>
            <a href="#pricing">{t.navPricing}</a>
            <a href={buildWhatsAppUrl('demo', lang, currency)} target="_blank" rel="noopener noreferrer">
              {t.footerWa}
            </a>
          </div>
          <div className="footer-copy">{t.footerCopy}</div>
        </div>
      </footer>
    </>
  );
}
export default App;
