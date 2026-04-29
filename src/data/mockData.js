// ─────────────────────────────────────────────────────────────────────────────
// FarmEyes — Mock Data (English, 250 cows)
// ─────────────────────────────────────────────────────────────────────────────

export const FARM = {
  name: "Green Meadows Farm",
  owner: "James Thornton",
  location: "Normandy, France",
  totalCows: 250,
  plan: "Pro",
  healthScore: 84,
  dailyMilk: 15800,
  monthlySavings: 6400,
}

// ─── Cow generator ────────────────────────────────────────────────────────────
const BREEDS    = ["Prim'Holstein","Normande","Charolaise","Montbéliarde","Limousine","Angus","Jersey","Brown Swiss","Hereford","Simmental"]
const BARNS     = ["Main Barn","East Barn","Maternity","North Pasture","West Barn"]
const STATUSES  = ["ok","ok","ok","ok","ok","ok","warn","warn","urgent","heat"]
const STATUS_LABELS = { ok:"Healthy", warn:"Watch", urgent:"Alert", heat:"In Heat" }
const ISSUES_OK   = ["Normal rumination","Optimal production","All vitals normal","High milk yield","Excellent condition","Resting well"]
const ISSUES_WARN = ["Rumination –15%","BCS declining","Mild limp (grade 1)","Reduced feed intake","Slight lethargy","Pre-calving signs","Anoestrus 45d","Weight loss –3%"]
const ISSUES_URGENT=["Lameness grade 3","Mastitis suspected","High fever 40.1°C","Injury detected","Severe lameness","Not eating 24h"]
const ISSUES_HEAT = ["Heat detected 92%","Heat detected 88%","Heat detected 95%","Mating window 12h","AI window open"]

const HISTORY_TEMPLATES = [
  [{ type:"ok", event:"Annual health check — All clear", date:"3 months ago" },{ type:"ok", event:"Successful AI — Pregnancy confirmed", date:"8 months ago" }],
  [{ type:"warn", event:"Mild lameness treated (grade 1)", date:"3 weeks ago" },{ type:"ok", event:"Calving — Female calf 41kg", date:"4 months ago" }],
  [{ type:"ok", event:"Vaccination booster completed", date:"2 months ago" },{ type:"ok", event:"Record milk day: 38L", date:"5 months ago" }],
  [{ type:"warn", event:"Subclinical mastitis treated", date:"6 weeks ago" },{ type:"neutral", event:"Calving — Male calf 44kg", date:"7 months ago" }],
  [{ type:"ok", event:"BCS score improved to 3.2", date:"1 month ago" },{ type:"ok", event:"AI successful", date:"9 months ago" }],
]
const REC_TEMPLATES = [
  "All vital signs within normal range. Continue routine monitoring.",
  "Rumination slightly below baseline. Check feed quality and availability.",
  "Locomotion score elevated. Schedule hoof trimming within 48h. Estimated loss: €4.55/day.",
  "Heat detected with 92% confidence. Optimal AI window in 14h. Contact inseminator.",
  "Pre-calving behaviour observed. Prepare maternity pen. Monitor overnight 22h–5h.",
  "BCS below optimal (2.8/5). Review ration — consider energy supplement.",
  "Anoestrus >45 days. Recommend veterinary examination for ovarian cyst.",
  "High temperature 40.1°C. Isolate and call vet immediately.",
]

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)] }
function randFloat(min, max, dec=1) { return parseFloat((Math.random()*(max-min)+min).toFixed(dec)) }
function randInt(min, max) { return Math.floor(Math.random()*(max-min+1))+min }
function dateAgo(daysMin, daysMax) {
  const d = randInt(daysMin, daysMax)
  if (d < 1) return "Today"
  if (d === 1) return "Yesterday"
  if (d < 7)  return `${d} days ago`
  if (d < 30) return `${Math.floor(d/7)} week${Math.floor(d/7)>1?'s':''} ago`
  if (d < 365) return `${Math.floor(d/30)} month${Math.floor(d/30)>1?'s':''} ago`
  return `${Math.floor(d/365)} year${Math.floor(d/365)>1?'s':''} ago`
}

