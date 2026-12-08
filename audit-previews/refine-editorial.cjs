const fs=require('fs');
const p='components/new-homepage-sections.tsx'; let s=fs.readFileSync(p,'utf8');
s=s.replace('import { useState } from "react"\n','');
s=s.replace('      className="max-w-3xl mb-12 lg:mb-16"','      aria-label={eyebrow}\n      className="max-w-3xl mb-12 lg:mb-16"');
s=s.replaceAll('uppercase','').replaceAll('tracking-[0.25em]','tracking-[0.1em]').replaceAll('tracking-[0.3em]','tracking-[0.1em]').replaceAll('tracking-[0.22em]','tracking-[0.1em]').replaceAll('tracking-[0.18em]','tracking-[0.08em]').replaceAll('tracking-[0.17em]','tracking-[0.08em]').replaceAll('text-[10px]','text-xs');
s=s.replace('Review these important details with the academy before joining the ₹29,999 Professional Beautician Course.','Review these important details with the academy before joining the Professional Beautician Course.');
s=s.replace('The ₹499 online master class focuses on saree pre-pleating techniques. The professional beautician course is separately advertised with a complimentary saree draping course.','Learn saree pre-pleating techniques online, or ask about the separate complimentary draping course included with the professional programme.');
fs.writeFileSync(p,s);
const css='app/globals.css'; let c=fs.readFileSync(css,'utf8'); c=c.replace('@apply bg-background text-foreground;','@apply bg-background text-foreground;\n    line-height: 1.55;'); fs.writeFileSync(css,c);
