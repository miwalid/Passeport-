import{build}from'esbuild';import fs from'node:fs';import path from'node:path';
const mime={'.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.jpg':'image/jpeg'};
function data(url){const file=path.join('dist',url.split('?')[0]);if(!fs.existsSync(file))throw Error('Missing '+url);return 'data:'+(mime[path.extname(file)]||'application/octet-stream')+';base64,'+fs.readFileSync(file).toString('base64')}
let css=fs.readFileSync('dist/style.css','utf8').replace(/url\(['"]?(\.\/[^)'"\s]+)['"]?\)/g,(_,u)=>'url("'+data(u)+'")');
const b=await build({entryPoints:['main.tsx'],bundle:true,format:'iife',minify:true,write:false,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}});
let js=b.outputFiles[0].text.replace(/(["'])(\.\/(?:art\/[^"']+|home\.png|logo-passeport\.webp|icon-512\.png))\1/g,(_,q,u)=>JSON.stringify(data(u)));
let html='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>رحلة حول العالم</title><link rel="icon" href="'+data('./icon-512.png')+'"><style>'+css+'</style><script>'+fs.readFileSync('config.js','utf8')+'</script></head><body><div id="root"></div><script>'+js.replace(/<\/script/gi,'<\\/script')+'</script></body></html>';
fs.writeFileSync('../deliverable/PASSEPORT.html',html);console.log('HTML exported',html.length);
