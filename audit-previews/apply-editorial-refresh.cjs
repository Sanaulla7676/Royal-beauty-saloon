const fs=require('fs'),path=require('path'),base=process.cwd();
function edit(file,fn){const p=path.join(base,file),a=fs.readFileSync(p,'utf8'),b=fn(a);fs.writeFileSync(p,b,'utf8');console.log(file,a===b?'NO CHANGE':'UPDATED');}
edit('app/globals.css',s=>{
const pairs=[['#FDFBD5','#FAF7F2'],['#0a0a0a','#1C1917'],['#CD8B09','#8A6228'],['#765000','#79551F'],['#FDFEAD','#F2ECE1'],['#6b7280','#655D53'],['#FEF36C','#E9DFD0'],['#FCC724','#DED3C3']];
for(const [a,b] of pairs)s=s.split(a).join(b);return s;
});
edit('components/heritage-section.tsx',s=>{
s=s.replace('text-xs tracking-[0.4em] uppercase text-background/70 mb-6 block','text-sm tracking-[0.12em] text-background/80 mb-6 block');
s=s.replace('Royal Beauty brings salon care and beauty education together. Explore the online Saree Pre-Pleating Master Class for ₹499 or enquire about the Professional Beautician Course for ₹29,999.','A considered space for personal beauty services and skill-building. Explore the salon services or learn more about the academy programmes.');
const a=s.indexOf('            <div className="flex flex-wrap justify-center gap-12 lg:gap-20">'),b=s.indexOf('            </div>\n          </motion.div>',a);
if(a>=0&&b>=0)s=s.slice(0,a)+'            <a href="#salon-services" className="inline-flex items-center justify-center border-b border-background/70 pb-2 text-sm tracking-wide text-background hover:border-primary hover:text-primary transition-colors">Explore Royal Beauty <span aria-hidden="true" className="ml-2">↗</span></a>\n'+s.slice(b+'            </div>\n'.length);
return s;
});
edit('components/collection-grid.tsx',s=>s.replace('Explore the service areas below and contact Royal Beauty to confirm availability, pricing and appointment details.','A considered selection of salon services, from everyday care to special occasions.'));
edit('components/product-card.tsx',s=>s.replace('          <p className="text-sm text-muted-foreground tracking-wide">Enquire on WhatsApp</p>\n',''));
edit('components/new-homepage-sections.tsx',s=>{
s=s.replace('import Image from "next/image"','import Image from "next/image"\nimport { useState } from "react"');
s=s.replace(/      <span className=\{[\s\S]*?\{eyebrow\}[\s\S]*?<\/span>\s*/,'');
s=s.replace('{ title: "₹499", detail: "Online Saree Pre-Pleating Master Class" },','{ title: "Recorded learning", detail: "Online saree pre-pleating lessons" },');
s=s.replace('{ title: "₹29,999", detail: "Professional Beautician Course" },','{ title: "Three batch options", detail: "Morning, afternoon and evening" },');
s=s.replace('{ title: "Three batch options", detail: "Morning, afternoon and evening" },\n    { title: "PG availability", detail: "Ask whether accommodation is included in the fee" },','{ title: "Included learning", detail: "Saree draping course with the professional programme" },\n    { title: "Accommodation", detail: "PG option available; confirm separate charges" },');
s=s.replace('<span className="font-serif text-2xl text-primary/80">0{index + 1}</span>','<span className="mt-2 h-px w-5 shrink-0 bg-primary/80" aria-hidden="true" />');
s=s.replace('<span className="font-serif text-3xl text-primary-contrast">0{index + 1}</span>','<span className="block h-px w-8 bg-primary-contrast/70" aria-hidden="true" />');
s=s.replace(/        <div className="mb-9 inline-flex[\s\S]*?Course duration to be confirmed[\s\S]*?<\/div>\s*/,'');
s=s.replace(/        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">[\s\S]*?These are enrolment checkpoints,[\s\S]*?<\/p>\s*/,'');
s=s.replace('<span className="text-xs text-primary-contrast tabular-nums">0{index + 1}</span>','<span className="mt-2 h-px w-4 shrink-0 bg-primary-contrast" aria-hidden="true" />');
s=s.replace(/          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">[\s\S]*?This topic list belongs to the online[\s\S]*?<\/p>\s*/,'');
s=s.replace('Explore the service areas at a glance. These are illustrative images, not before-and-after claims or a portfolio of completed Royal Beauty client work.','A visual guide to the kinds of beauty services available at the studio.');
s=s.replace(/        <p className="mt-8 text-xs sm:text-sm leading-relaxed text-muted-foreground">[\s\S]*?Royal Beauty's own salon transformations[\s\S]*?<\/p>\s*/,'');
s=s.replace('Upcoming workshop dates, subjects and fees have not been confirmed in the current course details.','Ask the academy for the next available date, workshop topic and fee.');
const ts=s.indexOf('export function CustomerStudentTestimonials() {'),te=s.indexOf('/* 15. Frequently Asked Questions */',ts);
if(ts>=0&&te>=0){const t=[
'export function CustomerStudentTestimonials() {',
'  const steps = [',
'    { title: "Tell us what you need", detail: "Share the salon service or learning goal you have in mind." },',
'    { title: "Discuss the details", detail: "Confirm availability, course format, timings and any costs before making a decision." },',
'    { title: "Choose your next step", detail: "Proceed once the service or programme details are clear." },',
'  ]',
'  return (',
'    <section className="bg-secondary/55 px-6 lg:px-8 py-20 lg:py-28">',
'      <div className="mx-auto max-w-7xl">',
'        <SectionHeading title="A clear conversation comes first." description="Get the details you need before booking a service or choosing a learning programme." />',
'        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">',
'          {steps.map((step) => <div key={step.title} className="border-t border-border pt-6"><span className="block h-px w-8 bg-primary mb-6" aria-hidden="true" /><h3 className="font-serif text-2xl">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.detail}</p></div>)}',
'        </div>','      </div>','    </section>','  )','}',''
].join('\n');s=s.slice(0,ts)+t+s.slice(te);}
const fs=s.indexOf('export function RoyalBeautyFaq() {'),fe=s.indexOf('/* 16. Final Conversion',fs);
if(fs>=0&&fe>=0){const faq=[
'export function RoyalBeautyFaq() {',
'  const groups = [',
'    { title: "Salon & bookings", items: [',
'      { question: "How do I book a salon service?", answer: "Send an enquiry through WhatsApp with the service you are interested in. The team can confirm availability and appointment timing." },',
'      { question: "Can I confirm the service and price before booking?", answer: "Contact Royal Beauty to discuss the service, current pricing and appointment details before confirming." },',
'    ] },',
'    { title: "Saree pre-pleating class", items: [',
'      { question: "What is included in the online class?", answer: "The advertised learning includes recorded HD lessons, a bonus draping video, learning materials, notes, tips, business knowledge and a certificate after successful completion." },',
'      { question: "What techniques are covered?", answer: "Topics include hanger, box, semi and single-pleat folding, bubble pleats, folding with or without measurements, tips and drape customisation." },',
'    ] },',
'    { title: "Professional beautician course", items: [',
'      { question: "What batch options and accommodation are available?", answer: "Morning, afternoon and evening batches are advertised, along with PG accommodation availability. Confirm current slots and whether accommodation charges are separate." },',
'      { question: "What should I confirm before enrolling?", answer: "Ask for the written syllabus, course duration, practical-training format, next batch date, certification details and any additional charges." },',
'    ] },',
'  ]',
'  return (',
'    <section className="px-6 lg:px-8 py-20 lg:py-28">',
'      <div className="mx-auto max-w-5xl">',
'        <SectionHeading title="A few useful answers." description="Choose a topic to find the information you need." />',
'        <div className="space-y-8">',
'          {groups.map((group) => <div key={group.title}><h3 className="font-serif text-2xl mb-3">{group.title}</h3><div className="border-t border-border">{group.items.map((faq) => <details key={faq.question} className="group border-b border-border"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left"><span className="font-serif text-lg sm:text-xl">{faq.question}</span><span className="text-xl text-primary-contrast transition-transform duration-300 group-open:rotate-45">+</span></summary><p className="max-w-3xl pb-5 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}</div></div>)}',
'        </div>','      </div>','    </section>','  )','}',''
].join('\n');s=s.slice(0,fs)+faq+s.slice(fe);}
return s;
});
