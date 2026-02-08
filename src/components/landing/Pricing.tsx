'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const plans = [
    {
        name: 'Бесплатно',
        description: 'Для знакомства с сервисом',
        monthlyPrice: 0,
        yearlyPrice: 0,
        features: [
            { text: '3 документа в месяц', included: true },
            { text: 'Базовые шаблоны', included: true },
            { text: 'Экспорт в PDF', included: true },
            { text: 'Email поддержка', included: true },
            { text: 'ИИ-консультант', included: false },
            { text: 'Приоритетная поддержка', included: false },
        ],
        cta: 'Начать бесплатно',
        popular: false,
    },
    {
        name: 'Про',
        description: 'Для активных пользователей',
        monthlyPrice: 1500,
        yearlyPrice: 15000,
        features: [
            { text: 'Безлимит документов', included: true },
            { text: 'Все 100+ шаблонов', included: true },
            { text: 'Экспорт в PDF и DOCX', included: true },
            { text: 'ИИ-консультант', included: true },
            { text: 'Приоритетная поддержка', included: true },
            { text: 'История документов', included: true },
        ],
        cta: 'Выбрать Про',
        popular: true,
    },
    {
        name: 'Enterprise',
        description: 'Для компаний и юрфирм',
        monthlyPrice: 4000,
        yearlyPrice: 40000,
        features: [
            { text: 'Всё из тарифа Про', included: true },
            { text: 'Командный доступ', included: true },
            { text: 'Корпоративные шаблоны', included: true },
            { text: 'API доступ', included: true },
            { text: 'SSO/LDAP интеграция', included: true },
            { text: 'Персональный менеджер', included: true },
        ],
        cta: 'Связаться с нами',
        popular: false,
    },
]

export function Pricing() {
    const [isYearly, setIsYearly] = useState(false)

    return (
        <section id="pricing" className="py-24 bg-[#1a1a2e]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="inline-block px-4 py-1.5 bg-indigo-500/10 text-indigo-400 text-xs font-semibold uppercase tracking-wide rounded-full mb-4">
                        Тарифы
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Выберите подходящий план
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Прозрачные цены без скрытых комиссий. Отмена подписки в любой момент.
                    </p>
                </div>

                {/* Toggle */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    <span className={`text-sm ${!isYearly ? 'text-white' : 'text-gray-400'}`}>
                        Ежемесячно
                    </span>
                    <button
                        onClick={() => setIsYearly(!isYearly)}
                        className={`relative w-14 h-7 rounded-full transition-colors ${isYearly ? 'bg-indigo-500' : 'bg-gray-700'
                            }`}
                    >
                        <div
                            className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${isYearly ? 'left-8' : 'left-1'
                                }`}
                        />
                    </button>
                    <span className={`text-sm flex items-center gap-2 ${isYearly ? 'text-white' : 'text-gray-400'}`}>
                        Ежегодно
                        <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-xs font-medium rounded">
                            -17%
                        </span>
                    </span>
                </div>

                {/* Plans */}
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative bg-[#0f0f1a] border rounded-2xl p-8 ${plan.popular
                                    ? 'border-indigo-500 bg-gradient-to-b from-indigo-500/5 to-transparent'
                                    : 'border-white/10'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold rounded-full">
                                    Популярный
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                                <p className="text-sm text-gray-400">{plan.description}</p>
                            </div>

                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl font-extrabold text-white">
                                    {isYearly ? plan.yearlyPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                                </span>
                                <span className="text-lg text-gray-400">₽</span>
                                <span className="text-sm text-gray-500">
                                    /{isYearly ? 'год' : 'месяц'}
                                </span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature) => (
                                    <li key={feature.text} className="flex items-center gap-3">
                                        {feature.included ? (
                                            <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        ) : (
                                            <X className="w-5 h-5 text-gray-600 flex-shrink-0" />
                                        )}
                                        <span className={feature.included ? 'text-gray-300' : 'text-gray-600'}>
                                            {feature.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <Link href="/signup">
                                <Button
                                    variant={plan.popular ? 'primary' : 'outline'}
                                    className="w-full"
                                >
                                    {plan.cta}
                                </Button>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
