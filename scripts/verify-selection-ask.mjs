// Run against the local Worker. Do not contact an AI model or use a real account.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const {chromium} = await import(process.env.PROGRAMMING_TEST_PLAYWRIGHT
  ? pathToFileURL(process.env.PROGRAMMING_TEST_PLAYWRIGHT).href : 'playwright');
const base = 'http://127.0.0.1:4175/';
const browser = await chromium.launch({channel:process.env.TEST_BROWSER_CHANNEL});
try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({isMobile:mobile, hasTouch:mobile,
      viewport:mobile ? {width:390,height:844} : {width:1366,height:705}});
    page.setDefaultTimeout(8000);
    const calls = [];
    await page.route('**/*', route => {
      const request = route.request(), url = request.url();
      if (!url.startsWith(base)) return route.abort();
      if (url === base + 'api/course/coach') {
        if (request.method() === 'GET') return route.fulfill({json:{user:{id:'sample'}, available:true, model:'mock'}});
        calls.push(request.postDataJSON());
        if (calls.length === 1) return route.fulfill({status:502, json:{message:'请求失败，请重试。'}});
        return route.fulfill({json:{reply:'模拟答复 ' + calls.length, model:'mock'}});
      }
      if (url.startsWith(base + 'api/')) return route.fulfill({json:{user:null,messages:[]}});
      return route.continue();
    });
    await page.goto(base + 'learn.html#lesson=J08&step=learn');
    const ask = page.getByRole('button',{name:'问星伴',exact:true});
    const field = page.locator('#coach-question');
    const quote = page.locator('#coach-snippet');
    async function select(selector) {
      const block = page.locator(selector).first();
      await block.scrollIntoViewIfNeeded();
      const selected = await block.evaluate(el => {
        const selection = getSelection();
        selection.selectAllChildren(el);
        return selection.toString().trim();
      });
      assert.ok(selected);
      if (mobile) await ask.tap(); else await ask.click();
      assert.equal(await quote.textContent(), selected);
      assert.equal(await page.locator('#coach-sheet').isVisible(), mobile);
      return selected;
    }
    const selected = await select('.reading-goal');
    assert.equal(calls.length, 0);
    await field.press('Enter');
    await page.getByText('请求失败，请重试。').waitFor();
    assert.equal(await quote.textContent(), selected);
    await page.locator('#coach-form button').click();
    await page.getByText('模拟答复 2').waitFor();
    assert.deepEqual(calls[0], calls[1]);
    assert.equal(calls[0].pointId,'J08');
    assert.ok(calls[0].message.endsWith(selected));
    assert.equal(await quote.textContent(),'');
    await field.fill('为什么这样写？');
    await page.locator('#close-coach').click();
    await page.locator('[data-step=practice]').click();
    const code = await select('.example-code');
    assert.equal(await field.inputValue(),'为什么这样写？');
    await field.press('Enter');
    await page.getByText('模拟答复 3').waitFor();
    assert.equal(calls[2].step,'practice');
    assert.ok(calls[2].message.startsWith('为什么这样写？'));
    assert.ok(calls[2].message.endsWith(code));
    assert.equal(calls[2].code,'');
    assert.equal(calls[2].output,'');
    await page.locator('#close-coach').click();
    await select('.example-code');
    await page.locator('#remove-quote').click();
    assert.equal(await field.evaluate(el => el.required),true);
    await page.locator('#close-coach').click();
    await select('.example-code');
    await page.locator('#close-coach').click();
    await page.locator('[data-step=check]').click();
    assert.equal(await quote.textContent(),'');
    assert.equal(calls.length,3);
    await page.close();
  }
  console.log('Quoted coach questions: desktop and mobile, draft, privacy, retries, cancel and step switch passed.');
} finally { await browser.close(); }
