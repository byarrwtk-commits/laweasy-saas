import Link from 'next/link'
import { Scale, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react'

const footerLinks = {
    product: [
        { name: 'Возможности', href: '#features' },
        { name: 'Тарифы', href: '#pricing' },
        { name: 'Шаблоны', href: '#' },
        { name: 'API', href: '#' },
    ],
    company: [
        { name: 'О нас', href: '#' },
        { name: 'Блог', href: '#' },
        { name: 'Карьера', href: '#' },
        { name: 'Контакты', href: '#' },
    ],
    legal: [
        { name: 'Политика конфиденциальности', href: '#' },
        { name: 'Условия использования', href: '#' },
        { name: 'Лицензионное соглашение', href: '#' },
        { name: 'Cookies', href: '#' },
    ],
}

const socialLinks = [
    { icon: Twitter, href: '#' },
    { icon: Linkedin, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Youtube, href: '#' },
]

export function Footer() {
    return (
        <footer className="py-16 bg-[#1a1a2e] border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                                <Scale className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold">
                                Law Easy <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">AI</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
                            Интеллектуальный помощник для создания юридических документов. Быстро, надёжно, доступно.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:border-indigo-500 transition-colors"
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Продукт</h4>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Компания</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Правовая информация</h4>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-white/10 text-center">
                    <p className="text-sm text-gray-500">
                        © 2024 Law Easy AI. Все права защищены.
                    </p>
                    <p className="text-xs text-gray-600 mt-2">
                        Сервис не является юридической консультацией. Для сложных случаев рекомендуем консультацию с юристом.
                    </p>
                </div>
            </div>
        </footer>
    )
}
