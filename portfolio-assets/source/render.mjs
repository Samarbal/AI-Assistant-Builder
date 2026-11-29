import { chromium } from '../../frontend/node_modules/playwright/index.mjs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
const here=path.dirname(fileURLToPath(import.meta.url))
const browser=await chromium.launch({headless:true})
try {
  const page=await browser.newPage({viewport:{width:1600,height:1200},deviceScaleFactor:1})
  await page.goto(pathToFileURL(path.join(here,'designs.html')).href)
  await page.evaluate(() => document.fonts.ready)
  for (const [id,name] of [['cover','01-project-cover'],['knowledge','02-knowledge-base'],['chat','03-ai-in-action'],['architecture','04-rag-architecture']])
    await page.locator('#'+id).screenshot({path:path.join(here,'../designs',name+'.png')})
} finally { await browser.close() }
