import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

// ── PALETTE ────────────────────────────────────────────────────────────────
const C = {
  white: "#FFFFFF", black: "#000000", bg: "#F3F3F3",
  dark: "#373A41", blue: "#0070FF", blueLight: "#90ABDD",
  navy: "#002753", gray: "#8E9299", green: "#045846", greenLight: "#56C394",
  bluePale: "#EBF3FF", navyMid: "#0A3D6B",
};

const FUEL_CLR = {
  oil:"#D64E12", gas:"#0070FF", coal:"#373A41", hydro:"#045846",
  solar:"#E8A020", biomass:"#7D5A1E", geo:"#7B2D8B", other:"#8E9299",
};

// ── DATA ────────────────────────────────────────────────────────────────────
const countries = [
  // ── THAILAND ──────────────────────────────────────────────────────────────
  { id:"th", flag:"🇹🇭", name:"ไทย", en:"Thailand", accent:"#E07B39",
    risk:"สูง", riskN:3, gdpImpact:"0.5–1.0%",
    me_oil:"70–75%", lng_mt:"8.5", lng_type:"นำเข้า", oil_kbd:"1,221",
    primary:[
      {name:"น้ำมัน",value:44,color:FUEL_CLR.oil},{name:"ก๊าซ",value:26,color:FUEL_CLR.gas},
      {name:"ถ่านหิน",value:12,color:FUEL_CLR.coal},{name:"ชีวมวล",value:9,color:FUEL_CLR.biomass},
      {name:"พลังน้ำ",value:4,color:FUEL_CLR.hydro},{name:"RE อื่น",value:5,color:FUEL_CLR.solar},
    ],
    power:[
      {name:"ก๊าซ",value:68,color:FUEL_CLR.gas},{name:"ถ่านหิน",value:17,color:FUEL_CLR.coal},
      {name:"ชีวมวล",value:8,color:FUEL_CLR.biomass},{name:"พลังน้ำ",value:3,color:FUEL_CLR.hydro},
      {name:"แสงอาทิตย์",value:3,color:FUEL_CLR.solar},{name:"น้ำมัน",value:1,color:FUEL_CLR.oil},
    ],
    importMarkets: {
      oil:[{country:"ซาอุดิอาระเบีย",pct:32,flag:"🇸🇦"},{country:"สหรัฐอาหรับเอมิเรตส์",pct:18,flag:"🇦🇪"},{country:"อิรัก",pct:12,flag:"🇮🇶"},{country:"คูเวต",pct:8,flag:"🇰🇼"},{country:"รัสเซีย",pct:15,flag:"🇷🇺"},{country:"อื่น ๆ",pct:15,flag:"🌍"}],
      lng:[{country:"ออสเตรเลีย",pct:45,flag:"🇦🇺"},{country:"กาตาร์",pct:20,flag:"🇶🇦"},{country:"สหรัฐฯ",pct:10,flag:"🇺🇸"},{country:"มาเลเซีย",pct:15,flag:"🇲🇾"},{country:"อื่น ๆ",pct:10,flag:"🌏"}],
    },
    strategy: {
      title:"แผนพัฒนาพลังงานแห่งชาติ (NEP 2023)",
      points:[
        "NEP 2023: รวม PDP + AEDP + Gas Plan + Oil Plan + EEP ไว้ในแผนเดียว",
        "PDP 2024 (ร่าง): เป้า 73 GW พลังงานหมุนเวียนภายในปี 2037 (โซลาร์ 39 GW, ลม 9 GW)",
        "เป้าหมาย: Carbon Neutrality ปี 2050 และ Net Zero ปี 2065",
        "ขยาย LNG terminal Map Ta Phut ถึง 18 MTPA เพื่อรองรับ LNG นำเข้าเพิ่มขึ้น",
        "เจรจาซื้อ LNG จากสหรัฐฯ 1 ล้านตัน/ปี เริ่มปี 2026 (กระจายความเสี่ยงจาก ME)",
        "PTT เจรจาไฟฟ้าพลังน้ำจาก สปป.ลาว 10,500 MW (เพิ่มการกระจายแหล่งพลังงาน)",
      ],
      gap:"ไทยยังพึ่งพา ME สูง 70–75% และคลังสำรองน้ำมัน (SPR) มีเพียง ~30 วัน ต่ำกว่ามาตรฐาน IEA 90 วัน",
    },
    crises:[
      {year:"2008",event:"วิกฤตราคาน้ำมัน (น้ำมัน $147/บาร์เรล)",impact:"เงินเฟ้อพุ่ง 9.2%; ขาดดุลการค้า $6 พันล้าน",policy:"อุดหนุนราคาน้ำมัน; ลด VAT ชั่วคราว; แจกเงินช่วยเหลือ 2,000 บาท",severity:3},
      {year:"2022",event:"วิกฤต Russia-Ukraine (น้ำมัน $120+, LNG สูงสุด $70/MMBtu)",impact:"เงินเฟ้อ 6.1% (สูงสุดในรอบ 14 ปี); ต้นทุนพลังงานเพิ่ม ~$4 พันล้าน",policy:"กองทุนน้ำมันเชื้อเพลิงอุดหนุน ดีเซล; ลดภาษีสรรพสามิต 5 บาท/ลิตร; เจรจา LNG ระยะยาวกับออสเตรเลีย",severity:3},
      {year:"2025*",event:"สงครามสหรัฐฯ–อิหร่าน (คาดการณ์: น้ำมัน $120–160, LNG $15–25)",impact:"ขาดดุลการค้าเพิ่ม $6–8 พันล้าน; เงินเฟ้อ 4–6%; GDP ลด 0.5–1.0%",policy:"ยังไม่มีแผนรับมือเฉพาะ (ต้องพัฒนาเร่งด่วน)",severity:4},
    ],
    impacts:[
      {scenario:"ราคาน้ำมัน +$20/บาร์เรล",impact:"ขาดดุลการค้าเพิ่ม ~$6–8 พันล้าน/ปี; บาทอ่อน",sev:"สูงมาก",sevN:4},
      {scenario:"ปิดช่องแคบฮอร์มุซ 30 วัน",impact:"น้ำมันดิบขาดแคลน; ราคาไฟฟ้าพุ่ง 20–30%",sev:"วิกฤต",sevN:5},
      {scenario:"LNG +$5/MMBtu",impact:"ต้นทุนไฟฟ้าเพิ่ม 15–20%; กระทบ SME และ อุตสาหกรรม",sev:"สูง",sevN:3},
      {scenario:"บาทอ่อน 10%",impact:"ต้นทุนนำเข้าพลังงานเพิ่ม ~15,000 ล้านบาท/ปี",sev:"ปานกลาง",sevN:2},
      {scenario:"เงินเฟ้อพลังงาน",impact:"CPI เพิ่ม 0.8–1.2%; ความเสี่ยงด้านดอกเบี้ย",sev:"ปานกลาง",sevN:2},
    ],
    analysis:"ไทยพึ่งพาน้ำมันตะวันออกกลางสูงถึง 70–75% และนำเข้า LNG 8.5 ล้านตัน/ปี สงครามสหรัฐฯ–อิหร่านจะส่งผลกระทบใน 3 ช่องทางหลัก ได้แก่ ราคาน้ำมันพุ่งสูงกดดันดุลการค้า การพุ่งของราคา LNG ที่กระทบต้นทุนไฟฟ้า (ก๊าซ = 68% ของไฟฟ้า) และค่าเงินบาทที่อ่อนลงจากแรงกดดันดุลบัญชีเดินสะพัด ไทยมีเวลาสร้างคลังสำรองน้ำมันและกระจายแหล่ง LNG ก่อนเกิดวิกฤต",
  },
  // ── INDONESIA ──────────────────────────────────────────────────────────────
  { id:"id", flag:"🇮🇩", name:"อินโดนีเซีย", en:"Indonesia", accent:"#E8A020",
    risk:"ปานกลาง", riskN:2, gdpImpact:"0.2–0.5%",
    me_oil:"45–50%", lng_mt:"16 (ส่งออก)", lng_type:"ส่งออก", oil_kbd:"1,627",
    primary:[
      {name:"ถ่านหิน",value:38,color:FUEL_CLR.coal},{name:"น้ำมัน",value:28,color:FUEL_CLR.oil},
      {name:"ก๊าซ",value:18,color:FUEL_CLR.gas},{name:"พลังน้ำ",value:6,color:FUEL_CLR.hydro},
      {name:"ความร้อนใต้พิภพ",value:4,color:FUEL_CLR.geo},{name:"ชีวมวล",value:4,color:FUEL_CLR.biomass},
      {name:"อื่น",value:2,color:FUEL_CLR.other},
    ],
    power:[
      {name:"ถ่านหิน",value:68,color:FUEL_CLR.coal},{name:"ก๊าซ",value:20,color:FUEL_CLR.gas},
      {name:"พลังน้ำ",value:6,color:FUEL_CLR.hydro},{name:"ความร้อนใต้พิภพ",value:4,color:FUEL_CLR.geo},
      {name:"อื่น",value:2,color:FUEL_CLR.other},
    ],
    importMarkets:{
      oil:[{country:"ซาอุดิอาระเบีย",pct:28,flag:"🇸🇦"},{country:"อิรัก",pct:17,flag:"🇮🇶"},{country:"สหรัฐอาหรับเอมิเรตส์",pct:12,flag:"🇦🇪"},{country:"ไนจีเรีย",pct:10,flag:"🇳🇬"},{country:"อาเซอร์ไบจาน",pct:8,flag:"🇦🇿"},{country:"อื่น ๆ",pct:25,flag:"🌍"}],
      lng:[{country:"ภายในประเทศ (Pertamina)",pct:65,flag:"🇮🇩"},{country:"ส่งออกไปญี่ปุ่น",pct:20,flag:"🇯🇵"},{country:"ส่งออกไปเกาหลี",pct:10,flag:"🇰🇷"},{country:"อื่น ๆ",pct:5,flag:"🌏"}],
    },
    strategy:{
      title:"RUKN 2024–2060 (Rencana Umum Ketenagalistrikan Nasional)",
      points:[
        "RUKN 2024–2060: เพิ่มพลังงานหมุนเวียน 23% ของ energy mix ภายในปี 2030",
        "JETP Partnership (Just Energy Transition Partnership): งบ $20 พันล้าน เปลี่ยนผ่านจากถ่านหิน",
        "Biodiesel B40/B50: ลดการนำเข้าน้ำมันดีเซลด้วยน้ำมันปาล์ม (biodiesel ทดแทน diesel)",
        "PLN (PT Perusahaan Listrik Negara): เป้าหมายพลังงานหมุนเวียน 51.6% ในปี 2060",
        "เป้าหมายผลิตน้ำมัน 1 ล้าน kb/d ในปี 2030 (ขึ้นจาก ~840 kb/d ปัจจุบัน)",
        "ความร้อนใต้พิภพ (Geothermal): ขยายจาก 2.4 GW เป็น 9.3 GW ภายในปี 2035",
      ],
      gap:"อินโดนีเซียมีความเสี่ยงจากเงินอุดหนุน BBM ที่สูงขึ้นหากน้ำมันแพง และยังพึ่งพาถ่านหิน 68% สำหรับการผลิตไฟฟ้า ซึ่งสร้างภาระต่อการเปลี่ยนผ่านพลังงาน",
    },
    crises:[
      {year:"2008",event:"น้ำมัน $147/บาร์เรล; ราคาพลังงานพุ่ง",impact:"เงินเฟ้อ 11.1%; เงินอุดหนุน BBM เพิ่ม 50%; งบประมาณตึงเครียด",policy:"ปรับขึ้นราคาน้ำมัน BBM (ลดอุดหนุน); เงินโอนตรงถึงคนจน (BLT Program)",severity:3},
      {year:"2022",event:"Russia-Ukraine; ราคาพลังงานโลกพุ่ง",impact:"เงินเฟ้อ 5.5%; เงินอุดหนุน BBM ทะลุ $15 พันล้าน; รายได้ LNG เพิ่ม",policy:"คงราคา Pertalite/Solar ด้วยการอุดหนุน; ประโยชน์จาก LNG export ราคาสูง",severity:2},
      {year:"2025*",event:"สงครามสหรัฐฯ–อิหร่าน",impact:"เงินอุดหนุน BBM เพิ่ม $8–10 พันล้าน; LNG export กำไรสูงขึ้น",policy:"อุดหนุน + รายได้ส่งออก LNG ชดเชยบางส่วน",severity:2},
    ],
    impacts:[
      {scenario:"ราคาน้ำมัน +$20/บาร์เรล",impact:"เงินอุดหนุน BBM เพิ่ม $8–10 พันล้าน; งบขาดดุล",sev:"สูง",sevN:3},
      {scenario:"LNG ราคาสูงขึ้น",impact:"รายได้ส่งออก LNG เพิ่ม $4–6 พันล้าน/ปี (บวก)",sev:"โอกาส",sevN:0},
      {scenario:"ปิดช่องแคบฮอร์มุซ",impact:"น้ำมันดิบ ~380 kb/d ขาดแคลน; โรงกลั่นหยุด",sev:"สูงมาก",sevN:4},
      {scenario:"รูเปียห์อ่อน 10%",impact:"ต้นทุนนำเข้าน้ำมันสูงขึ้น; เงินเฟ้อเพิ่ม",sev:"ปานกลาง",sevN:2},
      {scenario:"แรงกดดันสังคม",impact:"ราคา BBM พุ่ง → ประท้วง → ความไม่มั่นคงทางการเมือง",sev:"สูง",sevN:3},
    ],
    analysis:"อินโดนีเซียมีสถานะ 'สองด้าน': เป็นทั้งผู้นำเข้าน้ำมัน (~850 kb/d ขาดดุล) และผู้ส่งออก LNG (~16 MTPA) ราคาพลังงานที่สูงขึ้นจึงมีทั้ง 'บวก' (รายได้ LNG) และ 'ลบ' (เงินอุดหนุน BBM) ความเสี่ยงหลักอยู่ที่ความสามารถในการจัดการงบประมาณเงินอุดหนุนเชื้อเพลิง ซึ่งเคยทำให้เกิดวิกฤตงบประมาณในปี 2005 และ 2012",
  },
  // ── PHILIPPINES ─────────────────────────────────────────────────────────────
  { id:"ph", flag:"🇵🇭", name:"ฟิลิปปินส์", en:"Philippines", accent:"#C0392B",
    risk:"วิกฤต", riskN:4, gdpImpact:"0.8–1.5%",
    me_oil:"85–90%", lng_mt:"0.8 (ใหม่)", lng_type:"นำเข้าใหม่", oil_kbd:"330",
    primary:[
      {name:"ถ่านหิน",value:34,color:FUEL_CLR.coal},{name:"น้ำมัน",value:33,color:FUEL_CLR.oil},
      {name:"ความร้อนใต้พิภพ+พลังน้ำ",value:17,color:FUEL_CLR.geo},{name:"ก๊าซ",value:10,color:FUEL_CLR.gas},
      {name:"RE อื่น",value:6,color:FUEL_CLR.solar},
    ],
    power:[
      {name:"ถ่านหิน",value:57,color:FUEL_CLR.coal},{name:"ก๊าซ",value:16,color:FUEL_CLR.gas},
      {name:"ความร้อนใต้พิภพ",value:11,color:FUEL_CLR.geo},{name:"พลังน้ำ",value:10,color:FUEL_CLR.hydro},
      {name:"แสงอาทิตย์+ลม",value:5,color:FUEL_CLR.solar},{name:"น้ำมัน",value:1,color:FUEL_CLR.oil},
    ],
    importMarkets:{
      oil:[{country:"ซาอุดิอาระเบีย",pct:42,flag:"🇸🇦"},{country:"คูเวต",pct:22,flag:"🇰🇼"},{country:"สหรัฐอาหรับเอมิเรตส์",pct:16,flag:"🇦🇪"},{country:"รัสเซีย",pct:8,flag:"🇷🇺"},{country:"อื่น ๆ",pct:12,flag:"🌍"}],
      lng:[{country:"เพิ่งเริ่มนำเข้า (Vitol/กาตาร์)",pct:40,flag:"🇶🇦"},{country:"ออสเตรเลีย",pct:35,flag:"🇦🇺"},{country:"สหรัฐฯ (กำลังเจรจา)",pct:15,flag:"🇺🇸"},{country:"อื่น ๆ",pct:10,flag:"🌏"}],
    },
    strategy:{
      title:"Philippine Energy Plan 2023–2050 + Renewable Energy Act",
      points:[
        "PEP 2023–2050: เป้า 35% RE ในไฟฟ้าปี 2030, 50% ในปี 2040",
        "Green Energy Auction Program (GEAP): ประมูล 3 GW Solar/Wind/Bio (GEA-2, 2023)",
        "Malampaya Gas Transition: SC38 延長ถึง 2038; เร่งนำเข้า LNG ทดแทน",
        "Philippines SPR (Strategic Petroleum Reserve): เริ่มพัฒนาคลังสำรองน้ำมัน 30 วัน",
        "Vitol LNG Deal: เจรจาสัญญา 8 MTPA 10 ปี เพื่อกระจายแหล่งก๊าซ",
        "RE Open Access: อนุญาตต่างชาติถือหุ้น 100% ในโครงการ RE (แก้ไข 2022)",
      ],
      gap:"ฟิลิปปินส์ยังขาด SPR ที่เพียงพอ, ไม่มีเงินอุดหนุนราคาน้ำมัน (ผู้บริโภครับราคาเต็ม) และ Malampaya กำลังหมดลงโดยไม่มีแหล่งก๊าซสำรองภายในประเทศ",
    },
    crises:[
      {year:"2008",event:"น้ำมัน $147/บาร์เรล; วิกฤตอาหาร-พลังงาน",impact:"เงินเฟ้อ 12.4% (สูงสุดใน ASEAN); เปโซอ่อนค่า 9%; ค่าไฟพุ่ง 40%",policy:"ไม่มีเงินอุดหนุน (market-linked); ลด VAT ชั่วคราว; ขยายเวลาลดพิกัดภาษี LPG",severity:4},
      {year:"2022",event:"Russia-Ukraine; ราคาน้ำมัน $120+",impact:"เงินเฟ้อ 8.0% (สูงสุดในรอบ 14 ปี); ดอกเบี้ย BSP ขึ้น 350 bps",policy:"ยกเว้นภาษี VAT น้ำมัน; เงินช่วยเหลือคนขับรถสาธารณะ; เปิด LNG terminal ฉุกเฉิน",severity:4},
      {year:"2025*",event:"สงครามสหรัฐฯ–อิหร่าน (คาดการณ์)",impact:"เงินเฟ้อ 8–12%; GDP อาจหดตัว 0.8–1.5%; BOP วิกฤต",policy:"ต้องการแผนฉุกเฉินเร่งด่วน (SPR + LNG diversification)",severity:5},
    ],
    impacts:[
      {scenario:"ราคาน้ำมัน +$20/บาร์เรล",impact:"เงินเฟ้อพุ่ง; เปโซอ่อนค่า; ค่าครองชีพสูง",sev:"วิกฤต",sevN:5},
      {scenario:"ปิดช่องแคบฮอร์มุซ 30 วัน",impact:"น้ำมัน 90% หายไป; วิกฤต BOP; ไฟฟ้าดับ",sev:"วิกฤต",sevN:5},
      {scenario:"LNG +$5/MMBtu",impact:"ค่าไฟพุ่ง; Malampaya transition แพงขึ้นมาก",sev:"สูงมาก",sevN:4},
      {scenario:"เปโซอ่อนค่า 10%",impact:"CPI เพิ่ม 0.3–0.4% เพิ่มเติม; อาหารแพง",sev:"สูง",sevN:3},
      {scenario:"ผลกระทบ GDP",impact:"GDP หดตัว 0.8–1.5% หากวิกฤตยืดเยื้อ >6 เดือน",sev:"สูงมาก",sevN:4},
    ],
    analysis:"ฟิลิปปินส์คือประเทศที่เปราะบางที่สุดใน ASEAN-6 ด้วยการพึ่งพาน้ำมัน ME สูงถึง 85–90%, ไม่มีเงินอุดหนุนน้ำมัน, ไม่มี SPR ที่ครบถ้วน และแหล่งก๊าซ Malampaya กำลังหมดลง ING Research ระบุว่าฟิลิปปินส์จะ 'เสียหายหนักที่สุด' จากวิกฤตพลังงาน ทุกการพุ่งของราคาน้ำมัน 10% จะผลักดันเงินเฟ้อ +0.4% และอ่อนค่าเปโซเพิ่มเติม",
  },
  // ── MALAYSIA ──────────────────────────────────────────────────────────────
  { id:"my", flag:"🇲🇾", name:"มาเลเซีย", en:"Malaysia", accent:"#27AE60",
    risk:"ต่ำ–ปานกลาง", riskN:1, gdpImpact:"0.1–0.2%",
    me_oil:"35–40%", lng_mt:"27.7 (ส่งออก)", lng_type:"ส่งออก", oil_kbd:"760",
    primary:[
      {name:"ก๊าซ",value:40,color:FUEL_CLR.gas},{name:"น้ำมัน",value:30,color:FUEL_CLR.oil},
      {name:"ถ่านหิน",value:20,color:FUEL_CLR.coal},{name:"พลังน้ำ",value:6,color:FUEL_CLR.hydro},
      {name:"ชีวมวล",value:3,color:FUEL_CLR.biomass},{name:"แสงอาทิตย์",value:1,color:FUEL_CLR.solar},
    ],
    power:[
      {name:"ก๊าซ",value:52,color:FUEL_CLR.gas},{name:"ถ่านหิน",value:35,color:FUEL_CLR.coal},
      {name:"พลังน้ำ",value:8,color:FUEL_CLR.hydro},{name:"แสงอาทิตย์",value:5,color:FUEL_CLR.solar},
    ],
    importMarkets:{
      oil:[{country:"ตะวันออกกลาง (รวม)",pct:40,flag:"🌍"},{country:"แอฟริกาตะวันตก",pct:20,flag:"🌍"},{country:"ออสเตรเลีย",pct:15,flag:"🇦🇺"},{country:"ในประเทศ (Petronas)",pct:20,flag:"🇲🇾"},{country:"อื่น ๆ",pct:5,flag:"🌏"}],
      lng:[{country:"ส่งออกไปญี่ปุ่น",pct:35,flag:"🇯🇵"},{country:"ส่งออกไปจีน",pct:25,flag:"🇨🇳"},{country:"ส่งออกไปเกาหลีใต้",pct:20,flag:"🇰🇷"},{country:"ส่งออกไปอินเดีย",pct:12,flag:"🇮🇳"},{country:"อื่น ๆ",pct:8,flag:"🌏"}],
    },
    strategy:{
      title:"National Energy Transition Roadmap (NETR 2023)",
      points:[
        "NETR 2023: เป้าหมาย 70% RE ในการผลิตไฟฟ้าภายในปี 2050",
        "NEM (Net Energy Metering) 3.0: ส่งเสริม Solar PV ขนาดใหญ่ Large Scale Solar (LSS)",
        "RON95 Subsidy Reform (กันยายน 2024): ปรับเงินอุดหนุนเฉพาะพลเมืองมาเลเซีย ลด fiscal burden",
        "Kasawari Gas Field: พัฒนาแหล่งก๊าซ CO2 ใหม่ ผลิต 330 MMSCFD เพื่อทดแทนแหล่งเก่า",
        "PETRONAS FLNG 3: เรือผลิต LNG ลำที่ 3 เพื่อรักษากำลังการส่งออก",
        "12th Malaysia Plan (2021–2025): ลงทุน RM 26 พันล้านในพลังงานสะอาด",
      ],
      gap:"มาเลเซียเผชิญความท้าทายจากแหล่งก๊าซในประเทศที่กำลังลดลง Petronas ผลิตลด ~1%/ปี และการพึ่งพาถ่านหินนำเข้า (63% มาจากอินโดนีเซีย) สำหรับโรงไฟฟ้า",
    },
    crises:[
      {year:"2008",event:"น้ำมัน $147/บาร์เรล",impact:"ปรับราคา RON97 ครั้งใหญ่ +40%; เงินเฟ้อ 5.4%; เงินอุดหนุน RM 16 พันล้าน",policy:"ปรับขึ้นราคาน้ำมัน (ลดเงินอุดหนุน); รายได้ Petronas พุ่ง ชดเชยบางส่วน",severity:2},
      {year:"2022",event:"Russia-Ukraine",impact:"เงินเฟ้อ 3.4%; เงินอุดหนุนน้ำมัน RM 80 พันล้าน (สูงสุดเป็นประวัติการณ์)",policy:"คง RON95 ที่ RM 2.05/L ด้วยเงินอุดหนุน; ได้ประโยชน์จากราคา LNG สูง",severity:1},
      {year:"2025*",event:"สงครามสหรัฐฯ–อิหร่าน",impact:"LNG export revenue เพิ่ม; แต่ RON95 (หลัง reform) กระทบมากขึ้น",policy:"Petronas รายได้พุ่ง; ต้องบริหาร pass-through inflation หลัง reform",severity:1},
    ],
    impacts:[
      {scenario:"ราคาน้ำมัน +$20/บาร์เรล",impact:"Petronas กำไรเพิ่ม; แต่ต้นทุนนำเข้าโรงกลั่นสูง",sev:"ผสม",sevN:1},
      {scenario:"LNG ราคาสูง",impact:"รายได้ส่งออก LNG เพิ่ม $5–8 พันล้าน/ปี (บวกมาก)",sev:"โอกาส",sevN:0},
      {scenario:"ปิดช่องแคบฮอร์มุซ",impact:"เส้นทาง LNG ต้องเลี่ยง; ต้นทุนขนส่งเพิ่ม",sev:"ปานกลาง",sevN:2},
      {scenario:"หลัง RON95 Reform",impact:"เงินเฟ้อส่งผ่านตรงสู่ผู้บริโภคมากขึ้น",sev:"ปานกลาง",sevN:2},
      {scenario:"ค่าเงินริงกิต",impact:"ริงกิตอ่อนเล็กน้อย; รายได้ดอลลาร์ LNG ช่วยหนุน",sev:"ต่ำ",sevN:1},
    ],
    analysis:"มาเลเซียอยู่ในตำแหน่งดีที่สุดใน ASEAN-6 ในฐานะ 'producer-exporter' ของทั้งน้ำมันและ LNG Petronas เป็น natural hedge: เมื่อราคาน้ำมัน/LNG สูงขึ้น รายได้บริษัทเพิ่มขึ้นโดยตรง อย่างไรก็ตาม การปฏิรูป RON95 (กันยายน 2024) ทำให้เงินเฟ้อพลังงานส่งผ่านถึงผู้บริโภคมากขึ้นกว่าก่อน",
  },
  // ── SINGAPORE ──────────────────────────────────────────────────────────────
  { id:"sg", flag:"🇸🇬", name:"สิงคโปร์", en:"Singapore", accent:"#E74C3C",
    risk:"ปานกลาง", riskN:2, gdpImpact:"0.2–0.5%",
    me_oil:"60–65%", lng_mt:"5.2", lng_type:"นำเข้า", oil_kbd:"1,500 (hub)",
    primary:[
      {name:"ก๊าซ (LNG+Pipeline)",value:68,color:FUEL_CLR.gas},
      {name:"น้ำมัน (บังเกอร์+อุตฯ)",value:28,color:FUEL_CLR.oil},
      {name:"แสงอาทิตย์",value:3,color:FUEL_CLR.solar},{name:"อื่น",value:1,color:FUEL_CLR.other},
    ],
    power:[
      {name:"ก๊าซธรรมชาติ",value:95,color:FUEL_CLR.gas},
      {name:"แสงอาทิตย์",value:3,color:FUEL_CLR.solar},{name:"น้ำมัน",value:2,color:FUEL_CLR.oil},
    ],
    importMarkets:{
      oil:[{country:"ตะวันออกกลาง (กลั่น)",pct:65,flag:"🌍"},{country:"แอฟริกาตะวันตก",pct:15,flag:"🌍"},{country:"เอเชีย Pacific",pct:12,flag:"🌏"},{country:"อื่น ๆ",pct:8,flag:"🌍"}],
      lng:[{country:"ออสเตรเลีย",pct:55,flag:"🇦🇺"},{country:"กาตาร์",pct:25,flag:"🇶🇦"},{country:"สหรัฐฯ (TotalEnergies)",pct:10,flag:"🇺🇸"},{country:"มาเลเซีย (Pipeline)",pct:7,flag:"🇲🇾"},{country:"อื่น ๆ",pct:3,flag:"🌏"}],
    },
    strategy:{
      title:"Singapore Green Plan 2030 + Energy 2050 Committee",
      points:[
        "Singapore Green Plan 2030: 2 GWp Solar ภายในปี 2030; Floating Solar (Tengeh Reservoir)",
        "GASCO (Gas Company Singapore): ซื้อก๊าซรวมศูนย์ ลดความเสี่ยงราคาและซัพพลาย",
        "SLNG Terminal Phase 2 (5 MTPA): เพิ่มกำลังการนำเข้า LNG เป็น 16 MTPA รวม",
        "LTMS-PIP (Lao-Thailand-Malaysia-Singapore Power Integration Project): นำเข้าไฟฟ้าสะอาด 100 MW จาก สปป.ลาว",
        "Carbon Tax: $25/tCO2 (2024) เพิ่มเป็น $50–80 ปี 2030 สร้าง incentive เปลี่ยนผ่าน",
        "Strategic Petroleum Reserve: ใหญ่ที่สุดใน SEA (60+ วัน); Jurong Rock Caverns",
      ],
      gap:"สิงคโปร์ขาดทรัพยากรธรรมชาติทั้งหมด (100% นำเข้า) และพื้นที่จำกัดสำหรับ RE แต่ชดเชยด้วยคลังสำรองขนาดใหญ่และการกระจายแหล่ง LNG ที่ดีที่สุดในภูมิภาค",
    },
    crises:[
      {year:"2008",event:"น้ำมัน $147/บาร์เรล",impact:"ค่าไฟฟ้าอุตสาหกรรมเพิ่ม 25%; เงินเฟ้อ 6.5%; Refinery margin แน่น",policy:"ไม่มีเงินอุดหนุนพลังงาน (market-priced); ชดเชยด้วย GST Offset voucher",severity:2},
      {year:"2022",event:"Russia-Ukraine; LNG spot $70+/MMBtu",impact:"ค่าไฟฟ้าพุ่ง 25–30%; เงินเฟ้อ 6.1%; Data Centre cost เพิ่ม",policy:"เพิ่มสัญญา LNG ระยะยาว; QatarEnergy 1.8 MTPA 10 ปี (2023); เร่ง SLNG Phase 2",severity:2},
      {year:"2025*",event:"สงครามสหรัฐฯ–อิหร่าน",impact:"ค่าไฟ +10–15%; LNG Qatar 1.3 MTPA เสี่ยงขาดแคลน; Refinery กระทบ",policy:"คลังสำรอง 60+ วัน เป็น buffer; เปิดใช้ LNG Australian sources มากขึ้น",severity:2},
    ],
    impacts:[
      {scenario:"LNG +$5/MMBtu (Qatar 25%)",impact:"ค่าไฟ +10–15%; Data Centre + อุตสาหกรรมกระทบ",sev:"สูง",sevN:3},
      {scenario:"ราคาน้ำมัน +$20/บาร์เรล",impact:"Refinery margin กระทบ; บังเกอร์+การบินแพง",sev:"ปานกลาง",sevN:2},
      {scenario:"ปิดช่องแคบฮอร์มุซ",impact:"LNG Qatar 1.3 MTPA หยุด; เสี่ยงขาดแคลน 2–4 สัปดาห์",sev:"สูง",sevN:3},
      {scenario:"กระทบ Tech Hub",impact:"ค่าไฟสูงลด competitiveness Data Centre & FinTech",sev:"ปานกลาง",sevN:2},
      {scenario:"ค่าเงิน SGD",impact:"SGD แข็งค่า (safe haven) ช่วยลดต้นทุนนำเข้าพลังงาน",sev:"บวก",sevN:-1},
    ],
    analysis:"สิงคโปร์เป็น 'island of stability' ใน ASEAN แม้พึ่งพาพลังงานนำเข้า 100% แต่มีคลังสำรองน้ำมันใหญ่ที่สุดในภูมิภาค (60+ วัน), สัญญา LNG ระยะยาวหลายแหล่ง และ SGD ที่แข็งค่าเป็น natural hedge ความเสี่ยงหลักคือค่าไฟฟ้าที่แพงขึ้นกระทบ Data Centre economy และ competitiveness ในฐานะ business hub",
  },
  // ── VIETNAM ──────────────────────────────────────────────────────────────
  { id:"vn", flag:"🇻🇳", name:"เวียดนาม", en:"Vietnam", accent:"#2980B9",
    risk:"สูง", riskN:3, gdpImpact:"0.4–0.8%",
    me_oil:"50–55%", lng_mt:"1.5 (ใหม่)", lng_type:"นำเข้าใหม่", oil_kbd:"602",
    primary:[
      {name:"ถ่านหิน",value:47,color:FUEL_CLR.coal},{name:"น้ำมัน",value:18,color:FUEL_CLR.oil},
      {name:"พลังน้ำ",value:16,color:FUEL_CLR.hydro},{name:"ก๊าซ",value:11,color:FUEL_CLR.gas},
      {name:"แสงอาทิตย์+ลม",value:5,color:FUEL_CLR.solar},{name:"ชีวมวล",value:3,color:FUEL_CLR.biomass},
    ],
    power:[
      {name:"ถ่านหิน",value:46,color:FUEL_CLR.coal},{name:"พลังน้ำ",value:30,color:FUEL_CLR.hydro},
      {name:"ก๊าซ",value:13,color:FUEL_CLR.gas},{name:"แสงอาทิตย์",value:7,color:FUEL_CLR.solar},
      {name:"ลม",value:4,color:FUEL_CLR.other},
    ],
    importMarkets:{
      oil:[{country:"ซาอุดิอาระเบีย",pct:30,flag:"🇸🇦"},{country:"คูเวต",pct:15,flag:"🇰🇼"},{country:"สหรัฐอาหรับเอมิเรตส์",pct:12,flag:"🇦🇪"},{country:"รัสเซีย",pct:18,flag:"🇷🇺"},{country:"มาเลเซีย",pct:10,flag:"🇲🇾"},{country:"อื่น ๆ",pct:15,flag:"🌏"}],
      lng:[{country:"เพิ่งเริ่มนำเข้า (Spot)",pct:40,flag:"🌏"},{country:"กาตาร์ (กำลังเจรจา)",pct:25,flag:"🇶🇦"},{country:"ออสเตรเลีย",pct:25,flag:"🇦🇺"},{country:"สหรัฐฯ (กำลังเจรจา)",pct:10,flag:"🇺🇸"}],
    },
    strategy:{
      title:"Power Development Plan 8 (PDP8 2023) + JETP $15.5 พันล้าน",
      points:[
        "PDP8 2023: เป้า 50% RE ในไฟฟ้าปี 2030; ลด Coal จาก 46% → 20% ภายในปี 2030",
        "LNG-to-Power: 22,524 MW LNG power plant ภายในปี 2030 (ต้องการ LNG ~30–35 MTPA)",
        "Offshore Wind: 6 GW ภายในปี 2030; ยกเลิก moratorium wind energy",
        "JETP (Just Energy Transition Partnership): $15.5 พันล้าน ช่วยเปลี่ยนผ่านจาก Coal",
        "Block B Gas Field: แหล่งก๊าซสำคัญ (4.7 Tcf) ที่ยังล่าช้า → ต้องเร่งพัฒนา",
        "Stabilization Fund: กองทุนเสถียรภาพราคาน้ำมัน ช่วยบรรเทาความผันผวน",
      ],
      gap:"เวียดนามเผชิญความเสี่ยงสูงจากแผน PDP8 ที่ต้องการ LNG ปริมาณมาก โดยยังไม่มีสัญญาระยะยาวที่มั่นคง และ Block B gas field ยังล่าช้า ทำให้ต้องพึ่งพา spot LNG ซึ่งมีราคาผันผวนสูง",
    },
    crises:[
      {year:"2008",event:"น้ำมัน $147/บาร์เรล",impact:"เงินเฟ้อพุ่ง 28% (สูงสุดใน ASEAN!); ดองอ่อนค่า 5%; วิกฤตเศรษฐกิจรุนแรง",policy:"อุดหนุนราคาน้ำมันผ่าน Petrolimex; ใช้ Stabilization Fund; ขอ IMF standby",severity:4},
      {year:"2022",event:"Russia-Ukraine + ภัยแล้ง 2023",impact:"เงินเฟ้อ 3.2% (คุมได้ดีกว่าคาด); แต่ไฟฟ้าขาดแคลนภาคเหนือ 2023",policy:"ใช้ Stabilization Fund; เจรจา Coal import emergency; รับ JETP $15.5 พันล้าน",severity:2},
      {year:"2025*",event:"สงครามสหรัฐฯ–อิหร่าน",impact:"LNG PDP8 ต้นทุนพุ่ง; ดองอ่อน; export competitiveness ลด",policy:"ต้องเร่ง LNG long-term contracts + Block B development",severity:3},
    ],
    impacts:[
      {scenario:"ราคาน้ำมัน +$20/บาร์เรล",impact:"ดองอ่อนค่า; ต้นทุน logistics พุ่ง; ขาดดุลการค้า",sev:"สูง",sevN:3},
      {scenario:"LNG +$5/MMBtu",impact:"แผน PDP8 ต้นทุนพุ่ง; ค่าไฟแพงขึ้นมาก; อุตสาหกรรมกระทบ",sev:"สูงมาก",sevN:4},
      {scenario:"ดองอ่อน 10%",impact:"นำเข้าพลังงานแพงขึ้น 10–15%; เงินเฟ้อเพิ่ม",sev:"สูง",sevN:3},
      {scenario:"ปิดช่องแคบฮอร์มุซ",impact:"น้ำมัน 55% ขาดแคลน; LNG Qatar 0.3 MTPA หยุด",sev:"สูงมาก",sevN:4},
      {scenario:"Export competitiveness",impact:"ค่าไฟ+logistics แพง กระทบ Electronics/Textile",sev:"สูง",sevN:3},
    ],
    analysis:"เวียดนามมีความท้าทายเฉพาะตัว: ต้องการ LNG ปริมาณมากตามแผน PDP8 แต่ยังไม่มีสัญญาระยะยาวที่มั่นคง สงครามสหรัฐฯ–อิหร่านจะทำให้ราคา LNG spot พุ่งสูง กระทบแผนเปลี่ยนผ่านพลังงานของประเทศโดยตรง นอกจากนี้ ดองที่อ่อนค่าจาก tariff war กับสหรัฐฯ จะยิ่งทำให้ต้นทุนนำเข้าพลังงานสูงขึ้นไปอีก",
  },
];

