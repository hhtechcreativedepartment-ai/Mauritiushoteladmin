import type { ContentPage, ContentSection, FooterColumn, GlobalSection, MediaAsset, NavigationEntry, SectionKind } from "@/types/content";

const section = (id: string, name: string, type: SectionKind, order: number, heading = name): ContentSection => ({
  id, name, type, order, heading, eyebrow: "Mauritius Holidays", body: `Manage the audited ${name.toLowerCase()} content for the customer website.`, enabled: true,
  ...(type === "hero" ? { mediaId: "media-logo", buttonLabel: "Discover Mauritius", buttonUrl: "/hotels" } : {}),
});

const homeSections: ContentSection[] = [
  section("home-hero", "Hero", "hero", 1, "Your Mauritius holiday starts here"),
  section("home-categories", "Holiday Categories", "cards", 2, "Find your perfect Mauritius holiday"),
  section("home-hotels", "Featured Hotels", "hotel-grid", 3, "Handpicked Mauritius hotels"),
  section("home-trust", "Why Book With Us", "facts", 4, "Travel with confidence"),
  section("home-reviews", "Customer Reviews", "reviews", 5, "Loved by our travellers"),
  section("home-explore", "Explore Mauritius", "cards", 6, "Experience more of the island"),
  section("home-newsletter", "Newsletter", "form", 7, "Mauritius inspiration, delivered"),
];
const homeItems:Record<string,ContentSection["items"]>={"home-hero":["Le Morne Beach","Mauritius Lagoon","Luxury Resort"].map((title,index)=>({id:`hero-slide-${index+1}`,title,subtitle:"Mauritius Holidays",body:"Approved hero message",mediaId:index===0?"media-logo":undefined,link:"/quote",enabled:true})),"home-categories":["All Inclusive","Honeymoon","Family Holidays","Weddings","Golf Holidays","Twin Centre"].map((title,index)=>({id:`category-${index+1}`,title,subtitle:"Explore holidays",body:"Computed hotel count",relationId:title.toLowerCase().replaceAll(" ","-"),link:`/holidays/${title.toLowerCase().replaceAll(" ","-")}`,enabled:true})),"home-hotels":["Veranda Grand Baie","Long Beach","LUX* Belle Mare","Maritim Resort & Spa","Heritage Awali","The Residence"].map((title,index)=>({id:`featured-${index+1}`,title,subtitle:"Half Board",body:"Curated homepage hotel",value:`£${1299+index*100}`,relationId:title.toLowerCase().replaceAll(" ","-"),link:"/hotels",enabled:true})),"home-trust":["Fully Protected","Tailor-Made Packages","Mauritius Specialists","Outstanding Service","Best Price Guarantee","No Booking Fees","In-Resort Support","Award Winning"].map((title,index)=>({id:`trust-${index+1}`,title,subtitle:"Verified claim",body:"Evidence and approval required before publication.",enabled:true})),"home-reviews":["Perfect honeymoon","Helpful family planning","Amazing Mauritius experience","Excellent service"].map((title,index)=>({id:`review-${index+1}`,title,subtitle:`Featured reviewer ${index+1}`,body:"Approved review excerpt with consent and source reference.",value:"5",enabled:true})),"home-explore":["Beaches & Lagoons","Climate & Weather","Spa & Wellness","Culture & History","Cuisine & Dining","Activities"].map((title,index)=>({id:`explore-${index+1}`,title,subtitle:"Island guide topic",body:"Destination content summary.",link:"/explore",enabled:true})),"home-newsletter":[{id:"newsletter-form",title:"Get Exclusive Mauritius Offers",subtitle:"Newsletter signup",body:"Subscribe for travel inspiration and exclusive discounts.",value:"Subscribe",enabled:true}]};
homeSections.forEach(section=>{section.items=homeItems[section.id];section.settings=section.id==="home-hero"?{rotationSeconds:7,showSearch:true,showTrustBar:true,primaryCta:"Get Your Free Quote",secondaryCta:"Explore Hotels"}:section.id==="home-hotels"?{selectionMode:"curated",showPrice:true,showBadge:true}:section.id==="home-reviews"?{aggregateScore:"4.9",reviewSource:"Trustpilot",consentRequired:true}:section.id==="home-newsletter"?{consentText:"I agree to receive marketing emails.",successMessage:"Thank you for subscribing."}:{};});

