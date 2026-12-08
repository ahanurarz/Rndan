const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/label_trial.html');await p.waitForTimeout(300);await p.pdf({path:'Label_Box_Donatsu_Trial_Marinasi.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});await b.close()})();
