import { useState, useEffect, useRef, useCallback } from 'react'
import solvengImg from '@/imports/solveng.png'
import archImg from '@/imports/application_ARCH.jpg'
import burgerImg from '@/imports/application_BURGER.jpg'
import coffeeImg from '@/imports/application_coFFEE.jpg'
import pizzaImg from '@/imports/application_PIZZA.jpg'
import smothImg from '@/imports/application_SMOTH.jpg'
import hospitalImg from '@/imports/HOSPITAL_copy.jpg'

type Lang = 'en' | 'ar'

// ─── translations ─────────────────────────────────────────────────────────────

const CONTENT = {
  en: {
    nav: ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Education', 'Achievements', 'Contact'],
    navIds: ['hero', 'about', 'experience', 'skills', 'projects', 'education', 'achievements', 'contact'],
    heroTitle: 'Mahasen Almawaldi',
    heroRoles: ['UI/UX Designer', 'Software Engineer', 'Data Analyst', 'Front-End Developer'],
    heroBio: 'Recent Software Engineering graduate with a Data Science track — bridging elegant interfaces with data-driven solutions.',
    cta1: 'View My Work',
    cta2: "Download CV",
    aboutTitle: 'About Me',
    aboutText: "I'm a Software Engineering graduate from Syrian Virtual University, specializing in Data Science. I blend technical precision with creative design — crafting intuitive user interfaces, building robust web solutions, and making sense of complex data. My toolkit spans UI/UX design, front-end development, WordPress, Power BI, and Photoshop.",
    stats: [
      { value: '4+', label: 'Years', sub: 'UI/UX & Design Experience' },
      { value: 'ITE', label: 'B.Sc. Degree', sub: 'Software Engineering · Data Science' },
      { value: '7+', label: 'Projects', sub: 'Across Web, Mobile & Data' },
    ],
    skillsTitle: 'Skills & Expertise',
    skills: [
      { title: 'UI/UX Design', icon: '✦', tags: ['Wireframing', 'Prototyping', 'User Research', 'Interaction Design'] },
      { title: 'Front-End Development', icon: '◈', tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'] },
      { title: 'Visual Design', icon: '◆', tags: ['Photoshop', 'Figma', 'Adobe XD', 'Branding'] },
      { title: 'WordPress', icon: '⬡', tags: ['Theme Dev', 'Plugins', 'CMS', 'Full Sites'] },
      { title: 'Data & BI', icon: '◉', tags: ['Power BI', 'Data Analysis', 'Dashboards', 'Visualization'] },
      { title: 'Accessibility & UX', icon: '◌', tags: ['Accessibility', 'Usability', 'A/B Testing', 'Design Systems'] },
    ],
    expTitle: 'Experience',
    experiences: [
      { role: 'Designer & Developer', period: '2023 – 2026', desc: 'Designed and developed modern, responsive web interfaces as part of a remote team, combining UI/UX design with front-end development.' },
      { role: 'UI/UX Designer', period: '2022 – 2024', desc: 'Designed user interfaces and experiences for web and mobile applications as part of a remote team. Developed consistent visual systems and enhanced usability across multiple client projects.' },
      { role: 'Graphic Designer', period: '2019 – 2022', desc: 'Created architectural brochures, presentations, and marketing materials using Photoshop for engineering and real estate projects.' },
    ],
    projectsTitle: 'Featured Projects',
    filterAll: 'All',
    filterWeb: 'Web',
    filterMobile: 'Mobile',
    eduTitle: 'Education',
    edu: { uni: 'Syrian Virtual University', period: '2019 – 2025', degree: "B.Sc. Information Technology Engineering", track: 'Software Engineering — Data Science Track' },
    certsTitle: 'Courses & Certifications',
    certs: ['UI/UX Design', 'Data Analysis using Power BI', 'Introduction to Cybersecurity', 'Data Science Orientation', 'Introduction to IoT', 'Data Management', 'Python Basics — AI Prerequisites (KAUST)'],
    achTitle: 'Key Achievements',
    achievements: [
      { date: 'Aug 2022', title: 'Digital Marketing Hackathon', desc: 'Competed applying data-driven digital marketing strategies.' },
      { date: 'Jan 2023', title: 'LEAP-Alibaba Cloud Hackathon', desc: 'Built ASAS — a WordPress platform for managing school activities.' },
      { date: 'Mar 2023', title: 'Google Developer Tech Meetup 3', desc: 'Designed modern interfaces for a real estate website, winning recognition for UI/UX quality.' },
      { date: 'Jul 2025', title: 'Graduation Project — Solveng', desc: 'Delivered a full-stack engineering company website with an online appointment booking system.' },
      { date: 'Jun 2026', title: 'Hajj Health & Security Hackathon', desc: 'Designed and developed front-end interfaces for a Smart Mask website.' },
    ],
    contactTitle: "Let's build something meaningful together.",
    contactSub: 'Open to collaborations, freelance work, and new opportunities.',
    fName: 'Name', fEmail: 'Email', fMsg: 'Message', fSend: 'Send Message',
    location: 'Jeddah, KSA',
    email: 'mahasenalmawaldi2@gmail.com',
    phone: '0530835652',
    footerRoles: 'UI/UX Designer · Software Engineer · Web Development',
    copy: '© 2025 Mahasen Almawaldi. All rights reserved.',
  },
  ar: {
    nav: ['الرئيسية', 'عني', 'الخبرة', 'المهارات', 'المشاريع', 'التعليم', 'الإنجازات', 'تواصل'],
    navIds: ['hero', 'about', 'experience', 'skills', 'projects', 'education', 'achievements', 'contact'],
    heroTitle: 'محاسن الموالدي',
    heroRoles: ['مصممة UI/UX', 'مهندسة برمجيات', 'محللة بيانات', 'مطورة واجهات أمامية'],
    heroBio: 'خريجة هندسة برمجيات بتخصص علم البيانات — تجمع بين واجهات أنيقة وحلول مدعومة بالبيانات.',
    cta1: 'استعرض أعمالي',
    cta2: 'تحميل سيرتي',
    aboutTitle: 'عني',
    aboutText: 'خريجة هندسة برمجيات من الجامعة الافتراضية السورية بتخصص علم البيانات. أجمع بين الدقة التقنية والإبداع في التصميم — أصنع واجهات مستخدم سهلة الاستخدام وأبني حلول ويب متكاملة وأستخلص المعنى من البيانات المعقدة. تشمل أدواتي تصميم UI/UX وتطوير الواجهات الأمامية وووردبريس وPower BI وفوتوشوب.',
    stats: [
      { value: '+4', label: 'سنة', sub: 'خبرة في UI/UX والتصميم' },
      { value: 'بكالوريوس', label: 'درجة علمية', sub: 'هندسة البرمجيات · علم البيانات' },
      { value: '+٧', label: 'مشروع', sub: 'ويب وموبايل وبيانات' },
    ],
    skillsTitle: 'المهارات والخبرات',
    skills: [
      { title: 'تصميم UI/UX', icon: '✦', tags: ['الرسم التخطيطي', 'النمذجة', 'بحث المستخدم', 'تصميم التفاعل'] },
      { title: 'تطوير الواجهات الأمامية', icon: '◈', tags: ['HTML', 'CSS', 'JavaScript', 'التصميم المتجاوب'] },
      { title: 'التصميم البصري', icon: '◆', tags: ['فوتوشوب', 'Figma', 'Adobe XD', 'العلامات التجارية'] },
      { title: 'ووردبريس', icon: '⬡', tags: ['تطوير القوالب', 'الإضافات', 'CMS', 'مواقع كاملة'] },
      { title: 'البيانات وذكاء الأعمال', icon: '◉', tags: ['Power BI', 'تحليل البيانات', 'لوحات التحكم', 'التصور'] },
      { title: 'إمكانية الوصول', icon: '◌', tags: ['الوصولية', 'سهولة الاستخدام', 'A/B Testing', 'أنظمة التصميم'] },
    ],
    expTitle: 'الخبرة العملية',
    experiences: [
      { role: 'مصمم ومطوّر واجهات', period: '٢٠٢٣ – ٢٠٢٦', desc: 'صمّمت وطوّرت واجهات ويب حديثة ومتجاوبة ضمن فريق عمل عن بُعد، بالجمع بين تصميم UI/UX وتطوير الواجهة الأمامية.' },
      { role: 'مصممة UI/UX', period: '٢٠٢٢ – ٢٠٢٤', desc: 'صممت واجهات وتجارب المستخدم لتطبيقات الويب والجوال ضمن فريق عن بُعد، مع تطوير أنظمة مرئية متسقة وتحسين سهولة الاستخدام عبر مشاريع متعددة.' },
      { role: 'مصممة جرافيك', period: '٢٠١٩ – ٢٠٢٢', desc: 'أنشأت كتيبات معمارية وعروض تقديمية ومواد تسويقية باستخدام فوتوشوب لمشاريع هندسية وعقارية.' },
    ],
    projectsTitle: 'المشاريع المميزة',
    filterAll: 'الكل',
    filterWeb: 'ويب',
    filterMobile: 'موبايل',
    eduTitle: 'التعليم',
    edu: { uni: 'الجامعة الافتراضية السورية', period: '٢٠١٩ – ٢٠٢٥', degree: 'بكالوريوس هندسة تقنية المعلومات', track: 'هندسة البرمجيات — تخصص علم البيانات' },
    certsTitle: 'الدورات والشهادات',
    certs: ['تصميم UI/UX', 'تحليل البيانات باستخدام Power BI', 'مقدمة في الأمن السيبراني', 'توجيه علم البيانات', 'مقدمة في إنترنت الأشياء', 'إدارة البيانات', 'أساسيات بايثون — متطلبات الذكاء الاصطناعي (KAUST)'],
    achTitle: 'الإنجازات الرئيسية',
    achievements: [
      { date: 'أغسطس ٢٠٢٢', title: 'هاكاثون التسويق الرقمي', desc: 'المنافسة بتطبيق استراتيجيات تسويق رقمي مدعومة بالبيانات.' },
      { date: 'يناير ٢٠٢٣', title: 'هاكاثون LEAP-Alibaba Cloud', desc: 'بناء ASAS — منصة ووردبريس لإدارة وتنظيم الأنشطة المدرسية.' },
      { date: 'مارس ٢٠٢٣', title: 'Google Developer Tech Meetup 3', desc: 'تصميم واجهات حديثة لموقع عقارات مع التركيز على جودة UI/UX.' },
      { date: 'يوليو ٢٠٢٥', title: 'مشروع التخرج — Solveng', desc: 'تسليم موقع شركة هندسية متكامل مع نظام حجز مواعيد إلكتروني.' },
      { date: 'يونيو ٢٠٢٦', title: 'هاكاثون الحج للصحة والأمان', desc: 'تصميم وتطوير واجهات أمامية لموقع القناع الذكي.' },
    ],
    contactTitle: 'لنبني شيئاً ذا معنى معاً.',
    contactSub: 'متاحة للتعاون والعمل الحر والفرص الجديدة.',
    fName: 'الاسم', fEmail: 'البريد الإلكتروني', fMsg: 'الرسالة', fSend: 'إرسال الرسالة',
    location: 'جدة، المملكة العربية السعودية',
    email: 'mahasenalmawaldi2@gmail.com',
    phone: '0530835652',
    footerRoles: 'مصممة UI/UX · مهندسة برمجيات · تطوير الويب',
    copy: '© ٢٠٢٥ محاسن الموالدي. جميع الحقوق محفوظة.',
  },
}

// ─── projects data ─────────────────────────────────────────────────────────────

const PROJECTS = [
  { id: 1, img: solvengImg, type: 'web', accent: '#c4a05a',
    en: { title: 'Solveng', tag: 'Graduation Project · Jul 2025', cat: 'Web Development', desc: 'Full-stack engineering company website with multiple service sections and an online appointment booking system connecting clients with engineers.', tools: ['React.js','Laravel', 'UI/UX', 'HTML/CSS', 'JavaScript'] },
    ar: { title: 'سولفنج', tag: 'مشروع التخرج · يوليو ٢٠٢٥', cat: 'تطوير الويب', desc: 'موقع شركة هندسية متكامل مع أقسام خدمات متعددة ونظام حجز مواعيد إلكتروني يربط العملاء بالمهندسين.', tools: ['React.js','Laravel', 'UI/UX', 'HTML/CSS', 'JavaScript'] },
  },
  { id: 2, img: hospitalImg, type: 'web', accent: '#5ba8c4',
    en: { title: 'Hayat Hospital', tag: 'UI/UX Project · 2023', cat: 'Web Design', desc: 'Comprehensive hospital website featuring department listings, doctor profiles, and a patient-focused appointment booking experience.', tools: ['Figma', 'UI/UX', 'Web Design'] },
    ar: { title: 'مستشفى حياة', tag: 'مشروع UI/UX · ٢٠٢٣', cat: 'تصميم ويب', desc: 'موقع مستشفى شامل يتضمن قوائم الأقسام وملفات الأطباء وتجربة حجز مواعيد تتمحور حول المريض.', tools: ['Figma', 'UI/UX', 'تصميم ويب'] },
  },
  { id: 3, img: archImg, type: 'mobile', accent: '#7a9fc4',
    en: { title: 'Real Estate App', tag: 'Google Dev Hackathon · Mar 2023', cat: 'Mobile UI/UX', desc: 'Intuitive mobile interfaces for a real estate platform focusing on property discovery, immersive visuals, and client-agent messaging.', tools: ['Figma', 'Mobile UI', 'UX Research'] },
    ar: { title: 'تطبيق العقارات', tag: 'هاكاثون Google Dev · مارس ٢٠٢٣', cat: 'واجهات موبايل', desc: 'واجهات موبايل بديهية لمنصة عقارات تركز على اكتشاف العقارات والمرئيات الغامرة والتواصل بين العملاء والوكلاء.', tools: ['Figma', 'واجهات موبايل', 'بحث UX'] },
  },
  { id: 4, img: coffeeImg, type: 'mobile', accent: '#8a6040',
    en: { title: 'Coffee App', tag: 'UI/UX Project · 2023', cat: 'Mobile UI/UX', desc: 'Dark, luxurious coffee shop app with menu browsing, order customization, cart management, and a seamless checkout flow.', tools: ['Figma', 'Mobile UI', 'Dark Theme'] },
    ar: { title: 'تطبيق القهوة', tag: 'مشروع UI/UX · ٢٠٢٣', cat: 'واجهات موبايل', desc: 'تطبيق مقهى فاخر بثيم داكن مع تصفح القائمة وتخصيص الطلبات وإدارة سلة التسوق وتدفق دفع سلس.', tools: ['Figma', 'واجهات موبايل', 'ثيم داكن'] },
  },
  { id: 5, img: burgerImg, type: 'mobile', accent: '#6a5040',
    en: { title: 'Burger App', tag: 'UI/UX Project · 2023', cat: 'Mobile UI/UX', desc: 'Bold dark-themed food app for a burger restaurant with ingredient customization, menu cards, and expressive visual hierarchy.', tools: ['Figma', 'Mobile UI', 'Food & Beverage'] },
    ar: { title: 'تطبيق البرغر', tag: 'مشروع UI/UX · ٢٠٢٣', cat: 'واجهات موبايل', desc: 'تطبيق طعام جريء بثيم داكن لمطعم برغر مع تخصيص المكونات وبطاقات القائمة وتسلسل هرمي مرئي معبّر.', tools: ['Figma', 'واجهات موبايل', 'طعام ومشروبات'] },
  },
  { id: 6, img: pizzaImg, type: 'mobile', accent: '#3a5c2a',
    en: { title: 'Pizza Delivery App', tag: 'UI/UX Project · 2023', cat: 'Mobile UI/UX', desc: 'Fresh, light-toned pizza ordering app with ingredient selection, order summary, coupon support, and an illustrated delivery confirmation.', tools: ['Figma', 'Mobile UI', 'Food Delivery'] },
    ar: { title: 'تطبيق توصيل البيتزا', tag: 'مشروع UI/UX · ٢٠٢٣', cat: 'واجهات موبايل', desc: 'تطبيق طلب بيتزا بألوان طازجة وفاتحة مع اختيار المكونات وملخص الطلب ودعم الكوبونات وتأكيد توصيل مصور.', tools: ['Figma', 'واجهات موبايل', 'توصيل طعام'] },
  },
  { id: 7, img: smothImg, type: 'mobile', accent: '#4a6030',
    en: { title: 'CupFull Smoothie', tag: 'UI/UX Project · 2023', cat: 'Mobile UI/UX', desc: 'Refreshing beverage ordering app with an earthy olive-green palette, category filtering, product cards, and a streamlined cart flow.', tools: ['Figma', 'Mobile UI', 'Beverage'] },
    ar: { title: 'CupFull للمشروبات', tag: 'مشروع UI/UX · ٢٠٢٣', cat: 'واجهات موبايل', desc: 'تطبيق طلب مشروبات منعش بلوحة ألوان زيتونية ترابية وتصفية حسب الفئة وبطاقات منتجات وتدفق سلة مبسّط.', tools: ['Figma', 'واجهات موبايل', 'مشروبات'] },
  },
]

// ─── helpers ──────────────────────────────────────────────────────────────────

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ─── main component ────────────────────────────────────────────────────────────

export default function App() {
  const [dark, setDark] = useState(false)
  const [lang, setLang] = useState<Lang>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [roleIdx, setRoleIdx] = useState(0)
  const [filter, setFilter] = useState<'all' | 'web' | 'mobile'>('all')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLDivElement>(null)
  const c = CONTENT[lang]

  // Theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Lang / dir
  useEffect(() => {
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  // Scroll
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Role cycle
  useEffect(() => {
    const timer = setInterval(() => setRoleIdx(i => (i + 1) % c.heroRoles.length), 2800)
    return () => clearInterval(timer)
  }, [c.heroRoles.length])

  // Reveal on scroll
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [lang])

  // Hero mouse parallax
  const handleHeroMouse = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    setMousePos({ x: (e.clientX - rect.left) / rect.width - 0.5, y: (e.clientY - rect.top) / rect.height - 0.5 })
  }, [])

  const isRtl = lang === 'ar'
  const filteredProjects = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.type === filter)
  const p = (project: typeof PROJECTS[0]) => project[lang]

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh' }}>

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled' : ''}`}
        style={{
          padding: scrolled ? '0.5rem 0' : '1.25rem 0',
          background: scrolled ? (dark ? 'rgba(12,20,36,0.9)' : 'rgba(237,242,251,0.9)') : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="font-bold text-lg tracking-tight"
            style={{ color: 'var(--primary)' }}
          >
            M<span style={{ color: 'var(--lavender)' }}>.</span>
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {c.nav.map((label, i) => (
              <button
                key={label}
                onClick={() => scrollTo(c.navIds[i])}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
                style={{ color: 'var(--text2)' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = 'var(--primary)'; (e.target as HTMLElement).style.background = 'var(--glow)' }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = 'var(--text2)'; (e.target as HTMLElement).style.background = 'transparent' }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
            {/* Language */}
            <button
              onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{ background: 'var(--card2)', color: 'var(--primary)', border: '1px solid var(--border)' }}
            >
              {lang === 'en' ? 'ع' : 'EN'}
            </button>
            {/* Dark mode */}
            <button
              onClick={() => setDark(d => !d)}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{ background: 'var(--card2)', border: '1px solid var(--border)', color: 'var(--text2)' }}
            >
              {dark ? '☀' : '☽'}
            </button>
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(m => !m)}
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--card2)', border: '1px solid var(--border)', color: 'var(--text2)' }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden mt-2 mx-6 rounded-2xl p-4 flex flex-col gap-1" style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: '0 8px 32px var(--glow)' }}>
            {c.nav.map((label, i) => (
              <button
                key={label}
                onClick={() => { scrollTo(c.navIds[i]); setMenuOpen(false) }}
                className="text-left py-2.5 px-3 rounded-xl text-sm font-medium transition-colors duration-150"
                style={{ color: 'var(--text2)', textAlign: isRtl ? 'right' : 'left' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = 'var(--primary)'; (e.target as HTMLElement).style.background = 'var(--bg2)' }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = 'var(--text2)'; (e.target as HTMLElement).style.background = 'transparent' }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        ref={heroRef}
        onMouseMove={handleHeroMouse}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ paddingTop: '80px' }}
      >
        {/* Animated blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute w-[600px] h-[600px] rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)',
              top: '-10%', left: '-5%',
              animation: 'blob1 18s ease-in-out infinite',
              transform: `translate(${mousePos.x * -25}px, ${mousePos.y * -25}px)`,
              filter: 'blur(80px)',
            }}
          />
          <div
            className="absolute w-[500px] h-[500px] rounded-full opacity-15"
            style={{
              background: 'radial-gradient(circle, var(--lavender) 0%, transparent 70%)',
              top: '20%', right: '-8%',
              animation: 'blob2 22s ease-in-out infinite',
              transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
              filter: 'blur(70px)',
            }}
          />
          <div
            className="absolute w-[400px] h-[400px] rounded-full opacity-12"
            style={{
              background: 'radial-gradient(circle, var(--pink) 0%, transparent 70%)',
              bottom: '5%', left: '30%',
              animation: 'blob3 25s ease-in-out infinite',
              transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`,
              filter: 'blur(60px)',
            }}
          />
          {/* Subtle dot grid */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(circle, var(--muted) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          {/* Floating geometric accents */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                width: `${6 + i * 4}px`, height: `${6 + i * 4}px`,
                background: i % 3 === 0 ? 'var(--primary)' : i % 3 === 1 ? 'var(--lavender)' : 'var(--pink)',
                top: `${15 + i * 13}%`,
                left: i % 2 === 0 ? `${8 + i * 8}%` : undefined,
                right: i % 2 === 1 ? `${10 + i * 7}%` : undefined,
                animation: `blob${(i % 3) + 1} ${16 + i * 2}s ease-in-out infinite`,
                animationDelay: `${i * 1.2}s`,
              }}
            />
          ))}
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Social icons */}
          <div className={`flex items-center justify-center gap-4 mb-8`} style={{ flexDirection: isRtl ? 'row-reverse' : 'row' }}>
            {[
              { icon: 'in', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mahasen-almawaldi/' },
              { icon: '⬡', label: 'Behance', href: 'https://www.behance.net/mahasen99' },
              { icon: '✉', label: 'Email', href: 'mailto:mahasenalmawaldi2@gmail.com' },
              { icon: '☎', label: 'Phone', href: 'tel:0530835652' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-200 card-hover"
                style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--primary)' }}
              >
                {s.icon}
              </a>
            ))}
          </div>

          {/* Name */}
          <h1
            className="font-extrabold tracking-tight mb-4 reveal"
            style={{
              fontSize: 'clamp(2.4rem, 7vw, 5.5rem)',
              lineHeight: 1.08,
              letterSpacing: lang === 'ar' ? '0' : '-0.02em',
            }}
          >
            <span className="gradient-text">{c.heroTitle}</span>
          </h1>

          {/* Animated roles */}
          <div className="h-10 mb-6 overflow-hidden flex items-center justify-center">
            <p
              key={`${roleIdx}-${lang}`}
              className="text-lg md:text-xl font-semibold tracking-widest uppercase"
              style={{
                color: 'var(--primary)',
                animation: 'fadeUp 0.5s ease forwards',
                letterSpacing: lang === 'ar' ? '0.05em' : '0.18em',
              }}
            >
              {c.heroRoles[roleIdx]}
            </p>
          </div>

          {/* Role strip */}
          <div className={`flex flex-wrap items-center justify-center gap-2 mb-8`}>
            {c.heroRoles.map((role, i) => (
              <span
                key={role}
                className={`text-xs px-3 py-1 rounded-full font-medium transition-all duration-300 ${i === roleIdx ? 'opacity-100' : 'opacity-40'}`}
                style={{
                  background: i === roleIdx ? 'var(--glow)' : 'transparent',
                  color: i === roleIdx ? 'var(--primary)' : 'var(--muted)',
                  border: '1px solid',
                  borderColor: i === roleIdx ? 'var(--primary)' : 'transparent',
                }}
              >
                {role}
              </span>
            ))}
          </div>

          {/* Bio */}
          <p
            className="max-w-xl mx-auto text-base md:text-lg leading-relaxed mb-10 reveal reveal-delay-1"
            style={{ color: 'var(--text2)' }}
          >
            {c.heroBio}
          </p>

          {/* CTAs */}
          <div className={`flex flex-wrap items-center justify-center gap-4 reveal reveal-delay-2`}>
            <button
              onClick={() => scrollTo('projects')}
              className="btn-primary px-7 py-3.5 rounded-xl font-semibold text-sm tracking-wide"
              style={{ background: 'var(--primary)', color: '#fff', boxShadow: '0 4px 20px var(--glow)' }}
            >
              {c.cta1} →
            </button>
            <button
                onClick={() =>
                  window.open(
                    'https://drive.google.com/file/d/1TU_1EAKMUJc9mxYrqZV_ZM_r0WidmTPl/view?usp=sharing',
                    '_blank'
                  )
                }
              className="btn-primary px-7 py-3.5 rounded-xl font-semibold text-sm tracking-wide"
              style={{ background: 'var(--card)', color: 'var(--primary)', border: '1px solid var(--border)' }}
            >
              {c.cta2}
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 flex justify-center opacity-50">
            <div className="flex flex-col items-center gap-1 animate-bounce">
              <div className="w-px h-8 rounded" style={{ background: 'linear-gradient(to bottom, var(--primary), transparent)' }} />
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--primary)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionLabel>{c.aboutTitle}</SectionLabel>
          <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <h2 className="text-3xl font-bold mb-6 leading-snug" style={{ color: 'var(--text)' }}>
                {lang === 'en' ? 'Designing with purpose. Building with precision.' : 'التصميم بهدف. البناء بدقة.'}
              </h2>
              <p className="text-base leading-loose" style={{ color: 'var(--text2)' }}>
                {c.aboutText}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 reveal reveal-delay-2">
              {c.stats.map((s, i) => (
                <div
                  key={i}
                  className="card-hover p-6 rounded-2xl"
                  style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    boxShadow: '0 2px 16px var(--glow)',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center font-extrabold text-lg shrink-0"
                      style={{ background: 'var(--bg2)', color: 'var(--primary)' }}
                    >
                      {s.value}
                    </div>
                    <div>
                      <p className="font-bold text-base" style={{ color: 'var(--text)' }}>{s.label}</p>
                      <p className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>{s.sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────────────── */}
      <section id="experience" className="py-24 px-6" style={{ background: 'var(--bg2)' }}>
        <div className="max-w-3xl mx-auto">
          <SectionLabel>{c.expTitle}</SectionLabel>
          <div className="mt-12 relative">
            <div className="absolute top-0 bottom-0 w-px left-5 md:left-1/2 -translate-x-1/2" style={{ background: 'var(--border)' }} />
            {c.experiences.map((exp, i) => (
              <div
                key={i}
                className={`relative flex gap-8 mb-12 reveal reveal-delay-${i + 1}`}
                style={{ flexDirection: isRtl ? 'row-reverse' : 'row' }}
              >
                <div
                  className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center z-10 font-bold text-sm"
                  style={{
                    background: 'var(--primary)',
                    color: '#fff',
                    boxShadow: '0 0 0 4px var(--bg2), 0 0 0 6px var(--primary)',
                    animation: 'pulse-dot 2.5s ease-in-out infinite',
                    animationDelay: `${i * 0.6}s`,
                  }}
                >
                  {i + 1}
                </div>
                <div
                  className="flex-1 p-6 rounded-2xl card-hover"
                  style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
                >
                  <div className={`flex flex-wrap items-start justify-between gap-2 mb-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>{exp.role}</h3>
                    <span className="text-sm px-3 py-1 rounded-full font-medium" style={{ background: 'var(--bg2)', color: 'var(--primary)' }}>{exp.period}</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────────── */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionLabel>{c.skillsTitle}</SectionLabel>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.skills.map((skill, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl reveal reveal-delay-${(i % 3) + 1} group`}
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  cursor: 'default',
                  transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease, border-color 0.3s ease',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(-6px)'
                  el.style.boxShadow = '0 20px 50px var(--glow), 0 8px 20px var(--glow2)'
                  el.style.borderColor = 'var(--primary)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(0)'
                  el.style.boxShadow = 'none'
                  el.style.borderColor = 'var(--border)'
                }}
              >
                <div className={`flex items-center gap-3 mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <span className="text-2xl" style={{ color: 'var(--primary)' }}>{skill.icon}</span>
                  <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>{skill.title}</h3>
                </div>
                <div className={`flex flex-wrap gap-2 ${isRtl ? 'justify-end' : ''}`}>
                  {skill.tags.map(tag => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-lg font-medium" style={{ background: 'var(--bg2)', color: 'var(--text2)' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────────────── */}
      <section id="projects" className="py-24 px-6" style={{ background: 'var(--bg2)' }}>
        <div className="max-w-6xl mx-auto">
          <SectionLabel>{c.projectsTitle}</SectionLabel>

          {/* Filters */}
          <div className={`flex gap-2 mt-8 mb-12 flex-wrap ${isRtl ? 'flex-row-reverse' : ''}`}>
            {[
              { key: 'all', label: c.filterAll },
              { key: 'web', label: c.filterWeb },
              { key: 'mobile', label: c.filterMobile },
            ].map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as typeof filter)}
                className="px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
                style={{
                  background: filter === f.key ? 'var(--primary)' : 'var(--card)',
                  color: filter === f.key ? '#fff' : 'var(--text2)',
                  border: `1px solid ${filter === f.key ? 'var(--primary)' : 'var(--border)'}`,
                  boxShadow: filter === f.key ? '0 4px 16px var(--glow)' : 'none',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Project grid — editorial/staggered */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj, i) => {
              const data = p(proj)
              return (
                <div
                  key={proj.id}
                  className={`project-card rounded-2xl overflow-hidden reveal reveal-delay-${(i % 3) + 1}`}
                  style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    gridRow: i === 0 ? 'span 1' : undefined,
                    transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateY(-8px)'
                    el.style.boxShadow = `0 24px 60px var(--glow), 0 12px 24px rgba(0,0,0,0.08)`
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateY(0)'
                    el.style.boxShadow = 'none'
                  }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ height: i % 3 === 0 ? '220px' : '190px' }}>
                    <img
                      src={proj.img}
                      alt={data.title}
                      className="project-img w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span
                      className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full font-semibold"
                      style={{ background: proj.accent + '33', color: proj.accent, backdropFilter: 'blur(8px)', border: `1px solid ${proj.accent}44` }}
                    >
                      {data.tag}
                    </span>
                    {isRtl && (
                      <span
                        className="absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-semibold"
                        style={{ background: proj.accent + '33', color: proj.accent, backdropFilter: 'blur(8px)', border: `1px solid ${proj.accent}44` }}
                      >
                        {data.tag}
                      </span>
                    )}
                  </div>

                  {/* Card body */}
                  <div className={`p-5 ${isRtl ? 'text-right' : ''}`}>
                    <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--primary)', letterSpacing: lang === 'ar' ? '0.05em' : '0.12em' }}>
                      {data.cat}
                    </p>
                    <h3 className="font-bold text-base mb-2" style={{ color: 'var(--text)' }}>{data.title}</h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text2)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {data.desc}
                    </p>
                    <div className={`flex flex-wrap gap-1.5 mb-4 ${isRtl ? 'justify-end' : ''}`}>
                      {data.tools.map(tool => (
                        <span key={tool} className="text-xs px-2 py-0.5 rounded font-medium" style={{ background: 'var(--bg2)', color: 'var(--muted)' }}>{tool}</span>
                      ))}
                    </div>
                    <button
                      className="text-sm font-semibold flex items-center gap-1.5 transition-all duration-200"
                      style={{ color: 'var(--primary)', flexDirection: isRtl ? 'row-reverse' : 'row' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.gap = '8px' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.gap = '6px' }}
                    >
                      {lang === 'en' ? '' : ''} {isRtl ? '←' : '→'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ────────────────────────────────────────────────────────── */}
      <section id="education" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionLabel>{c.eduTitle}</SectionLabel>
          <div className="mt-12 reveal">
            <div
              className="p-8 rounded-2xl card-hover"
              style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: '0 4px 24px var(--glow)' }}
            >
              <div className={`flex flex-wrap items-start justify-between gap-4 mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className={isRtl ? 'text-right' : ''}>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--primary)', letterSpacing: lang === 'ar' ? '0.05em' : '0.14em' }}>
                    {lang === 'en' ? 'University' : 'الجامعة'}
                  </p>
                  <h3 className="font-bold text-xl mb-1" style={{ color: 'var(--text)' }}>{c.edu.uni}</h3>
                  <p className="font-medium" style={{ color: 'var(--text2)' }}>{c.edu.degree}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="px-4 py-1.5 rounded-full text-sm font-semibold" style={{ background: 'var(--bg2)', color: 'var(--primary)', border: '1px solid var(--border)' }}>
                    {c.edu.period}
                  </span>
                  <span className="px-4 py-1.5 rounded-full text-sm font-semibold" style={{ background: 'var(--glow2)', color: 'var(--lavender)', border: '1px solid var(--glow2)' }}>
                    {c.edu.track}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-16">
            <SectionLabel>{c.certsTitle}</SectionLabel>
            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {c.certs.map((cert, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl flex items-center gap-3 reveal reveal-delay-${(i % 3) + 1} card-hover ${isRtl ? 'flex-row-reverse' : ''}`}
                  style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
                >
                  <div className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-sm" style={{ background: 'var(--glow)', color: 'var(--primary)' }}>
                    ◈
                  </div>
                  <p className="text-sm font-medium" style={{ color: 'var(--text2)' }}>{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ─────────────────────────────────────────────────────── */}
      <section id="achievements" className="py-24 px-6" style={{ background: 'var(--bg2)' }}>
        <div className="max-w-4xl mx-auto">
          <SectionLabel>{c.achTitle}</SectionLabel>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.achievements.map((ach, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl reveal reveal-delay-${(i % 3) + 1} card-hover ${isRtl ? 'text-right' : ''}`}
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-lg font-bold" style={{ background: 'var(--glow)', color: 'var(--primary)' }}>
                  ✦
                </div>
                <p className="text-xs font-semibold mb-2 uppercase tracking-widest" style={{ color: 'var(--lavender)', letterSpacing: lang === 'ar' ? '0.05em' : '0.12em' }}>
                  {ach.date}
                </p>
                <h3 className="font-bold text-sm mb-2 leading-snug" style={{ color: 'var(--text)' }}>{ach.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text2)' }}>{ach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Info */}
            <div className={`reveal ${isRtl ? 'text-right' : ''}`}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--primary)', letterSpacing: lang === 'ar' ? '0.05em' : '0.16em' }}>
                {lang === 'en' ? 'Contact' : 'تواصل'}
              </p>
              <h2 className="text-3xl font-bold mb-4 leading-snug" style={{ color: 'var(--text)' }}>
                {c.contactTitle}
              </h2>
              <p className="text-base mb-8" style={{ color: 'var(--text2)' }}>{c.contactSub}</p>
              <div className="space-y-4">
                {[
                  { icon: '📍', label: c.location },
                  { icon: '✉', label: c.email, href: `mailto:${c.email}` },
                  { icon: '☎', label: c.phone, href: `tel:${c.phone}` },
                ].map(item => (
                  <div key={item.label} className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="text-lg">{item.icon}</span>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-medium hover:opacity-80 transition-opacity" style={{ color: 'var(--primary)' }}>{item.label}</a>
                    ) : (
                      <span className="text-sm font-medium" style={{ color: 'var(--text2)' }}>{item.label}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className={`flex items-center gap-3 mt-8 ${isRtl ? 'flex-row-reverse' : ''}`}>
                {[
                  { icon: 'in', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mahasen-almawaldi/' },
                  { icon: '⬡', label: 'Behance', href: 'https://www.behance.net/mahasen99' },
                  { icon: '✉', label: 'Email', href: `mailto:${c.email}` },
                ].map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm card-hover"
                    style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--primary)' }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer className="py-12 px-6" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-5xl mx-auto">
          <div className={`flex flex-col md:flex-row items-center justify-between gap-6 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
            <div className={`text-center ${isRtl ? 'md:text-right' : 'md:text-left'}`}>
              <p className="font-bold text-lg" style={{ color: 'var(--text)' }}>
                Mahasen Almawaldi<span style={{ color: 'var(--primary)' }}>.</span>
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>{c.footerRoles}</p>
            </div>

            <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
              {[
                { icon: 'in', label: 'LinkedIn', href: '#' },
                { icon: '⬡', label: 'Behance', href: '#' },
                { icon: '✉', label: 'Email', href: `mailto:${c.email}` },
              ].map(s => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-200 card-hover"
                  style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--primary)' }}
                >
                  {s.icon}
                </a>
              ))}
            </div>

            <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}
                className="px-3 py-1.5 rounded-lg text-sm font-semibold"
                style={{ background: 'var(--card)', color: 'var(--primary)', border: '1px solid var(--border)' }}
              >
                {lang === 'en' ? 'ع' : 'EN'}
              </button>
              <button
                onClick={() => setDark(d => !d)}
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text2)' }}
              >
                {dark ? '☀' : '☽'}
              </button>
            </div>
          </div>

          <div className="mt-8 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
            <p className="text-xs text-center" style={{ color: 'var(--muted)' }}>{c.copy}</p>
          </div>
        </div>
      </footer>

    </div>
  )
}

// ─── SectionLabel ─────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="reveal">
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-3"
        style={{ color: 'var(--primary)', letterSpacing: '0.14em' }}>
        <span className="w-5 h-px" style={{ background: 'var(--primary)', display: 'inline-block' }} />
        {children}
      </p>
    </div>
  )
}
