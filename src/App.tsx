import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  Gauge,
  Car,
  Shield,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  Menu,
  X,
  Flame,
  Cog,
  Disc,
  Wind,
  Battery,
  Settings,
  Zap,
  Thermometer,
  Star,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

// Service categories
const serviceCategories = [
  {
    id: 'chip',
    title: 'Чип-тюнинг',
    icon: <Gauge className="w-6 h-6" />,
    services: [
      'Чип-тюнинг двигателя и коробки (ST1, ST2, Stock, Decat)',
      'Удаление катализаторов и сажевых фильтров + чип',
      'Удаление через изготовление downpipe (не вытряхиваем!)',
      'Удаление EGR, вихревых заслонок + прошивка'
    ]
  },
  {
    id: 'welding',
    title: 'Сварочные работы',
    icon: <Flame className="w-6 h-6" />,
    services: [
      'Сварочные работы любой сложности',
      'Изготовление выхлопных систем любой сложности',
      'Ремонт глушителей (замена гофры, банки, резонатора)'
    ]
  },
  {
    id: 'turbine',
    title: 'Ремонт турбин',
    icon: <Wind className="w-6 h-6" />,
    services: [
      'Ремонт турбин (дизель/бензин)',
      'Снятие и установка турбин',
      'Диагностика турбосистемы'
    ]
  },
  {
    id: 'electric',
    title: 'Электрика и агрегаты',
    icon: <Battery className="w-6 h-6" />,
    services: [
      'Ремонт стартеров и генераторов',
      'Ремонт рулевых реек',
      'Замена агрегатов: мотор, коробка, бензобаки и др.'
    ]
  },
  {
    id: 'suspension',
    title: 'Подвеска и тормоза',
    icon: <Disc className="w-6 h-6" />,
    services: [
      'Диагностика и ремонт подвески любой сложности',
      'Замена тормозной системы (диски, колодки, ГТЦ, трубки)',
      'Тюнинг подвески',
      'Тюнинг тормозов'
    ]
  },
  {
    id: 'maintenance',
    title: 'Техобслуживание',
    icon: <Cog className="w-6 h-6" />,
    services: [
      'Т/О (плановое обслуживание)',
      'Замена масла АКПП',
      'Замена масла в редукторах (Haldex с мойкой сеточки и заменой фильтра)',
      'Замена ГРМ (по согласованию, в основном VAG)',
      'Замена ремня ГРМ (по согласованию)'
    ]
  },
  {
    id: 'cooling',
    title: 'Система охлаждения',
    icon: <Thermometer className="w-6 h-6" />,
    services: [
      'Мойка радиаторов с разбором',
      'Поиск и устранение любых течей (масло, антифриз)',
      'Ремонт системы охлаждения'
    ]
  },
  {
    id: 'body',
    title: 'Кузов и салон',
    icon: <Car className="w-6 h-6" />,
    services: [
      'Замена лобовых стёкол',
      'Арматурные работы (стеклоподъёмники, элементы салона)',
      'Шумоизоляция (по согласованию)',
      'Детейлинг (по согласованию)'
    ]
  },
  {
    id: 'engine',
    title: 'Ремонт ДВС',
    icon: <Settings className="w-6 h-6" />,
    services: [
      'Ремонт ДВС (переборка) — VAG',
      'Капитальный ремонт двигателей',
      'Диагностика двигателя'
    ]
  },
  {
    id: 'tuning',
    title: 'Тюнинг и проекты',
    icon: <Zap className="w-6 h-6" />,
    services: [
      'Установка интеркулеров',
      'Установка впуска',
      'Турбины-гибрид',
      'Моторы на ковке',
      'Проекты по увеличению мощности (по согласованию)'
    ]
  }
];

const carBrands = [
  { name: 'VAG', description: 'Volkswagen, Audi, Skoda, Seat — основная специализация', primary: true },
  { name: 'BMW', description: 'Полный спектр работ по BMW', primary: true },
  { name: 'Mercedes-Benz', description: 'Обслуживание и ремонт Mercedes-Benz', primary: true },
  { name: 'Toyota', description: 'По согласованию', primary: false },
];

