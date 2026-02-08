'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
    Plus,
    FileText,
    Download,
    Trash2,
    Search,
    Scale,
    LayoutDashboard,
    FilePlus,
    Settings,
    LogOut,
    Clock,
    ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { createClient } from '@/lib/supabase/client'
import { Document, DOCUMENT_TYPES } from '@/lib/types'

export default function DashboardPage() {
    const router = useRouter()
    const [user, setUser] = useState<{ email: string; full_name?: string } | null>(null)
    const [documents, setDocuments] = useState<Document[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [documentToDelete, setDocumentToDelete] = useState<Document | null>(null)
    const [previewModalOpen, setPreviewModalOpen] = useState(false)
    const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        const supabase = createClient()

        // Get user
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
            setUser({
                email: user.email || '',
                full_name: user.user_metadata?.full_name,
            })
        }

        // Get documents
        const res = await fetch('/api/documents')
        if (res.ok) {
            const data = await res.json()
            setDocuments(data.documents || [])
        }

        setIsLoading(false)
    }

    const handleLogout = async () => {
        const supabase = createClient()
        await supabase.auth.signOut()
        router.push('/')
        router.refresh()
    }

    const handleDelete = async () => {
        if (!documentToDelete) return

        const res = await fetch(`/api/documents?id=${documentToDelete.id}`, {
            method: 'DELETE',
        })

        if (res.ok) {
            setDocuments(docs => docs.filter(d => d.id !== documentToDelete.id))
        }

        setDeleteModalOpen(false)
        setDocumentToDelete(null)
    }

    const handleDownload = (doc: Document) => {
        const blob = new Blob([doc.content || ''], { type: 'text/markdown' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${doc.title}.md`
        a.click()
        URL.revokeObjectURL(url)
    }

    const getDocTypeName = (type: string) => {
        return DOCUMENT_TYPES.find(t => t.id === type)?.name || type
    }

    const filteredDocuments = documents.filter(doc =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        getDocTypeName(doc.type).toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="min-h-screen bg-[#0f0f1a] flex">
            {/* Sidebar */}
            <aside className="w-64 bg-[#1a1a2e] border-r border-white/10 flex flex-col">
                <div className="p-6 border-b border-white/10">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                            <Scale className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-lg font-bold">Law Easy</span>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link
                        href="/dashboard"
                        className="flex items-center gap-3 px-4 py-3 bg-indigo-500/10 text-indigo-400 rounded-xl"
                    >
                        <LayoutDashboard className="w-5 h-5" />
                        <span>Документы</span>
                    </Link>
                    <Link
                        href="/create"
                        className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                    >
                        <FilePlus className="w-5 h-5" />
                        <span>Создать</span>
                    </Link>
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                    >
                        <Settings className="w-5 h-5" />
                        <span>Настройки</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 px-4 py-3 mb-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-sm font-medium">
                            {user?.full_name?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user?.full_name || 'Пользователь'}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Выйти</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-bold mb-1">Мои документы</h1>
                            <p className="text-gray-400">Управление вашими юридическими документами</p>
                        </div>
                        <Link href="/create">
                            <Button>
                                <Plus className="w-4 h-4" />
                                Создать документ
                            </Button>
                        </Link>
                    </div>

                    {/* Search */}
                    <div className="relative mb-6">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Поиск документов..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-[#1a1a2e] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                        />
                    </div>

                    {/* Loading State */}
                    {isLoading ? (
                        <div className="text-center py-20">
                            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-400">Загрузка документов...</p>
                        </div>
                    ) : filteredDocuments.length === 0 ? (
                        /* Empty State */
                        <div className="text-center py-20">
                            <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <FileText className="w-8 h-8 text-indigo-400" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">
                                {searchQuery ? 'Документы не найдены' : 'Нет документов'}
                            </h3>
                            <p className="text-gray-400 mb-6">
                                {searchQuery
                                    ? 'Попробуйте изменить поисковый запрос'
                                    : 'Создайте свой первый документ с помощью ИИ'}
                            </p>
                            {!searchQuery && (
                                <Link href="/create">
                                    <Button>
                                        <Plus className="w-4 h-4" />
                                        Создать документ
                                    </Button>
                                </Link>
                            )}
                        </div>
                    ) : (
                        /* Documents Grid */
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredDocuments.map((doc, index) => (
                                <motion.div
                                    key={doc.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Card hover className="group cursor-pointer" onClick={() => {
                                        setSelectedDocument(doc)
                                        setPreviewModalOpen(true)
                                    }}>
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                                                <FileText className="w-5 h-5 text-indigo-400" />
                                            </div>
                                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        handleDownload(doc)
                                                    }}
                                                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 rounded-lg"
                                                >
                                                    <Download className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        setDocumentToDelete(doc)
                                                        setDeleteModalOpen(true)
                                                    }}
                                                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        <h3 className="font-semibold text-white mb-1 truncate">{doc.title}</h3>
                                        <p className="text-sm text-gray-400 mb-4">{getDocTypeName(doc.type)}</p>

                                        <div className="flex items-center text-xs text-gray-500">
                                            <Clock className="w-3 h-3 mr-1" />
                                            {new Date(doc.created_at).toLocaleDateString('ru-RU', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                            })}
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* Delete Modal */}
            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                title="Удалить документ?"
                description="Это действие нельзя отменить"
                size="sm"
            >
                <div className="flex gap-3 mt-6">
                    <Button variant="outline" className="flex-1" onClick={() => setDeleteModalOpen(false)}>
                        Отмена
                    </Button>
                    <Button variant="danger" className="flex-1" onClick={handleDelete}>
                        Удалить
                    </Button>
                </div>
            </Modal>

            {/* Preview Modal */}
            <Modal
                isOpen={previewModalOpen}
                onClose={() => setPreviewModalOpen(false)}
                title={selectedDocument?.title}
                size="xl"
            >
                <div className="prose prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap text-sm text-gray-300 bg-[#0f0f1a] p-4 rounded-xl max-h-[60vh] overflow-y-auto">
                        {selectedDocument?.content}
                    </pre>
                </div>
                <div className="flex gap-3 mt-6">
                    <Button variant="outline" className="flex-1" onClick={() => setPreviewModalOpen(false)}>
                        Закрыть
                    </Button>
                    <Button className="flex-1" onClick={() => selectedDocument && handleDownload(selectedDocument)}>
                        <Download className="w-4 h-4" />
                        Скачать
                    </Button>
                </div>
            </Modal>
        </div>
    )
}
