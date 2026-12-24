import f from'fs'
let q='/input/',n=f.readdirSync(q)[0],s=f.readFileSync(q+n)+'',k=r=>(r.split`\t`[1]||'').replace(/\d+/g,m=>m.replace(/^0+/,'').padStart(999,0))
f.writeFileSync('/output/'+n.slice(0,-2)+'out',s?s.split`\n`.filter(r=>r).sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join`\n`+'\n':'')
