/* SITE STRUCTURE (short = label shown in the top menu; label = full heading): main sections, sub-topics and which PPT slides (data/ppt.js) each one shows.
   kind: "inline" = slides shown on the page; "cards" = clickable cards that open a pop-up;
   other kinds are special views built in app.js. */
window.NAV = [
 {id:"overview", label:"Overview", short:"Overview", subs:[
   {id:"intro", label:"Introduction", kind:"inline", slides:[1,2]},
   {id:"impact", label:"Impact at a Glance", kind:"inline", slides:[3]},
   {id:"map", label:"Impact Map of India", kind:"map"},
   {id:"journey", label:"Journey Timeline", kind:"journey"},
   {id:"summary", label:"Contributions at a Glance", kind:"inline", slides:[84]}]},
 {id:"performance", label:"Performance Indicators and Engagements", short:"Performance", subs:[
   {id:"research", label:"Research Performance", kind:"perf", slides:[4,5]},
   {id:"leadership", label:"Leadership and Professional Responsibilities", kind:"inline", slides:[9]},
   {id:"honours", label:"Honours and Awards", kind:"inline", slides:[10,11]},
   {id:"recognition", label:"Scientific Recognition", kind:"inline", slides:[12,8]},
   {id:"patents", label:"Patents and Technology Transfer", kind:"patents", slides:[6]},
   {id:"findings", label:"Quantified Scientific Findings", kind:"inline", slides:[7]}]},
 {id:"research", label:"Research, Development and Innovation", short:"Research & Innovation", subs:[
   {id:"infrastructure", label:"Research Infrastructure", kind:"cards", intro:13, slides:[14,15]},
   {id:"experimental", label:"Experimental and Numerical Structures", kind:"cards", intro:16, slides:[17,18,19,20,21,22,23,24,25,26,27,28]},
   {id:"3dcp", label:"3D Concrete Printing", kind:"cards", intro:29, slides:[30,31,32,33,34,35,36,37]},
   {id:"advanced", label:"Advanced Construction Techniques", kind:"cards", intro:38, slides:[39,40,41,42]},
   {id:"risk", label:"Seismic Risk and Vulnerability Assessment", kind:"cards", intro:43, slides:[44,45,46,47,48,49]},
   {id:"shm", label:"Structural Health Assessment and Rehabilitation", kind:"cards", intro:50, slides:[51,52,53,54]},
   {id:"heritage", label:"Heritage Structures and Conservation", kind:"cards", intro:55, slides:[56,57,58,59,60,61,62,63]},
   {id:"reconstruction", label:"Post-Disaster Reconstruction", kind:"cards", intro:64, slides:[65,66,67,68,69,70]}]},
 {id:"social", label:"Social Impact and Capacity Building", short:"Social Impact", subs:[
   {id:"socio", label:"Socio-Economic Contribution", kind:"inline", slides:[71,72]},
   {id:"dissemination", label:"Technology Dissemination", kind:"transfer", slides:[]},
   {id:"books", label:"Books, Guidelines and Knowledge Resources", kind:"inline", slides:[73,76]},
   {id:"training", label:"Training and Capacity Building", kind:"training", slides:[77]},
   {id:"stable", label:"STABLE Retrofit Initiatives", kind:"inline", slides:[74,75]},
   {id:"engagements", label:"National and International Engagements", kind:"inline", slides:[79]},
   {id:"conferences", label:"Conferences, Symposiums and Expert Lectures", kind:"cards", slides:[78,80,81,82,83]}]},
 {id:"output", label:"Research Output: Publications and Knowledge", short:"Publications", subs:[
   {id:"international", label:"International Journal Papers", kind:"pubs", key:"international", count:"60+", countNote:"papers in international journals (+4 accepted / in press, +18 under review)"},
   {id:"conference", label:"Conference and Symposium Papers", kind:"pubs", key:"conference", count:"111+", countNote:"conference & symposium papers"},
   {id:"national", label:"National Journal Papers", kind:"pubs", key:"national", count:"20+", countNote:"national journal papers"},
   {id:"books", label:"Books and Editions", kind:"pubs", key:"books", count:"23+", countNote:"books & editions"},
   {id:"chapters", label:"Book Chapters", kind:"pubs", key:"chapters", count:"20+", countNote:"book chapters"},
   {id:"technical", label:"Technical Documents", kind:"pubs", key:"technical", count:"10+", countNote:"technical documents"},
   {id:"tools", label:"Design Tools and Brochures", kind:"pubs", key:"tools", count:"5+", countNote:"design tools / brochures"},
   {id:"documentary", label:"Documentaries", kind:"pubs", key:"documentary", count:"5+", countNote:"documentaries"}]},
 {id:"projects", label:"Projects", short:"Projects", subs:[
   {id:"international", label:"International Projects", kind:"projects", key:"international"},
   {id:"game", label:"Game-Changing Projects", kind:"projects", key:"game"},
   {id:"rnd", label:"R&D Projects", kind:"projects", key:"rnd"},
   {id:"sponsored", label:"Sponsored Research Projects", kind:"projects", key:"sponsored"},
   {id:"dev", label:"Developmental Projects", kind:"projects", key:"dev"}]},
 {id:"downloads", label:"Downloads", short:"Downloads", subs:[
   {id:"books", label:"Books", kind:"downloads", key:"books"},
   {id:"cv", label:"CV & Documents", kind:"downloads", key:"documents"}]}
];
