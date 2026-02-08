import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateDocument } from '@/lib/openai'
import { DocumentType } from '@/lib/types'

export async function POST(request: Request) {
    try {
        const supabase = await createClient()

        // Check auth
        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Необходима авторизация' },
                { status: 401 }
            )
        }

        // Parse body
        const body = await request.json()
        const { type, prompt, title } = body as {
            type: DocumentType
            prompt: string
            title?: string
        }

        if (!type || !prompt) {
            return NextResponse.json(
                { error: 'Укажите тип документа и описание' },
                { status: 400 }
            )
        }

        console.log('[API] Generating document:', { type, promptLength: prompt.length, userId: user.id })

        // Generate document
        const result = await generateDocument(type, prompt)

        // Save to database
        const { data: doc, error: dbError } = await supabase
            .from('documents')
            .insert({
                user_id: user.id,
                type,
                title: title || result.title,
                prompt,
                content: result.content,
            })
            .select()
            .single()

        if (dbError) {
            console.error('[API] Database error:', dbError)
            // Return generated content even if save fails
            return NextResponse.json({
                content: result.content,
                title: result.title,
                saved: false,
            })
        }

        console.log('[API] Document saved:', doc.id)

        return NextResponse.json({
            id: doc.id,
            content: result.content,
            title: result.title,
            saved: true,
        })

    } catch (error) {
        console.error('[API] Generate document error:', error)
        return NextResponse.json(
            { error: 'Ошибка генерации документа' },
            { status: 500 }
        )
    }
}
