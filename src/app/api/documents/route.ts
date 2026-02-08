import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// GET - List user's documents
export async function GET() {
    try {
        const supabase = await createClient()

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Необходима авторизация' },
                { status: 401 }
            )
        }

        const { data: documents, error } = await supabase
            .from('documents')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })

        if (error) {
            console.error('[API] Get documents error:', error)
            return NextResponse.json(
                { error: 'Ошибка получения документов' },
                { status: 500 }
            )
        }

        return NextResponse.json({ documents })

    } catch (error) {
        console.error('[API] Documents error:', error)
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        )
    }
}

// POST - Create document (save only, no generation)
export async function POST(request: Request) {
    try {
        const supabase = await createClient()

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Необходима авторизация' },
                { status: 401 }
            )
        }

        const body = await request.json()
        const { type, title, content, prompt } = body

        const { data: doc, error } = await supabase
            .from('documents')
            .insert({
                user_id: user.id,
                type,
                title,
                content,
                prompt,
            })
            .select()
            .single()

        if (error) {
            console.error('[API] Create document error:', error)
            return NextResponse.json(
                { error: 'Ошибка сохранения документа' },
                { status: 500 }
            )
        }

        return NextResponse.json({ document: doc })

    } catch (error) {
        console.error('[API] Create document error:', error)
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        )
    }
}

// DELETE - Delete document
export async function DELETE(request: Request) {
    try {
        const supabase = await createClient()

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Необходима авторизация' },
                { status: 401 }
            )
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json(
                { error: 'Укажите ID документа' },
                { status: 400 }
            )
        }

        const { error } = await supabase
            .from('documents')
            .delete()
            .eq('id', id)
            .eq('user_id', user.id)

        if (error) {
            console.error('[API] Delete document error:', error)
            return NextResponse.json(
                { error: 'Ошибка удаления документа' },
                { status: 500 }
            )
        }

        return NextResponse.json({ success: true })

    } catch (error) {
        console.error('[API] Delete document error:', error)
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        )
    }
}
