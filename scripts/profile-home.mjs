import { chromium, devices } from "playwright";
import { existsSync } from "node:fs";
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await chromium.launch({
  executablePath: existsSync(chrome) ? chrome : undefined,
});
try {
  const context = await browser.newContext(devices["iPhone 13"]);
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 85000,
    uploadThroughput: 35000,
  });
  const scripts = new Map();
  cdp.on("Network.responseReceived", ({ type, requestId, response }) => {
    if (type === "Script")
      scripts.set(requestId, { url: response.url, bytes: 0 });
  });
  cdp.on("Network.loadingFinished", ({ requestId, encodedDataLength }) => {
    if (scripts.has(requestId))
      scripts.get(requestId).bytes = encodedDataLength;
  });
  await page.addInitScript(() => {
    window.mobinaMetrics = { cls: 0, lcp: 0, long: [] };
    for (const type of ["largest-contentful-paint", "layout-shift", "longtask"])
      new PerformanceObserver((list) => {
        for (const item of list.getEntries()) {
          if (type === "largest-contentful-paint")
            window.mobinaMetrics.lcp = item.startTime;
          if (type === "layout-shift" && !item.hadRecentInput)
            window.mobinaMetrics.cls += item.value;
          if (type === "longtask")
            window.mobinaMetrics.long.push(item.duration);
        }
      }).observe({ type, buffered: true });
  });
  await page.goto(process.argv[2] || "http://127.0.0.1:3187/", {
    waitUntil: "networkidle",
  });
  const metrics = await page.evaluate(() => window.mobinaMetrics);
  console.log(
    JSON.stringify(
      {
        metrics,
        scriptBytes: [...scripts.values()].reduce((s, r) => s + r.bytes, 0),
        scripts: [...scripts.values()],
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
