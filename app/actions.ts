'use server'

import { Redis } from '@upstash/redis'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

export async function captureAuditLead(formData: FormData) {
  const domain = formData.get('domain') as string
  if (!domain) return;

  const leadData = {
    id: crypto.randomUUID(),
    lead_type: 'audit_request',
    domain,
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  }

  try {
    await redis.lpush('relentis_leads', JSON.stringify(leadData))
    console.log(`✅ CLOUD SUCCESS: Saved audit for ${domain}`)
  } catch (error) {
    console.error('❌ Cloud Error:', error)
  }
}

export async function capturePilotLead(formData: FormData) {
  const email = formData.get('email') as string
  const domain = formData.get('domain') as string
  const competitor = formData.get('competitor') as string

  if (!email || !domain) return;

  const leadData = {
    id: crypto.randomUUID(),
    lead_type: 'pilot_request',
    email,
    domain,
    competitor,
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  }

  try {
    await redis.lpush('relentis_leads', JSON.stringify(leadData))
    console.log(`✅ CLOUD SUCCESS: Saved pilot for ${email}`)
  } catch (error) {
    console.error('❌ Cloud Error:', error)
  }
}