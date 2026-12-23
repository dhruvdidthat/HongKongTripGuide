const ref={
'Hotel & directions':'https://www.starphirehotel.com/contact',
'A21 stop':'https://www.starphirehotel.com/offer/citiflyer-no-a21',
'Octopus at HKG':'https://www.octopus.com.hk/en/consumer/tourist/channels/air/index.html',
'CSL plans':'https://www.hkcsl.com/en/new-hk-tourist-prepaid-sim/',
'SIM counters':'https://www.hongkongairport.com/en/passenger-guide/airport-facilities-services/sim-card-pocket-wifi',
'PAR rules':'https://www.immd.gov.hk/eng/services/visas/pre-arrival_registration_for_indian_nationals.html',
'Tata AIG':'https://www.tataaig.com/',
'IDFC fees':'https://www.idfcfirst.bank.in/customer-care-sr/frequently-asked-questions/cards/debit-card/fees-and-charges-related',
'LCSD events':L.e1,'Lunar calendar':'https://www.hko.gov.hk/en/gts/astron2027/files/2027cal02.pdf',
'Local sour':'https://youngmasterales.com/pages/cha-chaan-teng-sour',
'Smoking rules':'https://www.1823.gov.hk/en/faq/what-locations-are-statutory-no-smoking-areas',
'India consulate':'https://www.cgihk.gov.in/',
'Indian customs':'https://www.cbic.gov.in/',
'Kam Wah':'https://www.discoverhongkong.com/eng/place-to-go/travel.guide-kam-wah-cafe.html',
'Cheung Hing Kee':'https://guide.michelin.com/us/en/hong-kong-region/hong-kong/restaurant/cheung-hing-kee-tsim-sha-tsui',
'Kai Kai':'https://guide.michelin.com/us/en/hong-kong-region/hong-kong/restaurant/kai-kai',
'Mak Man Kee':'https://guide.michelin.com/en/hong-kong-region/hong-kong/restaurant/mak-man-kee',
'Peak dinner':'https://hanglungmalls.com/en/peak-galleria/dining/maks-noodle',
'Citygate':'https://www.citygateoutlets.com.hk/en/dine/food-republic-200637/',
'Disney lunch':'https://www.hongkongdisneyland.com/en-hk/dining/hong-kong-disneyland-park/clopins-festival-of-foods/',
'Disney dinner':'https://www.hongkongdisneyland.com/dining/starliner-diner/'
}
function refs(...names){return '<div class=actions>'+names.map(n=>link(ref[n],n)).join('')+'</div>'}
function findPin(n){return link('https://www.google.com/maps/search/?api=1&query='+enc(n.replace('•',',')+(/Delhi/.test(n)?' India':' Hong Kong')),'Map')}
const tasks=[
['Bookings already made','Return flights booked','Starphire paid • 14–20 Feb, six nights','PAR completed','Tata AIG Gold purchased • 14–20 Feb','WSDM registration complete • 16–18 Feb'],
['Resolve first','Ask Tata AIG to cover leaving home on 13 Feb through arrival back in India on 21 Feb. Save the amended certificate and assistance number.','Book the night of 20 Feb or confirm an alternative. Ask Starphire about late bag pickup, early bag drop, reception hours and deposit.','Check both flights, terminals, baggage and gate times against the e-ticket. Confirm a 05:05 taxi and fare.','Confirm WSDM author slot, poster size, printing, room and banquet access. Carry poster PDF offline and on USB.'],
['Documents • cabin bag','Check six months of passport validity for PAR and match the passport and PAR details. Check the PAR expiry. Print the successful notification on white A4 and sign it.','Print return ticket, accommodation for every night, acceptance letter, registration, funding evidence and proof of funds. Keep offline copies.','Save emergency numbers, insurer contacts, hotel address and a copy of ID separately. Share the itinerary with family.'],
['Money & mobile','Compare all-in INR quotes from authorised dealers. Get HK$1,500 in small notes and keep the receipt.','Verify IDFC debit network, forex fee, ATM charges and overseas limits. Enable international POS and needed controls. Arrange a backup in your name.','Check phone unlock and eSIM compatibility. Enable Indian roaming for OTPs with your carrier. Check incoming SMS charges.','Buy CSL close to departure. Save installation instructions and QR offline. Complete passport registration as directed.'],
['Reservations & packing','Check Disneyland tickets, required park reservation and show times. Check Peak, AIA, M+, film set access, Ngong Ping maintenance and bus 21 times.','Check LCSD lantern announcements and weather again on 19 and 20 Feb.','Pack Type G adapter, cables, jacket, umbrella, walking shoes, personal medicines with prescriptions and toiletries.','Charge camera, phone and batteries. Pack SD cards, SSD, lens cloth, power bank and protected spare lithium batteries in cabin baggage under airline rules.','Download offline maps, MTR Mobile, Disney app and Chinese translation. Save the guide offline and print key routes.'],
['Before the return','Save receipts, check customs allowances, back up footage twice and confirm the airport transfer.','Collect bags, passport and deposit. Confirm 21 Feb flight status, terminal and check-in cutoff.']]
function tick(id,val){S.check[id]=val;save();count()}
function count(){let checks=[...document.querySelectorAll('.task input')];$('#count').textContent=checks.filter(x=>x.checked).length+' / '+checks.length+' ready';$('#meter').value=checks.filter(x=>x.checked).length/checks.length}
function prep(){
M.innerHTML=`<div class="row split"><div><small class=label>NOIDA → HONG KONG → DELHI</small><h2>Before you fly</h2></div><button class=on onclick="switchDay(0)">Start the journey →</button></div>
<div class=note><b>Two dates to fix</b> · Hotel checkout is 20 Feb. The return flight is on 21 Feb at 09:35. Extend insurance through the return and confirm where to sleep on the 20th. Neither change is booked here.</div>
<div class=grid><div class=panel><div class="row split"><b id=count></b><button onclick="print()">Print</button></div><progress id=meter max=1></progress><p class=muted>${canSave?'Ticks and edits stay in this browser. They do not sync to other devices.':'Storage unavailable. Print a copy before leaving.'}</p>
${tasks.map(([title,...items],i)=>'<h3 class=group>'+title+'</h3>'+items.map((n,j)=>'<label class=task><input type=checkbox '+((S.check[i+'-'+j]??(i===0))?'checked':'')+' onchange="tick(\''+i+'-'+j+'\',this.checked)"><span>'+n+'</span></label>').join('')).join('')}</div>
<div><section class="panel total"><small>KEEP THIS ADDRESS HANDY</small><h2>Starphire Hotel</h2><p>103 Tung Chau Street, Tai Kok Tsui, Kowloon<br>大角咀通州街103號<br><a href="tel:+85239795400">+852 3979 5400</a> · Prince Edward C2</p><p>WSDM • Cordis, 555 Shanghai Street, Mong Kok. Allow 30 min on foot from the hotel.</p>${link(pin('base'),'Hotel')}${link(pin('ws'),'Cordis')}</section>
<section class="panel prose"><small class=label>ARRIVALS / TERMINAL 1</small><h3>From plane to hotel</h3>
<p><b>01 · Connect.</b> Use airport Wi-Fi. Choose CSL Discover Hong Kong 15-day eSIM, up to 80 GB, budget HK$118. Check offer and activation window. Set it as the data line, disable automatic switching and turn Indian data roaming off. Follow CSL roaming instructions. If setup fails, ask at RELAY or 7-Eleven for a physical SIM if compatible.</p>
<p><b>02 · Tap.</b> After customs, find 7-Eleven unit 5T058 in the public arrivals hall. Ask for a sold Tourist Octopus China T-Union. Allow HK$42 non-refundable plus HK$300 usable cash balance. Other airport 7-Elevens are backups. Ask to check the balance and add cash at convenience stores. Top up HK$100 when below HK$60.</p>
<p><b>03 · Ride.</b> At the bus terminal board A21 to Hung Hom. Allow HK$35. Tap on boarding. Alight at Metropark Hotel Mongkok on Lai Chi Kok Road and walk 8–10 minutes. On MTR tap in and out with the same Octopus. Keep emergency cash separate.</p>
${refs('Hotel & directions','A21 stop','Octopus at HKG','CSL plans','SIM counters')}</section>
<section class="panel prose"><h3>If something goes wrong</h3><p>Call <a href="tel:999">999</a> in Hong Kong for police, ambulance or fire. For a missing passport, contact police and the Indian consulate. Freeze a lost card in the IDFC app and contact the bank through its official channels. For medical help call the assistance number on your certificate and retain records.</p>${refs('PAR rules','India consulate','Tata AIG','IDFC fees','Indian customs')}</section></div></div>`;count()}
function wallet(t){
let extra=t-S.extra[9],cash=1500*S.rate,remain=extra-S.extra[0]-S.extra[1],delta=150000-extra
return `<div class="row split"><div><small class=label>₹1,50,000 TARGET · EXCLUDING RESERVE</small><h2>Cash & cards</h2></div><button onclick="go(6)">Card setup ↗</button></div>
<div class=note><b>${rs(extra)} estimated spend · ${rs(Math.abs(delta))} ${delta<0?'over':'below'} target.</b> Flight and hotel figures are planning inputs. Update actual charges below. The final night is a provisional allowance. WSDM assumed funded.</div>
<div class=wallet>${[['Cash · HK$1,500',cash,'HK$42 Octopus + 300 load + 200 top-ups + 358 food + 100 markets + 500 taxi / backup.'],['Card & other payments',Math.max(0,remain-cash),'Beyond flights and hotel, after the cash allocation. Subtract any other prepaid expenses before funding.'],['Separate reserve',S.extra[9],'Keep accessible in your own account. Carry a second card separately.']].map(([n,v,z])=>'<section class=panel><small class=label>'+n+'</small><h2>'+rs(v)+'</h2><p>'+z+'</p></section>').join('')}</div>
<section class="panel prose"><h3>How to pay</h3><p>Use your own IDFC debit card if enabled. Pay in HKD and decline INR conversion. A forex card is optional. Compare fees before opening one. At a hypothetical 2% markup plus 18% tax on that fee, ₹35,000 of purchases costs ₹826 extra. Confirm your variant.</p><p>Do not rely on your mother’s ₹35,000 card. Ask about an add-on issued to you with a shared limit. Keep an independent backup. Exchange at an authorised dealer in India before departure. Use a debit ATM only as needed and review fees first.</p><p>Cash and Octopus loads are payment methods within the budget. Budget the HK$42 card fee in miscellaneous, rides in transport and food in meals. Keep the taxi money out of Octopus. A hotel hold may temporarily reduce usable funds.</p>${refs('IDFC fees','Octopus at HKG')}</section>`
}
