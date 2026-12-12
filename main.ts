({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env)
f=require('fs')
n=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(''+f.readFileSync(i+'/'+n)).replace(/^.*\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))
