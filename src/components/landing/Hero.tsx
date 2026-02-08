'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Zap, PlayCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[80%] bg-[radial-gradient(ellipse_at_center_top,rgba(99,102,241,0.15)_0%,transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(99,102,241,0.08)_0%,transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(168,85,247,0.08)_0%,transparent_50%)]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-sm font-medium mb-8"
                >
                    <Sparkles className="w-4 h-4" />
                    <span>Новое поколение юридических технологий</span>
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
                >
                    Создавайте юридические документы{' '}
                    <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                        мгновенно с помощью ИИ
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
                >
                    Генерация договоров, NDA, доверенностей и других юридических документов за секунды.
                    Экономьте время и деньги с интеллектуальным помощником.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <Link href="/signup">
                        <Button size="lg" className="w-full sm:w-auto">
                            <Zap className="w-5 h-5" />
                            Начать бесплатно
                        </Button>
                    </Link>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                        <PlayCircle className="w-5 h-5" />
                        Смотреть демо
                    </Button>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap items-center justify-center gap-8 sm:gap-12"
                >
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold text-white">50,000+</div>
                        <div className="text-sm text-gray-500">Документов создано</div>
                    </div>
                    <div className="hidden sm:block w-px h-10 bg-white/10"></div>
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold text-white">10,000+</div>
                        <div className="text-sm text-gray-500">Довольных клиентов</div>
                    </div>
                    <div className="hidden sm:block w-px h-10 bg-white/10"></div>
                    <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold text-white">99.9%</div>
                        <div className="text-sm text-gray-500">Точность документов</div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
