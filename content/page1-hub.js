window.OV_PAGES = window.OV_PAGES || {};

window.OV_PAGES.hub = {
  slug: "afectiuni",
  url: "/afectiuni",
  metaTitle: "Afecțiuni oculare: diagnostic și tratament | Oftavision",
  metaDesc: "Ghid medical Oftavision pentru toate afecțiunile oculare: cornee, cristalin, retină, glaucom, refracție. Diagnostic și tratament cu dr. Alina Gheorghe.",
  breadcrumb: [
    {label: "Oftavision", href: "#"},
    {label: "Afecțiuni"}
  ],
  kicker: "Ghidul pacientului",
  h1: "Afecțiuni oculare tratate la Oftavision",
  lede: "Peste 25 de afecțiuni grupate pe opt categorii anatomice — de la cataractă și ochi uscat până la keratoconus, distrofie Fuchs și transplant de cornee. Fiecare cu pagina ei dedicată: ce e boala, cum se manifestă, cum o diagnosticăm și ce opțiuni există în 2026.",
  heroIllustration: "eyemap",
  heroStats: [
    {n: "25+", l: "afecțiuni tratate"},
    {n: "8", l: "categorii anatomice"},
    {n: "4", l: "clinici în România"},
    {n: "15+", l: "ani experiență"}
  ],
  toc: [
    {id: "intro", label: "Introducere"},
    {id: "categorii", label: "Cum sunt organizate afecțiunile"},
    {id: "diagnostic", label: "De ce contează diagnosticul precis"},
    {id: "tratament", label: "De la conservator la chirurgie"},
    {id: "pasi", label: "Pașii pacientului"},
    {id: "urgente", label: "Când se impune o consultație"},
    {id: "faq", label: "Întrebări frecvente"}
  ],
  intro: [
    "Ochiul este un organ complex, iar numărul de afecțiuni care pot să îi afecteze funcția este considerabil. La Oftavision, fiecare afecțiune oculară are o pagină dedicată, construită astfel încât pacientul să găsească în câteva minute răspunsurile esențiale: ce este boala, cum se manifestă, cum se confirmă diagnosticul și ce opțiuni de tratament există în 2026.",
    "Rolul acestui ghid este să pregătească pacientul pentru consultație, nu să o înlocuiască. Un pacient informat corect ajunge la medic cu întrebările potrivite și cu așteptări realiste, iar acest lucru scurtează drumul până la diagnostic și până la un plan terapeutic adaptat.",
    "Sub coordonarea medicală a Dr. Alina Gheorghe — medic primar oftalmolog cu doctorat în chirurgia corneei, formare la Harvard Medical School, stagii la Milano și certificare europeană FEBO — echipa Oftavision diagnostichează și tratează peste 25 de afecțiuni oculare grupate pe opt categorii anatomice."
  ],
  categories: [
    {id: "cornee", label: "Corneea", count: 8, conditions: ["Keratoconus", "Distrofia Fuchs", "Edem cornean", "Keratite", "Herpes ocular", "Cicatrici și neovascularizație", "Distrofii corneene", "Eroziuni recurente"], desc: "Prima lentilă a ochiului. Tratament prin DMEK, DSAEK, DALK, keratoplastie penetrantă și crosslinking.", active: true},
    {id: "cristalin", label: "Cristalinul", count: 2, conditions: ["Cataracta", "Cataracta secundară"], desc: "Lentila internă. Cataracta este cea mai frecventă cauză de scădere a vederii după 50 de ani."},
    {id: "refractie", label: "Vicii de refracție", count: 4, conditions: ["Miopia", "Hipermetropia", "Astigmatismul", "Presbiopia"], desc: "Nu sunt boli, dar afectează zilnic calitatea vieții. Corecție optică sau chirurgie refractivă."},
    {id: "retina", label: "Retina și vitrosul", count: 5, conditions: ["DMLV", "Retinopatia diabetică", "Ocluzii vasculare", "Decolare de retină", "Membrană epiretiniană"], desc: "Straturile profunde unde lumina devine impuls nervos. Injecții anti-VEGF, laser, vitrectomie."},
    {id: "glaucom", label: "Glaucom", count: 1, conditions: ["Glaucom (multiple forme)"], desc: "„Hoțul tăcut al vederii\". Pierderea de câmp vizual este ireversibilă fără diagnostic la timp."},
    {id: "suprafata", label: "Suprafața oculară", count: 2, conditions: ["Sindromul de ochi uscat", "Pterigion"], desc: "Mai frecvent decât se crede — mai ales după 40 de ani și la cei cu mult timp în fața ecranelor."},
    {id: "pleoape", label: "Pleoape", count: 3, conditions: ["Șalazion", "Ectropion", "Entropion"], desc: "Rol esențial în protecția corneei. Malpozițiile palpebrale netratate afectează direct corneea."},
    {id: "pediatrie", label: "Oftalmopediatrie", count: 4, conditions: ["Strabism", "Ambliopie", "Hipermetropia congenitală", "Screening ROP"], desc: "Patologia copilului se abordează diferit. Echipamente adaptate vârstei în toate clinicile."}
  ],
  diagnosticSection: {
    h: "De ce un diagnostic precis crește șansele de vindecare",
    body: [
      "Multe afecțiuni oculare au simptome aparent similare. Pacientul vine la cabinet spunând că vede mai neclar, că îl dor ochii sau că are senzația că îl deranjează ceva sub pleoapă, însă cauzele pot să fie radical diferite, iar tratamentele la fel.",
      "Un keratoconus diagnosticat la 20 de ani prin tomografie corneană MS-39 poate să fie stabilizat prin crosslinking și să nu necesite niciodată un transplant. Același keratoconus, rămas nediagnosticat zece ani, ajunge la stadii în care singura soluție rămâne intervenția chirurgicală complexă.",
      "Pentru a sprijini deciziile clinice pe date obiective, Oftavision dispune de un set complet de investigații moderne."
    ],
    investigations: [
      {n: "MS-39", d: "Tomografie corneană"},
      {n: "OCT", d: "Nerv optic și maculă"},
      {n: "MicroSpec", d: "Numărătoare endoteliu"},
      {n: "Câmp vizual", d: "Computerizat"},
      {n: "Biometrie", d: "Optică, calcul lentile"},
      {n: "Meibo", d: "Glandele Meibomius"}
    ]
  },
  treatmentSection: {
    h: "De la tratament conservator la chirurgie",
    lede: "Nu orice afecțiune oculară necesită intervenție chirurgicală. Decizia chirurgicală se ia atunci când beneficiul pentru vedere depășește clar riscurile și când opțiunile conservatoare s-au dovedit insuficiente.",
    services: [
      {h: "Chirurgia cataractei", body: "Facoemulsificare prin incizie de 2 mm, cu implant de lentilă intraoculară personalizată (monofocală, torică, multifocală, trifocală sau EDOF). 15-30 de minute, anestezie prin picături, externare în aceeași zi."},
      {h: "Transplantul de cornee", body: "DMEK și DSAEK pentru distrofia Fuchs și disfuncțiile endoteliale. DALK pentru patologiile stromale profunde. Keratoplastie penetrantă atunci când defectul interesează toate straturile."},
      {h: "Crosslinkingul cornean", body: "Întărirea biochimică a corneei cu riboflavină și UV-A. Oprește evoluția keratoconusului în peste 90% din cazuri când e aplicat la momentul potrivit."},
      {h: "Injecții intravitreene", body: "Anti-VEGF (Eylea, Vabysmo, Lucentis) pentru DMLV umedă, edemul macular diabetic și ocluziile venoase retiniene."},
      {h: "Chirurgia retinei", body: "Instrumente 25G/27G pentru vitrectomie, peeling de membrană epiretiniană, decolare de retină. Tamponadă cu gaz sau ulei siliconic acolo unde e necesar."},
      {h: "Chirurgia glaucomului", body: "Laser SLT, iridotomie YAG, trabeculectomie clasică și tehnici MIGS — microchirurgia minim invazivă a glaucomului."}
    ]
  },
  stepsSection: {
    h: "Pașii pe care îi face pacientul când ajunge la Oftavision",
    steps: [
      {n: "01", h: "Consultația inițială", body: "În 45-60 de minute: acuitate vizuală, refracție obiectivă și subiectivă, presiune intraoculară, biomicroscop, fund de ochi după dilatarea pupilei. Investigații complementare în funcție de suspiciune."},
      {n: "02", h: "Diagnostic și plan scris", body: "La finalul consultației, pacientul primește un diagnostic și un plan de tratament cu alternativele disponibile și costuri transparente."},
      {n: "03", h: "Decizia împreună", body: "Atunci când este indicată o intervenție chirurgicală, medicul explică tehnica propusă, beneficiile, riscurile, recuperarea — și opțiunea de a nu interveni, acolo unde e o alegere medicală rezonabilă."},
      {n: "04", h: "Continuitate în rețea", body: "Cele 4 clinici (București, Călărași, Urziceni, Caracal) funcționează după aceleași protocoale. Follow-up-ul postoperator poate fi preluat la clinica locală."}
    ]
  },
  urgentSection: {
    h: "Când se impune o consultație oftalmologică",
    urgentH: "Urgențe — evaluare în aceeași zi",
    urgent: [
      "Pierderea bruscă a vederii",
      "Fulgere luminoase în câmpul vizual",
      "„Perdea\" sau pată fixă care acoperă vederea",
      "Durere intensă cu roșeață și fotofobie",
      "Traumatism ocular",
      "Diplopie instalată brusc"
    ],
    routineH: "Controale planificate",
    routine: [
      "Orice copil — minim un control înainte de școală (ambliopia se corectează doar până la 7-8 ani)",
      "După 40 de ani — screening glaucom și evaluare retină",
      "Pacienții cu diabet — fund de ochi cel puțin anual",
      "Antecedente familiale de glaucom, miopie mare, keratoconus, DMLV — program regulat"
    ]
  },
  faq: [
    {q: "Ce calificare are Dr. Alina Gheorghe?", a: "Dr. Alina Gheorghe este medic primar oftalmolog cu doctorat în chirurgia corneei, formare postuniversitară la Harvard Medical School (SUA), stagii la Ospedale San Raffaele din Milano și certificare europeană FEBO. Coordonează medical toate cele patru clinici Oftavision."},
    {q: "Care este diferența între o consultație de rutină și una de urgență?", a: "O consultație de urgență se programează în aceeași zi pentru pierdere bruscă de vedere, durere intensă, traumatism, fulgere sau perdea în câmpul vizual. O consultație de rutină este una planificată, pentru screening sau pentru simptome cronice care nu pun în pericol imediat funcția vizuală."},
    {q: "Ce investigații se fac în timpul unei consultații complete?", a: "Consultația standard include testarea acuității vizuale, refracția obiectivă și subiectivă, măsurarea presiunii intraoculare, examenul segmentului anterior la biomicroscop și examenul fundului de ochi. În funcție de suspiciunea clinică, se adaugă tomografie corneană, OCT, câmp vizual, microscopie speculară sau alte investigații complementare."},
    {q: "Pot fi tratate toate afecțiunile în oricare dintre clinicile Oftavision?", a: "Consultațiile și investigațiile de rutină se fac în toate cele patru clinici. Intervențiile chirurgicale majore (transplant de cornee, vitrectomie, chirurgie MIGS) se efectuează la clinica principală din București și în blocul operator din Călărași, iar follow-up-ul poate fi preluat la clinica locală."},
    {q: "Cât durează o consultație oftalmologică completă la Oftavision?", a: "Între 45 și 60 de minute. Timpul se alocă astfel încât examenul să includă toate etapele necesare (dilatarea pupilei, examenul fundului de ochi, investigații complementare) și să rămână suficient timp pentru discuție și explicații, în limbaj accesibil pacientului."},
    {q: "Este nevoie de trimitere de la medicul de familie?", a: "Nu. Pacienții se pot programa direct la Oftavision, prin telefon, fără bilet de trimitere. Este utilă totuși aducerea investigațiilor și a documentelor medicale anterioare. Acceptăm consultații cu bilet de trimitere în câteva dintre locații — întreabă la recepție."},
    {q: "Ce se întâmplă dacă diagnosticul necesită o intervenție chirurgicală complexă?", a: "Pacientul primește un plan complet cu tehnica propusă, riscurile, recuperarea și costurile. Intervenția se programează la clinica unde echipa și dotările sunt cele adecvate cazului, iar pregătirea preoperatorie și follow-up-ul pot fi coordonate între clinicile rețelei."}
  ],
  related: [
    {label: "Afecțiuni ale corneei", href: "#cornee"},
    {label: "Afecțiuni ale cristalinului", href: "#"},
    {label: "Vicii de refracție", href: "#"},
    {label: "Afecțiuni ale retinei", href: "#"},
    {label: "Glaucom", href: "#"},
    {label: "Suprafața oculară", href: "#"},
    {label: "Afecțiunile pleoapelor", href: "#"}
  ],
  about: "Afecțiuni oculare (multiple)"
};
