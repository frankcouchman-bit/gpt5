/**
 * Sample worker.js demonstrating a daily quota refill via cron (Cloudflare Scheduled Events).
 * Your production Worker already implements quotas; keep this file as a guide only.
 */
export default {
  async scheduled(event, env, ctx) {
    if (event.cron !== (env.REFRESH_CRON || '0 0 * * *')) return
    // Example: call your Supabase RPC or table update to reset counters
    // await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/reset_daily`, { ... })
    console.log('Quota refill tick at', new Date().toISOString())
  },
  async fetch(req) {
    return new Response('worker sample ok', { status: 200 })
  }
}