// ── HELPERS ─────────────────────────────────────────────────────────────────
const RADIAN = Math.PI / 180;
const PieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.07) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" style={{fontSize:10,fontWeight:700}}>{`${(percent*100).toFixed(0)}%`}</text>;
};
const PieTip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return <div style={{background:"#fff",border:"1px solid #eee",borderRadius:8,padding:"8px 14px",boxShadow:"0 4px 16px #0002"}}><div style={{color:C.gray,fontSize:11}}>{payload[0].name}</div><div style={{color:payload[0].payload.color,fontSize:20,fontWeight:700}}>{payload[0].value}%</div></div>;
};

const SEV = {
  "วิกฤต":  {bg:"#FEE2E2",text:"#991B1B",border:"#FCA5A5"},
  "สูงมาก": {bg:"#FFEDD5",text:"#9A3412",border:"#FDBA74"},
  "สูง":    {bg:"#FEF3C7",text:"#92400E",border:"#FCD34D"},
  "ปานกลาง":{bg:"#EFF6FF",text:"#1E40AF",border:"#93C5FD"},
  "ต่ำ":    {bg:"#F0FDF4",text:"#166534",border:"#86EFAC"},
  "ผสม":    {bg:"#F5F3FF",text:"#5B21B6",border:"#C4B5FD"},
  "โอกาส":  {bg:"#ECFDF5",text:"#065F46",border:"#6EE7B7"},
  "บวก":    {bg:"#ECFDF5",text:"#065F46",border:"#6EE7B7"},
};
const RISK_CLR = {0:"#27AE60",1:"#27AE60",2:"#E67E22",3:"#E67E22",4:"#C0392B",5:"#7F0000"};

