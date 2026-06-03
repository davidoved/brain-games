import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainNeuroscienceTimeline from '../components/BrainNeuroscienceTimeline'
import BrainSurprisingFacts from '../components/BrainSurprisingFacts'
import BrainFamousNeuroscientists from '../components/BrainFamousNeuroscientists'
import { brainRegions, neurotransmitters, brainWaves, studies, experts, glossaryTerms, faqItems, recentDiscoveries } from '../data/scienceData'

function SciencePage() {
  return (
    <div>
      <section className="hero" style={{ minHeight: '50vh', padding: '160px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>בסיס מדעי</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>המדע מאחורי<br/><strong className="shimmer-text neon-glow">דע</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          140+ משחקים מבוססי מחקר מדעי עמוק. כל משחק נבנה על תיאוריות קוגניטיביות מוכחות, מבחנים נוירופסיכולוגיים קליניים, ומחקרים peer-reviewed.
        </p>
      </section>

      <section style={{ padding: '80px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24, marginBottom: 100 }}>
          {[
            { num: '140+', label: 'משחקים מדעיים', grad: 'linear-gradient(135deg, #2ec4b6, #a855f7)' },
            { num: '12', label: 'מחקרים מובילים 2024-2026', grad: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
            { num: 'WHO', label: 'המלצה רשמית', grad: 'linear-gradient(135deg, #10b981, #06b6d4)' },
            { num: '100%', label: 'מבוסס מחקר peer-reviewed', grad: 'linear-gradient(135deg, #f59e0b, #ec4899)' },
          ].map((s) => (
            <div key={s.label} className="glass-premium hover-lift" style={{ textAlign: 'center', padding: '28px 16px', borderRadius: 20 }}>
              <div className="shimmer-text" style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-1px', marginBottom: 8, background: s.grad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.num}</div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>מה זה אימון קוגניטיבי?</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>הפיזיולוגיה של התרגול המוחי</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
            אימון קוגניטיבי הוא תרגול מכוון של יכולות מנטליות באמצעות משימות מובנות. מחקרים רבים מראים שאימון קבוע יכול לשפר תשומת לב, זיכרון, מהירות תגובה ויכולת חישובית — בכל גיל.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
            <div className="glass-premium hover-lift" style={{ padding: 32, borderRadius: 20 }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>🧬</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>פלסטיות סינפטית</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 15 }}>
                המוח מסוגל לשנות את מבנה הקשרים בין נוירונים לאורך כל החיים. כשאתה מתאמן, חלקי המוח המעורבים במשימה גדלים פיזית — יותר ענפים דנדריטיים, יותר חיבורים סינפטיים. זה נקרא <strong>neuroplasticity</strong>.
              </p>
            </div>
            <div className="glass-premium hover-lift" style={{ padding: 32, borderRadius: 20 }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>⚡</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>מסלולים מהירים</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 15 }}>
                בכל פעם שאתה מצליח במשימה, המוח מפריש דופמין — הנוירוטרנסמיטר של ההנאה והלמידה. דופמין מחזק את הקשרים הסינפטיים, ויוצר "מסלולים מהירים" לפעם הבאה.
              </p>
            </div>
            <div className="glass-premium hover-lift" style={{ padding: 32, borderRadius: 20 }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>🩸</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>זרימת דם מוגברת</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 15 }}>
                אימון מגביר את זרימת הדם לאזורים המעורבים. יותר דם = יותר חמצן וגלוקוז = יותר אנרגיה לתאי העצב. ככל שאתה משחק במגוון משחקים, יותר אזורים במוח מקבלים אימון.
              </p>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>אזורי המוח</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>איפה הכל קורה?</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
            כל משחק מאתגר אזורים שונים במוח. הנה המפה המדעית של הקוגניציה.
          </p>

          {brainRegions.map((region) => (
            <div key={region.name} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 40, padding: '32px 0', borderBottom: '1px solid var(--border)', alignItems: 'start' }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'var(--primary-light)' }}>{region.name}</h3>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{region.role}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>משחקים: {region.games}</div>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 15 }}>{region.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>כימיה מוחית</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>המוליכים העצביים שמניעים את הקוגניציה</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
            כל מחשבה, רגש ופעולה מתאפשרים בזכות כימיקלים מוחיים. האימון הקוגניטיבי משפיע ישירות על המוליכים המרכזיים.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 40 }}>
            {neurotransmitters.map((nt) => (
              <div key={nt.name} className="glass-premium hover-lift" style={{ padding: 28, borderRadius: 20, borderRight: `4px solid ${nt.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: nt.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{nt.icon}</div>
                  <div>
                    <h4 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{nt.name}</h4>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{nt.role}</span>
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14 }}>{nt.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>גלים מוחיים</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>חמשת קצבי ה-EEG ומצבי הקוגניציה</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
            המוח פועל בקצבים חשמליים שונים. כל קצב משפיע על מצב הקוגניציה — ריכוז, יצירתיות, למידה, ושינה.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {brainWaves.map((w) => (
              <div key={w.wave} className="glass-premium hover-lift" style={{ padding: 24, borderRadius: 16, borderTop: `3px solid ${w.color}`, textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: w.color, marginBottom: 4 }}>{w.wave}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, fontFamily: 'monospace' }}>{w.hz}</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{w.state}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>מחקרים מובילים</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>מה המדע אומר?</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
            מחקרים עמוקים ממוסדות מובילות בעולם מוכיחים את ההשפעה של אימון קוגניטיבי.
          </p>

          {studies.map((study) => (
            <div key={study.title} style={{ padding: '28px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>{study.title}</h3>
                <span style={{ fontSize: 13, color: 'var(--text-muted)', fontStyle: 'italic' }}>{study.author}</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--primary-light)', marginBottom: 10 }}>{study.finding}</div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14 }}>{study.detail}</p>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>דעות מומחים</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>מה מומחי המוח אומרים?</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
            מדענים מובילים מהמוסדות הטובים בעולם מאשרים — אימון קוגניטיבי עובד.
          </p>

          {experts.map((expert) => (
            <div key={expert.name} className="glass-premium hover-lift" style={{ marginBottom: 32, padding: '28px 32px', borderRadius: 20 }}>
              <div style={{ fontSize: 28, color: 'var(--primary-light)', marginBottom: 16, lineHeight: 1.5 }}>{expert.quote}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 16, fontWeight: 700, flexShrink: 0 }}>{expert.name.charAt(0)}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{expert.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{expert.title}</div>
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14, paddingRight: 58 }}>{expert.context}</p>
            </div>
          ))}
        </div>

        <div className="cta-banner" style={{ marginBottom: 100 }}>
          <h2>התחל את האימון המדעי שלך</h2>
          <p>140+ משחקים מבוססי מחקר מחכים לך. כל משחק נבנה על בסיס מבחן נוירופסיכולוגי מוכר.</p>
          <Link to="/games" className="hero-cta">חקור את המשחקים</Link>
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>מילון מונחים</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>כל המילים המקצועיות — פשוטות</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 40px' }}>
            ראשי תיבות ומונחים מדעיים שהופיעו בדף הזה — מוסברים בשפה פשוטה.
          </p>
          <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {glossaryTerms.map((item) => (
              <div key={item.term} className="glass-premium hover-lift" style={{ padding: '16px 20px', borderRadius: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: 'var(--primary-light)' }}>{item.term}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{item.expl}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>שאלות נפוצות</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>מה תרצה לדעת על המוח?</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
            200+ שאלות ותשובות על מדע המוח, קוגניציה, בריאות נפשית, ואימון מוחי — מהמומחים שלנו.
          </p>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            {faqItems.map((faq) => (
              <div key={faq.q} className="glass-premium hover-lift" style={{ marginBottom: 24, padding: '20px 24px', borderRadius: 16 }}>
                <h4 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, color: 'var(--text)' }}>{faq.q}</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 100 }}>
          <div className="section-label" style={{ textAlign: 'center' }}>תגליות אחרונות</div>
          <h2 className="section-headline" style={{ textAlign: 'center', margin: '0 auto 28px' }}>הדור הבא של מדע המוח</h2>
          <p className="section-lead" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
            6 תגליות מרחיקות לכת מ-2024-2026 שישנו את האופן שבו אנחנו מבינים את המוח.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {recentDiscoveries.map((item) => (
              <div key={item.discovery} className="glass-premium hover-lift" style={{ padding: 28, borderRadius: 20 }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{item.discovery}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14, marginBottom: 12 }}>{item.desc}</p>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', fontStyle: 'italic', borderTop: '1px solid var(--border)', paddingTop: 12 }}>{item.brain}</div>
              </div>
            ))}
          </div>
        </div>

        <BrainNeuroscienceTimeline />
        <BrainSurprisingFacts />
        <BrainFamousNeuroscientists />

        <footer className="footer" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>דע — אקדמיית אימון קוגניטיבי. המידע מבוסס על מחקרים peer-reviewed.</p>
        </footer>
      </section>
    </div>
  )
}

export default SciencePage
