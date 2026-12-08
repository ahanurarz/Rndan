const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/label.html');await p.pdf({path:'Label_Box_Donatsu_A4.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});
await p.setViewportSize({width:820,height:1160});await p.screenshot({path:'/tmp/claude-0/s/341983081765/scratchpad/lbl.png',fullPage:true});await b.close()})();