const COW_NAMES = [
  "LUNA","BELLA","ROSE","FLORA","DAISY","MARGOT","CLAIRE","PEARL","STELLA","RUBY",
  "DOLLY","BESSIE","MOLLY","NORA","HAZEL","VIOLET","MAPLE","WILLOW","HEATHER","CLOVER",
  "BLOSSOM","CANDY","DOTTIE","ELSIE","FERN","GINGER","HOLLY","IVY","JASMINE","KIRA",
  "LACY","MABEL","NANCY","OLIVE","PATSY","QUINN","RAVEN","SANDY","TILLY","UNA",
  "VERA","WINNIE","XENA","YOLANDA","ZELDA","ABBY","BETTY","CONNIE","DIANA","ELIZA",
  "FAITH","GRACE","HOPE","IRENE","JUNE","KATE","LAURA","MARIE","NINA","ORA",
  "PRUE","QUEEN","RHONDA","SARA","TARA","UMA","VEDA","WREN","XYLIA","YARA",
  "ZARA","ALICE","BONNIE","COCO","DELIA","EMMA","FREDA","GALA","HILDA","INDIA",
  "JUNO","KARMA","LENA","MONA","NOVA","OPAL","PETRA","RANA","SENNA","TERRA",
  "URSA","VALE","WILLA","XARA","YUKI","ZENA","ALMA","BREA","CALI","DANI",
  "EDEN","FAYE","GWEN","HANA","ISLA","JADE","KAIA","LILA","MIRA","NELL",
  "ODEA","PITA","ROMA","SHEA","TEVA","ULNA","VINA","WAVA","XELA","YAMA",
  "AIDA","BELA","CODA","DIVA","ENYA","FORA","GAIA","HORA","IANA","JADA",
  "KODA","LONA","MARA","NALA","OONA","POLA","RONA","SOLA","TONA","ULVA",
  "VOLA","WONA","XONA","YONA","ZONA","ACRA","BINA","CENA","DENA","EELA",
  "FINA","GENA","HENA","JENA","KENA","LENA2","MENA","NENA","OENA","PENA",
  "RENA","SENA","TENA","UENA","VENA","WENA","XENA2","YENA","ANNA","BIBI",
  "CICI","DIDI","FIFI","GIGI","HIHI","JIJI","KIKI","LILI","MIMI","NINI",
  "PIPI","RIRI","SISI","TITI","VIVI","WIWI","XIXI","YIYI","ZUZU","BOBO",
  "COCO2","DODO","FOFO","GOGO","HOHO","JOJO","KOKO","LOLO","MOMO","NONO",
  "POPO","RORO","SOSO","TOTO","VUVU","WOWO","XOXO","YOYO","ZULU","ALFA",
  "BETA","GAMMA","DELTA","ECHO","FOXT","GOLF","HOTEL","INDIA2","JULIET","KILO",
  "LIMA","MIKE","NOVEMBER","OSCAR","PAPA","ROMEO","SIERRA","TANGO","UNIFORM","VICTOR",
  "WHISKEY","XRAY","YANKEE","ZULU2","APPLE","BERRY","CHERRY","DELIA2","EMBER","FROST"
]

