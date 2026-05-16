export interface Complaint {
  text: string
  isReal: boolean
  context?: string
  raisedBy?: string
  pid?: string
}

export const complaints: Complaint[] = [
  // ==================== REAL COMPLAINTS ====================

  // --- Truly unreasonable / beyond Flent's control ---
  {
    text: "One of the roommates Satwik uses the dining table to dry his underwear and clothes which is extremely disturbing and have pointed the same out to him but he won't budge. He also keeps all his shoes and clothing rack outside his room and in the hall which makes the space smell.",
    isReal: true,
    context: "This is real. Flent's resolution? They ordered a clothes dryer. The underwear diplomacy was left to the tenants. 🩲",
    raisedBy: "Vishesh",
    pid: "PID 49"
  },
  {
    text: "Can you help me find a cook and maid for the flat?",
    isReal: true,
    context: "Real ticket. Flent had to explain they don't run a domestic help agency. 🍳",
    raisedBy: "Madhuresh",
    pid: "PID 93"
  },
  {
    text: "My bed is not big enough for me, my legs get out of it. I have to sleep diagonally every day it's hurting my back. Can the bed be upgraded to a bigger size?",
    isReal: true,
    context: "Genuinely real. This tenant was sleeping diagonally every night. Tall people problems. 😅",
    raisedBy: "Lakshya",
    pid: "PID 47"
  },
  {
    text: "To pick up the fish aquarium, its smelling bad,",
    isReal: true,
    context: "Real! A tenant's fish aquarium was stinking up the place. Flent's response: 'Tenant will take care of it.' 🐟",
    raisedBy: "Amod"
  },
  {
    text: "The other tenants are slamming their room doors, and it's causing a lot of noise, almost as if the doors might break. Sometimes, the noise wakes me up and it's quite frightening.",
    isReal: true,
    context: "Real complaint. Resolution notes literally say: 'Petty issue — informed the tenant to settle internally.' 😂",
    raisedBy: "Sujai",
    pid: "PID 25"
  },
  {
    text: "Toilet seat is very uncomfortable to sit at, can we get it replaced",
    isReal: true,
    context: "An actual ticket. Comfort is king, even on the throne. 🚽",
    raisedBy: "Praveen",
    pid: "PID 55"
  },
  {
    text: "small 3-4 steps portable ladder",
    isReal: true,
    context: "Real. That's the entire ticket. Just 'small 3-4 steps portable ladder.' Request denied. Twice. They asked again. 🪜",
    raisedBy: "Swati",
    pid: "PID 50"
  },
  {
    text: "The Bell outside the door was like this when i came home",
    isReal: true,
    context: "Real ticket. Like... like what? No photo was attached. Just 'like this.' We'll never know what the bell looked like. 🔔❓",
    raisedBy: "Aditya",
    pid: "PID 37"
  },
  {
    text: "We need more plates, spoons, glasses, patila, whisk, regular tawa, bucket, steel parant, masher, kadhai, cooker",
    isReal: true,
    context: "Real. This tenant basically wanted an entire kitchen outfitted. Request denied. 🍳🥘",
    raisedBy: "Tushar",
    pid: "PID 32"
  },
  {
    text: "I'd really like some piece of furniture next to my desk because the desk space is too small. Maybe something like my flatmate Ridhima has from you guys — in case you have spare furniture?",
    isReal: true,
    context: "Real! 'Can I have what Ridhima has?' Denied. Ridhima's furniture stayed with Ridhima. 😤",
    raisedBy: "Ankita",
    pid: "PID 37"
  },
  {
    text: "The wall clock in my room is broken. It was not working because it did not have batteries. I bought batteries and turned it on but the dial to change the time is broken. It also shuts off randomly in between even with the new batteries.",
    isReal: true,
    context: "Real. Flent told him to buy his own clock and they'd reimburse up to ₹300. The clock economy is real. ⏰",
    raisedBy: "Puru",
    pid: "PID 12BR3"
  },
  {
    text: "The kitchen dustbin is very small and without lid. Food waste gives a stale smell in the morning and keeps overflowing. We need around 3 feet real dustbin with a lid.",
    isReal: true,
    context: "Real ticket. This person specified EXACTLY 3 feet. They had dustbin standards. 🗑️",
    raisedBy: "Akshat",
    pid: "PID 25"
  },
  {
    text: "I want to change my washbeshan for my washroom",
    isReal: true,
    context: "Real. 'Washbeshan' (washbasin). Resolution notes: 'Denied this request long back, closing the ticket now.' Cold. 🚰",
    raisedBy: "Snehil",
    pid: "PID 49"
  },
  {
    text: "We have a cooker but its not working properly it got puffed up and not in good condition as well also it hurt our maid once. Please change it.",
    isReal: true,
    context: "Real. The puffed-up cooker that attacked the maid. Request was denied anyway. 💥",
    raisedBy: "Parikshay",
    pid: "PID 54"
  },
  {
    text: "The grass Matt was fixed earlier by some merchant. They put lot of chemicals to stick it to the floor and trimmed the grass. I'm the debris is all over and needs cleaning and some smell coming as well",
    isReal: true,
    context: "Real. Artificial grass installation gone wrong. They had to deep clean and shampoo the grass mat. 🌿",
    raisedBy: "SHASHANK",
    pid: "PID 32"
  },
  {
    text: "Need 4-5 small bottles for grocery storage and 3-4 bigger bottles for storing groceries. Need 3-4 medium sized bowls and 3 bigger bowls",
    isReal: true,
    context: "Real. This person had very specific bottle and bowl requirements. Not a maintenance issue. 🫙",
    raisedBy: "Harini",
    pid: "PID 48"
  },
  {
    text: "We have run out of gas for the cooking stove.",
    isReal: true,
    context: "Real. Flent's response was to share a gas vendor's phone number. That's it. 🔥",
    raisedBy: "Rahul Ganesh",
    pid: "PID 44"
  },
  {
    text: "Pigeons are completely ruining it and washing machine",
    isReal: true,
    context: "Real. Pigeons vs washing machines was a recurring war at Flent properties. They installed a pigeon net. 🐦",
    raisedBy: "Hitesh",
    pid: "PID 42"
  },
  {
    text: "The bathroom net has been torn by pigeons its not been a month, can we please get this fixed? Also the same company for safety nets broke my stove when they came. Please try to send somebody else.",
    isReal: true,
    context: "Real. The pigeon net installers broke the stove. Double disaster. They finally installed iron mesh 'from the outer side.' 🐦💀",
    raisedBy: "Isha",
    pid: "PID 80BR1"
  },
  {
    text: "There are too many pigeons coming into the balcony and into my room. There is a net on the balcony but the pigeons have torn it in a few places and are coming in from there.",
    isReal: true,
    context: "Real. The pigeons were literally tearing through nets to get in. Pigeon persistence is unmatched. 🐦",
    raisedBy: "Raag",
    pid: "PID 40"
  },
  {
    text: "Would it be possible to get exhaust fans attached in the toilets? The ventilation isn't great, so its not drying well, and is ending up smelling a bit",
    isReal: true,
    context: "Real. Rejected. The bathroom will just have to air out on its own. 🚽💨",
    raisedBy: "Devjit"
  },

  // --- False alarms / self-diagnosed ---
  {
    text: "Geyser not working",
    isReal: true,
    context: "Real. The resolution? 'Geyser was working fine. Just that the valve was turned off.' The. Valve. Was. Off. 🔧",
    raisedBy: "Kumar Shubham",
    pid: "PID 75"
  },
  {
    text: "The washing machine is not working.",
    isReal: true,
    context: "Real. Resolution: 'False alarm, wm is working fine.' Sent a technician for nothing. 🧺",
    raisedBy: "Sarbik",
    pid: "PID 42BR1"
  },
  {
    text: "Wifi is not working. Might not have recharged. But thats because unable to log in and recharge",
    isReal: true,
    context: "Real. The tenant correctly diagnosed the problem in the same ticket. Still raised a ticket. 🤷",
    raisedBy: "Rohan",
    pid: "PID 68"
  },
  {
    text: "Experiencing 0 connectivity multiple times throughout the day",
    isReal: true,
    context: "Real. When checked, the internet was working perfectly fine. Zero issues with zero connectivity. 📶",
    raisedBy: "Uday",
    pid: "PID 63BR3"
  },
  {
    text: "Ac not working. Someone had come earlier but since then it's become worse",
    isReal: true,
    context: "Real. Resolution: 'The AC is working and there is no issue with it.' Classic. ❄️",
    raisedBy: "Sayem",
    pid: "PID 162BR2"
  },
  {
    text: "The aquaguard/RO is not functioning well as water tank in it shows empty and hence no drinking water available",
    isReal: true,
    context: "Real. The tenant restarted it and it worked. The IT classic 'have you tried turning it off and on again?' applies to water purifiers too. 💧",
    raisedBy: "Madhur",
    pid: "PID 2"
  },

  // --- Vague / absurdly short tickets ---
  {
    text: "No",
    isReal: true,
    context: "Real. Entire ticket description: 'No.' The actual issue was a geyser not heating water. They just typed 'No.' 😐",
    raisedBy: "Abhijit",
    pid: "PID 10"
  },
  {
    text: "Something else",
    isReal: true,
    context: "Real! 'Something else' appeared as the entire description 33 TIMES. The most popular vague complaint in Flent history. 🤷",
    raisedBy: "Maheep Singh"
  },
  {
    text: "Water Issues",
    isReal: true,
    context: "Real. That's it. The entire ticket. 'Water Issues.' No details. No location. Just... water issues. 💧",
    raisedBy: "Deepansh Goyal",
    pid: "PID 3"
  },
  {
    text: "Hi",
    isReal: true,
    context: "Real. Someone opened a ticket that just said 'Hi.' Turns out it was a geyser leaking issue buried in a follow-up. 👋",
    raisedBy: "Rahul",
    pid: "PID 9"
  },
  {
    text: "Appliance",
    isReal: true,
    context: "Real. Which appliance? What's wrong with it? The ticket just says 'Appliance.' Turned out to be a three-plug-pin issue. 🔌",
    raisedBy: "Lakshya"
  },

  // --- Legitimately dramatic / detailed gems ---
  {
    text: "so essentially, the issue is that I would want to move like my switch my room starting next month, like from the month of May, and I would want to know the details for that. I do not how things were out, and I'll move from one room to another room, which is not currently occupied in my flat.",
    isReal: true,
    context: "Real. This was a voice-to-text transcription of a rambling phone call pasted as a ticket. The full version was 200+ words of stream-of-consciousness. 🗣️",
    raisedBy: "Arham",
    pid: "PID 58"
  },
  {
    text: "The mattress is not able to support my weight and I am having lower back pain after walking. Could you please check for an orthopaedic/memory foam based mattress in your stock and replace this one. Even used one is fine but it should be thick enough.",
    isReal: true,
    context: "Real. Flent told him they only have one type of mattress across ALL properties. Take it or leave it. 🛏️",
    raisedBy: "Sai",
    pid: "PID 64BR0"
  },
  {
    text: "Mattress was replaced but it is too soft and I have back problem. Since the day mattress has been changed I have started having lot of backpain. I need hard mattress the way it was earlier",
    isReal: true,
    context: "Real. The Goldilocks of mattresses — first too hard, then too soft. Never just right. 🐻",
    raisedBy: "Rahul",
    pid: "PID 09BR1"
  },
  {
    text: "My water heater in the washroom is not working properly",
    isReal: true,
    context: "Real. The geyser was a 15L unit so showers only lasted 3-4 minutes. The tenant expected infinite hot water. 🚿🔥",
    raisedBy: "Aravind",
    pid: "PID 92BR1"
  },
  {
    text: "The dining table set needs to be replaced. The furnitures are extremely flimsy. One of the seats broke as well. And we don't even use the dining table often.",
    isReal: true,
    context: "Real. 'We don't even use it' but still want it replaced. Flent repaired it instead. 🪑",
    raisedBy: "Debjit",
    pid: "PID 62"
  },
  {
    text: "There was no bucket/mug in the bathroom. I thought we had to find our own but I think you guys gave them in the third room — can you please check for this. Also the wall clock in the room is broken.",
    isReal: true,
    context: "Real. Bucket, mug, AND wall clock in one ticket. Response: 'Rejected.' All of it. 🪣",
    raisedBy: "Priyam",
    pid: "PID 54"
  },
  {
    text: "I tried opening the small window for the first time last night and it just fell apart in my hand? Like I barely put any force and it just came off",
    isReal: true,
    context: "Real. The window literally disintegrated on first touch. Legitimate concern honestly! 🪟",
    raisedBy: "Rayhaan",
    pid: "PID 15"
  },
  {
    text: "There is a dire need of a shoe rack on our floor. It's just too small, its more of a tv cabinet and can store only like 5-6 shoes together. Other floors have a proper shoe rack.",
    isReal: true,
    context: "Real. Shoe rack envy between floors. They noticed other floors had better racks. 👟",
    raisedBy: "Deepansh",
    pid: "PID 49BR1"
  },
  {
    text: "Bed small, makes noise, is unstable. Asked for a replacement. Small for my body height.",
    isReal: true,
    context: "Real. Noise. Instability. Size issues. This bed had it all. 🛏️",
    raisedBy: "Tushar",
    pid: "PID 32"
  },
  {
    text: "excessive pressure in shower and jet spray",
    isReal: true,
    context: "Real. Most people complain about LOW pressure. This tenant had TOO MUCH power. The opposite problem. 💪🚿",
    raisedBy: "Pooja",
    pid: "PID 24"
  },
  {
    text: "When i got the house the curtains were not clean at all, even now they are dirty even the color looks different because they are not clean",
    isReal: true,
    context: "Real. Resolution: 'Not possible to remove the curtain from the stand. Request denied.' The dirty curtains stay. 🪟",
    raisedBy: "Chaitanya",
    pid: "PID 84"
  },
  {
    text: "The toilet seat cover is smaller than the toilet seat. It is uncomfortable to use",
    isReal: true,
    context: "Real. Flent told the tenant they can't replace it. Some toilet seats are just built different. 🚽",
    raisedBy: "Zayd Mahmood",
    pid: "PID 139BR0"
  },
  {
    text: "1. Projector making some weird noise when unwrapping 2. Switchboard behind the cooking stove looks melted 3. Washing machine had a weird leak",
    isReal: true,
    context: "Real. A projector, a melted switchboard, and a leaking washing machine — all in one ticket. Chaos. 🎬",
    raisedBy: "Suhas",
    pid: "PID 41"
  },
  {
    text: "I accidentally paid the maintenance amount during the MyGate access check with society security",
    isReal: true,
    context: "Real. The tenant got scammed into paying building maintenance while setting up gate access. Flent reimbursed them. 💸",
    raisedBy: "Vineeth",
    pid: "PID 58"
  },
  {
    text: "Kallas stayed in the room in January and didn't pay any bills for water, maid and wifi",
    isReal: true,
    context: "Real. Snitching on Kallas via a maintenance ticket. This was resolved with a group video call. 📞",
    raisedBy: "Sujai",
    pid: "PID 25"
  },
  {
    text: "We need a replacement for our mixer since it is not working. Also need a bread toaster in the kitchen",
    isReal: true,
    context: "Real. They replaced the mixer but denied the bread toaster. You can blend but you cannot toast. 🍞",
    raisedBy: "Geetika",
    pid: "PID 43"
  },
  {
    text: "The health faucet pipe is too short, requesting you to send a longer one",
    isReal: true,
    context: "Real. Denied — product team said the pipe length is standard. Short pipe, big problems. 🚿",
    raisedBy: "Zayd Mahmood",
    pid: "PID 139BR0"
  },
  {
    text: "The existing utensils are wornout and need new utensils. Two new Kadais. Whistle of the cooker is broken. Coffee Cups.",
    isReal: true,
    context: "Real. They wanted new kadais, a cooker whistle, AND coffee cups. Informed about 'basic KNU' they provide. 🍳☕",
    raisedBy: "Sujai",
    pid: "PID 25"
  },
  {
    text: "The microwave which I told was very old. It seems to start smoking in less than a minute with an odd smell and ruins the food",
    isReal: true,
    context: "Real. The microwave was literally smoking. Flent got a new one since repair cost ₹4-6k. 💨",
    raisedBy: "sanjeev",
    pid: "PID 15"
  },

  // ==================== FAKE COMPLAINTS ====================

  {
    text: "The curtain rod in my room keeps falling every time I pull the curtain. Since the neighboring building is very close and the windows are transparent, I basically have no privacy.",
    isReal: false,
    context: "Fake — but curtain rods falling was a real recurring problem across multiple Flent properties! 🪟"
  },
  {
    text: "The fridge is making a humming sound at night and I'm a light sleeper. Can we get a silent model?",
    isReal: false,
    context: "Fake — but fridges 'making weird sounds' was a surprisingly common real complaint. Just not this specific. 🧊"
  },
  {
    text: "My flatmate keeps ordering food at 2am and the delivery guy rings the bell every time. Can you install a separate buzzer for his room?",
    isReal: false,
    context: "Fake. But a tenant DID ask to relocate the doorbell because too many deliveries were waking them up. 🔔"
  },
  {
    text: "There are ants crawling on the kitchen counter. They seem to be attracted to the sugar jar. Please send pest control immediately.",
    isReal: false,
    context: "Fake — but tenant pest control tickets for ants, cockroaches, and even rats were very real and very common. 🐜"
  },
  {
    text: "The washing machine makes a really loud noise during the spin cycle. My neighbor on the floor below has complained.",
    isReal: false,
    context: "Fake. But 'washing machine makes noise' was a real ticket. One tenant's noise complaint about the floor above? Also real. 🧺"
  },
  {
    text: "The WiFi reaches every room except mine which is the farthest from the router. I need a range extender or mesh router.",
    isReal: false,
    context: "Fake — but extremely close to many real tickets. WiFi not reaching rooms was one of the top complaints. 📶"
  },
  {
    text: "The shower temperature changes from hot to cold randomly in the middle of my shower. I think the geyser thermostat is broken.",
    isReal: false,
    context: "Fake. But geyser complaints were the #1 most common plumbing ticket — the water being too hot, too cold, or only lasting 3 minutes. 🚿"
  },
  {
    text: "There's a crow that sits on the AC outdoor unit every morning at 6am and makes noise. Can something be done?",
    isReal: false,
    context: "Fake — but pigeons destroying nets, nesting in balconies, and 'ruining washing machines' were very real problems. Birds love Flent. 🐦"
  },
  {
    text: "The light switch in my room gives a tiny electric shock when I touch it with wet hands. It's been happening since I moved in.",
    isReal: false,
    context: "Fake. But a tenant DID report that 'the switchboard behind the cooking stove looks melted.' Electrical safety is no joke. ⚡"
  },
  {
    text: "My roommate's girlfriend basically lives here now and she's using all the hot water before I can shower in the morning.",
    isReal: false,
    context: "Fake. But the underwear-on-dining-table complaint was real, so roommate tensions at Flent were definitely a thing. 🚿"
  },
  {
    text: "Need 2 big mixing bowls, a rolling pin, a cake tin, and a baking tray. We want to start baking on weekends.",
    isReal: false,
    context: "Fake — but shockingly close to the real ticket asking for 'plates, spoons, glasses, patila, whisk, tawa, bucket, masher, kadhai, cooker.' Both denied. 🎂"
  },
  {
    text: "The ceiling fan wobbles slightly when on high speed. It's not dangerous but it's annoying to watch while lying in bed.",
    isReal: false,
    context: "Fake — but 'fan making noise' was such a common real ticket that multiple fans were straight-up replaced. 💨"
  },
  {
    text: "The kitchen chimney is too noisy when turned on at full power. We have to turn off the TV while cooking.",
    isReal: false,
    context: "Fake. But 'chimney makes very loud noise' was a real ticket, and one tenant's chimney literally stopped working causing 'respiratory issues.' 🌬️"
  },
  {
    text: "I moved in 3 days ago and haven't received the WiFi password yet. I've been using my mobile data for work calls.",
    isReal: false,
    context: "Fake — but WiFi not being configured on move-in was a real, recurring problem. And tenants having to recharge WiFi themselves? Constant. 📱"
  },
  {
    text: "The bathroom door doesn't lock from inside. Quite concerning since we have 3 flatmates.",
    isReal: false,
    context: "Fake. But 'washroom lock keeps getting stuck' was real, and door lock issues were among the most common tickets overall. 🚪"
  },
  {
    text: "Can Flent arrange for a weekly yoga instructor for the terrace? We have 4 tenants interested and would split the cost.",
    isReal: false,
    context: "Fake. But asking Flent to find a cook and maid was a real ticket — so a yoga instructor isn't that far off. 🧘"
  },
  {
    text: "The water purifier has not been serviced since before I moved in. The water tastes weird and slightly metallic.",
    isReal: false,
    context: "Fake — but RO/water purifier complaints were everywhere. One tenant couldn't get drinking water for 4 days because of a backend issue. 💧"
  },
  {
    text: "My room doesn't have a full-length mirror. Can you install one? I need it for work since I have video calls.",
    isReal: false,
    context: "Fake — but 'there is no mirror in the room at all' was a real ticket. Mirrors were apparently optional in Flent's world. 🪞"
  },
  {
    text: "The mattress has a dip in the middle where the previous tenant clearly slept. My back hurts after every night.",
    isReal: false,
    context: "Fake — but mattress-is-too-hard AND mattress-is-too-soft were both real complaints, sometimes from the same property. The Goldilocks saga. 🛏️"
  },
  {
    text: "There's a water stain on the ceiling that's been growing larger over the past 2 weeks. I think there's a leak from the flat above.",
    isReal: false,
    context: "Fake — but water seepage through walls and ceilings was one of the most frequent real complaints. Seelan was enemy #1. 💧"
  },
  {
    text: "The main door makes a very loud creaking sound. My flatmates can hear when I come home late at night.",
    isReal: false,
    context: "Fake. But the door-slamming complaint was real — one tenant was literally frightened awake by roommates slamming doors. 🚪"
  },
  {
    text: "We need a proper drying rack for the balcony. Currently hanging clothes on random chairs.",
    isReal: false,
    context: "Fake. But remember the real complaint about a roommate drying underwear on the dining table? A drying rack would've solved that whole saga. 👔"
  },
  {
    text: "The gas stove only has 2 burners. Three of us cook different meals and it causes fights over who cooks when.",
    isReal: false,
    context: "Fake — but gas stove and cooking-related complaints were real. One tenant even ran out of gas and filed a ticket about it. 🔥"
  },
  {
    text: "Our electricity bill seems abnormally high this month. Is there a way to check if something is drawing extra power?",
    isReal: false,
    context: "Fake — but electricity billing disputes were a major real category. One tenant even paid the wrong property's BESCOM bill by accident. ⚡"
  },
  {
    text: "The wardrobe smells musty inside. I think it hasn't been cleaned before handover. My clothes are absorbing the smell.",
    isReal: false,
    context: "Fake. But 'mattress topper stinks, I just can't sleep on it' was real. And move-in cleanliness was a constant pain point. 👔"
  },
  {
    text: "Can we get a bigger dining table? We're 4 tenants and the current table only seats 2 comfortably.",
    isReal: false,
    context: "Fake — but the real ticket about wanting a 6-seater dining table replacement was actual. And another tenant wanted their flimsy table replaced even though they 'don't even use it.' 🪑"
  },
  {
    text: "The balcony railing is slightly wobbly when you lean on it. Not urgent but wanted to flag before it becomes a safety issue.",
    isReal: false,
    context: "Fake. But the bathtub-with-sharp-cracks-that-can-cut-feet was horrifyingly real. Safety at Flent kept things interesting. ⚠️"
  },
  {
    text: "The UPI payment for rent didn't go through and now the app shows I owe double. Can someone check the backend?",
    isReal: false,
    context: "Fake — but 'I already paid the rent but still got message to pay it' was a real confused tenant ticket. Payment confusion was rampant. 💳"
  },
  {
    text: "I can hear my neighbor's TV through the wall every night. The walls seem paper thin. Is there any soundproofing option?",
    isReal: false,
    context: "Fake — but 'there is hole in the wall, because of which a lot of noise is travelling between rooms' was a real ticket. And they fixed it by literally covering the holes. 🧱"
  },
  {
    text: "The kitchen sink is draining very slowly. I think there's a blockage. Food particles keep floating back up.",
    isReal: false,
    context: "Fake — but 'kitchen sink is clogged and overflowing the drain' was real. And bathroom drainage being slow was a constant battle. 🚰"
  },
  {
    text: "There's a small cockroach problem in the bathroom. I've been seeing 2-3 every night near the drain.",
    isReal: false,
    context: "Fake — but cockroach tickets were so common that one tenant said 'the frequency of their visits has increased a lot lately' like they were tracking cockroach analytics. 🪳"
  },
  {
    text: "The iron provided is very old and leaks water onto clothes while pressing. It's ruined two of my work shirts already.",
    isReal: false,
    context: "Fake. But 'the washing machine is too old and is throwing lint and dirtying clothes further' was a real complaint about an appliance making clothes worse. 👔"
  },
  {
    text: "Can we paint the room a different color? The current white feels very clinical and depressing.",
    isReal: false,
    context: "Fake — but 'I got time to arrange my room now and came across some minor dents and paint stuff' was a real complaint about wall condition. Nobody asked to repaint though. 🎨"
  },
  {
    text: "The study chair wheel broke and now it scratches the floor. Can I get a replacement chair?",
    isReal: false,
    context: "Fake. But 'work chairs' were on multiple real pending-items lists, and broken chairs were a recurring theme. 🪑"
  },
  {
    text: "There's a leak under the kitchen sink but only when the washing machine drains. I think the pipes are connected wrong.",
    isReal: false,
    context: "Fake — but the interconnected plumbing disasters at Flent were legendary. One tenant's bathroom leak was 'troubling people staying in the flat below.' 🔧"
  },
  {
    text: "The bed frame is making creaking noises whenever I move. My flatmate in the next room has started making jokes about it.",
    isReal: false,
    context: "Fake — but 'bed small, makes noise, is unstable' was very real. Multiple beds broke across Flent properties. One bed was described as 'a little curved to sleep in.' 🛏️"
  },
  {
    text: "We've been without a working microwave for 2 weeks now. We rely on it for reheating meals since none of us cook much.",
    isReal: false,
    context: "Fake — but one real microwave was literally smoking in under a minute. And getting replacements took real time. 💨"
  },
  {
    text: "The bathroom door hinge is loose and the door swings open on its own. Need a carpenter to tighten it.",
    isReal: false,
    context: "Fake — but 'the main door of the room opens up in case of strong wind even in locked condition' was real. Doors at Flent had a mind of their own. 🚪"
  },
  {
    text: "The landlord's old sofa is still in the living room. It's very ugly and takes up space. Can Flent remove it?",
    isReal: false,
    context: "Fake — but 'garbage furniture on top that I'd like to get removed' was a real ticket. Also real: 'mattress to be discarded' and 'cupboard to be picked up by landlord.' 🛋️"
  },
  {
    text: "My room's tubelight flickers for about 30 seconds every time I turn it on. After that it works fine.",
    isReal: false,
    context: "Fake — but 'tubelight flickering' was real. And 'change of lightin the kitchen' turned out to be a false alarm. Lights at Flent lived dramatic lives. 💡"
  },
  {
    text: "The common area smells like someone's been smoking but no one admits to it. Can you put up a no-smoking sign?",
    isReal: false,
    context: "Fake — but the underwear complaint also mentioned 'roommates who smoke and leave cigarettes in the ashtray' as part of the saga. Smoking complaints were real. 🚬"
  },
  {
    text: "Need the RO water purifier serviced. The filter indicator has been red for a month and the water tastes like chlorine.",
    isReal: false,
    context: "Fake. But 'our water supply has strong chlorine smell, the issue started 2 weeks back' was a real ticket. And RO issues were everywhere. 💧"
  },
  {
    text: "The bathroom exhaust fan runs but doesn't actually pull any air. The mirror stays foggy for 20+ minutes after a shower.",
    isReal: false,
    context: "Fake — but the real exhaust fan request for bathroom ventilation was rejected. Those mirrors are going to stay foggy. 🪞"
  },
  {
    text: "4-5th time water has entered our house through the balcony even though door is closed. Balcony gets flooded even though plumber already checked drains.",
    isReal: false,
    context: "Trick question — this is actually almost word-for-word a REAL ticket! The actual one said 'cause of the rain' and the landlord's society builder visited but couldn't fix it. 🌧️"
  },
  {
    text: "Please arrange to get the doorbell shifted to the living area. It is right near my room and deliveries keep waking me up.",
    isReal: false,
    context: "Actually very close to a real ticket! A tenant really did ask for the doorbell to be relocated because deliveries disturbed their sleep. Flent actually got it done. 🔔"
  },
  {
    text: "I need a mosquito net for my bedroom window. There's no other ventilation and keeping it closed makes the room stuffy.",
    isReal: false,
    context: "Almost real — 'requested a mosquito net in room window' was an actual ticket. But it was closed with 'when required will get to know from tenant.' 🦟"
  },
  {
    text: "There's a weird sewage smell coming from the bathroom drain every evening. It goes away by morning.",
    isReal: false,
    context: "Fake — but 'water stinks of sewer' was a real complaint at one property. Evening-specific drain smells would be a new one though. 🚽"
  },
  {
    text: "The AC remote batteries die every 2 weeks. I think there's something draining them faster than normal.",
    isReal: false,
    context: "Fake — but AC remote not working was real, and one tenant's TV remote was tried with new batteries AND reset with ok+vol up and still didn't work. Remote mysteries abound. 🔋"
  },
]
