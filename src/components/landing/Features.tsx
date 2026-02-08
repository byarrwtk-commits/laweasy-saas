'use client'

import { motion } from 'framer-motion'
import { Brain, FileStack, Settings2, ShieldCheck, MessageSquare, Download } from 'lucide-react'
import { Card } from '@/components/ui/Card'

const features = [
    {
        icon: Brain,
        title: 'Документы на базе ИИ',
        description: 'Создавайте юридически грамотные документы с помощью передовых алгоритмов искусственного интеллекта',
        color: 'purple',
    },
    {
        icon: FileStack,
        title: '100+ шаблонов',
        description: 'Библиотека готовых шаблонов для любых юридических ситуаций: договоры, NDA, доверенности',
        color: 'blue',
    },
    {
        icon: Settings2,
        title: 'Персонализация',
        description: 'Адаптируйте документы под свои нужды с гибкими настройками и параметрами',
        color: 'green',
    },
    {
        icon: ShieldCheck,
        title: 'Безопасность',
        description: 'Шифрование данных банковского уровня и полное соответствие требованиям GDPR',
        color: 'orange',
    },
    {
        icon: MessageSquare,
        title: 'ИИ-консультант',
        description: 'Задавайте вопросы и получайте мгновенные ответы от юридического ИИ-ассистента',
        color: 'pink',
    },
    {
        icon: Download,
        title: 'Экспорт в PDF/DOCX',
        description: 'Скачивайте готовые документы в удобном формате для печати или отправки',
        color: 'cyan',
    },
]

const colorClasses = {
    purple: 'bg-purple-500/10 text-purple-400',
    blue: 'bg-blue-500/10 text-blue-400',
    green: 'bg-green-500/10 text-green-400',
    orange: 'bg-orange-500/10 text-orange-400',
    pink: 'bg-pink-500/10 text-pink-400',
    cyan: 'bg-cyan-500/10 text-cyan-400',
}

export function Features() {
    return (
        <section id="features" className="py-24 bg-[#0f0f1a]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-block px-4 py-1.5 bg-indigo-500/10 text-indigo-400 text-xs font-semibold uppercase tracking-wide rounded-full mb-4">
                        Возможности
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Всё для работы с юридическими документами
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Мощные инструменты на базе искусственного интеллекта для создания, анализа и управления документами
                    </p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card hover className="h-full">
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${colorClasses[feature.color as keyof typeof colorClasses]}`}>
                                    <feature.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