export const COWS = Array.from({ length: 250 }, (_, i) => {
  const status = STATUSES[Math.floor(Math.random() * STATUSES.length)]
  const breed  = rand(BREEDS)
  const barn   = rand(BARNS)
  const age    = randInt(2, 10)
  const isDairy = !["Charolaise","Limousine","Angus","Hereford"].includes(breed)
  const baseMilk = isDairy ? randFloat(18, 38) : randFloat(4, 12)
  const loco = status === 'urgent' ? randFloat(2.5, 4.0) : randFloat(1.0, 2.0)
  const temp = status === 'urgent' ? randFloat(39.2, 40.5) : randFloat(38.2, 39.0)
  const rum  = status === 'warn' || status === 'urgent' ? randFloat(5.0, 7.5) : randFloat(7.5, 10.5)
  const milk = status === 'urgent' ? baseMilk * randFloat(0.6, 0.8) : status === 'warn' ? baseMilk * randFloat(0.85, 0.95) : baseMilk
  const issue =
    status === 'ok'     ? rand(ISSUES_OK) :
    status === 'warn'   ? rand(ISSUES_WARN) :
    status === 'urgent' ? rand(ISSUES_URGENT) :
    rand(ISSUES_HEAT)

  const calvingDaysAgo = randInt(14, 300)
  const calvingDate = new Date(Date.now() - calvingDaysAgo * 86400000)
  const calvingStr  = calvingDate.toLocaleDateString('en-GB', { day:'2-digit', month:'2-digit', year:'numeric' })
  const gestMonth   = status === 'heat' ? null : randInt(0, 9)

  return {
    id:       i,
    name:     COW_NAMES[i] || `COW${i}`,
    num:      `#${String(i + 1).padStart(3, '0')}`,
    breed,
    barn,
    age,
    status,
    label:    STATUS_LABELS[status],
    issue,
    temp:     parseFloat(temp.toFixed(1)),
    rum:      parseFloat(rum.toFixed(1)),
    rest:     parseFloat(randFloat(10, 14).toFixed(1)),
    loco:     parseFloat(loco.toFixed(1)),
    bcs:      parseFloat(randFloat(2.5, 4.0).toFixed(1)),
    milk:     parseFloat(milk.toFixed(1)),
    calving:  calvingStr,
    gestMonth,
    isDairy,
    rec:      REC_TEMPLATES[i % REC_TEMPLATES.length],
    history: [
      { type: status === 'urgent' ? 'alert' : status === 'warn' ? 'warn' : 'ok', event: issue, date: "Today" },
      ...HISTORY_TEMPLATES[i % HISTORY_TEMPLATES.length],
    ],
  }
})

// Force a few dramatic cows at the top for demo visibility
Object.assign(COWS[0], { name:"LUNA",  num:"#001", status:"urgent", label:"Alert",   issue:"Lameness grade 3 — Right rear hoof", loco:3.2, temp:39.2, milk:18.2, rec:"Locomotion score 3.2 rising for 3 days. Inspect right rear hoof. Hoof trimming within 48h. Estimated loss: £4.55/day." })
Object.assign(COWS[1], { name:"BELLE", num:"#002", status:"heat",   label:"In Heat", issue:"Heat detected 95% confidence — AI in 14h", temp:38.7, rum:9.1, milk:29.4, rec:"Heat detected at 95% confidence. Activity peak +42% at 04:12. Optimal AI window in 14h. Contact inseminator now." })
Object.assign(COWS[2], { name:"ROSE",  num:"#003", status:"warn",   label:"Watch",   issue:"Pre-calving behaviour — J+8", temp:38.5, rum:8.8, milk:21.0, rec:"Pre-calving behaviour detected: isolation, frequent lying/standing. Prepare maternity pen. Monitor closely 10pm–5am." })
Object.assign(COWS[3], { name:"FLORA", num:"#004", status:"warn",   label:"Watch",   issue:"Anoestrus 65 days", temp:38.6, rum:8.2, milk:24.1, rec:"65 days without heat detection. Suspected ovarian cyst or prolonged post-partum anoestrus. Vet examination recommended this week." })
Object.assign(COWS[4], { name:"DAISY", num:"#005", status:"ok",     label:"Healthy", issue:"All vitals normal — Top producer", temp:38.4, rum:9.4, milk:31.2, rec:"All indicators within normal range. Milk production at genetic potential peak. Continue standard monthly monitoring." })
Object.assign(COWS[5], { name:"MARGOT",num:"#006", status:"warn",   label:"Watch",   issue:"Rumination –18% vs baseline", temp:38.8, rum:6.9, milk:16.8, rec:"Rumination 18% below personal baseline. Check appetite and inspect for signs of early ketosis. Consider propylene glycol supplement." })

