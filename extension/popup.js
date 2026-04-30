const status=document.getElementById('status');
chrome.storage.local.get(['sessionActive'],({sessionActive})=>status.textContent=sessionActive?'Recording is ON':'No active session');
document.getElementById('stop').onclick=()=>chrome.storage.local.set({sessionActive:false});
document.getElementById('save').onclick=()=>chrome.tabs.query({active:true,currentWindow:true},(tabs)=>console.log('save-now',tabs[0]?.url));
