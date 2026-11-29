import { chromium } from '../../frontend/node_modules/playwright/index.mjs'
import { spawn } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const server = spawn(process.execPath, [path.join(root, 'frontend/node_modules/vite/bin/vite.js'), '--mode', 'browser-test', '--host', '127.0.0.1', '--port', '4181', '--strictPort'], { cwd: path.join(root, 'frontend'), env: { ...process.env, VITE_SUPABASE_URL: 'https://auth.example.test', VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_browser_test_only', VITE_PUBLIC_API_ORIGIN: '' }, stdio: 'ignore', windowsHide: true })
const out = path.join(root, 'portfolio-assets/screenshots')
let browser
try {
  for (let i=0;i<100;i++) { try { if ((await fetch('http://127.0.0.1:4181')).ok) break } catch {} await delay(200) }
  browser = await chromium.launch({headless:true})
  const context = await browser.newContext({viewport:{width:1440,height:900}, deviceScaleFactor:1})
  const assistant = { id:'example', name:'Support', role:'Customer service', response_style:'Concise', tone:'Friendly', fallback_message:'I could not find an answer.', colors:{primary:'#635BFF'}, state:'draft', created_at:'', updated_at:'' }
  const session = {access_token:'test-only-access-token',refresh_token:'test-only-refresh-token',token_type:'bearer',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,user:{id:'00000000-0000-4000-8000-000000000001',email:'test@example.test',aud:'authenticated',role:'authenticated',app_metadata:{},user_metadata:{},created_at:'2026-01-01T00:00:00Z'}}
  await context.addInitScript(({session}) => sessionStorage.setItem('assistant-builder-auth.example.test-auth', JSON.stringify(session)), {session})
  await context.route('**/*', async route => {
    const u = new URL(route.request().url())
    if (u.hostname === 'auth.example.test') return route.fulfill({json:session})
    if (u.hostname !== '127.0.0.1') return route.abort()
    if (!u.pathname.startsWith('/api/')) return route.continue()
    if (u.pathname.endsWith('/knowledge-files')) return route.fulfill({json:[{id:'file-one',assistant_id:'example',original_filename:'Returns-policy.pdf',file_format:'pdf',size_bytes:25000,processing_state:'extracted',error_code:null,created_at:'2026-10-19T10:00:00Z'},{id:'file-two',assistant_id:'example',original_filename:'Shipping-guide.docx',file_format:'docx',size_bytes:18400,processing_state:'extracted',error_code:null,created_at:'2026-10-19T10:00:00Z'}]})
    if (u.pathname.endsWith('/playground/status')) return route.fulfill({json:{readiness:'ready',operation_id:null,completed_chunks:3,total_chunks:3,eligible_files:2,next_action:null,reason:null}})
    if (u.pathname.endsWith('/playground/messages')) return route.fulfill({json:{answer:'Returns are accepted within 14 days of delivery.',outcome:'grounded',citations:[{file_id:'file-one',chunk_id:'chunk-one',filename:'Returns-policy.pdf',excerpt:'Returns are accepted within 14 days of delivery.'}]}})
    if (u.pathname.endsWith('/assistants')) return route.fulfill({json:[assistant]})
    return route.fulfill({json:assistant})
  })
  const page = await context.newPage()
  async function shot(url, filename, wait) { await page.goto('http://127.0.0.1:4181'+url); if (wait) await page.getByText(wait,{exact:false}).first().waitFor(); await page.screenshot({path:path.join(out,filename)}) }
  await shot('/assistants','01-dashboard.png','Support')
  await shot('/assistants/example/configuration','02-assistant-creation.png','Assistant name')
  await shot('/assistants/example/knowledge','03-knowledge-base.png','Returns-policy.pdf')
  await page.goto('http://127.0.0.1:4181/assistants/example/playground')
  await page.getByRole('textbox',{name:'Ask Support a question'}).fill('What is the return policy?')
  await page.getByRole('button',{name:'Send question'}).click()
  await page.getByText('Returns are accepted within 14 days of delivery.').first().waitFor()
  await page.screenshot({path:path.join(out,'04-chatbot-conversation.png')})
  await page.setViewportSize({width:390,height:844})
  await shot('/assistants/example/knowledge','06-mobile-view.png','Returns-policy.pdf')
  console.log('Captured five controlled-response interface screenshots.')
} finally { await browser?.close(); server.kill() }
