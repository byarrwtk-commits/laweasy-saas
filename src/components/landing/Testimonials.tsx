'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
    {
        text: 'Отлично сэкономил время на договорах! Раньше уходило по 2-3 часа на каждый документ, теперь — 5 минут. Качество на высоте, юристы одобряют.',
        author: 'Иван Петров',
        role: 'Предприниматель',
        initials: 'ИП',
    },
    {
        text: 'Использую для подготовки NDA с подрядчиками. ИИ учитывает все нюансы, о которых я даже не задумывалась. Рекомендую коллегам!',
        author: 'Мария Сидорова',
        role: 'HR-директор',
        initials: 'МС',
    },
    {
        text: 'Как юрист, был скептичен к ИИ. Но после тестирования удивлён качеством. Использую как базу для доработки — экономит минимум 60% времени.',
        author: 'Алексей Козлов',
        role: 'Юрист',
        initials: 'АК',
    },
    {
        text: 'Быстро подготовила договор аренды квартиры. Всё чётко, понятно, с учётом последних изменений в законодательстве. Спасибо огромное!',
        author: 'Елена Волкова',
        role: 'Арендодатель',
        initials: 'ЕВ',
    },
    {
        text: 'Оформили трудовые договоры для всей команды за один день. Раньше это занимало неделю. Сервис незаменим для стартапов!',
        author: 'Дмитрий Новиков',
        role: 'CEO стартапа',
        initials: 'ДН',
    },
]

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }

    useEffect(() => {
        const interval = setInterval(next, 5000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section id="testimonials" className="py-24 bg-[#0f0f1a]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-block px-4 py-1.5 bg-indigo-500/10 text-indigo-400 text-xs font-semibold uppercase tracking-wide rounded-full mb-4">
                        Отзывы
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Что говорят наши клиенты
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Тысячи пользователей уже оценили удобство и скорость нашего сервиса
                    </p>
                </div>

                {/* Carousel */}
                <div className="relative max-w-3xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                            className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-8 sm:p-10"
                        >
                            {/* Stars */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8">
                                &ldquo;{testimonials[currentIndex].text}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                    {testimonials[currentIndex].initials}
                                </div>
                                <div>
                                    <div className="font-semibold text-white">
                                        {testimonials[currentIndex].author}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        {testimonials[currentIndex].role}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-6 mt-8">
                        <button
                            onClick={prev}
                            className="w-12 h-12 flex items-center justify-center bg-[#1a1a2e] border border-white/10 rounded-full text-white hover:border-indigo-500 transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentIndex(i)}
                                    className={`h-2 rounded-full transition-all ${i === currentIndex ? 'w-6 bg-indigo-500' : 'w-2 bg-gray-700'
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="w-12 h-12 flex items-center justify-center bg-[#1a1a2e] border border-white/10 rounded-full text-white hover:border-indigo-500 transition-colors"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
