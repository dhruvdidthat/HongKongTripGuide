// Each record follows its original itinerary leg when the traveller reorders the route.
const meals=[
["0", "4", "09:25", "Breakfast", "Classic", "Ho Hung Kee", "T1 arrivals L5 HKG", "85", "Prawn wontons in clear broth. Take a small bowl before the A21. If immigration takes longer, go straight to lunch."],
["0", "6", "12:10", "Lunch", "Must try", "One Dim Sum", "209A Tung Choi Street Prince Edward", "100", "Try har gow, siu mai and a steamed barbecue pork bun. Start with two baskets if solo. Lift the lid only when the camera is ready for shot 13."],
["0", "7", "15:50", "Snack", "Street", "Cheung Hing Kee", "48 Lock Road Tsim Sha Tsui", "45", "Sheng jian bao • pan-fried soup buns. Vent the hot filling first. Skip the queue after 16:00 to keep the waterfront walk."],
["0", "10", "17:05", "Snack", "Street", "Mammy Pancake", "Kowloon Point Star Ferry Pier Salisbury Road", "35", "Gai daan jai • crisp egg waffle with soft centres. Ask for original. Choose this instead of the buns and check the sailing first."],
["0", "14", "19:00", "Dinner", "Must try", "Yat Lok", "34–38 Stanley Street Central", "140", "Roast goose over rice. Leave the wheel by 18:30 and walk into Central. Check last orders and availability. This replaces the first hour of the carnival."],
["0", "14", "19:10", "Dinner", "Street", "Central Harbourfront carnival stalls", "Central Harbourfront Event Space", "90", "Stay inside the event for a hot snack plate and grilled corn if available. Vendors change. Admission is separate."],
["1", "0", "07:10", "Breakfast", "Famous café", "Kam Wah Cafe", "45–47 Bute Street Mong Kok", "50", "Bo lo yau • warm pineapple bun with a slab of cold butter. Order hot milk tea. Go straight to Prince Edward station afterwards."],
["1", "7", "11:50", "Lunch", "Classic", "Po Lin Monastery", "Ngong Ping Lantau", "70", "Ask for the vegetarian snack counter. Try a savoury bean-curd roll and silky tofu pudding. Check service before the 12:35 bus stop."],
["1", "10", "13:45", "Snack", "Street", "Tai O Market Street", "Tai O Market Street", "35", "Look for jumbo fish balls or grilled squid. Ask for sauce on the side. Get permission before filming the vendor for shot 22."],
["1", "10", "14:00", "Sweet", "Street", "Tai O Bakery", "66 Kat Hing Street Tai O", "25", "Try a freshly fried sugar doughnut or mango mochi if available. One small snack is enough before the bridge shoot. Leave by 15:00."],
["1", "15", "17:30", "Dinner", "Classic", "Food Republic", "Citygate Outlets L7 shop 704 Tung Chung", "85", "Look for char siu with soy sauce chicken and rice. If doing the full shopping loop, eat around 19:05 and take a later train."],
["2", "0", "06:20", "Breakfast", "Bakery", "Bakehouse Tung Chung", "Citygate G19 Tung Chung", "40", "Pick up a plain croissant or loaf on the 15th while at Citygate. Eat at the hotel on opening day. Keep the early departure for your WSDM badge."],
["2", "2", "12:00", "Lunch", "Local favourite", "Din Tai Fung", "Shop 25 B2 Langham Place Mong Kok", "115", "Try xiao long bao and cucumber salad if skipping the conference buffet. This is a Taiwanese restaurant. Leave the queue if you cannot return before 13:30."],
["2", "2", "12:45", "Sweet", "Street", "Ki Tsui", "135 Fa Yuen Street Mong Kok", "30", "Pick a walnut cookie or a traditional chicken biscuit. Check for pork fat or nuts. Go only if lunch was quick and your poster slot allows."],
["2", "5", "21:25", "Dinner", "Street", "Fei Jie", "Shop 4A 55 Dundas Street Mong Kok", "55", "After the reception, try chilled cuttlefish skewers with sweet sauce and mustard. Offal is common here. Ask what is on each stick. Leave Ladies’ Market early for this detour."],
["2", "5", "21:25", "Dinner", "Street", "Wai Wai Snacks 威威小食", "2Y Sai Yeung Choi Street South Mong Kok", "50", "Look for a hot curry fish-ball or siu mai skewer. Choose this if you prefer something warm. Add a sandwich at the bar if the reception was light."],
["3", "0", "07:05", "Breakfast", "Famous café", "Hong Lin Restaurant", "143–145 Tung Choi Street Mong Kok", "55", "Order a cha chaan teng set with macaroni soup, scrambled eggs and toast. Try yuenyeung, a tea and coffee blend. Walk south towards Cordis."],
["3", "2", "12:00", "Lunch", "Must try", "Mui Kee Congee", "CF11–12 3F 123A Fa Yuen Street Mong Kok", "70", "Fish congee with ginger and a crisp dough stick in the cooked food market. Watch for small bones. Use the WSDM lunch if there is a long wait."],
["3", "2", "18:30", "Dinner", "Conference", "WSDM banquet", "Cordis Hong Kong", "0", "Confirm your badge and the actual banquet room. Try a Cantonese dish you have not had yet. Take the next option only if missing dinner."],
["3", "5", "21:05", "Dinner", "Must try", "Hing Kee Claypot Rice", "15 Temple Street Yau Ma Tei", "100", "Chicken and Chinese sausage claypot rice. Let the base crisp before mixing. Allow 40 minutes if seated immediately. Skip the temple exterior if necessary."],
["4", "0", "07:00", "Breakfast", "Bakery", "Kee Wah Bakery", "G11 750 Nathan Road Prince Edward", "40", "Buy a sealed wife cake or almond biscuits on the 17th during your free time, following the storage label. Pair with soy milk at breakfast. The shop may not be open early."],
["4", "2", "12:00", "Lunch", "Quick lunch", "Thai Chill", "Langham Place Mong Kok", "85", "Hainanese chicken rice for a change of pace. Check the mall directory and get back before the next WSDM block. Use the included business lunch when eligible."],
["4", "6", "20:00", "Dinner", "Classic", "Mak’s Noodle", "Peak Galleria L1 shops 116–117", "100", "Dry tossed shrimp roe noodles with a side of broth. Ask about last orders. Keep 20:25 free for the night skyline."],
["4", "4", "19:10", "Dinner", "Classic", "Tasty • Central", "IFC Mall 3016–18 Central", "115", "If visibility cancels the Peak, stay in Central for beef rice noodles with wok hei. This is an alternative evening route."],
["5", "5", "Opening", "Breakfast", "Bakery", "Main Street Bakery", "Main Street USA Hong Kong Disneyland", "70", "Get a themed bread or pastry after the opening shot. Have a light snack before leaving Starphire if park opening is late."],
["5", "8", "12:15", "Lunch", "Park", "Clopin’s Festival of Foods", "Fantasyland Hong Kong Disneyland", "155", "Pick a regional Chinese rice or noodle set. Use the app to check which counters are serving that day."],
["5", "11", "17:30", "Dinner", "Park", "Starliner Diner", "Tomorrowland Hong Kong Disneyland", "165", "Chicken and fries before the finale. Confirm food service and show times first. Leave 45 minutes to find your filming position."],
["6", "0", "06:55", "Breakfast", "Quick breakfast", "Mong Kok convenience shop", "Prince Edward Station Hong Kong", "35", "Get a packaged rice roll and bottled milk or soy drink for checkout morning. Have it before entering the paid rail area."],
["6", "8", "12:00", "Lunch", "Classic", "Heichinrou", "Shop 208 Plaza Hollywood Diamond Hill", "120", "Choose a steamed rice roll and one seasonal dim sum dish. Ask about tea charges and small portions. Leave for Austin before 13:00."],
["6", "8", "12:35", "Sweet", "Street", "Nam Kok 南國小喫", "G102B Plaza Hollywood Diamond Hill", "30", "Try a red bean cake at the local snack counter. Easy takeaway before crossing Kowloon."],
["6", "12", "18:40", "Dinner", "Must try", "Mak Man Kee", "51 Parkes Street Jordan", "75", "Order beef brisket noodles and greens. Walk up Parkes Street for dessert. Move dinner if the announced lantern venue is elsewhere."],
["6", "13", "19:05", "Sweet", "Must try", "Kai Kai Dessert", "113–115 Parkes Street Jordan", "40", "For the Lantern Festival ask for tong yuen in ginger soup. Try black sesame paste instead if dumplings have sold out. Skip a long queue."],
["7", "2", "After security", "Breakfast", "Quick breakfast", "HKG North Food Court", "T1 departures L7 Hong Kong Airport", "80", "Look for a hot breakfast near your assigned gate, such as steamed buns or rice porridge. Do not change terminals for food. Keep checking boarding."],
["7", "4", "14:30 IST", "Lunch", "Homeward", "Delhi IGI arrivals", "Indira Gandhi International Airport Delhi", "0", "After customs, eat before the Noida drive. Allow ₹400 from the existing India transfer and food envelope."]
], goods=[
["0", "6", "11:40 • before dim sum", "Sony Store · Langham Place L7-01", "8 Argyle Street Mong Kok", "Genuine NP-FZ100 battery,Multi Interface Shoe cover checked for your α6700,Compact lens cloth,Removable camera strap tag", "Check one item only before lunch, or return after eating. No verified body engraving. Ask Sony about warranty in writing. For tripods and accessories compare Tin Cheung in Sim City after lunch."],
["0", "7", "15:50 • instead of snacks", "Tin Cheung Camera • iSQUARE 508", "iSQUARE 63 Nathan Road", "Lens cap matched to Ø size,Card case,USB-C card reader,Mini tabletop support", "Use the TST shop only if you skipped Mong Kok. Call +852 2722 1265 before detouring. Keep your 16:10 walk."],
["0", "11", "Before boarding", "Star Ferry pier", "Tsim Sha Tsui Star Ferry Pier", "Ferry postcard,Harbour magnet,Boat illustration,Small ferry model", "Check the kiosks if open. Photograph your actual crossing for the back of a handwritten card. Do not miss the sailing for a souvenir."],
["1", "5", "10:45 • short look", "Ngong Ping Village", "Ngong Ping Village", "Cable car pin,Lantau postcard,Tea sampler,Mountain illustration", "Look inside the village shops before the steps. Choose something flat enough to carry through Tai O."],
["1", "10", "13:45–14:05", "Tai O Market Street", "Tai O Market Street", "Stilt-house sketch,Woven coin pouch,Boat key ring,Fishing village photo print", "Ask whether the artist is local. Check Indian import rules before considering dried seafood. Keep the bridge session free."],
["1", "15", "17:20–18:05", "City Chain Outlet • L2 224", "Citygate Outlets Tung Chung", "Maa · Casio LTP-V007D-7B,Sister · A158WA-1,Girlfriend · LTP-V007L-7B1,You · AQ-230A-1D", "Check exact references and ask about a four-watch price. The example basket costs about HK$1,351 online. These are Japanese designs, with local stock unconfirmed. Compare Swiss pieces at Hour Passion L2 271."],
["1", "15", "18:20–19:05 • extended loop", "adidas & Levi’s • Citygate", "Citygate Outlets Tung Chung", "Regional colourway,Walking trainers,Denim overshirt,Straight-cut jeans", "Try adidas G06–10 or L1 108 and Levi’s L4 413. Confirm any exclusivity by SKU. Pick up tomorrow’s breakfast at G19, eat on L7 and use a later train around 19:45. Ignore the earlier departure in Journey if extending."],
["2", "3", "20:40 • choose one", "Fortress • Wai Fung Plaza", "664 Nathan Road Mong Kok", "Portable SSD,Backup SD card,Compact charger,USB-C cable", "After the reception, compare one accessory before the 21:00 shoot. Get written warranty terms for India. Skip this if WSDM runs over."],
["2", "4", "21:05 • alongside the shoot", "Sneakers Street", "Fa Yuen Street Mong Kok", "City collaboration,Local team cap,Vintage basketball silhouette,Graphic socks", "Compare both size labels with the box. Ask for a receipt. Some stores will be closing. Prioritise the shot over a long fitting."],
["2", "5", "21:25 • choose food or stalls", "Ladies’ Market", "Tung Choi Street Ladies Market", "Embroidered patch,Printed tote,Travel pouch,Personalised luggage tag", "Agree on the total for a bundle. Check zips. Skip this stop for the Dundas Street snack route if you need to reach TAP by 21:45."],
["3", "7", "21:40–22:05", "Temple Street", "Temple Street Night Market Jordan", "Hand-carved name seal,Ink pad,Neon sign print,Chinese chess set", "Film the wide shot first. Confirm lettering and collection time. Avoid branded copies and expensive electronics from stalls."],
["4", "4", "19:00–19:15 • optional detour", "Goods of Desire", "6 D’Aguilar Street Central", "Street-sign pouch,Letterbox motif print,Neighbourhood tea towel,Patterned card sleeve", "Only if the tram queue and weather allow. Go straight to Garden Road afterwards. Skip this if the 20:30 Peak shot is at risk."],
["5", "5", "After the opening shot", "Emporium • Main Street USA", "Emporium Hong Kong Disneyland", "Park-specific pin,Castle patch,Date-stamped keepsake,Reusable ticket pouch", "Confirm Hong Kong branding rather than assuming exclusivity. Choose a light keepsake and keep the evening clear for filming."],
["6", "10", "15:45–16:15", "M+ Shop • ground floor", "M+ 38 Museum Drive", "Hong Kong photobook,Film poster,Artist edition print,Four postcards for the watch boxes", "Write a scene from the trip for each recipient. Keep flat prints in a sleeve and head outside by 16:15."],
["6", "13", "19:15 • only if ahead", "Jordan • Parkes Street", "Parkes Street Jordan", "Bakery gift tin,Almond biscuits,Sealed tea bags,Small red envelopes", "Check seals, ingredients and India entry rules. Prioritise the confirmed lantern venue over shopping."],
["7", "2", "After security • spare time only", "HKG departures", "Hong Kong International Airport", "Packaged local biscuits,Tea tin,Final postcard,Your own used Tourist Octopus", "Spend remaining stored value only at participating shops. Check boarding first. Keep invoices accessible for Delhi customs."]
]
const byDay=(arr,d)=>arr.filter(r=>+r[0]===d)
const safeTxt=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const guideMap=text=>link('https://www.google.com/maps/search/?api=1&query='+enc(text+(/Delhi|Hong Kong/i.test(text)?'':' Hong Kong')),'Map')
const guideDate=d=>week[d]+' '+(14+d)+' Feb'
const restPlaces=['HKG arrivals, iSQUARE or the Cultural Centre before the ferry','Citygate before the cable car and Ngong Ping Village before Tai O','Cordis during breaks or Langham Place before the night walk','Cordis before leaving for the banquet and the Yau Ma Tei market area afterwards','IFC Mall before the tram or Peak Galleria at the top','Use the park map and stop before finding your finale position','Plaza Hollywood before Austin, then M+ before the waterfront','Use the departures hall before security and your gate area after it']
function restStop(d){return `<details class="guide-box"><summary>Restrooms & breaks</summary><p>${restPlaces[d]}. Check signs for visitor access and opening times. Carry tissues and allow a short seated break.</p>${link('https://www.fehd.gov.hk/english/map/toilet/index.html','Public toilet locator')}</details>`}
const filmStops=[[0,0,0,0,1,3,3,4,5,5,7,6,6,8,11,13],[3,3,6,7,10,10,10],[0,1,2,2,2,2,7,6],[7],[7],[5,13,15,16,16],[11,14,14,14,14,14],[3,3,4]]
const shotOrder=[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23],[24,25,26,27,28,29,30,32],[31],[33],[34,35,36,37,38],[39,40,41,42,43,44],[45,46,47]]
const timeCode=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
const shotDays=shotOrder.map((ids,d)=>ids.map((id,i)=>({...baseShots[id-1],leg:filmStops[d][i]})).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)))
let foodType='All',filmSort='day',pendingOnly=false
function noteSet(group,id,value){
 S[group]??={}; S[group][id]=value;save()
 document.querySelectorAll('[data-sync="'+group+'-'+id+'"]').forEach(x=>{if(x.type==='checkbox')x.checked=value;else if(x.value!==value)x.value=value})
 updateCounts()
}
function updater(){if(!canSave)tell('Changes will last only until you close this page.')}
function pickMeal(id,on){
 const r=meals[id]
 if(on)meals.forEach((m,j)=>{if(m[0]===r[0]&&m[3]===r[3]&&j!==id)noteSet('dishes',j,false)})
 noteSet('dishes',id,on);updater()
}
function mealSum(d=-1){return meals.reduce((sum,m,i)=>sum+((d===-1||+m[0]===d)&&S.dishes?.[i]?+m[7]:0),0)}
function updateCounts(){
 const chosen=$('#chosen')
 if(chosen)chosen.innerHTML=goods.flatMap((r,i)=>r[5].split(',').map((v,j)=>S.gifts?.[i+'-'+j]?'<p><b>'+v+'</b> · '+r[3]+' · '+(+r[0]+14)+' Feb</p>':'')).join('')||'<p>Tick any idea below to pin it here.</p>'
 const count=baseShots.filter(x=>S.filmed?.[x.id]).length
 document.querySelectorAll('[data-filmcount]').forEach(x=>x.textContent=count+' / 47 captured')
 document.querySelectorAll('[data-mealsum]').forEach(x=>{const v=mealSum(+x.dataset.mealsum);x.textContent='HK$'+v+' · '+ru(v)})
 document.querySelectorAll('[data-gifts]').forEach(x=>x.textContent=Object.values(S.gifts||{}).filter(Boolean).length+' saved')
}
const samples={0:'b118',1:'b113',3:'b114',6:'b116',9:'a4',11:'b14',15:'a10',16:'b121',19:'b120',22:'a6',24:'a2',28:'a32',30:'a11'}
function areaPhoto(key){
 const pic=P[key]
 return pic?'<div class="sample"><img src="'+pic[0]+'" alt="'+safeTxt(pic[5])+'" loading="lazy"><span>Reference · '+safeTxt(pic[5])+'</span></div>':''
}
function mealCard(r){
 const [d,n,t,slot,c,name,address,price,taste]=r,i=meals.indexOf(r)
 return `<div class="guide-item dish">${tab===7?areaPhoto(samples[i]):""}<small>${t} · ${slot} / ${c}</small><h3>${name}</h3><div class=muted>${address}</div><p>${taste}</p><div class="row split"><label><input type=checkbox data-sync="dishes-${i}" ${S.dishes?.[i]?'checked':''} onchange="pickMeal(${i},this.checked)"> ${+price?'Plan HK$'+price:'Include'}</label>${guideMap(name+' '+address)}</div></div>`
}
function giftCard(r){
 const [d,n,t,name,place,items,note]=r,i=goods.indexOf(r)
 return `<div class="guide-item goods">${tab===8?areaPhoto(["a30","a7","a8","b12","a4","b14","b14","a10","b41","b40","a11","a18","a2","a19","a29","a28"][i]):""}<small>${t}</small><h3>${name}</h3><p>${note}</p><div class=picklist>${items.split(',').map((v,j)=>{let k=i+'-'+j;return `<label><input type=checkbox data-sync="gifts-${k}" ${S.gifts?.[k]?'checked':''} onchange="noteSet('gifts','${k}',this.checked);updater()">${v}</label>`}).join('')}</div><div class=actions>${guideMap(place)} ${link('shopping.html','Shop details')}</div></div>`
}
function night(d){
 if(d!==0&&d!==2)return ''
 let first=d===0
 return `<div class="guide-item nightout"><small>Optional • 18+ · ${first?'14 Feb / 19:45':'16 Feb / 21:45'}</small><h3>${first?'Kowloon Taproom · 10–14 Ashley Road':'TAP · 19 Hak Po Street'}</h3><p>${first?'If you skip the carnival, take the ferry back from Central Pier 7 to TST. Walk to Ashley Road. Ask for a small Hong Kong pale ale or local lager and what the brewery makes only in small batches. Return from TST to Prince Edward.':'After the Mong Kok walk, ask whether Young Master Cha Chaan Teng Sour is pouring. It borrows the salted-lime flavour of haam ning tsat. If unavailable, ask for a local seasonal sour. Film shot 32 with your first glass, even if you choose soda.'}</p><p>Allow HK$80 including service for one small pour. Confirm the price, tap list and last orders before sitting. Skip if over. Keep time for the journey back.</p><div class=row>${guideMap(first?'Kowloon Taproom Ashley Road':'TAP The Ale Project Mong Kok')}${link(first?'https://hkbeerco.com/pages/craft-brewery-hong-kong':ref['Local sour'],'Brewery')}</div></div>`
}
function tobacco(){return `<details class="guide-box"><summary>Local cigarettes · one optional stop, 18+</summary><p>For an existing adult smoker, Nanyang Brothers’ Double Happiness (南洋紅雙喜) is a Hong Kong heritage brand. I couldn’t verify an exclusive edition. If interested, ask once at a staffed convenience store on the 16 Feb Mong Kok walk for a sealed, duty-paid pack. Skip unofficial sellers. HK$110 is a personal ceiling, not a price or stock claim.</p><p>Smoking is addictive and harmful. Keep bars, restaurants, public transport, designated queues and posted smoke-free areas clear. Leave vapes and heated tobacco products at home. Check the latest restrictions before travel.</p>${refs('Smoking rules')} ${link('https://www.taco.gov.hk/t/english/legislation/legislation_asp.html','Alternative products')} ${link('https://www.info.gov.hk/gia/general/202512/29/P2025122900227.htm','Queue restrictions')}</details>`}
function shotCard(s){
 const scene=descriptions.find(x=>x[2].includes(s.id)),v=vo.find(x=>s.id>=x[0]&&s.id<=x[1]),start=baseShots.slice(0,s.id-1).reduce((t,x)=>t+x.len,0)
 const id=s.id,reference=references[s.ref]
 return `<details class="guide-box slate"><summary><span>#${String(id).padStart(2,'0')} · ${s.title}</span><small>${s.date.slice(-2)} Feb · ${s.time} ${s.zone} ${s.cue||''}</small></summary>
 <div class=slate-body><small>${scene[0]} · ${timeCode(start)}–${timeCode(start+s.len)} · ${s.len}s edit</small><h3>${s.place}</h3>
 ${drawing({...s,n:id})}<div class=muted>Framing sketch · ${s.mm} mm equivalent ≈ ${Math.round(s.mm/1.5)} mm on α6700 before extra crop · ${s.light}</div>
 <p><b>Action</b> · ${s.action}</p><p><b>Capture</b> · Roll ${id===43?30:Math.max(12,s.len+6)}s. ${s.sound}. Record 10s of clean ambience.</p>
 <div class=dialogue><small>${v[0]===37?'Maa':v[2]?'Hindi voice-over':'Natural sound'} · shots ${v[0]}–${v[1]}</small>${v[2]?'<blockquote>'+v[2]+'</blockquote><p>'+v[3]+'</p>':''}<p>${v[4]}</p></div>
 <p><b>Silent cut</b> · ${scene[4]}</p><p><b>Solo setup</b> · ${scene[6]}</p><p><b>Inspiration</b> · ${s.idea}</p>
 ${id>=40&&id<=44?'<p>Confirm the lantern venue first. Use Tsim Sha Tsui as the backup only. Record an earlier safety portrait at Art Park.</p>':''}
 ${id>=27&&id<=29?'<p>16 Feb is a placeholder. Use your actual WSDM poster time and room.</p>':''}
 <div class=row>${reference?link(reference,'Location reference'):''}${link('https://www.google.com/search?tbm=isch&q='+enc(s.idea.split(' · ')[0]+' film cinematography'),'Film stills')}</div>
 <label><input type=checkbox data-sync="filmed-${id}" ${S.filmed?.[id]?'checked':''} onchange="noteSet('filmed',${id},this.checked);updater()"> Captured</label>
 <label>Best take & notes<textarea data-sync="takes-${id}" oninput="noteSet('takes',${id},this.value)" placeholder="Clip name, light, sound…">${safeTxt(S.takes?.[id])}</textarea></label></div></details>`
}
function folded(name,html,style=''){return html?'<details class="guide-box '+style+'"><summary>'+name+'</summary>'+html+'</details>':''}
function inserts(d,n,k){
 if(n==null||TRIP[d].legs[n]?.[0]!==k)return ''
 let food=byDay(meals,d).filter(r=>+r[1]===n),buys=byDay(goods,d).filter(r=>+r[1]===n),film=shotDays[d].filter(s=>s.leg===n)
 return food.map(mealCard).join('')+folded('Shop here · '+buys.length*4+' ideas',buys.map(giftCard).join(''),'merch')+
 folded('Solo film · '+film.map(s=>'#'+s.id).join(' / '),film.map(shotCard).join(''),'movie')+
 ((d===0&&n===14)||(d===2&&n===6)?night(d):'')+(d===2&&n===4?tobacco():'')
}
const keyShots=['Ferry framing • save a still for the message scene.','Capture pairs on the bridge before the 15:10 bus.','Keep your actual conference presentation time free.','Film Temple Street before sitting down for claypot rice.','Check visibility before heading to Lions Pavilion.','Follow the park app for opening and finale times.','Record a safety portrait before leaving Art Park.','Match the luggage direction to the opening in reverse.']
function overview(d){let a=byDay(meals,d),g=byDay(goods,d),f=shotDays[d]
 return `<div class=guide-strip>${folded('Food · '+a.length+' picks',a.map(mealCard).join('')+night(d)+(d===2?tobacco():'')+restStop(d),'snacks')}${folded('Shopping · '+g.length*4+' ideas',g.map(giftCard).join(''),'merch')}${folded('Solo film · '+f.length+' shots','<p>'+keyShots[d]+'</p>'+f.map(shotCard).join(''),'movie')}</div><p class="muted dailycue">${d===0?'Includes Delhi on 13 Feb. ':''}${keyShots[d]} Open the boxes here or at each stop. Times follow the original route.</p>`
}
function jumpDay(d){return '<button onclick="switchDay('+d+')">Open '+(d+14)+' Feb route →</button>'}
function eats(){
 const filters=['All','Street','Cafés','Must try','Under HK$50','Evenings']
 M.innerHTML=`<small class=label>Food notebook · 14–21 February</small><h2>What to order</h2><p>Pick one option per meal. A new choice for the same slot replaces the first. Conference meals are the default when included. Prices are planning caps per person. Check hours, allergens and queues before detouring.</p>
 <div class=note>Meal picks <b data-mealsum="-1"></b> against ${rs(S.extra[2])} for food and drinks. Bar stops are extra choices inside that allowance. ${link('https://www.fehd.gov.hk/english/map/toilet/index.html','Restrooms')}</div>
 <div class=jump>${filters.map(v=>`<button class="${v===foodType?'on':''}" onclick="foodType='${v}';eats()">${v}</button>`).join('')}</div>
 ${foodType==='All'||foodType==='Evenings'?'<p>Two optional evenings. One small pour at either spot is enough. Both bars together would use up to HK$160 of the drinks budget. Local stock varies.</p>'+tobacco():''}
 ${week.map((w,d)=>{const rows=byDay(meals,d).filter(r=>foodType==='All'||r[4]===foodType||foodType==='Cafés'&&['Famous café','Bakery'].includes(r[4])||foodType==='Under HK$50'&&+r[7]>0&&+r[7]<50),bar=['All','Evenings'].includes(foodType)?night(d):''
 return !rows.length&&!bar?'':`<section class=guide-section><div class="row split"><h3>${guideDate(d)} · ${shorts[d]}</h3>${jumpDay(d)}</div><div class=guide-grid>${rows.map(mealCard).join('')}${bar}</div>${restStop(d)}</section>`}).join('')}
 ${folded('Venue & menu sources',refs('Kam Wah','Cheung Hing Kee','Kai Kai','Mak Man Kee','Peak dinner','Citygate','Disney lunch','Disney dinner')+foodLinks.map(([name,url])=>link(url,name)).join(' '))}`
 updateCounts()
}
function shopPage(){
 M.innerHTML=`<small class=label>Pick up along the way</small><h2>Bring Hong Kong home</h2><p>Check individual ideas to keep a shortlist. The full shopping guide has addresses, opening hours, the four-watch comparison, a separate price planner and an engraving enquiry for your Sony α6700.</p>
 <div class=jump>${link('shopping.html','Full shopping guide')}${link('shopping.html#1','Watches')}${link('shopping.html#2','Engraving')}${link('shopping.html#4','Price planner')}</div>
 ${budgetNote()}<details class=guide-box><summary>My list · <span data-gifts></span></summary><div id=chosen></div><p class=muted>Ideas stay on this device. Enter actual costs separately in the price planner.</p></details>
 ${week.map((w,d)=>'<section class=guide-section><div class="row split"><h3>'+guideDate(d)+' · '+shorts[d]+'</h3>'+jumpDay(d)+'</div><div class=guide-grid>'+byDay(goods,d).map(giftCard).join('')+'</div></section>').join('')}`
 updateCounts()
}
function budgetNote(){return `<div class=note>Shopping allowance <b>${rs(S.extra[7])}</b> · The four example watches alone are around ${ru(1351)}. If buying them, replace the shopping field in Money with your full purchase estimate. The separate price planner uses its own defaults. Ticking ideas never adds costs twice.</div>`}
function filmPage(){
 let modeButtons=['Shoot days','Edit order','Script']
 const pending=s=>!pendingOnly||!S.filmed?.[s.id]
 M.innerHTML=`<small class=label>Solo film · Dhruv Kumar · 02:45</small><h2>Tu Kahaan Hai?</h2>
 <p>Keep your face out of the early frames. Your mother asks where you are. Your first clear portrait answers her.</p>
 <div class=note><b data-filmcount></b> · These ticks and take notes save in this browser, independently of the original shotbook. ${canSave?'':'Storage unavailable. Print before leaving.'}</div>
 ${folded('Sony α6700 · setup & continuity','<p>Use a horizontal composition with room for a 2.39 crop. Start at 25 fps, 1/50 s and check for LED flicker. Lock white balance per setup. Crop factors vary with stabilisation and recording mode. Stay within reach of your camera, avoid security areas, cover badge codes and get consent for portraits and voices.</p><p>Record the laptop title on the 13th. Save stills from 11, 15, 19, 21 and 33 for the gallery. Use a staged message and a clean screen. Roll 43–44 as one take, then make a timer portrait for 46. For the silent version, keep the message as text and use only location sound. Web photos are references, not forecasts.</p>')}
 <div class=jump>${modeButtons.map((v,i)=>`<button class="${filmSort===['day','edit','script'][i]?'on':''}" onclick="filmSort=['day','edit','script'][${i}];filmPage()">${v}</button>`).join('')}<button onclick="window.print()">Print</button></div>
 ${filmSort!=='script'?'<label><input type=checkbox '+(pendingOnly?'checked':'')+' onchange="pendingOnly=this.checked;filmPage()"> Pending only · refresh this filter after ticking</label>':''}
 ${filmSort==='script'?vo.map(([a,b,hi,en,dir,study])=>`<article class="guide-item dialogue"><small>Shots ${a}–${b} · ${a===37?'Maa':hi?'Dhruv':'Silence'}</small><blockquote>${hi||'Natural sound'}</blockquote><p>${en}</p><b>${dir}</b><p class=muted>${study}</p></article>`).join(''):filmSort==='edit'?baseShots.filter(pending).map(shotCard).join(''):shotDays.map((a,d)=>a.some(pending)?`<section class=guide-section><div class="row split"><h3>${d?guideDate(d):'13–14 Feb · Delhi to Central'}</h3>${jumpDay(d)}</div><p>${keyShots[d]}</p>${a.filter(pending).map(shotCard).join('')}</section>`:'').join('')}`
 updateCounts()
}
const foodLinks=[["Mui Kee","https://muikee-congee.oddle.me/en_HK/stores"],["Fei Jie","https://www.openrice.com/en/hongkong/r-fei-jie-mong-kok-hong-kong-style-r18013"],["Claypot rice","https://guide.michelin.com/en/article/dining-out/dig-in-5-must-visit-claypot-rice-places-in-hong-kong"],["Tai O Bakery","https://www.openrice.com/en/hongkong/r-tai-o-bakery-tai-o-hong-kong-style-bakery-r51057"],["Ki Tsui","https://guide.michelin.com/us/en/hong-kong-region/hong-kong/restaurant/kei-tsui"],["Yat Lok","https://guide.michelin.com/hk/en/hong-kong-region/hong-kong/restaurant/yat-lok"],["Nam Kok","https://www.plazahollywood.com.hk/shop/nam-kok-%E5%8D%97%E5%9C%8B%E5%B0%8F%E5%96%AB/"],["Thai Chill","https://www.langhamplace.com.hk/dining/482"],["Park bakery","https://www.hongkongdisneyland.com/dining/hong-kong-disneyland-park/market-house-bakery/"]]
