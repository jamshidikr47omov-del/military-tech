'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CATEGORIES } from '@/lib/constants';
import {
  Shield,
  Menu,
  X,
  ChevronDown,
  Crosshair,
  Plane,
  Fan,
  Radio,
  Target,
  Cpu,
  Box,
  GraduationCap,
  HelpCircle,
  Flag,
  Settings
} from 'lucide-react';

const categoryIcons: Record<string, any> = {
  firearms: Crosshair,
  aircraft: Plane,
  tanks: Shield,
  helicopters: Fan,
  radar: Radio,
  'air-defense': Target,
  drones: Cpu,
};

export function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/uzbekistan', label: t('uzbekistan'), icon: Flag, highlight: true },
    { href: '/3d-lab', label: t('lab3d'), icon: Box },
    { href: '/education', label: t('education'), icon: GraduationCap },
    { href: '/quiz', label: t('quiz'), icon: HelpCircle },
    { href: '/admin', label: t('admin'), icon: Settings },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-midnight/90 backdrop-blur-md border-b border-white/10 shadow-2xl py-3'
          : 'bg-gradient-to-b from-midnight/90 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold via-gold-light to-navy p-0.5 shadow-lg shadow-gold/10 group-hover:shadow-gold/25 transition-all">
              <div className="w-full h-full bg-midnight rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-black tracking-wider text-base text-white">MILITARY</span>
                <span className="font-heading font-extrabold tracking-wider text-base text-gradient-gold">TECH</span>
              </div>
              <p className="text-[10px] text-gray-400 font-medium tracking-widest uppercase">Defense & Education</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === '/' ? 'text-gold bg-gold/10' : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {t('home')}
            </Link>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCategoriesDropdownOpen(true)}
              onMouseLeave={() => setCategoriesDropdownOpen(false)}
            >
              <Link
                href="/equipment"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname.startsWith('/equipment') ||
                  CATEGORIES.some((c) => pathname.startsWith(`/${c.slug}`))
                    ? 'text-gold bg-gold/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{t('equipment')}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${categoriesDropdownOpen ? 'rotate-180' : ''}`} />
              </Link>

              {categoriesDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-72 rounded-2xl border border-white/10 bg-midnight/95 backdrop-blur-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400 border-b border-white/5 mb-1">
                    Kategoriyalar / Categories
                  </div>
                  {CATEGORIES.map((cat) => {
                    const Icon = categoryIcons[cat.slug] || Shield;
                    const isActive = pathname.startsWith(`/${cat.slug}`);
                    return (
                      <Link
                        key={cat.id}
                        href={`/${cat.slug}`}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all ${
                          isActive
                            ? 'bg-gold/15 text-gold font-medium'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span>{t(cat.id as any)}</span>
                        </div>
                        <span className="text-[11px] text-gray-400 font-mono">{cat.targetCount}</span>
                      </Link>
                    );
                  })}
                  <div className="pt-2 mt-1 border-t border-white/5">
                    <Link
                      href="/equipment"
                      className="block text-center py-2 text-xs font-semibold text-gold hover:text-gold-light"
                    >
                      Barcha qurollarni ko'rish →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => {
              const Icon = link.icon;
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-gold bg-gold/10'
                      : link.highlight
                      ? 'text-sky-400 hover:text-sky-300 hover:bg-sky-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Area: Language Switcher and Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border border-white/10 bg-deep-blue/80 text-gray-300 hover:text-white hover:bg-navy/80 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bottom-0 bg-midnight/95 backdrop-blur-2xl border-t border-white/10 overflow-y-auto p-4 z-50 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            <Link
              href="/"
              className={`block px-4 py-3 rounded-xl text-base font-medium ${
                pathname === '/' ? 'bg-gold/15 text-gold' : 'text-gray-200 hover:bg-white/5'
              }`}
            >
              {t('home')}
            </Link>

            {/* Mobile Categories list */}
            <div className="py-2">
              <div className="px-4 py-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                {t('equipment')}
              </div>
              <div className="grid grid-cols-1 gap-1 mt-1 pl-2">
                {CATEGORIES.map((cat) => {
                  const Icon = categoryIcons[cat.slug] || Shield;
                  return (
                    <Link
                      key={cat.id}
                      href={`/${cat.slug}`}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                    >
                      <Icon className="w-4 h-4" style={{ color: cat.color }} />
                      <span>{t(cat.id as any)}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {navLinks.slice(1).map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-gray-200 hover:bg-white/5"
                >
                  {Icon && <Icon className="w-5 h-5 text-gold" />}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
