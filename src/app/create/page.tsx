'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
    Scale,
    ArrowLeft,
    Sparkles,
    Download,
    FileText,
    File,
    CheckCircle,
    Loader2
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Textarea'
import { Card } from '@/components/ui/Card'
import { DOCUMENT_TYPES, DocumentType } from '@/lib/types'
import * as LucideIcons from 'lucide-react'

export default function CreateDocumentPage() {
    const router = useRouter()
    const [selectedType, setSelectedType] = useState<DocumentType>('nda')
    const [prompt, setPrompt] = useState('')
    const [isGenerating, setIsGenerating] = useState(false)
    const [generatedContent, setGeneratedContent] = useState('')
    const [generatedTitle, setGeneratedTitle] = useState('')
    const [error, setError] = useState('')
    const [isSuccess, setIsSuccess] = useState(false)

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError('Введите описание документа')
            return
        }

        setError('')
        setIsGenerating(true)

        try {
            const res = await fetch('/api/generate-doc', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: selectedType,
                    prompt: prompt.trim(),
                }),
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.error || 'Ошибка генерации')
            }

            const data = await res.json()
            setGeneratedContent(data.content)
            setGeneratedTitle(data.title)
            setIsSuccess(true)

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Произошла ошибка')
        } finally {
            setIsGenerating(false)
        }
    }

    const handleDownload = (format: 'md' | 'txt') => {
        const content = generatedContent
        const mimeType = format === 'md' ? 'text/markdown' : 'text/plain'
        const blob = new Blob([content], { type: mimeType })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${generatedTitle}.${format}`
        a.click()
        URL.revokeObjectURL(url)
    }

    const handleReset = () => {
        setGeneratedContent('')
        setGeneratedTitle('')
        setIsSuccess(false)
        setPrompt('')
        setSelectedType('nda')
    }

    const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
        'file-lock': LucideIcons.FileLock,
        'home': LucideIcons.Home,
        'briefcase': LucideIcons.Briefcase,
        'stamp': LucideIcons.Stamp,
        'scroll-text': LucideIcons.ScrollText,
        'handshake': LucideIcons.Handshake,
        'shopping-cart': LucideIcons.ShoppingCart,
        'file-text': LucideIcons.FileText,
    }

    const getIcon = (iconName: string) => {
        return iconMap[iconName] || FileText
    }

    return (
        <div className="min-h-screen bg-[#0f0f1a]">
            {/* Header */}
            <header className="border-b border-white/10 bg-[#1a1a2e]">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Назад</span>
                        </Link>
                    </div>
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                            <Scale className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold">Law Easy AI</span>
                    </Link>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-12">
                {isSuccess ? (
                    /* Success State */
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-green-400" />
                            </div>
                            <h1 className="text-2xl font-bold mb-2">Документ готов!</h1>
                            <p className="text-gray-400">{generatedTitle}</p>
                        </div>

                        <Card className="mb-6">
                            <pre className="whitespace-pre-wrap text-sm text-gray-300 max-h-[50vh] overflow-y-auto">
                                {generatedContent}
                            </pre>
                        </Card>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button onClick={() => handleDownload('md')}>
                                <FileText className="w-4 h-4" />
                                Скачать MD
                            </Button>
                            <Button variant="outline" onClick={() => handleDownload('txt')}>
                                <File className="w-4 h-4" />
                                Скачать TXT
                            </Button>
                            <Button variant="ghost" onClick={handleReset}>
                                Создать ещё
                            </Button>
                        </div>
                    </motion.div>
                ) : (
                    /* Form State */
                    <>
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-bold mb-3">Создать документ</h1>
                            <p className="text-gray-400">
                                Выберите тип документа и опишите ваши требования
                            </p>
                        </div>

                        {/* Document Types */}
                        <div className="mb-8">
                            <label className="block text-sm font-medium text-gray-300 mb-4">
                                Тип документа
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {DOCUMENT_TYPES.map((type) => {
                                    const Icon = getIcon(type.icon)
                                    return (
                                        <button
                                            key={type.id}
                                            onClick={() => setSelectedType(type.id)}
                                            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${selectedType === type.id
                                                ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400'
                                                : 'bg-[#1a1a2e] border-white/10 text-gray-400 hover:border-white/20'
                                                }`}
                                        >
                                            <Icon className="w-6 h-6" />
                                            <span className="text-xs text-center leading-tight">{type.name}</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-8">
                            <Textarea
                                id="prompt"
                                label="Описание документа"
                                placeholder="Опишите, какой документ вам нужен. Например: Договор аренды квартиры в Москве на 1 год, арендатор — физическое лицо, ежемесячная оплата 50 000 рублей, с залогом за первый и последний месяц..."
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                className="min-h-[150px]"
                            />
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center mb-6">
                                {error}
                            </div>
                        )}

                        {/* Generate Button */}
                        <div className="text-center">
                            <Button
                                size="lg"
                                onClick={handleGenerate}
                                disabled={isGenerating}
                                className="min-w-[200px]"
                            >
                                {isGenerating ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Генерация...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        Сгенерировать документ
                                    </>
                                )}
                            </Button>
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