// ── SUBCOMPONENTS ────────────────────────────────────────────────────────────
const SevBadge = ({sev}) => {
  const s = SEV[sev] || SEV["ปานกลาง"];
  return <span style={{background:s.bg,color:s.text,border:`1px solid ${s.border}`,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{sev}</span>;
};

const SectionTitle = ({children, accent}) => (
  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
    <div style={{width:4,height:20,background:accent||C.blue,borderRadius:2}}/>
    <h3 style={{margin:0,fontSize:15,color:C.dark,fontWeight:700,letterSpacing:.3}}>{children}</h3>
  </div>
);

const Card = ({children,style={}}) => (
  <div style={{background:"#fff",borderRadius:12,padding:"20px 22px",border:"1px solid #E8EAF0",...style}}>{children}</div>
);

const CrisisBadge = ({sev}) => {
  const colors=["#ECFDF5","#FEF3C7","#FFEDD5","#FEE2E2","#F9E0E0"];
  const texts=["#065F46","#92400E","#9A3412","#991B1B","#7F0000"];
  const labels=["ต่ำ","ปานกลาง","สูง","สูงมาก","วิกฤต"];
  const n=Math.min(Math.max(sev-1,0),4);
  return <span style={{background:colors[n],color:texts[n],padding:"2px 8px",borderRadius:12,fontSize:11,fontWeight:700}}>{labels[n]}</span>;
};

// ── SUMMARY PAGE ─────────────────────────────────────────────────────────────
const SummaryPage = ({onSelect}) => (
  <div style={{minHeight:"100vh",background:C.bg}}>
    {/* Hero */}
    <div style={{background:`linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 60%, #0A4A9E 100%)`,padding:"56px 40px 48px",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:0,top:0,width:"40%",height:"100%",background:"radial-gradient(ellipse at 80% 40%, #0070FF22 0%, transparent 70%)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",left:"30%",bottom:0,width:1,height:"60%",background:"linear-gradient(to top, #0070FF33, transparent)"}}/>
      <div style={{maxWidth:900,margin:"0 auto",position:"relative"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
          <div style={{width:32,height:2,background:C.blue}}/>
          <span style={{color:C.blueLight,fontSize:10,letterSpacing:5,textTransform:"uppercase"}}>ENERGY SECURITY REPORT · ASEAN-6 · 2025</span>
        </div>
        <h1 style={{fontSize:"clamp(26px,4vw,46px)",fontWeight:800,color:"#fff",margin:"0 0 8px",lineHeight:1.15,fontFamily:"Georgia,serif"}}>
          ผลกระทบของสงคราม<br/><span style={{color:"#60A5FA"}}>สหรัฐฯ – อิหร่าน</span><br/>ต่อความมั่นคงพลังงาน ASEAN-6
        </h1>
        <p style={{color:C.blueLight,fontSize:15,maxWidth:640,lineHeight:1.9,margin:"16px 0 0"}}>
          วิเคราะห์เชิงลึกใน 6 มิติ: โครงสร้างการบริโภคพลังงาน · ตลาดนำเข้าหลัก · ยุทธศาสตร์พลังงาน ·
          เปรียบเทียบวิกฤต 3 ครั้ง · ผลกระทบต่อเศรษฐกิจ · แนวทางรับมือ
        </p>
      </div>
    </div>

    {/* Global context strip */}
    <div style={{background:C.navy,borderTop:`1px solid #0070FF44`}}>
      <div style={{maxWidth:900,margin:"0 auto",padding:"0 40px",display:"grid",gridTemplateColumns:"repeat(4,1fr)"}}>
        {[["20 M bbl/วัน","น้ำมันดิบผ่านช่องแคบฮอร์มุซ","#60A5FA"],["60%","น้ำมัน SEA มาจากตะวันออกกลาง","#FCD34D"],["77 MT","LNG กาตาร์ส่งออกปี 2024","#6EE7B7"],["$20/bbl","การพุ่งที่คาดการณ์ขั้นต่ำ","#FCA5A5"]].map(([n,l,clr])=>(
          <div key={n} style={{padding:"16px 12px",borderRight:"1px solid #0070FF22",textAlign:"center"}}>
            <div style={{fontSize:22,fontWeight:800,color:clr,fontFamily:"Georgia,serif"}}>{n}</div>
            <div style={{color:"#90ABDD",fontSize:11,marginTop:4,lineHeight:1.5}}>{l}</div>
          </div>
        ))}
      </div>
    </div>

    <div style={{maxWidth:900,margin:"0 auto",padding:"40px 40px 60px"}}>
      {/* scenario box */}
      <Card style={{borderLeft:`4px solid ${C.blue}`,marginBottom:32,background:`linear-gradient(135deg,#EBF3FF,#F8FAFF)`}}>
        <div style={{color:C.blue,fontSize:11,letterSpacing:3,textTransform:"uppercase",marginBottom:8}}>สถานการณ์สมมุติ</div>
        <p style={{color:C.dark,fontSize:14,lineHeight:2,margin:0}}>
          หากสหรัฐฯ โจมตีโครงสร้างพื้นฐานพลังงานอิหร่าน และอิหร่านตอบโต้ด้วยการ <strong>ปิดหรือจำกัดการผ่านช่องแคบฮอร์มุซ</strong> — น้ำมันดิบ ~20 ล้านบาร์เรล/วัน และ LNG ~9.3 Bcf/วันต้องผ่านช่องแคบนี้ — ราคาน้ำมันดิบอาจพุ่งถึง <strong style={{color:C.blue}}>$120–160/บาร์เรล</strong> และ LNG spot อาจแตะ <strong style={{color:C.blue}}>$15–25/MMBtu</strong> ภายในไม่กี่สัปดาห์ ส่งกระทบกระเทือนถึง ASEAN-6 ทั้ง 6 ประเทศในทันที
        </p>
      </Card>

      {/* Risk overview grid */}
      <SectionTitle>ภาพรวมความเสี่ยงแต่ละประเทศ</SectionTitle>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:36}}>
        {countries.map(c=>(
          <button key={c.id} onClick={()=>onSelect(c.id)}
            style={{background:"#fff",border:`1px solid ${RISK_CLR[c.riskN]}44`,borderRadius:12,padding:"18px 20px",cursor:"pointer",textAlign:"left",transition:"all .2s",boxShadow:"0 1px 4px #0001",fontFamily:"inherit"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <span style={{fontSize:28}}>{c.flag}</span>
              <span style={{background:`${RISK_CLR[c.riskN]}15`,color:RISK_CLR[c.riskN],border:`1px solid ${RISK_CLR[c.riskN]}55`,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:700}}>{c.risk}</span>
            </div>
            <div style={{fontWeight:700,fontSize:16,color:C.dark,marginBottom:4}}>{c.name}</div>
            <div style={{color:C.gray,fontSize:12,marginBottom:10}}>{c.en}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              <div style={{background:C.bg,borderRadius:6,padding:"5px 8px"}}>
                <div style={{color:C.gray,fontSize:10}}>น้ำมัน ME</div>
                <div style={{color:C.dark,fontWeight:700,fontSize:12}}>{c.me_oil}</div>
              </div>
              <div style={{background:C.bg,borderRadius:6,padding:"5px 8px"}}>
                <div style={{color:C.gray,fontSize:10}}>LNG</div>
                <div style={{color:c.lng_type==="ส่งออก"?C.green:C.blue,fontWeight:700,fontSize:12}}>{c.lng_type}</div>
              </div>
            </div>
            <div style={{marginTop:10,color:C.blue,fontSize:12,fontWeight:600}}>ดูรายละเอียด →</div>
          </button>
        ))}
      </div>

      {/* Summary comparison table */}
      <SectionTitle>ตารางเปรียบเทียบสรุปผลกระทบ</SectionTitle>
      <Card style={{overflowX:"auto",padding:0}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead>
            <tr style={{background:C.navy}}>
              {["ประเทศ","พึ่งพา ME (น้ำมัน)","สถานะ LNG","Hormuz Exposure","ผล GDP (คาด)","ระดับความเสี่ยง"].map(h=>(
                <th key={h} style={{padding:"12px 14px",color:C.blueLight,fontWeight:600,textAlign:"left",whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {countries.map((c,i)=>(
              <tr key={c.id} style={{background:i%2===0?"#fff":"#F8FAFF",borderBottom:`1px solid ${C.bg}`,cursor:"pointer"}} onClick={()=>onSelect(c.id)}>
                <td style={{padding:"12px 14px",fontWeight:700,color:C.dark}}><span style={{marginRight:8}}>{c.flag}</span>{c.name}</td>
                <td style={{padding:"12px 14px",color:C.dark}}>{c.me_oil}</td>
                <td style={{padding:"12px 14px"}}>
                  <span style={{color:c.lng_type.includes("ส่งออก")?C.green:C.blue,fontWeight:600}}>{c.lng_type} {c.lng_mt} MT</span>
                </td>
                <td style={{padding:"12px 14px",color:C.dark}}>{c.me_oil}</td>
                <td style={{padding:"12px 14px",color:C.dark,fontWeight:600}}>{c.gdpImpact}</td>
                <td style={{padding:"12px 14px"}}><span style={{background:`${RISK_CLR[c.riskN]}15`,color:RISK_CLR[c.riskN],border:`1px solid ${RISK_CLR[c.riskN]}55`,borderRadius:20,padding:"3px 10px",fontSize:11,fontWeight:700}}>{c.risk}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Key findings */}
      <div style={{marginTop:32}}>
        <SectionTitle>ข้อค้นพบสำคัญ</SectionTitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          {[
            {icon:"🔴",title:"ฟิลิปปินส์: เปราะบางที่สุด",body:"พึ่งพา ME 85–90% โดยไม่มีเงินอุดหนุน ราคาตลาดส่งผ่านตรงถึงผู้บริโภค GDP เสี่ยงหดตัว 0.8–1.5%",c:"#FEE2E2"},
            {icon:"🟠",title:"ไทย & เวียดนาม: เสี่ยงสูง",body:"ไทยพึ่งพา 70–75% ขณะที่เวียดนามมีแผน PDP8 ที่ต้องการ LNG มากแต่ยังขาดสัญญาระยะยาว",c:"#FEF3C7"},
            {icon:"🟢",title:"มาเลเซีย & อินโดนีเซีย: ได้ประโยชน์บางส่วน",body:"ในฐานะผู้ส่งออก LNG รายใหญ่ (รวม 44 MT/ปี) ราคาสูงขึ้น = รายได้เพิ่ม แต่ยังมีความเสี่ยงน้ำมันนำเข้า",c:"#ECFDF5"},
            {icon:"🔵",title:"ช่องแคบฮอร์มุซ: จุดเปราะบางหลัก",body:"หากปิด 30 วัน ASEAN-6 จะสูญเสียน้ำมัน 250–300 ล้านบาร์เรลและ LNG 8–10 ล้านตัน",c:"#EBF3FF"},
          ].map(f=>(
            <div key={f.title} style={{background:f.c,borderRadius:10,padding:"16px 18px"}}>
              <div style={{fontWeight:700,fontSize:13,color:C.dark,marginBottom:6}}>{f.icon} {f.title}</div>
              <div style={{color:C.dark,fontSize:12,lineHeight:1.7,opacity:.85}}>{f.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ── COUNTRY PAGE ─────────────────────────────────────────────────────────────
const CountryPage = ({c}) => {
  const [pieView,setPieView]=useState("primary");
  const pieData = pieView==="primary" ? c.primary : c.power;

  return (
    <div style={{minHeight:"100vh",background:C.bg}}>
      {/* Hero */}
      <div style={{background:`linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 100%)`,padding:"40px 40px 36px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:0,top:0,bottom:0,width:"35%",background:`linear-gradient(to left, ${c.accent}15, transparent)`,pointerEvents:"none"}}/>
        <div style={{maxWidth:900,margin:"0 auto",position:"relative",display:"flex",alignItems:"center",gap:20}}>
          <span style={{fontSize:60,lineHeight:1}}>{c.flag}</span>
          <div>
            <div style={{color:C.blueLight,fontSize:10,letterSpacing:4,textTransform:"uppercase",marginBottom:6}}>ผลกระทบสงครามสหรัฐฯ–อิหร่าน · {c.en}</div>
            <h1 style={{margin:"0 0 8px",fontSize:"clamp(24px,3.5vw,40px)",fontWeight:800,color:"#fff",fontFamily:"Georgia,serif"}}>{c.name}</h1>
            <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:4}}>
              {[["น้ำมัน ME",c.me_oil],[`LNG`,`${c.lng_mt} MT (${c.lng_type})`],["บริโภคน้ำมัน",`${c.oil_kbd} kb/d`],["ผล GDP",c.gdpImpact]].map(([k,v])=>(
                <span key={k} style={{color:C.blueLight,fontSize:12}}><span style={{opacity:.7}}>{k}:</span> <strong style={{color:"#fff"}}>{v}</strong></span>
              ))}
              <span style={{background:`${RISK_CLR[c.riskN]}22`,color:RISK_CLR[c.riskN],border:`1px solid ${RISK_CLR[c.riskN]}66`,borderRadius:20,padding:"2px 12px",fontSize:12,fontWeight:700}}>ความเสี่ยง: {c.risk}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{maxWidth:900,margin:"0 auto",padding:"32px 40px 60px"}}>
        {/* Analysis summary */}
        <Card style={{borderLeft:`4px solid ${c.accent}`,marginBottom:28,background:`linear-gradient(135deg,#fff,#F8FAFF)`}}>
          <SectionTitle accent={c.accent}>บทวิเคราะห์ภาพรวม</SectionTitle>
          <p style={{color:C.dark,fontSize:14,lineHeight:2,margin:0}}>{c.analysis}</p>
        </Card>

        {/* Pie charts + import markets */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:28}}>
          {/* Energy Mix */}
          <Card>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <SectionTitle accent={c.accent}>โครงสร้างพลังงาน</SectionTitle>
              <div style={{display:"flex",background:C.bg,borderRadius:8,padding:3,gap:2}}>
                {[["primary","ปฐมภูมิ"],["power","ไฟฟ้า"]].map(([k,l])=>(
                  <button key={k} onClick={()=>setPieView(k)} style={{padding:"4px 10px",borderRadius:6,border:"none",cursor:"pointer",fontFamily:"inherit",background:pieView===k?C.blue:"transparent",color:pieView===k?"#fff":C.gray,fontSize:11,fontWeight:pieView===k?700:400,transition:"all .15s"}}>{l}</button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart><Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={78} labelLine={false} label={PieLabel}>{pieData.map((d,i)=><Cell key={i} fill={d.color} stroke="#fff" strokeWidth={2}/>)}</Pie><Tooltip content={<PieTip/>}/></PieChart>
            </ResponsiveContainer>
            <div style={{marginTop:10,display:"grid",gridTemplateColumns:"1fr 1fr",gap:3}}>
              {pieData.map((d,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:6}}>
                  <div style={{width:8,height:8,borderRadius:2,background:d.color,flexShrink:0}}/>
                  <span style={{color:C.gray,fontSize:11,flex:1}}>{d.name}</span>
                  <span style={{color:d.color,fontWeight:700,fontSize:11}}>{d.value}%</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Import Markets */}
          <Card>
            <SectionTitle accent={c.accent}>ตลาดนำเข้าพลังงานหลัก</SectionTitle>
            <div style={{marginBottom:14}}>
              <div style={{fontSize:11,color:C.gray,fontWeight:700,marginBottom:6,textTransform:"uppercase",letterSpacing:1}}>🛢️ น้ำมันดิบ</div>
              {c.importMarkets.oil.map((m,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                  <span style={{fontSize:14}}>{m.flag}</span>
                  <span style={{flex:1,color:C.dark,fontSize:12}}>{m.country}</span>
                  <div style={{width:60,height:6,background:C.bg,borderRadius:3,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${m.pct}%`,background:FUEL_CLR.oil,borderRadius:3}}/>
                  </div>
                  <span style={{color:C.dark,fontSize:12,fontWeight:700,width:32,textAlign:"right"}}>{m.pct}%</span>
                </div>
              ))}
            </div>
            <div style={{borderTop:`1px solid ${C.bg}`,paddingTop:12}}>
              <div style={{fontSize:11,color:C.gray,fontWeight:700,marginBottom:6,textTransform:"uppercase",letterSpacing:1}}>
                {c.lng_type.includes("ส่งออก") ? "🚢 LNG ส่งออกไปยัง" : "🏭 LNG นำเข้าจาก"}
              </div>
              {c.importMarkets.lng.map((m,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                  <span style={{fontSize:14}}>{m.flag}</span>
                  <span style={{flex:1,color:C.dark,fontSize:12}}>{m.country}</span>
                  <div style={{width:60,height:6,background:C.bg,borderRadius:3,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${m.pct}%`,background:FUEL_CLR.gas,borderRadius:3}}/>
                  </div>
                  <span style={{color:C.dark,fontSize:12,fontWeight:700,width:32,textAlign:"right"}}>{m.pct}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Impact scenarios */}
        <Card style={{marginBottom:28}}>
          <SectionTitle accent={c.accent}>ผลกระทบตามสถานการณ์จากสงครามสหรัฐฯ–อิหร่าน</SectionTitle>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead>
              <tr style={{background:C.bg}}>
                {["สถานการณ์","ผลกระทบที่คาดการณ์","ระดับความรุนแรง"].map(h=>(
                  <th key={h} style={{padding:"10px 14px",color:C.gray,fontWeight:600,fontSize:12,textAlign:"left"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.impacts.map((imp,i)=>(
                <tr key={i} style={{borderBottom:`1px solid ${C.bg}`,background:i%2===0?"#fff":"#F8FAFF"}}>
                  <td style={{padding:"11px 14px",color:C.dark,fontSize:13,fontWeight:500}}>{imp.scenario}</td>
                  <td style={{padding:"11px 14px",color:C.dark,fontSize:13,lineHeight:1.6}}>{imp.impact}</td>
                  <td style={{padding:"11px 14px"}}><SevBadge sev={imp.sev}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Energy Strategy */}
        <Card style={{marginBottom:28,borderLeft:`4px solid ${C.green}`}}>
          <SectionTitle accent={C.green}>ยุทธศาสตร์และนโยบายพลังงาน</SectionTitle>
          <div style={{background:`${C.green}08`,border:`1px solid ${C.greenLight}44`,borderRadius:8,padding:"10px 14px",marginBottom:14}}>
            <div style={{fontWeight:700,color:C.green,fontSize:13}}>{c.strategy.title}</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
            {c.strategy.points.map((p,i)=>(
              <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                <div style={{width:20,height:20,borderRadius:"50%",background:`${C.green}15`,color:C.green,fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>{i+1}</div>
                <span style={{color:C.dark,fontSize:12,lineHeight:1.7}}>{p}</span>
              </div>
            ))}
          </div>
          <div style={{background:"#FFF8E1",border:"1px solid #FCD34D",borderRadius:8,padding:"10px 14px"}}>
            <span style={{color:"#92400E",fontSize:11,fontWeight:700}}>⚠️ ช่องว่างนโยบาย: </span>
            <span style={{color:"#78350F",fontSize:12}}>{c.strategy.gap}</span>
          </div>
        </Card>

        {/* Crisis Comparison */}
        <Card>
          <SectionTitle accent={C.blue}>เปรียบเทียบวิกฤตราคาพลังงาน 3 ครั้ง</SectionTitle>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
            {c.crises.map((cr,i)=>{
              const yr_colors = ["#EBF3FF","#FEF3C7","#FEE2E2"];
              const yr_accents = [C.blue,"#92400E","#991B1B"];
              return (
                <div key={i} style={{background:cr.year==="2025*"?`linear-gradient(135deg,#FEE2E2,#FFF5F5)`:`${yr_colors[i]}`,border:`1px solid ${cr.year==="2025*"?"#FCA5A5":i===1?"#FCD34D":"#BFDBFE"}`,borderRadius:10,padding:"16px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <span style={{fontSize:20,fontWeight:800,color:yr_accents[i],fontFamily:"Georgia,serif"}}>{cr.year}</span>
                    <CrisisBadge sev={cr.severity}/>
                  </div>
                  <div style={{fontWeight:700,color:C.dark,fontSize:12,marginBottom:8,lineHeight:1.5}}>{cr.event}</div>
                  <div style={{marginBottom:8}}>
                    <div style={{fontSize:10,color:C.gray,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>ผลกระทบ</div>
                    <div style={{color:C.dark,fontSize:12,lineHeight:1.6}}>{cr.impact}</div>
                  </div>
                  <div style={{borderTop:`1px solid ${cr.year==="2025*"?"#FCA5A5":i===1?"#FCD34D":"#BFDBFE"}`,paddingTop:8}}>
                    <div style={{fontSize:10,color:C.gray,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>นโยบายตอบสนอง</div>
                    <div style={{color:C.dark,fontSize:12,lineHeight:1.6}}>{cr.policy}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("summary");
  const current = countries.find(c=>c.id===page);

  return (
    <div style={{fontFamily:"'Noto Sans Thai','Sarabun',Georgia,sans-serif"}}>
      {/* NAV */}
      <nav style={{position:"sticky",top:0,zIndex:100,background:C.navy,borderBottom:`1px solid ${C.blue}33`,boxShadow:"0 2px 16px #00000033"}}>
        <div style={{maxWidth:900,margin:"0 auto",padding:"0 40px",display:"flex",alignItems:"center",gap:4,overflowX:"auto"}}>
          <button onClick={()=>setPage("summary")} style={{padding:"13px 16px",border:"none",background:"transparent",color:page==="summary"?"#fff":C.blueLight,fontWeight:page==="summary"?700:400,fontSize:13,cursor:"pointer",fontFamily:"inherit",borderBottom:`2px solid ${page==="summary"?C.blue:"transparent"}`,whiteSpace:"nowrap",transition:"all .15s"}}>
            📋 ภาพรวม
          </button>
          {countries.map(c=>(
            <button key={c.id} onClick={()=>setPage(c.id)} style={{padding:"13px 14px",border:"none",background:"transparent",color:page===c.id?"#fff":C.blueLight,fontWeight:page===c.id?700:400,fontSize:13,cursor:"pointer",fontFamily:"inherit",borderBottom:`2px solid ${page===c.id?c.accent:"transparent"}`,whiteSpace:"nowrap",transition:"all .15s",display:"flex",alignItems:"center",gap:5}}>
              <span>{c.flag}</span><span>{c.name}</span>
              <span style={{fontSize:9,padding:"1px 5px",borderRadius:8,background:`${RISK_CLR[c.riskN]}33`,color:RISK_CLR[c.riskN],fontWeight:700}}>{c.risk}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* PAGE */}
      {page==="summary" ? <SummaryPage onSelect={setPage}/> : current ? <CountryPage c={current}/> : null}

      {/* FOOTER */}
      <div style={{background:C.navy,padding:"20px 40px",borderTop:`1px solid ${C.blue}22`}}>
        <div style={{maxWidth:900,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
          <span style={{color:C.blueLight,fontSize:11}}>แหล่งข้อมูล: IEA SEA Energy Outlook 2024 · ACE ASEAN Oil and Gas Updates 2024 · EIA · PETRONAS · Enerdata 2024 · Ember · ING Research (2026)</span>
          <span style={{color:"#0070FF",fontSize:11}}>ASEAN-6 Energy Security Report · 2025</span>
        </div>
      </div>
    </div>
  );
}