const advantages = [
  { icon: <Shield className="w-8 h-8" />, title: 'Гарантия качества', description: 'Даём гарантию на все виды работ' },
  { icon: <Clock className="w-8 h-8" />, title: 'Оперативность', description: 'Соблюдаем сроки, ценим ваше время' },
  { icon: <Star className="w-8 h-8" />, title: 'Опыт', description: 'Специализация на премиальных марках' },
  { icon: <Wrench className="w-8 h-8" />, title: 'Профессионализм', description: 'Сложные работы — наша специализация' },
];
function Logo({ idPrefix, className = "w-10 h-10" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${idPrefix}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8e4e0"/>
          <stop offset="30%" stopColor="#a8a4a0"/>
          <stop offset="55%" stopColor="#585450"/>
          <stop offset="80%" stopColor="#888480"/>
          <stop offset="100%" stopColor="#383430"/>
        </linearGradient>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fbbf24"/>
          <stop offset="100%" stopColor="#f59e0b"/>
        </linearGradient>
        <filter id={`${idPrefix}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* верхняя пластина с чашей */}
      <path d="M10 16 L60 16 Q84 16 84 40 Q84 56 64 56 L44 56 L44 44 L62 44 Q70 44 70 38 Q70 32 62 32 L10 32 Z"
            fill={`url(#${idPrefix}-metal)`} stroke="#000" strokeOpacity="0.3"/>
      {/* нижняя диагональная ножка */}
      <path d="M44 50 L62 50 L86 92 L66 92 Z"
            fill={`url(#${idPrefix}-metal)`} stroke="#000" strokeOpacity="0.3"/>
      {/* левая диагональная полоса */}
      <path d="M14 50 L30 50 L52 92 L36 92 Z"
            fill={`url(#${idPrefix}-metal)`} stroke="#000" strokeOpacity="0.3"/>
      {/* светящиеся линии */}
      <line x1="14" y1="24" x2="60" y2="24" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2.5" filter={`url(#${idPrefix}-glow)`}/>
      <line x1="14" y1="48" x2="40" y2="48" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2" filter={`url(#${idPrefix}-glow)`}/>
      <line x1="34" y1="56" x2="50" y2="86" stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.8" filter={`url(#${idPrefix}-glow)`}/>
    </svg>
  );
}
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: 'Услуги' },
    { href: '#brands', label: 'Марки' },
    { href: '#advantages', label: 'Преимущества' },
    { href: '#contacts', label: 'Контакты' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-lg shadow-lg shadow-black/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center">
              <Logo idPrefix="nav" className="w-10 h-10 md:w-11 md:h-11"/>
            </div>
            <span className="font-heading text-xl md:text-2xl font-bold tracking-wide">PROJECT R</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors">
                {link.label}
              </a>
            ))}
            <a href="tel:+79264001030" className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold rounded-lg hover:from-orange-600 hover:to-amber-600 transition-all">
              Позвонить
            </a>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-lg border-t border-gray-800"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-orange-400 py-2 font-medium">
                  {link.label}
                </a>
              ))}
              <a href="tel:+79264001030" className="block text-center px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg mt-4">
                Позвонить
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-6">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
            <span className="text-orange-400 text-sm font-medium">VAG • BMW • Mercedes-Benz</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-4">
            <span className="gradient-text">PROJECT R</span>
          </h1>

          <p className="text-xl sm:text-2xl text-orange-400/80 font-medium mb-6">
            Профессиональный техцентр
          </p>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mb-8 leading-relaxed">
            Чип-тюнинг, ремонт двигателей, выхлопные системы, обслуживание подвески и тормозов. 
            Специализация на автомобилях VAG, BMW и Mercedes-Benz.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#services" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg shadow-orange-500/25">
              Наши услуги
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#contacts" className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-gray-700 text-white font-semibold rounded-xl hover:border-orange-500/50 hover:bg-orange-500/5 transition-all">
              <Phone className="w-5 h-5" />
              Связаться
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-gray-800/50">
            <div>
              <div className="font-heading text-3xl md:text-4xl font-bold text-orange-400">22+</div>
              <div className="text-sm text-gray-500 mt-1">Видов услуг</div>
            </div>
            <div>
              <div className="font-heading text-3xl md:text-4xl font-bold text-orange-400">VAG</div>
              <div className="text-sm text-gray-500 mt-1">Основная марка</div>
            </div>
            <div>
              <div className="font-heading text-3xl md:text-4xl font-bold text-orange-400">100%</div>
              <div className="text-sm text-gray-500 mt-1">Гарантия</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gray-500" />
      </div>
    </section>
  );
}

