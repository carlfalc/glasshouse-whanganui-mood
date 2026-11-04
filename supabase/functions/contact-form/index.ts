import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@3.23.8'
import { sendTemplateEmail } from '../_shared/transactional-email-templates/send-email.ts'

// Public contact form: sends the enquiry to the restaurant (fixed recipient set
// on the template) and a confirmation to the visitor.

const BodySchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(50).optional().default(''),
  message: z.string().trim().min(1).max(5000),
})

function json(data: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

type Supabase = ReturnType<typeof createClient>

async function logSend(
  supabase: Supabase | null,
  row: { template_name: string; recipient_email: string; status: string; error_message?: string },
) {
  if (!supabase) return
  const { error } = await supabase.from('email_send_log').insert({ message_id: null, ...row })
  if (error) console.error('Failed to write email_send_log', { code: error.code, message: error.message })
}

async function sendAndLog(
  supabase: Supabase | null,
  templateName: string,
  to: string,
  logRecipient: string,
  templateData: Record<string, unknown>,
  idempotencyKey: string,
): Promise<boolean> {
  try {
    const result = await sendTemplateEmail(templateName, to, { templateData, idempotencyKey })
    if (result.sent) {
      await logSend(supabase, { template_name: templateName, recipient_email: logRecipient, status: 'sent' })
    } else {
      await logSend(supabase, { template_name: templateName, recipient_email: logRecipient, status: 'suppressed' })
    }
    return true
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    console.error('Email send failed', { templateName, error: msg })
    await logSend(supabase, {
      template_name: templateName,
      recipient_email: logRecipient,
      status: 'failed',
      error_message: msg.slice(0, 1000),
    })
    return false
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Invalid JSON' }, 400)
  }
  const parsed = BodySchema.safeParse(body)
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400)
  const form = parsed.data

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  const supabase = supabaseUrl && serviceKey ? createClient(supabaseUrl, serviceKey) : null

  const submissionId = crypto.randomUUID()

  const notified = await sendAndLog(
    supabase,
    'contact-notification',
    'Info@glass-house.co.nz',
    'Info@glass-house.co.nz',
    form,
    `contact-notify-${submissionId}`,
  )
  if (!notified) return json({ error: 'Failed to send enquiry' }, 500)

  await sendAndLog(
    supabase,
    'contact-confirmation',
    form.email,
    form.email,
    { name: form.name },
    `contact-confirm-${submissionId}`,
  )

  return json({ success: true })
})