// ─── Sensors ──────────────────────────────────────────────────────────────────
export const SENSORS = [
  { id:"temp",  icon:"🌡️", label:"Temperature",    value:"18°C",     raw:18,  min:0, max:30,   okMin:10, okMax:22,   color:"#BA7517", status:"ok"    },
  { id:"hum",   icon:"💧", label:"Humidity",        value:"68%",      raw:68,  min:0, max:100,  okMin:50, okMax:80,   color:"#378ADD", status:"ok"    },
  { id:"nh3",   icon:"💨", label:"Ammonia NH₃",     value:"24 ppm",   raw:24,  min:0, max:40,   okMin:0,  okMax:20,   color:"#E24B4A", status:"alert" },
  { id:"co2",   icon:"🌬️", label:"CO₂",             value:"820 ppm",  raw:820, min:0, max:3000, okMin:0,  okMax:1500, color:"#1D9E75", status:"ok"    },
  { id:"lux",   icon:"☀️", label:"Light Level",     value:"340 lux",  raw:340, min:0, max:800,  okMin:100,okMax:600,  color:"#BA7517", status:"ok"    },
  { id:"noise", icon:"🔊", label:"Noise Level",      value:"52 dB",    raw:52,  min:0, max:100,  okMin:30, okMax:70,   color:"#888780", status:"ok"    },
]

// ─── Equipment ────────────────────────────────────────────────────────────────
export const EQUIPMENT_INIT = [
  { id:"vent",  label:"🌀 Forced Ventilation",       state:false },
  { id:"mist",  label:"💦 Misting System",            state:false },
  { id:"door",  label:"🚪 East Door (open)",          state:true  },
  { id:"light", label:"💡 Night Lighting",            state:true  },
  { id:"feed",  label:"🤖 Auto Feed Distribution",   state:true  },
  { id:"heat",  label:"🔥 Floor Heating (Maternity)",state:false },
]

// ─── Settings ─────────────────────────────────────────────────────────────────
export const SETTINGS_INIT = [
  { id:"push",   label:"🔔 Push notifications",        state:true  },
  { id:"report", label:"📊 Weekly auto reports",       state:true  },
  { id:"vet",    label:"🩺 Share data with vet",        state:false },
  { id:"carbon", label:"🌱 CO₂ footprint module",      state:false },
  { id:"sms",    label:"📱 SMS notifications",          state:true  },
  { id:"night",  label:"🌙 Silent mode (10pm–5am)",    state:true  },
  { id:"bench",  label:"📈 Anonymous benchmarking",    state:true  },
]

// ─── Alerts ───────────────────────────────────────────────────────────────────
export const ALERTS_INIT = [
  { id:1, type:"urgent", cat:"health", icon:"🚨", title:"LUNA #001 — Lameness grade 3",             body:"Inspect right rear hoof. Urgent trimming recommended. Estimated loss: £4.55/day.",              time:"18 min", read:false, cowId:0 },
  { id:2, type:"warn",   cat:"barn",   icon:"⚠️", title:"NH₃ 24 ppm — Main Barn",                  body:"Above safe threshold (>20 ppm). Activate forced ventilation immediately.",                      time:"42 min", read:false, cowId:null },
  { id:3, type:"info",   cat:"repro",  icon:"💙", title:"BELLE #002 — Heat confirmed 95%",          body:"Optimal AI window in 14h. Contact inseminator now.",                                            time:"1h",     read:false, cowId:1 },
  { id:4, type:"warn",   cat:"repro",  icon:"🤰", title:"ROSE #003 — Calving likely J+8",           body:"Pre-calving behaviour detected. Prepare maternity pen today.",                                  time:"2h",     read:true,  cowId:2 },
  { id:5, type:"warn",   cat:"health", icon:"📉", title:"MARGOT #006 — Rumination –18%",            body:"Unusual drop detected. Check appetite, possible early ketosis.",                                time:"3h",     read:true,  cowId:5 },
  { id:6, type:"info",   cat:"barn",   icon:"🌡️", title:"Forecast: +28°C tomorrow",                body:"THI forecast: 74. High heat stress risk. Prepare misting system.",                              time:"4h",     read:true,  cowId:null },
  { id:7, type:"info",   cat:"repro",  icon:"🔴", title:"FLORA #004 — Anoestrus 65 days",          body:"Vet examination recommended. Possible ovarian cyst.",                                           time:"6h",     read:true,  cowId:3 },
  { id:8, type:"warn",   cat:"health", icon:"🤒", title:"COW #089 — Fever 40.1°C detected",        body:"Temperature above threshold. Isolate animal and call vet.",                                     time:"8h",     read:true,  cowId:88 },
  { id:9, type:"info",   cat:"repro",  icon:"🐣", title:"3 calvings expected this week",           body:"ROSE #003 (J+8), LUNE #112 (J+3), AMBER #178 (J+5). Maternity pen availability required.",  time:"12h",    read:true,  cowId:null },
]

