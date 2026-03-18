import { useState, useEffect, useRef } from 'react'

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    const children = el.querySelectorAll('.fade-in')
    children.forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])
  return ref
}

interface Product {
  id: number
  name: string
  price: number
  image: string
  tag?: string
}

const products: Product[] = [
  { id: 1, name: 'Чашка «Рассвет»', price: 1800, image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=600&fit=crop', tag: 'Хит' },
  { id: 2, name: 'Тарелка «Лесная»', price: 2400, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&h=600&fit=crop' },
  { id: 3, name: 'Миска «Облако»', price: 1600, image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=600&fit=crop' },
  { id: 4, name: 'Кувшин «Глина»', price: 3200, image: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=600&h=600&fit=crop', tag: 'Новинка' },
  { id: 5, name: 'Пиала «Терракота»', price: 1400, image: 'https://images.unsplash.com/photo-1590422749897-47036da0b0ff?w=600&h=600&fit=crop' },
  { id: 6, name: 'Ваза «Песчаная»', price: 4200, image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&h=600&fit=crop', tag: 'Лимитка' },
]

const categories = [
  {
    title: 'Чашки и пиалы',
    desc: 'Для утреннего ритуала',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&h=1000&fit=crop',
  },
  {
    title: 'Тарелки и миски',
    desc: 'Сервировка с характером',
    image: 'https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=800&h=500&fit=crop',
  },
  {
    title: 'Вазы и кувшины',
    desc: 'Акценты интерьера',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=500&fit=crop&crop=top',
  },
]

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  const addToCart = () => {
    setCartCount((prev) => prev + 1)
  }

  const containerRef = useFadeIn()

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-stone-50 text-stone-700 font-sans">

      {/* ── Header ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <span className="text-2xl font-serif italic text-brown-800">Ceramica</span>

          <nav className="hidden md:flex items-center gap-8 text-[13px] tracking-wide text-stone-400 uppercase">
            <a href="#categories" className="hover:text-brown-700 transition-colors">Каталог</a>
            <a href="#collection" className="hover:text-brown-700 transition-colors">Коллекция</a>
            <a href="#about" className="hover:text-brown-700 transition-colors">{'О\u00A0нас'}</a>
            <a href="#contact" className="hover:text-brown-700 transition-colors">Контакты</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-full hover:bg-brown-50 transition-colors" aria-label="Корзина">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brown-700 text-white text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              className="md:hidden p-2 rounded-full hover:bg-brown-50 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Меню"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 px-6 py-4 flex flex-col gap-3 text-sm text-stone-600">
            <a href="#categories" onClick={() => setMenuOpen(false)} className="py-2 hover:text-brown-700">Каталог</a>
            <a href="#collection" onClick={() => setMenuOpen(false)} className="py-2 hover:text-brown-700">Коллекция</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="py-2 hover:text-brown-700">{'О\u00A0нас'}</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="py-2 hover:text-brown-700">Контакты</a>
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section className="relative h-[100svh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1525974160448-038dacadcc71?w=1920&h=1080&fit=crop&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/65" />
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-5 font-light">Посуда ручной работы</p>
          <h1 className="font-serif italic text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.05]">
            {'Тепло глины в\u00A0каждом изделии'}
          </h1>
          <p className="mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-xl mx-auto font-light">
            {'Керамика, созданная вручную из\u00A0природной глины. Каждая вещь уникальна\u00A0— как отпечаток ладони мастера.'}
          </p>
          <a
            href="#categories"
            className="mt-10 inline-flex items-center px-8 py-3.5 border border-white/40 text-white text-sm tracking-widest uppercase hover:bg-white hover:text-stone-900 transition-all duration-300"
          >
            Смотреть каталог
          </a>
        </div>

        {/* Scroll-down arrow */}
        <a href="#categories" className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white/60 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
          </svg>
        </a>
      </section>

      {/* ── Categories (mebelun-style asymmetric grid) ── */}
      <section id="categories" className="fade-in max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-brown-500 text-xs tracking-[0.2em] uppercase mb-3">Категории</p>
            <h2 className="font-serif italic text-3xl md:text-4xl text-stone-800">{'Создано с\u00A0любовью к\u00A0деталям'}</h2>
          </div>
          <a href="#collection" className="hidden sm:inline-flex items-center px-6 py-2.5 border border-stone-300 text-stone-600 text-sm tracking-widest uppercase hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all duration-300">
            Все товары
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {/* Big left card */}
          <a href="#collection" className="group relative overflow-hidden md:row-span-2 block">
            <img
              src={categories[0].image}
              alt={categories[0].title}
              className="w-full h-80 md:h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 pointer-events-none">
              <h3 className="text-white text-xl md:text-2xl font-medium">{categories[0].title}</h3>
              <p className="text-white/50 text-sm mt-1 font-light">{categories[0].desc}</p>
            </div>
          </a>

          {/* Two right cards */}
          {categories.slice(1).map((cat, i) => (
            <a key={i} href="#collection" className="group relative overflow-hidden block">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-64 md:h-full min-h-[240px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 pointer-events-none">
                <h3 className="text-white text-lg md:text-xl font-medium">{cat.title}</h3>
                <p className="text-white/50 text-sm mt-1 font-light">{cat.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Divider quote ── */}
      <section id="about" className="fade-in bg-brown-100/50 py-16 md:py-24 px-6 text-center">
        <blockquote className="max-w-2xl mx-auto">
          <p className="font-serif italic text-3xl md:text-4xl text-stone-700 leading-snug">
            {'«Настоящая керамика\u00A0—'}<br className="hidden md:block" />{' это разговор огня и\u00A0глины»'}
          </p>
          <cite className="block mt-6 text-xs text-brown-400 not-italic tracking-[0.15em] uppercase">{'Мастерская Ceramica\u00A0· с\u00A02019 года'}</cite>
        </blockquote>
      </section>

      {/* ── Product grid ── */}
      <section id="collection" className="fade-in max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-brown-500 text-xs tracking-[0.2em] uppercase mb-3">Коллекция</p>
            <h2 className="font-serif italic text-3xl md:text-4xl text-stone-800">Избранные изделия</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-stone-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-brown-700 text-white text-[11px] tracking-wider uppercase px-3 py-1">
                    {product.tag}
                  </span>
                )}
                <button
                  onClick={(e) => { e.stopPropagation(); addToCart(); }}
                  className="absolute bottom-4 left-4 right-4 py-3 bg-white/95 backdrop-blur text-stone-800 text-sm tracking-wide font-medium opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-brown-700 hover:text-white"
                >
                  {'В\u00A0корзину'}
                </button>
              </div>
              <div className="mt-4">
                <h3 className="text-base text-stone-800 font-medium">{product.name}</h3>
                <p className="text-sm text-stone-400 mt-0.5">{product.price.toLocaleString('ru-RU')} ₽</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="fade-in relative h-80 md:h-96 flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=1920&h=600&fit=crop&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brown-900/60" />
        <div className="relative z-10 text-center px-6">
          <h2 className="font-serif italic text-3xl md:text-5xl text-white">Индивидуальный заказ</h2>
          <p className="mt-4 text-white/60 max-w-md mx-auto font-light">{'Создадим набор посуды по\u00A0вашему эскизу. Сроки\u00A0— от\u00A03\u00A0недель.'}</p>
          <a
            href="#contact"
            className="mt-8 inline-block px-8 py-3 border border-white/40 text-white text-sm tracking-widest uppercase hover:bg-white hover:text-stone-900 transition-all duration-300"
          >
            Оставить заявку
          </a>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer id="contact" className="bg-stone-900 text-stone-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
            <div>
              <span className="text-2xl font-serif italic text-white">Ceramica</span>
              <p className="mt-4 text-sm leading-relaxed text-stone-500">
                {'Мастерская керамической посуды ручной работы. Каждое изделие\u00A0— результат любви к\u00A0материалу и\u00A0огню.'}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-stone-500 mb-4">Навигация</p>
              <ul className="space-y-2 text-sm">
                <li><a href="#categories" className="hover:text-white transition-colors">Каталог</a></li>
                <li><a href="#collection" className="hover:text-white transition-colors">Коллекция</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">{'О\u00A0мастерской'}</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-stone-500 mb-4">Контакты</p>
              <ul className="space-y-2 text-sm">
                <li>hello@ceramica.ru</li>
                <li>+7 (900) 123-45-67</li>
                <li>Москва, ул. Гончарная, 12</li>
              </ul>
            </div>
          </div>
          <div className="mt-14 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
            <span>&copy; 2026 Ceramica. Все права защищены.</span>
            <div className="flex items-center gap-5">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Telegram</a>
              <a href="#" className="hover:text-white transition-colors">VK</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
