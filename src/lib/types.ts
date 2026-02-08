// Document types
export type DocumentType =
    | 'nda'
    | 'rent'
    | 'employment'
    | 'poa'
    | 'will'
    | 'service'
    | 'contract'
    | 'other'

export interface DocumentTypeInfo {
    id: DocumentType
    name: string
    description: string
    icon: string
}

export const DOCUMENT_TYPES: DocumentTypeInfo[] = [
    {
        id: 'nda',
        name: 'Соглашение о неразглашении (NDA)',
        description: 'Защита конфиденциальной информации',
        icon: 'file-lock'
    },
    {
        id: 'rent',
        name: 'Договор аренды',
        description: 'Аренда недвижимости или имущества',
        icon: 'home'
    },
    {
        id: 'employment',
        name: 'Трудовой договор',
        description: 'Оформление трудовых отношений',
        icon: 'briefcase'
    },
    {
        id: 'poa',
        name: 'Доверенность',
        description: 'Передача полномочий представителю',
        icon: 'stamp'
    },
    {
        id: 'will',
        name: 'Завещание',
        description: 'Распоряжение имуществом',
        icon: 'scroll-text'
    },
    {
        id: 'service',
        name: 'Договор оказания услуг',
        description: 'Услуги для физических и юридических лиц',
        icon: 'handshake'
    },
    {
        id: 'contract',
        name: 'Договор купли-продажи',
        description: 'Продажа товаров или имущества',
        icon: 'shopping-cart'
    },
    {
        id: 'other',
        name: 'Другой документ',
        description: 'Произвольный юридический документ',
        icon: 'file-text'
    }
]

// Database types
export interface Document {
    id: string
    user_id: string
    type: DocumentType
    title: string
    prompt: string | null
    content: string | null
    pdf_url: string | null
    created_at: string
    updated_at: string
}

export interface User {
    id: string
    email: string
    full_name?: string
    avatar_url?: string
}

// API types
export interface GenerateDocumentRequest {
    type: DocumentType
    prompt: string
    title?: string
}

export interface GenerateDocumentResponse {
    content: string
    title: string
}

export interface APIError {
    error: string
    details?: string
}