function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="services" className="py-20 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-400 font-medium text-sm uppercase tracking-wider">Что мы делаем</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            НАШИ <span className="gradient-text">УСЛУГИ</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Полный спектр работ по обслуживанию, ремонту и тюнингу автомобилей. 
            От чип-тюнинга до капитального ремонта двигателя.
          </p>
        </motion.div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-hover bg-dark-card border border-dark-border rounded-2xl p-6 cursor-pointer"
              onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center text-orange-400 shrink-0">
                  {category.icon}
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-white">{category.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{category.services.length} услуг</p>
                </div>
              </div>

              <AnimatePresence>
                {activeCategory === category.id ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2 mt-4 pt-4 border-t border-dark-border"
                  >
                    {category.services.map((service, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                        <span className="text-sm text-gray-300">{service}</span>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-1 text-orange-400 text-sm font-medium mt-2"
                  >
                    <span>Подробнее</span>
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandsSection() {
  return (
    <section id="brands" className="py-20 md:py-32 bg-dark-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-400 font-medium text-sm uppercase tracking-wider">Специализация</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            ОБСЛУЖИВАЕМЫЕ <span className="gradient-text">МАРКИ</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Мы не хватаемся за всё — работаем с тем, что знаем досконально. 
            Основная специализация — VAG, BMW и Mercedes-Benz.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {carBrands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`card-hover rounded-2xl p-8 text-center border ${brand.primary ? 'bg-dark-card border-orange-500/30' : 'bg-dark-card/50 border-dark-border'}`}
            >
              <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${brand.primary ? 'bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30' : 'bg-gray-800 border border-gray-700'}`}>
                <Car className={`w-7 h-7 ${brand.primary ? 'text-orange-400' : 'text-gray-400'}`} />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">{brand.name}</h3>
              <p className="text-sm text-gray-400">{brand.description}</p>
              {brand.primary && (
                <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-orange-500/10 rounded-full">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  <span className="text-xs text-orange-400 font-medium">Основная специализация</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Note about other brands */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-dark-card border border-dark-border rounded-xl">
            <Shield className="w-5 h-5 text-orange-400" />
            <span className="text-gray-400 text-sm">
              Другие марки — <span className="text-white font-medium">по согласованию</span>. Работаем с тем, в чём уверены.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AdvantagesSection() {
  return (
    <section id="advantages" className="py-20 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-400 font-medium text-sm uppercase tracking-wider">Почему мы</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            НАШИ <span className="gradient-text">ПРЕИМУЩЕСТВА</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-hover bg-dark-card border border-dark-border rounded-2xl p-6 text-center"
            >
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 rounded-2xl flex items-center justify-center text-orange-400 mb-4">
                {item.icon}
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Specialization callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20 rounded-2xl p-8 md:p-12"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
              Работаем с сложными двигателями
            </h3>
            <p className="text-gray-400 leading-relaxed">
              4.0 V8 Mercedes-AMG, 4.0 TFSI, 2.9 и 3.0 V6 — это наша стихия. 
              Мы берёмся за проекты, в которых уверены на 100%. 
              Каждый двигатель, каждая работа — под контролем опытных специалистов.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {['4.0 TFSI', '2.9 V6', '3.0 V6', '4.0 AMG', 'Haldex', 'DSG/S-Tronic'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-sm text-gray-300 font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactsSection() {
  return (
    <section id="contacts" className="py-20 md:py-32 bg-dark-surface relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-400 font-medium text-sm uppercase tracking-wider">Связь</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            КОНТАКТЫ
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Свяжитесь с нами для записи на обслуживание или консультацию по вашему проекту
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <motion.a
            href="tel:+79264001030"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card-hover bg-dark-card border border-dark-border rounded-2xl p-8 text-center group"
          >
            <div className="w-14 h-14 mx-auto bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center text-orange-400 mb-4 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-white mb-2">Телефон</h3>
            <p className="text-gray-400">+7 (926) 400-10-30</p>
          </motion.a>

          <motion.a
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card-hover bg-dark-card border border-dark-border rounded-2xl p-8 text-center group"
          >
            <div className="w-14 h-14 mx-auto bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center text-orange-400 mb-4 group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-white mb-2">Адрес</h3>
            <p className="text-gray-400">г. Мытищи</p>
          </motion.a>

          <motion.a
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card-hover bg-dark-card border border-dark-border rounded-2xl p-8 text-center group"
          >
            <div className="w-14 h-14 mx-auto bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center text-orange-400 mb-4 group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-white mb-2">Режим работы</h3>
            <p className="text-gray-400">Ежедневно: 10:00 — 20:00</p>
          </motion.a>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a href="tel:+79264001030" className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-lg rounded-2xl hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg shadow-orange-500/25 animate-pulse-glow">
            <Phone className="w-6 h-6" />
            Записаться на сервис
          </a>
        </motion.div>

        {/* Yandex Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 rounded-2xl overflow-hidden border border-dark-border"
        >
          <iframe
            src="https://yandex.ru/map-widget/v1/?oid=210436203906&ll=37.770984%2C55.926528&z=18&l=map&pt=37.770984,55.926528,pm2rdm"
            width="100%"
            height="400"
            style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.5) brightness(0.8)' }}
            allowFullScreen
            loading="lazy"
            title="Project R на карте"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black border-t border-dark-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center">
              <Logo idPrefix="footer" className="w-8 h-8"/>
            </div>
            <span className="font-heading text-lg font-bold">PROJECT R</span>
          </div>
          <p className="text-sm text-gray-500">
            © 2026 Project R. Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-500 hover:text-orange-400 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2zm4 8h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <BrandsSection />
      <AdvantagesSection />
      <ContactsSection />
      <Footer />
    </div>
  );
}
