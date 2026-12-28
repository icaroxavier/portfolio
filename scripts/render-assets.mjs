// Regenerates the dog poster and social images from the real scene.
// Usage: npm run dev, then `node scripts/render-assets.mjs [poster|og] [baseUrl]`
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const [what = 'og', base = 'http://localhost:3000'] = process.argv.slice(2)
const browser = await chromium.launch({ channel: 'chrome' })

if (what === 'poster') {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  await page.goto(base)
  await page.waitForSelector('.dog[data-ready=true]')
  await page.addStyleTag({ content: 'html,body,.sea{background:transparent!important}body *{visibility:hidden}.dog-stage,.dog-stage *{visibility:visible!important}nextjs-portal{display:none}' })
  const png = await page.locator('.dog-stage').screenshot({ omitBackground: true })
  await sharp(png).resize(1080, 1080).webp({ quality: 84 }).toFile('src/img/dog.webp')
} else {
  await Promise.all(
    [['/', 'src/app/(en)'], ['/pt', 'src/app/pt']].map(async ([path, dir]) => {
      const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce', colorScheme: 'light' })
      await page.goto(base + path)
      await page.waitForSelector('.dog[data-ready=true]')
      await page.addStyleTag({ content: 'header,.hero p,main>:not(.sea),footer,nextjs-portal{display:none!important}.hero{width:1080px;height:630px;padding:0!important}.display{font-size:60px!important}' })
      await page.screenshot({ path: `${dir}/opengraph-image.png` })
    }),
  )
}
await browser.close()