const definitions: Array<[string,string,string,string,Array<[string,SectionKind]>]> = [
  ["home","Home","/","Marketing landing",[["Hero","hero"],["Holiday Categories","cards"],["Featured Hotels","hotel-grid"],["Why Book With Us","facts"],["Customer Reviews","reviews"],["Explore Mauritius","cards"],["Newsletter","form"]]],
  ["hotels","Hotels","/hotels","Hotel listing",[["Hotels Listing","hotel-grid"]]],
  ["hotel-detail","Hotel Detail","/hotels/[slug]","Hotel detail",[["Hotel Gallery Hero","hero"],["Highlights","facts"],["Overview","text"],["Accommodation","cards"],["Dining & Board","cards"],["Facilities","facts"],["Wellness","text"],["Gallery","gallery"],["Price Guide","cards"],["Related Hotels","hotel-grid"],["Quote Form","form"]]],
  ["holiday-category","Holiday Category","/holidays/[category]","Category landing",[["Category Hero","hero"],["Introduction","text"],["Included Features","facts"],["Related Hotels","hotel-grid"],["Other Categories","cards"]]],
  ["offers","Offers","/offers","Promotions",[["Offers Hero","hero"],["Promotions","cards"],["Hotel Deals","hotel-grid"],["Why Book","facts"],["Featured Offer","cta"],["Closing CTA","cta"]]],
  ["explore","Explore Mauritius","/explore","Destination guide",[["Explore Hero","hero"],["Quick Facts","facts"],["Destination Introduction","text"],["Destination Topics","cards"],["Practical Information","facts"],["Closing CTA","cta"]]],
  ["why-us","Why Us","/why-us","Trust and service",[["Why Us Hero","hero"],["Introduction","text"],["Benefits","cards"],["Protection","facts"],["Service","cards"],["Customer Journey","facts"],["Reviews","reviews"],["Closing CTA","cta"]]],
  ["about","About","/about","Company story",[["About Hero","hero"],["Statistics","facts"],["Company Story","text"],["Values","cards"],["Team","cards"],["Milestones","facts"],["Accreditations","facts"],["Closing CTA","cta"]]],
  ["contact","Contact","/contact","Contact and enquiry",[["Contact Hero","hero"],["Contact Channels","cards"],["Contact Form","form"],["FAQs","text"],["Office Map","text"]]],
  ["quote","Quote","/quote","Quote enquiry",[["Quote Hero","hero"],["Trip Details","form"],["Preferences","form"],["Customer Details","form"],["Trust Indicators","facts"]]],
  ["terms","Terms & Conditions","/terms","Legal page",[["Introduction","legal"],["Quotes & Availability","legal"],["Payments","legal"],["Changes & Cancellations","legal"],["Contact","legal"]]],
  ["privacy","Privacy Policy","/privacy","Legal page",[["Introduction","legal"],["Information Collection","legal"],["Information Use","legal"],["Information Sharing","legal"],["Your Rights","legal"]]],
  ["atol","ATOL Protection","/atol","Legal page",[["Introduction","legal"],["What ATOL Means","legal"],["Before You Book","legal"],["CAA Information","legal"]]],
];

export const contentPages: ContentPage[] = definitions.map(([id,title,route,template,sections], pageIndex) => ({
  id, title, route, template, status: pageIndex === 8 ? "review" : pageIndex === 12 ? "draft" : "published", updatedAt: pageIndex < 3 ? "22 Jul 2026" : "18 Jul 2026", updatedBy: pageIndex % 2 ? "Amira Patel" : "Maya Shah",
  sections: id === "home" ? homeSections : sections.map(([name,type], index) => section(`${id}-${index + 1}`, name, type, index + 1)),
  seo: { title: `${title} | Mauritius Holidays Direct`, description: `Explore ${title.toLowerCase()} information from Mauritius Holidays Direct.`, canonical: route.includes("[") ? "" : `https://www.mauritiusholidaysdirect.co.uk${route === "/" ? "" : route}`, noIndex: false },
}));

