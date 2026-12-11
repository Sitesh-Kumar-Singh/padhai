/* Motivation lines shown every 30 minutes of study on the timer.
   {name} is replaced with NAME. Add, change or remove lines freely. */
(function (root) {
  var NAME = 'Ankita';
  var LINES = [
    '{name}, half an hour done. That is real progress, not a plan. Keep going.',
    'Every minute you put in today is a mark you can collect in February, {name}.',
    '{name}, nobody remembers the easy days. They remember who kept showing up. You are showing up.',
    'Small steps, every day, {name}. That is how a whole syllabus gets done.',
    'You do not need to feel ready, {name}. You just need to keep turning pages.',
    '{name}, the topic that feels hard today will feel easy in the revision round. Stay with it.',
    'Discipline beats motivation, {name}, and you are proving it right now.',
    '{name}, one more focused stretch. Future you is already saying thank you.',
    'Hard work done quietly shows up loudly on result day, {name}.',
    '{name}, you are closer than you were 30 minutes ago. That is the whole game.',
    'Doubt is normal, {name}. Doing it anyway is what makes a topper.',
    '{name}, drink some water, stretch for a minute, then go again. You have got this.',
    'IIT Madras is setting the paper, {name}. You are setting the pace.',
    '{name}, a calm mind remembers more. Breathe, then carry on.',
    'Consistency is your superpower, {name}. Today counts.',
    '{name}, think of the day you see your GATE score. This hour is part of it.',
    'Mistakes now are free lessons, {name}. Mistakes in the exam are expensive. Keep practising.',
    '{name}, you have already done the hardest part: you started.',
    'One topic at a time, {name}. The mountain gets climbed one step at a time.',
    '{name}, your effort today is a gift to yourself in 2027.',
    'Thoda aur, {name}! Just a little more and this topic is yours.',
    '{name}, focus is a muscle. You are training it right now.',
    'Proud of you for sitting with this, {name}. Most people give up sooner.',
    '{name}, tough topics make strong rankers. Keep pushing.',
    // More English lines
    '{name}, you are not behind. You are exactly where your effort has brought you, and it keeps adding up.',
    'A rank is just many good hours stacked together, {name}. This is one of them.',
    '{name}, when it feels slow, remember: slow is still forward.',
    'You chose this goal, {name}. Every page today is you keeping that promise.',
    '{name}, revision is where marks are made. Respect the second read.',
    'Champions are built in boring hours like this one, {name}.',
    '{name}, a formula you understand is worth ten you memorised. Go deep.',
    'Your phone can wait, {name}. Your dream cannot.',
    '{name}, every PYQ you solve is one surprise less on exam day.',
    'Be proud of the hours nobody sees, {name}. Results see them.',
    '{name}, one chapter today, one chapter tomorrow. That is how toppers are made.',
    'Tired is fine, {name}. Quitting is not on the plan.',
    // Hinglish lines
    '{name}, aadha ghanta ho gaya! Bas aise hi chalte raho, manzil door nahi.',
    'Mehnat kabhi bekaar nahi jaati, {name}. Aaj ka har minute February mein kaam aayega.',
    '{name}, thak gayi? Ek glass paani, do minute stretch, phir wapas. Tum kar sakti ho!',
    'Chalo {name}, ek topic aur. Kal wali tum aaj wali tum ko thank you bolegi.',
    '{name}, darr sabko lagta hai. Topper woh hai jo darr ke saath bhi padhta hai.',
    'Dheere dheere hi sahi, {name}, par roz. Yahi asli formula hai.',
    '{name}, IIT Madras paper banayega, par rank tum banaogi.',
    'Bas thoda sa aur, {name}! Yeh topic tumhara hone wala hai.',
    '{name}, aaj ki mehnat, kal ka result. Simple hai.',
    'Mushkil topic se bhaagna nahi, {name}. Usko pakad lo, phir woh easy lagega.',
    '{name}, focus bana ke rakho. Phone baad mein, sapna pehle.',
    'Shabaash {name}! Itna lamba baithna sabke bas ki baat nahi.',
    '{name}, ghabrana mana hai. Ek ek karke sab ho jayega.',
    'Har din thoda better, {name}. Bas itna hi chahiye.',
    '{name}, revision mein hi asli marks chhupe hain. Doosri baar padhna mat chhodna.',
    'Jo aaj padh rahi ho, woh exam hall mein yaad aayega, {name}. Pakka.',
    '{name}, mood ka wait mat karo. Kaam shuru karo, mood khud aa jayega.',
    'Tumhari mehnat dikh rahi hai, {name}. Ruko mat.',
    '{name}, ek PYQ aur solve karo. Har sawaal ek naya lesson hai.',
    'Kya baat hai {name}! Timer chal raha hai aur tum bhi. Keep going!',
    '{name}, GATE ek din ka exam hai, par taiyaari roz ki. Aaj ka din bhi count karo.',
    'Galti se seekho, {name}, aur aage badho. Mistakes notebook tumhari dost hai.',
    '{name}, jitna paseena practice mein, utna kam tension exam mein.',
    'Chhota break le lo {name}, par chhutti nahi. Wapas aao full power ke saath!',
    // Shayris. \n breaks the line on the card; keep them to two or four lines.
    'Kitaabon mein chhupa hai woh raasta,\nJahan mehnat ka naam likha hai, {name} ka vaasta.',
    'Raat jagti hai jab duniya soti hai,\nUsi raat mein ek rank ki neev padti hai.',
    'Thak ke baithna gunaah nahi, {name},\nRuk ke reh jaana gunaah hai.',
    'Jo aaj ke panne tumne palte hain,\nKal wahi panne tumhara naam likhenge.',
    'Sapne woh nahi jo neend mein aaye,\nSapne woh hain jo is timer ke saath jaage.',
    'Har formula ek seedhi hai, {name},\nEk ek karke chadho, aasman door nahi.',
    'Mushkil raahein hi manzil tak le jaati hain,\nAasan raaste sirf bheed banaate hain.',
    'Yeh ghadi jo chal rahi hai, {name},\nYeh tumhari mehnat gin rahi hai.',
    'Jitni gehri padhai, utni unchi udaan,\nTumhare hisse mein likha hai imtihaan ka samman.',
    'Kaamyaabi shor nahi karti, {name},\nWoh chupchaap tumhari table par baithi hai.',
    'Aaj ka pasina, kal ka parinaam,\nMehnat kare bina kisi ka nahi hua naam.',
    'Jo doob ke padhta hai, wahi taira karta hai,\nKinara sirf unka jo lehron se nahi darta hai.',
    'Ek din aayega jab result bolega,\n"{name} ne haar nahi maani thi."',
    'Thodi si thakan, thoda sa sabr,\nAur phir tumhara naam, aur sabka adab.',
    'Padhai woh deewar hai, {name},\njo gir ke nahi, chadh ke banti hai.',
    'Jo waqt aaj kitaabon ko diya hai,\nWahi waqt kal tumhe salaam karega.',
    'Aadha ghanta aur, ek kadam aur,\n{name}, ab dekho manzil ki aur.',
    'Kitaab ke har panne mein ek sapna hai,\nJo padh raha hai, woh sapna uska apna hai.',
    'Na shor, na tamasha, na koi naam,\nBas chupchaap mehnat, aur phir inaam.',
    'Thak gaye toh baith ke saans le lo, {name},\nPar raasta chhodna, yeh humne seekha nahi.',
    'Diye ki tarah jalna padta hai,\nTab jaake andhera dhalna padta hai.',
    'Jinhe udna hai, woh zameen se nahi darte,\nJinhe padhna hai, woh neend se nahi haarte.',
    'Har sawaal jo aaj mushkil lagta hai,\nKal wahi tumhe sabse aasaan lagta hai.',
    'Mehnat ki syahi se likhi jaati hai taqdeer,\n{name}, tum hi ho apni kahani ki tasveer.',
    'Waqt ka kya hai, woh toh guzar hi jaata hai,\nJo usse pakad le, wahi kuch ban paata hai.',
    'Ek ek formula, ek ek concept,\n{name}, aise hi banta hai topper ka set.',
    'Raaste mein patthar aayenge, {name},\nUnhi se seedhi banake upar jaana hai.',
    'Sapne bade hain toh mehnat bhi badi chahiye,\nAur {name}, tumme dono ki kami nahi.',
    'Jo aaj kitaabon se dosti nibhayega,\nKal wahi result pe muskurayega.',
    'Chalte raho, chahe dheere hi sahi,\nRukne waalon ki kabhi manzil nahi.',
    'Ye jo thakaan hai, ye bhi guzar jaayegi,\nPar aaj ki padhai kaam aayegi.',
    'Kaanton bhari raah pe chalna aata hai,\n{name} ko apna naam likhna aata hai.',
    'Aasmaan ko chhoona hai toh, {name},\nPehle zameen pe pair jamaane padte hain.',
    'Har din thoda, har din sahi,\nPhir dekhna, {name}, manzil door nahi.',
    'Jab lage sab bhool rahi ho, {name},\nYaad rakhna, doharaana hi yaad banaata hai.',
    'Ek din yeh kamra, yeh mez, yeh raat,\nSab kahenge, {name} ne kar di thi baat.'
  ];
  // Rewards for each full hour studied in a day (all timer sessions together). The praise
  // grows with the hours. Past the last level, the last one repeats, with a reminder to rest.
  var LEVELS = [
    { title: 'Warm-up done', lines: [
      'First hour done, {name}! The hardest part was sitting down, and you did it.',
      '{name}, ek ghanta pakka! Engine garam ho gaya, ab gaadi daudegi.',
      'One hour in the bank, {name}. Many people never get this far today.',
      'Pehla ghanta, pehli seedhi, {name},\nAb rukna nahi, bas chadhte jaana hai.',
      'Shuruaat ho gayi, yeh bhi kam nahi,\nJo baith gaya, woh peeche reh sakta nahi.',
      'Ek ghante ne aaj raah dikhayi hai,\n{name}, manzil ne bhi aawaaz lagayi hai.'
    ] },
    { title: 'Steady player', lines: [
      'Two hours, {name}! This is no longer a mood, it is a habit.',
      '{name}, do ghante! Tumhari consistency ab dikhne lagi hai.',
      'Do ghante ki mehnat, {name},\nEk ek panna ab tumhara hai.',
      'Do ghante beete, kitaab khuli rahi,\n{name} ki lagan aaj bhi wahi rahi.',
      'Aadat ban jaaye toh mehnat aasaan hai,\nDo ghante mein dikh gaya, {name} mein jaan hai.',
      'Ghadi ki suiyan aage badhti gayin,\nAur {name} ki taiyaari bhi chadhti gayi.'
    ] },
    { title: 'Deep focus', lines: [
      'Three hours, {name}! That is a proper study day. Be proud of this one.',
      '{name}, teen ghante! Aaj ka din officially productive declare kiya jaata hai.',
      'Teen ghante ki tapasya, {name},\nKitaabein bhi ab tumhe pehchaanti hain.',
      'Teen ghante ka dhyaan, ek hi nishaana,\n{name} ko hai GATE mein naam kamaana.',
      'Duniya ne dekha bas ek band kamra,\nAndar {name} ka sapna roz hota hai gehra.',
      'Jo teen ghante tike, woh toofan se na darein,\n{name}, aise hi aage badhte rahein.'
    ] },
    { title: 'Topper mode', lines: [
      'Four hours, {name}! This is exactly how toppers spend their days.',
      '{name}, chaar ghante! Yeh topper wali padhai hai. Shabaash!',
      'Chaar ghante, ek hi lagan,\n{name} ke sapnon mein hai GATE ka gagan.',
      'Chaar ghante ki mehnat bekaar nahi jaati,\nYahi mehnat ek din rank ban ke aati.',
      'Toppers ki kahani mein kuch khaas nahi,\nBas chaar ghante roz, aur koi raaz nahi.',
      'Aaj ki thakaan kal ki muskaan hai,\n{name}, tumhari mehnat hi tumhari pehchaan hai.'
    ] },
    { title: 'Iron will', lines: [
      'Five hours, {name}! Very few people can do this. You just did.',
      '{name}, paanch ghante! Is dedication ko salaam. Ek achha sa snack deserve karti ho.',
      'Paanch ghante ki lagan dekh ke, {name},\nMehnat khud tumhare saath baith gayi.',
      'Paanch ghante, aur ab bhi aankhon mein chamak,\n{name}, yahi toh hai jeet ki pehli jhalak.',
      'Lohe jaisa iraada, sone jaisi lagan,\n{name} ke aage jhukega har imtihaan.',
      'Jo paanch ghante kitaabon ke naam kare,\nUska result khud uska intezaar kare.'
    ] },
    { title: 'Legend', lines: [
      'Six hours, {name}! Legendary day. Now take a proper break, your brain earned it.',
      '{name}, chhe ghante! Aaj tum legend ho. Ab thoda aaram bhi zaroori hai.',
      'Chhe ghante ka safar, {name},\nAaj ki raat neend bhi tumpe garv karegi.',
      'Chhe ghante ki kahani, sunegi ek din duniya,\nKaise {name} ne apna sapna khud chuna.',
      'Aaj itna diya hai, ab khud ko bhi do,\nThoda aaram, {name}, kal phir se udo.',
      'Legend woh nahi jo kabhi thake nahi,\nLegend woh hai jo thak ke bhi ruke nahi.'
    ] },
    { title: 'Unstoppable', lines: [
      '{h} hours today, {name}! Unstoppable. Rest well tonight, sleep makes it stick.',
      '{name}, {h} ghante! Kamaal kar diya. Ab paani piyo, aankhon ko aaram do.',
      '{h} ghante, {name}! Aaj ka din history hai. Kal ke liye bhi energy bachao.',
      '{h} ghante ki mehnat, ab bas itna kaam,\nPaani, khaana, neend, aur thoda aaraam.',
      'Aaj ka din tumne poora jeet liya, {name},\nAb aankhein band karo, sapna sach hone do.',
      'Itni mehnat ko salaam, {name},\nPar sehat bhi hai GATE ka ek imtihaan.'
    ] }
  ];
  var QUOTES = {
    name: NAME,
    pick: function (avoid) {
      var i = Math.floor(Math.random() * LINES.length);
      if (LINES.length > 1 && i === avoid) i = (i + 1) % LINES.length;
      return { i: i, text: LINES[i].replace(/\{name\}/g, NAME) };
    },
    // The reward for reaching h full hours today.
    milestone: function (h) {
      var lv = LEVELS[Math.min(h, LEVELS.length) - 1];
      var line = lv.lines[Math.floor(Math.random() * lv.lines.length)];
      return { i: -1, title: lv.title, text: line.replace(/\{name\}/g, NAME).replace(/\{h\}/g, h) };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = QUOTES;
  else root.QUOTES = QUOTES;
})(this);