// ─── Reproduction ─────────────────────────────────────────────────────────────
export const REPRO = {
  heatDetection:  95,
  conceptionRate: 57,
  gestationRate:  68,
  calvingInterval: 68,
  heats: [
    { name:"BELLE", num:"#002", confidence:95, window:"AI in 14h",     badge:"AI Today", btype:"heat",   cowId:1 },
    { name:"HAZEL", num:"#029", confidence:78, window:"Monitor 6h",     badge:"Confirm",  btype:"warn",   cowId:null },
    { name:"PEARL", num:"#054", confidence:88, window:"AI in 8h",      badge:"AI Today", btype:"heat",   cowId:null },
    { name:"CLOVER",num:"#087", confidence:71, window:"Observe 12h",   badge:"Possible", btype:"warn",   cowId:null },
    { name:"STELLA",num:"#103", confidence:93, window:"AI in 6h",      badge:"AI Today", btype:"heat",   cowId:null },
  ],
  calvings: [
    { name:"ROSE",  num:"#003", daysLeft:8,  note:"Pre-calving signs detected · Prep maternity",   cowId:2 },
    { name:"AMBER", num:"#178", daysLeft:5,  note:"8 months gestation · Excellent condition",      cowId:null },
    { name:"LUNE",  num:"#112", daysLeft:3,  note:"Full term · Monitor tonight",                   cowId:null },
    { name:"COCO",  num:"#201", daysLeft:12, note:"7 months gestation · Normal progress",          cowId:null },
  ],
  toExamine: [
    { name:"FLORA", num:"#004", issue:"Anoestrus 65d",         badge:"Vet?",        btype:"urgent", cowId:3 },
    { name:"MABEL", num:"#038", issue:"Failed AI — J+21",      badge:"AI failed",   btype:"urgent", cowId:null },
    { name:"HOLLY", num:"#092", issue:"Anoestrus 52d",         badge:"Vet?",        btype:"warn",   cowId:null },
    { name:"SANDY", num:"#145", issue:"Irregular cycles",      badge:"Monitor",     btype:"warn",   cowId:null },
  ],
}

// ─── Charts ───────────────────────────────────────────────────────────────────
export const PROD_DATA = [148, 154, 141, 162, 158, 167, 155]
export const PROD_DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
export const TEMP_DATA  = [12, 11, 13, 15, 18, 20, 20, 19, 18, 17, 16, 14]
export const TEMP_LABELS = ["6am","7am","8am","9am","10am","11am","12pm","1pm","2pm","3pm","4pm","5pm"]

// ─── Breed stats (for analytics) ─────────────────────────────────────────────
export const BREED_STATS = BREEDS.map(b => ({
  breed: b,
  count: COWS.filter(c => c.breed === b).length,
  avgMilk: parseFloat((COWS.filter(c=>c.breed===b).reduce((s,c)=>s+c.milk,0) / (COWS.filter(c=>c.breed===b).length||1)).toFixed(1)),
  alerts: COWS.filter(c=>c.breed===b && c.status!=='ok').length,
}))
