const sensitive = [/bank/i,/payment/i,/signin|login|password/i,/health|medical/i];
const safe = (url)=>!sensitive.some((r)=>r.test(url));
chrome.tabs.onUpdated.addListener(async (_id, info, tab)=>{
  if(info.status!=='complete' || !tab.url || tab.incognito || !safe(tab.url)) return;
  const { sessionActive, token } = await chrome.storage.local.get(['sessionActive','token']);
  if(!sessionActive || !token) return;
  fetch('https://YOUR_BACKEND/api/extension/track',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`},body:JSON.stringify({url:tab.url,title:tab.title,timestamp:new Date().toISOString(),domain:new URL(tab.url).hostname})});
});