export const mediaAssets: MediaAsset[] = [
  { id:"media-logo", name:"Mauritius Holidays Direct logo", kind:"image", src:"/brand/mauritius-holidays-direct-logo.webp", size:"5.5 KB", dimensions:"305 × 72", alt:"Mauritius Holidays Direct", rights:"approved", usage:4, updatedAt:"22 Jul 2026" },
  { id:"media-parent", name:"Tropical Holidays Direct logo", kind:"image", src:"/brand/tropical-holidays-direct-logo.png", size:"8.1 KB", dimensions:"131 × 85", alt:"Tropical Holidays Direct", rights:"approved", usage:1, updatedAt:"22 Jul 2026" },
  { id:"media-trustpilot", name:"Trustpilot rating strip", kind:"image", src:"/brand/trustpilot-rating.webp", size:"3.7 KB", dimensions:"Rating strip", alt:"Trustpilot rating", rights:"review", usage:2, updatedAt:"20 Jul 2026" },
  { id:"media-atol", name:"ATOL protection badge", kind:"image", src:"/brand/atol-badge.webp", size:"60.5 KB", dimensions:"Badge artwork", alt:"ATOL protected", rights:"expiring", usage:2, updatedAt:"18 Jul 2026" },
  { id:"media-video", name:"Mauritius destination film", kind:"video", size:"24.8 MB", alt:"Island destination overview", rights:"review", usage:1, updatedAt:"17 Jul 2026" },
  { id:"media-terms", name:"Booking terms summary", kind:"document", size:"182 KB", alt:"Booking terms PDF", rights:"approved", usage:1, updatedAt:"15 Jul 2026" },
];

export const navigationEntries: NavigationEntry[] = ["Home|/","Hotels|/hotels","Holidays|/holidays/all-inclusive","Offers|/offers","Explore|/explore","Why Us|/why-us","About|/about","Contact|/contact"].map((value,index) => { const [label,destination]=value.split("|"); return { id:`nav-${index+1}`,label,destination,enabled:true,order:index+1 }; });
export const footerColumns: FooterColumn[] = [
  { id:"footer-explore",title:"Explore",enabled:true,order:1,links:[{id:"f1",label:"Hotels",destination:"/hotels"},{id:"f2",label:"Offers",destination:"/offers"},{id:"f3",label:"Explore Mauritius",destination:"/explore"}]},
  { id:"footer-company",title:"Company",enabled:true,order:2,links:[{id:"f4",label:"Why Us",destination:"/why-us"},{id:"f5",label:"About",destination:"/about"},{id:"f6",label:"Contact",destination:"/contact"}]},
  { id:"footer-legal",title:"Legal",enabled:true,order:3,links:[{id:"f7",label:"Terms",destination:"/terms"},{id:"f8",label:"Privacy",destination:"/privacy"},{id:"f9",label:"ATOL",destination:"/atol"}]},
];
export const globalSections: GlobalSection[] = [
  {id:"global-header",name:"Website Header",placement:"All public pages",description:"Brand strip, primary navigation, holidays menu, phone and quote CTA.",enabled:true,status:"published"},
  {id:"global-footer",name:"Website Footer",placement:"All public pages",description:"Brand, protection artwork, navigation columns, contacts and legal row.",enabled:true,status:"published"},
  {id:"global-chat",name:"Chatbot Widget",placement:"All public pages",description:"Delayed launcher, quick replies and telephone handoff.",enabled:true,status:"review"},
  {id:"global-trust",name:"Trust & Protection Strip",placement:"Conversion pages",description:"Approved service statements and protection artwork.",enabled:true,status:"review"},
];
