import Image from "next/image"
import { assetPath } from "@/lib/asset-path"

const guides: Record<string, [string,string,string,string,string,string?]> = {
  "facial-and-skin": [
    "Clean-up or facial before an event?",
    "If you want a quick refresh, ask what the clean-up includes and how long it takes. For a facial, ask the salon to name each step, the products used and the price of any optional add-ons.",
    "Give the event date before choosing a time. Mention past reactions and products you already use. If a product has irritated your skin before, check its ingredients with the salon before the appointment.",
    "/salon-services/skin-facial-care.jpg","Close-up of a facial treatment"
  ],
  "hair-styling-and-makeup": [
    "How to plan a look around your outfit",
    "Bring a photo of the neckline and jewellery, plus a front and back view of a hairstyle you like. A high collar can catch loose curls. A low bun can compete with a dupatta pin. Plan where each piece will sit.",
    "Start with the time you need to leave. Ask the artist to work backwards through hair, makeup, dressing and final checks. Confirm whether lashes, hair padding, draping and travel are separate charges.",
    "/salon-services/hair-styling.jpg","Long hair styled in layers","Indian occasion hairstyles and makeup"
  ],
  "waxing-and-body-care": [
    "What counts as full-body waxing?",
    "Ask for a list of areas in the quote. Some menus price arms, legs, underarms and the back separately. Confirm the kind of wax, the time required and the total before adding another area.",
    "Skip waxing on sunburned or very sensitive skin. If you use a retinoid or have recently taken isotretinoin, check with your dermatologist before booking. Ask the salon what aftercare applies to the area you choose.",
    "/salon-services/waxing-body-care.jpg","Salon waxing service"
  ],
  "pedicure-and-massage": [
    "What to check before a pedicure",
    "Tell the salon whether you need existing polish removed, nail shaping, a new colour or a massage. Ask how much time is reserved for each step and whether drying time is included.",
    "Ask how the foot bath and tools are cleaned between appointments. The American Academy of Dermatology advises against shaving your lower legs during the 24 hours before a pedicure.",
    "/salon-services/pedicure-massage.jpg","Foot care during a salon pedicure"
  ],
  "light-makeup": [
    "What does a natural finish mean to you?",
    "Pick two features you want to keep visible, such as your freckles and natural brow shape. Then choose one feature to define, such as your eyes or lips. This gives the artist a clearer brief than a filtered photo.",
    "For a daytime event, look at the finish near a window. Check the colour along your jaw and ask which lip shade to carry for touch-ups.",
    "/salon-services/makeup.jpg","A soft makeup finish","Indian natural daytime makeup"
  ],
  "party-makeup": [
    "Daylight or evening lighting?",
    "If the event starts outdoors and ends in a reception hall, share both settings with your artist. Choose one feature to emphasise and check the result in a phone photo with and without flash.",
    "For a dinner, ask about lip touch-ups. For dancing, check how your hair will be secured and whether extra pins or lashes are included.",
    "/figma-packages/party-makeup.png","Evening makeup reference","Indian evening party makeup"
  ],
  "bridal-makeup": [
    "Build your wedding morning timeline",
    "Start with the earliest time the photographer needs you dressed. Subtract travel time, then reserve time for jewellery, flowers, veil pins and saree adjustments. Ask the artist how much preparation time to add before that.",
    "For two ceremonies, list what changes between them. A lip colour change and a complete hairstyle change need different schedules. Ask for a written quote covering the trial, travel, draping and second look.",
    "/salon-services/bridal-occasion.jpg","Bridal hair and makeup with jewellery","South Indian bridal hair flowers makeup"
  ],
  "engagement-makeup": [
    "Plan for close-up ring photos",
    "Bring your outfit colour and a photo of your jewellery. Decide whether you prefer a soft eye or a stronger lip, then check how the look appears in the lighting planned for your ceremony.",
    "If you will change outfits, ask the artist whether a quick adjustment is practical. Confirm when you need to be ready for portraits and whether hairstyling is part of the quote.",
    "/figma-packages/engagement-makeup.png","Engagement makeup inspiration","Indian engagement makeup and hairstyles"
  ],
  "special-hairstyles": [
    "Will the style work with your hair?",
    "Share a recent photo of your hair from the back and describe its natural texture. If you want a fuller braid or bun, ask whether padding, extensions or flowers are required and who supplies them.",
    "Bring your hair accessories to the appointment. Ask when to wash your hair, and let the stylist know where your veil or dupatta will be pinned.",
    "/salon-services/hair-styling.jpg","Long styled hair","Indian braided bun with flowers"
  ],
  "baby-shower-makeup": [
    "Plan a comfortable ceremony look",
    "Tell the artist how long you expect to sit and whether you would like breaks. Share your saree shade, blouse neckline and flower choices so the hairstyle and makeup work together.",
    "Confirm the ready time, dressing location and any travel charge. Ask for separate prices for hair, makeup and saree draping so you can choose only what you need.",
    "/figma-packages/baby-shower-makeup.png","Baby shower makeup inspiration","Indian baby shower saree styling"
  ],
  "beautician": [
    "How to compare training batches",
    "Ask for a sample timetable. For each technique, check whether you watch a demonstration, practise it yourself and receive feedback. Ask who provides models and whether you need your own kit.",
    "Teaching is available in Kannada, English, Hindi and Telugu. Confirm the language and timings for your batch. Compare total costs by adding any kit, exam, travel and accommodation charges to the course fee.",
    "/beautician-students.png","Students in a practical beautician class"
  ],
  "saree": [
    "Recorded class or in-person workshop?",
    "Choose the ?499 recorded class if you want to replay each folding step as you practise. Ask about access duration and how to get help with a difficult pleat.",
    "The ?1,499 one-day workshop is in Kengeri. Before travelling, confirm the venue, date and what to bring. Ask whether you can practise on your own saree and have the pleats checked before packing it.",
    "/royal-pleat.webp","Folded gold silk pleats with a woven border","Silk saree pre pleating box folding"
  ]
}

export function ServiceGuide({id}:{id:string}) {
  const guide = guides[id]
  if (!guide) return null
  const [title,first,second,image,alt,search] = guide
  const aad = id === "waxing-and-body-care" ? "skin-care-basics/hair/how-to-wax" : id === "pedicure-and-massage" ? "nail-care-secrets/basics/pedicures/manicure-pedicure-safety" : ""
  return <article className="rb-article">
    <Image src={assetPath(image)} alt={alt} width={640} height={800} sizes="(max-width:767px) 90vw, 34vw"/>
    <div><h2>{title}</h2><p>{first}</p><p>{second}</p>
      {search && <a href={"https://www.pinterest.com/search/pins/?q="+encodeURIComponent(search)} target="_blank" rel="noopener noreferrer">Browse references on Pinterest ?</a>}
      {aad && <a href={"https://www.aad.org/public/everyday-care/"+aad}>American Academy of Dermatology guidance ?</a>}
    </div>
  </article>
}
