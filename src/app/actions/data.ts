'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function uploadDataSource(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Not authenticated')
  }

  const file = formData.get('file') as File
  const name = file ? file.name : 'Unknown Data Source'

  let fileUrl = null

  if (file && file.size > 0 && user) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${user.id}/${crypto.randomUUID()}.${fileExt}`

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('datasets')
      .upload(fileName, file)

    if (uploadError) {
      console.error("Storage upload failed:", uploadError)
    } else {
      fileUrl = uploadData.path
    }
  }

  const { error } = await supabase.from('data_sources').insert({
    user_id: user.id,
    name: name,
    file_url: fileUrl,
    sector: 'Auto-detected',
    status: 'analyzing',
    schema_json: { columns: [] }
  } as any)

  if (error) {
    console.error(error)
    throw new Error('Failed to create data source')
  }

  revalidatePath('/dashboard', 'page')
}
