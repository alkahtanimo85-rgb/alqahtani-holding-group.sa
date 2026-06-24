import { createFileRoute } from '@tanstack/react-router'
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react'
import type { ComponentType, FormEvent } from 'react'
import { useEffect, useMemo, useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

type Language = 'ar' | 'en'

const copy = {
  ar: {
    nav: ['الرئيسية', 'من نحن', 'المنتجات', 'اتصل بنا'],
    switchLabel: 'English',
    heroTitle: 'شريك توريد مواد البناء للمشاريع الجادة في الدمام',
    heroText:
      'مجموعة القحطاني القابضة توفر الحديد، الإسمنت، الخرسانة، والبلوك لمواقع المنطقة الشرقية مع متابعة دقيقة للتوريد والتسليم.',
    quote: 'اطلب عرض سعر',
    inventory: 'تجهيز مواد الموقع',
    inventoryText: 'حديد، خرسانة، إسمنت، وبلوك ضمن سلسلة توريد واحدة.',
    delivery: 'تسليم ميداني',
    deliveryText: 'تنسيق شاحنات ورافعات للوصول إلى الموقع في الوقت المحدد.',
    aboutTitle: 'من نحن',
    aboutHeading: 'مجموعة القحطاني القابضة',
    aboutText:
      'من قلب مدينة الدمام، نخدم قطاع البناء في المنطقة الشرقية بمواد معتمدة، توريد منظم، وفريق يعرف متطلبات مواقع المقاولين والمطورين.',
    aboutTextTwo:
      'نعمل مع مشاريع البنية التحتية، المواقع التجارية، والإنشاءات السكنية، ونركز على وضوح العرض وسرعة التجاوب وجودة المواد.',
    productsTitle: 'منتجاتنا',
    featuresTitle: 'لماذا تختارنا',
    contactTitle: 'اتصل بنا',
    contactIntro: 'أرسل تفاصيل الكمية والموقع، وسيتواصل فريق المبيعات معك.',
    name: 'الاسم',
    company: 'اسم الشركة',
    phone: 'رقم الهاتف (واتساب)',
    product: 'المنتج المطلوب',
    message: 'الرسالة',
    submit: 'إرسال الطلب',
    success: 'شكراً! سنتواصل معك قريباً.',
    headquarters: 'المقر الرئيسي',
    location: 'الدمام، المنطقة الشرقية، المملكة العربية السعودية',
    hours: 'ساعات العمل',
    hoursText: 'السبت - الخميس: 7:00 صباحاً - 10:00 مساءً',
    fridayText: 'الجمعة: 4:00 عصراً - 10:00 مساءً',
    footer: 'مجموعة القحطاني القابضة. جميع الحقوق محفوظة.',
  },
  en: {
    nav: ['Home', 'About', 'Products', 'Contact'],
    switchLabel: 'عربي',
    heroTitle: 'Building-material supply for serious projects in Dammam',
    heroText:
      'ALQAHTANI HOLDING GROUP supplies steel, cement, concrete, and blocks across the Eastern Province with disciplined coordination from quote to delivery.',
    quote: 'Request a Quote',
    inventory: 'Site-ready supply',
    inventoryText: 'Steel, concrete, cement, and blocks organized through one supply channel.',
    delivery: 'Field delivery',
    deliveryText: 'Truck and crane coordination to keep materials arriving on schedule.',
    aboutTitle: 'About Us',
    aboutHeading: 'ALQAHTANI HOLDING GROUP',
    aboutText:
      'Based in Dammam, we serve the Eastern Province construction sector with certified materials, organized sourcing, and a team that understands contractor and developer site requirements.',
    aboutTextTwo:
      'We support infrastructure work, commercial sites, and residential construction with clear quoting, responsive service, and reliable material quality.',
    productsTitle: 'Our Products',
    featuresTitle: 'Why Choose Us',
    contactTitle: 'Contact Us',
    contactIntro: 'Send the quantity and site details, and the sales team will respond.',
    name: 'Name',
    company: 'Company Name',
    phone: 'Phone Number (WhatsApp)',
    product: 'Product Needed',
    message: 'Message',
    submit: 'Send Request',
    success: 'Thank you! We will contact you soon.',
    headquarters: 'Headquarters',
    location: 'Dammam, Eastern Province, Saudi Arabia',
    hours: 'Working Hours',
    hoursText: 'Sat - Thu: 7:00 AM - 10:00 PM',
    fridayText: 'Fri: 4:00 PM - 10:00 PM',
    footer: 'ALQAHTANI HOLDING GROUP. All rights reserved.',
  },
}

const navTargets = ['home', 'about', 'products', 'contact']

const products = [
  {
    image: 'https://images.unsplash.com/photo-1535068484622-21068365a6a1?w=900&auto=format&fit=crop',
    ar: {
      name: 'حديد التسليح',
      specs: ['درجة 60 / درجة 420', 'أقطار: 8mm - 32mm', 'مطابق لمتطلبات SASO'],
    },
    en: {
      name: 'Steel Rebar',
      specs: ['Grade 60 / Grade 420', 'Diameters: 8mm - 32mm', 'SASO-compliant supply'],
    },
  },
  {
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&auto=format&fit=crop',
    ar: {
      name: 'الإسمنت والخرسانة',
      specs: ['إسمنت بورتلاندي', 'خرسانة جاهزة', 'توريد للكميات الكبيرة'],
    },
    en: {
      name: 'Cement & Concrete',
      specs: ['Portland cement', 'Ready-mix concrete', 'Bulk supply coordination'],
    },
  },
  {
    image: 'https://images.unsplash.com/photo-1590073242678-ea28a176b3d7?w=900&auto=format&fit=crop',
    ar: {
      name: 'الطوب والبلوك',
      specs: ['بلوك خرساني', 'طوب أحمر', 'مقاسات متعددة للمواقع'],
    },
    en: {
      name: 'Bricks & Blocks',
      specs: ['Concrete blocks', 'Red bricks', 'Multiple site-ready sizes'],
    },
  },
]

const features = [
  { icon: PackageCheck, ar: ['مخزون متاح', 'مواد أساسية جاهزة للتوريد'], en: ['Available inventory', 'Core materials ready for supply'] },
  { icon: Truck, ar: ['توصيل سريع', 'تغطية الدمام والمنطقة الشرقية'], en: ['Fast delivery', 'Coverage across Dammam and the Eastern Province'] },
  { icon: ShieldCheck, ar: ['جودة معتمدة', 'مواد مطابقة للمواصفات'], en: ['Certified quality', 'Materials aligned with required standards'] },
]

function HomePage() {
  const [language, setLanguage] = useState<Language>('ar')
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const t = copy[language]
  const isArabic = language === 'ar'
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const saved = window.localStorage.getItem('site-language')
    if (saved === 'ar' || saved === 'en') {
      setLanguage(saved)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
    window.localStorage.setItem('site-language', language)
  }, [isArabic, language])

  const nav = useMemo(
    () => t.nav.map((label, index) => ({ label, href: `#${navTargets[index]}` })),
    [t.nav],
  )

  function toggleLanguage() {
    setLanguage((current) => (current === 'ar' ? 'en' : 'ar'))
    setMenuOpen(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <main className="site-shell">
      <header className="site-nav">
        <a className="brand" href="#home" aria-label="ALQAHTANI HOLDING GROUP">
          <span>ALQAHTANI</span>
          <strong>HOLDING</strong>
        </a>
        <nav className="desktop-links" aria-label="Primary navigation">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="language-button" type="button" onClick={toggleLanguage}>
            {t.switchLabel}
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen ? (
          <div className="mobile-panel">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Dammam / Eastern Province</p>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="hero-actions">
            <a className="primary-action" href="#contact">
              <ClipboardList size={20} />
              {t.quote}
            </a>
            <a className="secondary-action" href="#products">
              <ChevronDown size={20} />
              {t.productsTitle}
            </a>
          </div>
        </div>
        <div className="hero-panel" aria-label="Building materials supply highlights">
          <div>
            <Building2 size={34} />
            <strong>{t.inventory}</strong>
            <span>{t.inventoryText}</span>
          </div>
          <div>
            <Truck size={34} />
            <strong>{t.delivery}</strong>
            <span>{t.deliveryText}</span>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-heading">
          <span>{t.aboutTitle}</span>
          <h2>{t.aboutHeading}</h2>
        </div>
        <div className="about-grid">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1100&auto=format&fit=crop"
            alt={isArabic ? 'موقع إنشاءات ورافعات في مشروع بناء' : 'Construction site with cranes and structural work'}
          />
          <div className="about-copy">
            <p>{t.aboutText}</p>
            <p>{t.aboutTextTwo}</p>
            <div className="metric-row">
              <span>8-32mm</span>
              <span>SASO</span>
              <span>Dammam</span>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading compact">
          <span>{t.productsTitle}</span>
          <h2>{isArabic ? 'مواد أساسية لكل مرحلة بناء' : 'Core materials for every build phase'}</h2>
        </div>
        <div className="products-grid">
          {products.map((product) => {
            const content = product[language]
            return (
              <article className="product-card" key={content.name}>
                <img src={product.image} alt={content.name} />
                <div className="product-content">
                  <h3>{content.name}</h3>
                  <ul>
                    {content.specs.map((spec) => (
                      <li key={spec}>
                        <CheckCircle2 size={18} />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contact">{t.quote}</a>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading invert">
          <span>{t.featuresTitle}</span>
          <h2>{isArabic ? 'توريد منظم يقلل تعطّل الموقع' : 'Organized supply that keeps sites moving'}</h2>
        </div>
        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon
            const [title, description] = feature[language]
            return (
              <article className="feature-card" key={title}>
                <Icon size={34} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-heading compact">
          <span>{t.contactTitle}</span>
          <h2>{t.contactIntro}</h2>
        </div>
        <div className="contact-grid">
          <aside className="contact-info">
            <ContactItem icon={MapPin} title={t.headquarters} text={t.location} />
            <ContactItem icon={Phone} title={isArabic ? 'الهاتف / واتساب' : 'Phone / WhatsApp'} text="+966 58 093 8006" />
            <ContactItem icon={Mail} title={isArabic ? 'البريد الإلكتروني' : 'Email'} text="alkahtani.mo85@gmail.com" />
            <ContactItem icon={ClockIcon} title={t.hours} text={`${t.hoursText}\n${t.fridayText}`} />
          </aside>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              {t.name}
              <input type="text" name="name" required />
            </label>
            <label>
              {t.company}
              <input type="text" name="company" />
            </label>
            <label>
              {t.phone}
              <input type="tel" name="phone" required />
            </label>
            <label>
              {t.product}
              <input type="text" name="product" required />
            </label>
            <label>
              {t.message}
              <textarea name="message" rows={4} />
            </label>
            <button type="submit">{t.submit}</button>
            {submitted ? <p className="form-success">{t.success}</p> : null}
          </form>
        </div>
      </section>

      <a className="whatsapp-float" href="https://wa.me/966580938006" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <Phone size={27} />
      </a>

      <footer>
        <p>&copy; {currentYear} {t.footer}</p>
      </footer>
    </main>
  )
}

function ContactItem({
  icon: Icon,
  title,
  text,
}: {
  icon: ComponentType<{ size?: number }>
  title: string
  text: string
}) {
  return (
    <div className="contact-item">
      <Icon size={22} />
      <div>
        <strong>{title}</strong>
        {text.split('\n').map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </div>
  )
}

function ClockIcon({ size = 22 }: { size?: number }) {
  return <span className="clock-icon" style={{ width: size, height: size }} />
}
