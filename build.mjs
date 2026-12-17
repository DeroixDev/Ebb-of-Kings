// Baut src/ und seite/ nach docs/. Aufruf: npm install, dann npm run build
import{build}from'esbuild';import{copyFileSync}from'node:fs';
await build({entryPoints:['src/ui.js'],bundle:true,minify:true,format:'iife',outfile:'docs/spiel.js',legalComments:'eof',logLevel:'warning'});
for(const f of['index.html','stil.css'])copyFileSync('seite/'+f,'docs/'+f);
console.log('docs/ ist fertig');
