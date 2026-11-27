// ข้อมูลสาขาและคาแรกเตอร์ทั้ง 5 แห่ง Imagine City
const branchData = {
  DGA: {
    code: "DGA", branchName: "สาขา Digital Arts", roleTitle: "นักรังสรรค์จินตนาการ",
    districtName: "ย่านศิลป์: ตรอกจินตนาการ", color: "#E65138", bgTint: "#FDECE8",
    charImg: "images/DGA.png",
    desc: "ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า “นี่แหละโลกที่เราเคยฝันถึง”",
    careers: ["Illustrator", "Concept Artist", "Character Designer", "Webtoon / Comic Artist", "Storyboard Artist"]
  },
  DGD: {
    code: "DGD", branchName: "สาขา Digital Graphic Design", roleTitle: "นักสร้างอัตลักษณ์แห่งธานี",
    districtName: "ย่านดีไซน์: ถนนเอกลักษณ์", color: "#4A89DC", bgTint: "#EBF3FC",
    charImg: "images/DGD.png",
    desc: "ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน",
    careers: ["Graphic Designer", "Brand Identity Designer", "Art Director", "UI Designer", "Packaging Designer"]
  },
  IGD: {
    code: "IGD", branchName: "สาขา Interactive and Game Design", roleTitle: "นักสร้างเป้าหมายแห่งเกม",
    districtName: "ย่านเกม: สนามแห่งการเล่น", color: "#68B336", bgTint: "#EEF7E8",
    charImg: "images/IGD.png",
    desc: "ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ",
    careers: ["Game Designer", "Level Designer", "Game Artist", "UI/UX Designer for Games", "VR / AR Designer"]
  },
  AFX: {
    code: "AFX", branchName: "สาขา Computer Animation and Visual Effects", roleTitle: "ผู้มอบชีวิตแด่ภาพ",
    districtName: "ย่านภาพยนตร์: กำแพงแห่งเรื่องราว", color: "#6A5ACD", bgTint: "#EFEDFB",
    charImg: "images/AFX.png",
    desc: "ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว",
    careers: ["3D Animator", "3D Modeler", "VFX Artist", "Compositor", "Rigging Artist"]
  },
  DEN: {
    code: "DEN", branchName: "สาขา Digital Entertainment", roleTitle: "ผู้รวมใจให้เป็นหนึ่ง",
    districtName: "ย่านบันเทิง: เวทีแห่งตัวตน", color: "#E83888", bgTint: "#FDEBF3",
    charImg: "images/DEN.png",
    desc: "เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน",
    careers: ["Content Creator", "Event / Show Producer", "Streaming Producer", "VTuber / Virtual Talent Producer"]
  }
};

const hybridTitles = {
  "DGA+DGD": "นักออกแบบที่เล่าเรื่องด้วยภาพวาด", "AFX+DGD": "นักออกแบบที่ทำให้ภาพขยับ",
  "DGD+IGD": "นักออกแบบประสบการณ์", "DEN+DGD": "นักออกแบบที่เล่าเรื่องเก่ง",
  "AFX+DGA": "นักวาดที่ทำให้ภาพมีชีวิต", "DGA+IGD": "นักวาดโลกของเกม",
  "DEN+DGA": "ครีเอเตอร์สายวาด", "AFX+IGD": "นักสร้างโลกเสมือนจริง",
  "AFX+DEN": "นักเล่าเรื่องด้วยภาพยนตร์", "DEN+IGD": "นักสร้างสนามเล่นให้คนมารวมกัน"
};

// ภาพที่ 1 ใช้เป็นหน้าแรก (Prologue)
const prologueImage = "story-images/1.jpg";

// รายชื่อภาพฉากเนื้อเรื่องทั้ง 20 ภาพ (เรียงตามลำดับ 1 ถึง 20)
const mainScenes = [
  {
    id: "1.1", chapter: "บทที่ 1", eyebrow: "CHAPTER 01 · THE COLORLESS CITY", theme: "theme-gray",
    title: "ตื่นขึ้นมาในเมืองไร้สี", caption: "จัตุรัสกลางเมืองที่ถูกดูดสีออกไป", image: "story-images/2.jpg",
    text: "ทุกอย่างรอบตัวเธอเป็นสีเทา แต่มือของเธอยังขยับได้ และยังมีอะไรให้ทำอีกเยอะ\n\nเธอตื่นขึ้นกลางจัตุรัสที่ไม่คุ้นเคย ตรงหน้ามีดวงไฟดวงเล็ก ๆ ลอยวนอยู่",
    dialogue: "“เหลือเวลาถึงคืนนี้เท่านั้นนะ ช่วยเมืองนี้ด้วย”",
    question: "สิ่งแรกที่เธอทำคือ…",
    options: [
      { text: "หยิบชอล์กขึ้นมาแล้วลงสีบนกำแพง", tag: "DGA" },
      { text: "เดินดูป้ายที่ตัวอักษรซีดจนอ่านไม่ออก แล้วลองจัดใหม่ให้อ่านง่ายขึ้น", tag: "DGD" },
      { text: "ถามดวงไฟว่าเมืองนี้มีกติกาอะไร แล้วจะผ่านด่านไปได้ยังไง", tag: "IGD" },
      { text: "ลองดันของรอบตัวเบา ๆ ว่าทำไมทุกอย่างถึงนิ่งสนิทแบบนี้", tag: "AFX" },
      { text: "ตะโกนเรียกคนในเมืองให้มารวมกันที่จัตุรัส", tag: "DEN" }
    ]
  },
  {
    id: "1.2", chapter: "บทที่ 1", eyebrow: "CHAPTER 01 · THE COLORLESS CITY", theme: "theme-gray",
    title: "ของติดตัว", caption: "ไอเทมชิ้นเดียวที่จะพกติดตัวไป", image: "story-images/3.jpg",
    text: "แสงดวงเล็กพาเธอไปยังม้านั่งเก่ากลางจัตุรัส บนนั้นมีของวิเศษห้าชิ้นวางเรียงกันอยู่",
    dialogue: "“พกไปได้แค่ชิ้นเดียวนะ เลือกชิ้นที่เข้ากับเธอที่สุด”",
    question: "เธอเลือกหยิบ…",
    options: [
      { text: "สมุดสเก็ตช์ที่วาดได้ไม่มีวันหมดหน้า", tag: "DGA" },
      { text: "ชุดสีกับตัวอักษรวิเศษที่ทำให้อะไรก็ดูเข้าที่เข้าทาง", tag: "DGD" },
      { text: "ตลับเกมเก่า ๆ ที่ยังไม่มีใครรู้วิธีเล่น", tag: "IGD" },
      { text: "กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้", tag: "AFX" },
      { text: "ไมโครโฟนที่เสียงดังไปทั่วทั้งเมือง", tag: "DEN" }
    ]
  },
  {
    id: "1.3", chapter: "บทที่ 1", eyebrow: "CHAPTER 01 · THE COLORLESS CITY", theme: "theme-gray",
    title: "ทางแยกห้าสาย", caption: "ถนนทั้งห้าสายที่มีกลิ่นและเสียงต่างกัน", image: "story-images/4.jpg",
    text: "ปลายจัตุรัสมีถนนห้าสายทอดยาวออกไป แต่ละสายมีกลิ่นกับเสียงไม่เหมือนกันเลย",
    dialogue: "“ลองเดินตามเสียงที่เรียกหาเธอดูสิ”",
    question: "เธอเดินเข้าสายไหนก่อน?",
    options: [
      { text: "สายที่ผนังทั้งสองข้างเต็มไปด้วยภาพวาด", tag: "DGA" },
      { text: "สายที่เต็มไปด้วยป้ายร้านและโลโก้", tag: "DGD" },
      { text: "สายที่มีเสียงเกมกับแสงไฟหลากสี", tag: "IGD" },
      { text: "สายที่มีเสียงเครื่องฉายหนังกับควันเอฟเฟกต์", tag: "AFX" },
      { text: "สายที่มีเสียงเพลงและผู้คนมายืนรวมกัน", tag: "DEN" }
    ]
  },
  {
    id: "2.1", chapter: "บทที่ 2", eyebrow: "CHAPTER 02 · HELPING THE CITY", theme: "theme-awakening",
    title: "สะพานที่พังครึ่งหนึ่ง", caption: "อุปสรรคแรกกลางสายน้ำ", image: "story-images/5.jpg",
    text: "เดินไปได้ไม่กี่ก้าว เธอก็เจอคนที่ต้องการความช่วยเหลือทุกมุมถนน\n\nสะพานข้ามแม่น้ำพังไปครึ่งทาง ฝั่งโน้นมีชาวเมืองยืนรออยู่",
    dialogue: "“ถ้าเราข้ามไปได้ เมืองฝั่งโน้นอาจจะเริ่มมีหวังอีกครั้ง”",
    question: "เธอจะข้ามไปยังไง?",
    options: [
      { text: "วาดสะพานขึ้นมาใหม่ด้วยเส้นและสีในแบบของเธอ", tag: "DGA" },
      { text: "ทำป้ายเตือนกับป้ายบอกทางอ้อม ให้ทุกคนเดินตามได้โดยไม่งง", tag: "DGD" },
      { text: "ไขกลไกของสะพานให้กลับมาทำงานอีกครั้ง", tag: "IGD" },
      { text: "ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเองขึ้นมาให้ทุกคนเห็น", tag: "AFX" },
      { text: "ชวนชาวเมืองมาช่วยกันซ่อม แล้วจัดเป็นงานฉลองเล็ก ๆ", tag: "DEN" }
    ]
  },
  {
    id: "2.2", chapter: "บทที่ 2", eyebrow: "CHAPTER 02 · HELPING THE CITY", theme: "theme-awakening",
    title: "เด็กน้อยร้องไห้", caption: "ตัวการ์ตูนที่หายไปจากความทรงจำ", image: "story-images/6.jpg",
    text: "เด็กคนหนึ่งนั่งร้องไห้อยู่ข้างทาง เธอบอกว่าตัวการ์ตูนที่รักที่สุดหายไปจากเมืองแล้ว",
    dialogue: "“พี่ช่วยหนูหน่อยได้ไหมคะ หนูคิดถึงมันมากเลย”",
    question: "เธอช่วยหนูน้อยยังไง?",
    options: [
      { text: "วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่ให้", tag: "DGA" },
      { text: "ทำสติกเกอร์ โปสเตอร์ และของที่ระลึกให้เธอเก็บไว้", tag: "DGD" },
      { text: "สร้างเกมเล็ก ๆ ให้เธอได้เล่นกับตัวการ์ตูนตัวนั้น", tag: "IGD" },
      { text: "ทำให้ตัวการ์ตูนมีชีวิตขึ้นมา เดินและพูดกับเธอได้", tag: "AFX" },
      { text: "ชวนเด็ก ๆ คนอื่นมานั่งล้อมวงฟังเรื่องของตัวการ์ตูนตัวนั้น", tag: "DEN" }
    ]
  },
  {
    id: "2.3", chapter: "บทที่ 2", eyebrow: "CHAPTER 02 · HELPING THE CITY", theme: "theme-awakening",
    title: "ร้านเก่าแก่ที่ใกล้ปิด", caption: "ร้านที่เคยมีชีวิตชีวาในอดีต", image: "story-images/7.jpg",
    text: "เจ้าของร้านเก่าแก่ถอนหายใจพร้อมเล่าว่า ไม่มีใครรู้จักและแวะเวียนมาร้านเขาอีกแล้ว",
    dialogue: "“ถ้าคืนนี้ยังเงียบแบบนี้ พรุ่งนี้ลุงคงต้องปิดร้านถาวร”",
    question: "เธอตอบเขาว่า…",
    options: [
      { text: "“หนูจะวาดภาพให้ร้านนี้มีเอกลักษณ์ไม่เหมือนใคร”", tag: "DGA" },
      { text: "“หนูจะทำแบรนด์ใหม่ให้ ตั้งแต่โลโก้ไปจนถึงป้ายหน้าร้าน”", tag: "DGD" },
      { text: "“หนูจะทำให้การเดินเข้าร้านเป็นเหมือนเล่นเกมสนุก ๆ”", tag: "IGD" },
      { text: "“หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก”", tag: "AFX" },
      { text: "“หนูจะจัดงานแล้วช่วยโปรโมต ให้คนแห่กันมา”", tag: "DEN" }
    ]
  },
  {
    id: "2.4", chapter: "บทที่ 2", eyebrow: "CHAPTER 02 · HELPING THE CITY", theme: "theme-awakening",
    title: "ห้องทดลองเกมมิ่ง", caption: "มุมลับของการทดสอบระบบ", image: "story-images/8.jpg",
    text: "เธอเดินลึกเข้ามาในโซนทดลอง เสียงกดปุ่มและเสียงเพลงดิจิทัลดังขึ้นเบาๆ",
    dialogue: "“การสร้างความสุขเริ่มต้นจากการทดลองซ้ำแล้วซ้ำเล่า”",
    question: "เธอเลือกที่จะทำอะไรกับหน้าจอนี้?",
    options: [
      { text: "ออกแบบคาแรกเตอร์และด่านเกมให้สดใส", tag: "IGD" },
      { text: "วาดเส้นกราฟิกและแอนิเมชันประกอบฉาก", tag: "DGA" },
      { text: "จัดวางหน้าจอ UI ให้ใช้งานง่ายที่สุด", tag: "DGD" },
      { text: "เพิ่มเอฟเฟกต์ภาพเคลื่อนไหวสุดอลังการ", tag: "AFX" }
    ]
  },
  {
    id: "2.5", chapter: "บทที่ 2", eyebrow: "CHAPTER 02 · HELPING THE CITY", theme: "theme-awakening",
    title: "ห้องควบคุมแสงและเงา", caption: "เบื้องหลังกองถ่ายภาพยนตร์และฉาก", image: "story-images/9.jpg",
    text: "แสงไฟสปอตไลต์ส่องสว่างกระทบกับฉากหลัง ทีมงานกำลังเตรียมพร้อมสำหรับการถ่ายทำ",
    dialogue: "“จัดมุมกล้องให้ดี ให้เรื่องราวของเราน่าติดตามที่สุด”",
    question: "เธออยากรับหน้าที่ส่วนไหนในกองถ่าย?",
    options: [
      { text: "ผู้กำกับและควบคุมภาพรวมแอนิเมชัน", tag: "AFX" },
      { text: "คนเขียนบทและสร้างสรรค์เรื่องราว", tag: "DEN" },
      { text: "ผู้ออกแบบฉากและบรรยากาศ", tag: "DGA" },
      { text: "ผู้ออกแบบแบรนด์และป้ายกองถ่าย", tag: "DGD" }
    ]
  },
  {
    id: "2.6", chapter: "บทที่ 2", eyebrow: "CHAPTER 02 · HELPING THE CITY", theme: "theme-awakening",
    title: "เวทีเสียงเพลงและแสงสี", caption: "พลังแห่งความบันเทิงใจกลางเมือง", image: "story-images/10.jpg",
    text: "เสียงเพลงและเสียงปรบมือดังสนั่น โน้ตดนตรีลอยล่องไปทั่วบริเวณเวทีการแสดง",
    dialogue: "“ส่งเสียงเชียร์ออกมา ให้ทุกคนมีความสุขร่วมกัน!”",
    question: "เธอจะสร้างความสุขให้ผู้ชมอย่างไร?",
    options: [
      { text: "ขึ้นไปร้องเพลงและเอนเตอร์เทนผู้ชม", tag: "DEN" },
      { text: "ควบคุมระบบแสงสีเสียงและเอฟเฟกต์เวที", tag: "AFX" },
      { text: "ออกแบบกราฟิกหน้าจอ LED ด้านหลังเวที", tag: "DGD" },
      { text: "วาดภาพประกอบโชว์สด ๆ บนหน้าจอใหญ่", tag: "DGA" }
    ]
  }
];

const districtScenes = {
  DGA: {
    id: "3.DGA", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · YOUR DISTRICT", theme: "theme-awakening",
    title: "ย่านศิลป์: ตรอกจินตนาการ", caption: "ดินแดนแห่งเส้นสายและสีสัน", image: "story-images/11.jpg",
    text: "ดวงไฟพาเธอเดินเข้ามาในตรอกที่เต็มไปด้วยผืนผ้าใบและกลิ่นสี ศิลปินสูงวัยคนหนึ่งยื่นขวดสีวิเศษให้",
    dialogue: "“เธออยากเป็นคนแบบไหนในเมืองนี้?”",
    question: "เลือกบทบาทที่ตรงใจเธอที่สุด",
    options: [
      { text: "คนที่สร้างตัวละครให้ทั้งโลกจำได้", career: "Character Designer" },
      { text: "คนที่วาดโลกและฉากหลังให้เรื่องเล่ามีชีวิต", career: "Concept Artist / Background Artist" },
      { text: "คนที่เล่าเรื่องด้วยภาพหลายช่อง", career: "Webtoon / Comic / Storyboard Artist" },
      { text: "คนที่ทำให้ภาพวาดกลายเป็นสินค้าหรือของสะสม", career: "Illustrator / Art Toy / Sticker Creator" }
    ]
  },
  DGD: {
    id: "3.DGD", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · YOUR DISTRICT", theme: "theme-awakening",
    title: "ย่านดีไซน์: ถนนเอกลักษณ์", caption: "ถนนแห่งแบรนด์และตัวอักษร", image: "story-images/11.jpg",
    text: "ดวงไฟพาเธอเดินมายังถนนที่เต็มไปด้วยงานออกแบบ นักออกแบบคนหนึ่งยืนอยู่หน้าร้านที่ป้ายยังว่างเปล่า",
    dialogue: "“ถ้าได้ฝากลายเซ็นไว้ที่ไหนสักแห่งในเมืองนี้ เธออยากให้เป็นที่ไหน?”",
    question: "เลือกผลงานที่เธออยากฝากไว้",
    options: [
      { text: "ป้ายและโลโก้ที่ทุกคนเห็นทุกวัน", career: "Brand Identity Designer" },
      { text: "หน้าจอแอปและเว็บไซต์ของเมือง", career: "UI Designer" },
      { text: "กล่องและแพ็กเกจที่ใคร ๆ ก็อยากเก็บไว้", career: "Packaging Designer" },
      { text: "โปสเตอร์ใหญ่กลางเมืองที่คนเดินผ่านแล้วต้องหันมอง", career: "Art Director / Key Visual Designer" }
    ]
  },
  IGD: {
    id: "3.IGD", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · YOUR DISTRICT", theme: "theme-awakening",
    title: "ย่านเกม: สนามแห่งการเล่น", caption: "ลานประลองกติกาและโลกเสมือน", image: "story-images/11.jpg",
    text: "ดวงไฟพาเธอเข้ามาในสนามที่เต็มไปด้วยกลไกและด่านท้าทาย หัวหน้าสนามเกมเดินเข้ามาทักทาย",
    dialogue: "“เกมของเธอจะเริ่มจากอะไร?”",
    question: "เลือกจุดเริ่มต้นในแบบของเธอ",
    options: [
      { text: "คิดกติกาและระบบให้คนเล่นแล้วติดใจ", career: "Game Designer / Level Designer" },
      { text: "ออกแบบฉากและตัวละครในเกม", career: "Game Artist" },
      { text: "สร้างโลกเสมือนที่เดินเข้าไปได้จริง", career: "VR / AR Designer" },
      { text: "ดูแลทีมให้เกมไปถึงมือผู้เล่นได้", career: "Game Producer" }
    ]
  },
  AFX: {
    id: "3.AFX", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · YOUR DISTRICT", theme: "theme-awakening",
    title: "ย่านภาพยนตร์: กำแพงแห่งเรื่องราว", caption: "สตูดิโอเบื้องหลังภาพเคลื่อนไหว", image: "story-images/11.jpg",
    text: "ดวงไฟพาเธอทะลุกำแพงเข้ามาในโรงถ่ายขนาดยักษ์ ผู้กำกับลึกลับคนหนึ่งยื่นสคริปต์มาให้",
    dialogue: "“เธออยากคุมฉากไหนของหนังเรื่องนี้?”",
    question: "เลือกหน้าที่ที่เธออยากควบคุม",
    options: [
      { text: "ตัวละครที่ขยับเหมือนมีชีวิตจริง", career: "3D Animator / Rigging Artist" },
      { text: "ของและตัวละครที่ปั้นขึ้นมาจากความว่างเปล่า", career: "3D Modeler / Texture Artist" },
      { text: "ฉากระเบิด ไฟ น้ำ ควัน ที่ทำให้คนดูตกใจ", career: "VFX Artist" },
      { text: "การรวมทุกชั้นภาพให้ดูเหมือนถ่ายจริงชิ้นเดียว", career: "Compositor" }
    ]
  },
  DEN: {
    id: "3.DEN", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · YOUR DISTRICT", theme: "theme-awakening",
    title: "ย่านบันเทิง: เวทีแห่งตัวตน", caption: "สปอตไลต์และเสียงเชียร์จากผู้คน", image: "story-images/11.jpg",
    text: "ดวงไฟพาเธอมายังลานเวทีที่ผู้คนกำลังซ้อมการแสดง พิธีกรประจำเมืองยื่นไมค์มาให้",
    dialogue: "“บทบาทไหนทำให้เธอใจเต้นแรงที่สุด?”",
    question: "เลือกบทบาทที่ใช่สำหรับเธอ",
    options: [
      { text: "คนคิดรายการและคอนเทนต์ที่ทุกคนรอดูทุกสัปดาห์", career: "Content Creator / Scriptwriter" },
      { text: "คนจัดงานที่ทำให้คนนับพันได้ประสบการณ์เดียวกัน", career: "Event / Show Producer" },
      { text: "คนเบื้องหลังตัวตนเสมือนและสตรีมเมอร์", career: "Virtual Talent / Streaming Producer" },
      { text: "คนที่ทำให้ชุมชนแฟนคลับเติบโต", career: "Entertainment Marketer / Community Manager" }
    ]
  }
};

const lateScenes = [
  {
    id: "3.END", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · THE STONE GATE", theme: "theme-awakening",
    title: "ด่านทดสอบหน้าประตูหินผา", caption: "บทพิสูจน์ความมุ่งมั่นก่อนไปต่อ", image: "story-images/12.jpg",
    text: "ไม่ว่าเธอจะเดินมาจากย่านไหน ทุกคนต้องเจอประตูหินบานใหญ่ขวางทางอยู่ก่อนไปต่อ",
    dialogue: "“ประตูนี้จะเปิดให้เฉพาะคนที่รู้ว่าตัวเองพร้อมฝึกฝนอะไรทุกวัน”",
    question: "เธอพร้อมฝึกอะไรทุกวัน?",
    options: [
      { text: "วาดรูปและสังเกตโลกรอบตัวให้ละเอียดขึ้น", tag: "DGA" },
      { text: "จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว", tag: "DGD" },
      { text: "คิดเป็นระบบ เป็นขั้นเป็นตอน", tag: "IGD" },
      { text: "ทำให้ภาพเคลื่อนไหวและดูสมจริง", tag: "AFX" },
      { text: "พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน", tag: "DEN" }
    ]
  },
  {
    id: "3.EXTRA1", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · RUNIC CAVE", theme: "theme-awakening",
    title: "อักษรรูนโบราณแห่งถ้ำหิน", caption: "ถอดรหัสความลับหน้าถ้ำ", image: "story-images/13.jpg",
    text: "ลวดลายอักษรรูนส่องแสงเรืองรองบนผนังถ้ำ เผยให้เห็นร่องรอยการเดินทางของเหล่านักเดินทางรุ่นก่อน",
    dialogue: "“อ่านรหัสลับนี้ให้ออก แล้วเส้นทางข้างหน้าจะเปิดออก”",
    question: "เธอเลือกตีความอักษรนี้อย่างไร?",
    options: [
      { text: "ตีความผ่านสัญลักษณ์และงานภาพกราฟิก", tag: "DGD" },
      { text: "ตีความผ่านเส้นสายลายเส้นศิลปะ", tag: "DGA" },
      { text: "แก้กลไกปริศนาของตัวอักษรโบราณ", tag: "IGD" },
      { text: "เล่าเรื่องราวความเป็นมาผ่านเสียงพากย์และแอนิเมชัน", tag: "AFX" }
    ]
  },
  {
    id: "3.EXTRA2", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · GATHERING PLAZA", theme: "theme-awakening",
    title: "การพบกันของเหล่าผองเพื่อน", caption: "รวมพลคนครีเอทีฟกลางเมือง", image: "story-images/14.jpg",
    text: "ณ ลานกว้างกลางเมือง นักเดินทางจากทุกสารทิศมารวมตัวกันพร้อมอุปกรณ์คู่ใจ",
    dialogue: "“มาร่วมมือกันสร้างสรรค์สิ่งใหม่ให้เมืองนี้กันเถอะ!”",
    question: "เธอร่วมแจมกับเพื่อนๆ ด้วยวิธีไหน?",
    options: [
      { text: "ช่วยวางแผนและจัดระเบียบโปรเจกต์ร่วมกัน", tag: "DGD" },
      { text: "ลงมือวาดภาพและออกแบบคอนเซปต์กับเพื่อน", tag: "DGA" },
      { text: "ทดลองระบบและเล่นเกมทดสอบร่วมกัน", tag: "IGD" },
      { text: "สร้างบรรยากาศสนุกสนานและเสียงหัวเราะ", tag: "DEN" }
    ]
  },
  {
    id: "3.EXTRA3", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · CROSSROADS", theme: "theme-awakening",
    title: "ป้ายบอกทางปริศนา", caption: "ทางแยกที่ต้องเลือกทิศทางเดิน", image: "story-images/15.jpg",
    text: "ป้ายไม้เก่าแก่ตั้งตระหง่านอยู่กลางทางแยก พร้อมป้ายประกาศปลิวไสวไปตามลม",
    dialogue: "“เลือกเส้นทางที่ใช่ แล้วก้าวเดินต่อไปด้วยความมั่นใจ”",
    question: "เธอตัดสินใจเลือกเดินไปทางไหน?",
    options: [
      { text: "เส้นทางสายศิลปะและการวาดภาพ", tag: "DGA" },
      { text: "เส้นทางสายออกแบบกราฟิกและแบรนด์", tag: "DGD" },
      { text: "เส้นทางสายเกมและปฏิสัมพันธ์", tag: "IGD" },
      { text: "เส้นทางสายภาพยนตร์และแอนิเมชัน", tag: "AFX" }
    ]
  },
  {
    id: "3.EXTRA4", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · SPOTLIGHT STAGE", theme: "theme-awakening",
    title: "แสงสปอตไลต์ส่องประกาย", caption: "ก้าวสู่เวทีแห่งความฝัน", image: "story-images/16.jpg",
    text: "แสงไฟสปอตไลต์สาดส่องลงมาที่ตัวเธอ ท่ามกลางเสียงเชียร์และกำลังใจจากรอบข้าง",
    dialogue: "“ถึงเวลาเปล่งประกายในแบบของตัวเองแล้ว!”",
    question: "ความรู้สึกแรกที่ก้าวขึ้นสู่แสงไฟคืออะไร?",
    options: [
      { text: "ตื่นเต้นและพร้อมสร้างความบันเทิงให้ทุกคน", tag: "DEN" },
      { text: "มั่นใจในผลงานศิลปะและการออกแบบของตัวเอง", tag: "DGD" },
      { text: "พร้อมโชว์ทักษะแอนิเมชันสุดเจ๋ง", tag: "AFX" },
      { text: "พร้อมปล่อยพลังความคิดสร้างสรรค์เต็มที่", tag: "DGA" }
    ]
  },
  {
    id: "3.EXTRA5", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · VISTA VIEW", theme: "theme-awakening",
    title: "มองย้อนกลับไปยังเมืองใหญ่", caption: "วิวทิวทัศน์ตึกรามบ้านช่องยามรุ่งอรุณ", image: "story-images/17.jpg",
    text: "เธอมองลงมาจากจุดชมวิว เห็นตึกรามบ้านช่องค่อย ๆ มีชีวิตชีวาและมีสีสันกลับคืนมา",
    dialogue: "“นี่คือเมืองที่เราช่วยกันสร้างขึ้นมาด้วยมือของเราเอง”",
    question: "เธออยากเห็นมุมไหนของเมืองถูกเติมเต็มมากที่สุด?",
    options: [
      { text: "ตึกและอาคารที่มีดีไซน์เอกลักษณ์โดดเด่น", tag: "DGD" },
      { text: "ผนังกำแพงที่เต็มไปด้วยภาพวาดเล่าเรื่อง", tag: "DGA" },
      { text: "พื้นที่กิจกรรมและสนามแข่งขันสนุก ๆ", tag: "IGD" },
      { text: "โรงภาพยนตร์และจอฉายแอนิเมชันขนาดยักษ์", tag: "AFX" }
    ]
  },
  {
    id: "3.EXTRA6", chapter: "บทที่ 3", eyebrow: "CHAPTER 03 · MYSTERY TABLET", theme: "theme-awakening",
    title: "แผ่นศิลาจารึกแห่งดวงดาว", caption: "ความลับที่สลักไว้บนหินผา", image: "story-images/18.jpg",
    text: "แผ่นศิลาตรงหน้าสลักข้อความปริศนาและรูปดวงดาวเปล่งประกายสว่างไสว",
    dialogue: "“ผู้ใดเข้าใจความหมายย่อมก้าวผ่านประตูแห่งอนาคตได้”",
    question: "เธอเลือกตีความสิลาจารึกนี้อย่างไร?",
    options: [
      { text: "ตีความผ่านการออกแบบระบบและโครงสร้าง", tag: "IGD" },
      { text: "ตีความผ่านภาษาภาพและการเล่าเรื่อง", tag: "DGA" },
      { text: "ตีความผ่านการสร้างสรรค์คอนเทนต์สื่อสาร", tag: "DEN" },
      { text: "ตีความผ่านงานภาพเคลื่อนไหวและมิติภาพ", tag: "AFX" }
    ]
  },
  {
    id: "4.1", chapter: "บทที่ 4", eyebrow: "CHAPTER 04 · COMPANIONS", theme: "theme-vibrant",
    title: "เจอเพื่อนสี่คน", caption: "ลานน้ำพุแห่งการรวมตัว", image: "story-images/19.jpg",
    text: "ประตูหินเปิดออก และเธอไม่ได้เดินต่อคนเดียวอีกแล้ว\n\nที่ลานน้ำพุ เธอเจอนักเดินทางอีกสี่คน แต่ละคนมีสิ่งที่ตัวเองยังทำไม่ได้",
    dialogue: "“ถ้าเรารวมพลังกัน เราต้องช่วยเมืองนี้ได้แน่!”",
    question: "เธอเลือกเป็นคนที่…",
    options: [
      { text: "ช่วยวาดภาพให้ทุกคนเห็นตรงกัน", tag: "DGA" },
      { text: "ทำไกด์ให้ทุกอย่างดูลงตัวและเป็นระเบียบ", tag: "DGD" },
      { text: "คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก", tag: "IGD" },
      { text: "ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนจะออกมาหน้าตาเป็นยังไง", tag: "AFX" },
      { text: "เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อไปด้วยกัน", tag: "DEN" }
    ]
  },
  {
    id: "4.2", chapter: "บทที่ 4", eyebrow: "CHAPTER 04 · COMPANIONS", theme: "theme-vibrant",
    title: "เพื่อนเห็นไม่ตรงกัน", caption: "ทางแยกที่ต้องตัดสินใจร่วมกัน", image: "story-images/20.jpg",
    text: "กลางทางมีสองแยก ทีมเริ่มเถียงกันว่าจะไปทางไหนดี เวลาเหลือน้อยลงทุกที",
    dialogue: "“เราต้องรีบตัดสินใจแล้วนะ เธอคิดว่าไง?”",
    question: "เธอทำอะไร?",
    options: [
      { text: "วาดแผนที่ให้เห็นภาพว่าแต่ละทางไปไหนบ้าง", tag: "DGA" },
      { text: "ทำตารางเปรียบเทียบให้ตัดสินใจง่ายขึ้น", tag: "DGD" },
      { text: "เสนอให้ลองไปทั้งสองทางแล้วดูผลลัพธ์", tag: "IGD" },
      { text: "ทำภาพจำลองให้เห็นว่าปลายทางของแต่ละทางเป็นยังไง", tag: "AFX" },
      { text: "ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้", tag: "DEN" }
    ]
  },
  {
    id: "5.1", chapter: "บทที่ 5", eyebrow: "CHAPTER 05 · FESTIVAL NIGHT", theme: "theme-vibrant",
    title: "ขึ้นเวทีคืนเทศกาล", caption: "เวทีใหญ่ใจกลาง Imagine City", image: "story-images/1.jpg",
    text: "ฟ้ามืดลงแล้ว ไฟทั่วเมืองเริ่มติด เหลือแค่เวทีใหญ่ของเทศกาล Imagine Design Event ที่ยังว่างอยู่",
    dialogue: "“ถึงเวลาของเธอแล้ว ทำให้ทั้งเมืองกลับมายิ้มอีกครั้งเถอด!”",
    question: "ไฮไลต์ที่เธออยากมอบให้ทั้งเมืองคือ…",
    options: [
      { text: "ภาพวาดขนาดยักษ์ที่คนทั้งเมืองเงยหน้ามอง", tag: "DGA" },
      { text: "ภาพลักษณ์ใหม่ของเมือง ที่ทำให้ทุกมุมดูมีสไตล์เดียวกัน", tag: "DGD" },
      { text: "เกมที่คนทั้งเมืองเข้ามาเล่นพร้อมกัน", tag: "IGD" },
      { text: "โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์ที่ทำให้ทั้งลานตะลึง", tag: "AFX" },
      { text: "การแสดงสดที่ทุกคนมีส่วนร่วมได้", tag: "DEN" }
    ]
  }
];

let scores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
let chosenCareers = {};
let tieBreaker52 = null;
let flowQueue = [];
let currentStep = -1;
let passportData = {};

const $ = id => document.getElementById(id);

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initGame() {
  scores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
  chosenCareers = {};
  tieBreaker52 = null;
  passportData = {};
  currentStep = -1;
  flowQueue = [...mainScenes];

  $("mainLayout").classList.remove("hidden");
  $("footerBar").classList.remove("hidden");
  $("resultsSection").classList.add("hidden");
  $("formContainer").innerHTML = "";
  renderPrologue();
}

function renderPrologue() {
  document.body.className = "theme-gray";
  $("chapterLabel").textContent = "บทนำ";
  $("sceneLabel").textContent = "ก่อนออกเดินทาง";
  $("chapterEyebrow").textContent = "PROLOGUE · IMAGINE CITY";
  $("storyTitle").textContent = "คืนสุดท้ายก่อนสีจะหายไป";
  $("storyText").textContent =
    "คืนนี้สีสันของ Imagine City กำลังจะหายไปทั้งเมือง และมีเธอเป็นคนเดียวที่ช่วยได้\n\n" +
    "Imagine City เคยเป็นเมืองที่เต็มไปด้วยภาพวาด ป้ายไฟ เสียงเพลง และเกมที่ใครก็เล่นได้ แต่ตอนนี้ทุกอย่างซีดเป็นสีเทา เหลือเวลาอีกแค่คืนเดียวก่อนที่สีจะหายไปตลอดกาล ถ้ามีใครขึ้นเวทีในเทศกาล Imagine Design Event แล้วทำให้คนทั้งเมืองกลับมายิ้มได้ สีทั้งหมดก็จะกลับมา";
  $("dialogue").textContent = "“เธอตื่นขึ้นกลางจัตุรัสโดยไม่รู้ว่ามาได้ยังไง ตรงหน้ามีดวงไฟดวงเล็ก ๆ ลอยอยู่...”";
  $("question").textContent = "กติกาการเดินทาง";
  
  const placeholder = $("imagePlaceholder");
  placeholder.innerHTML = `<img src="${prologueImage}" alt="Prologue" style="width:100%; height:100%; object-fit:cover; border-radius:18px; position:absolute; inset:0;">`;
  $("caption").textContent = "คืนสุดท้ายก่อนสีจะหายไปตลอดกาล";

  const choices = $("choices");
  choices.innerHTML = `
    <div style="font-size:14px; color:#58636b; line-height:1.8; margin-bottom:8px;">
      • ไม่มีคำตอบถูกหรือผิด เลือกข้อที่ใกล้ใจเธอที่สุดในตอนนี้<br>
      • อย่าคิดนาน ข้อที่นึกถึงก่อนมักเป็นข้อที่ใช่<br>
      • เรื่องจะเดินไปเรื่อย ๆ จนถึงคืนเทศกาล แล้วเธอจะได้พบตัวตนที่แท้จริง
    </div>
  `;
  const startBtn = document.createElement("button");
  startBtn.className = "start-btn";
  startBtn.textContent = "เริ่มต้นออกเดินทาง ➔";
  startBtn.onclick = () => {
    currentStep = 0;
    renderScene();
  };
  choices.appendChild(startBtn);

  $("progressText").textContent = "พร้อมออกเดินทาง";
  $("progressBar").style.width = "0%";
}

function renderScene() {
  if (currentStep === 6 && flowQueue.length === 6) {
    injectDistrictScenes();
  }

  if (currentStep >= flowQueue.length) {
    renderPassportForm();
    return;
  }

  const s = flowQueue[currentStep];
  document.body.className = s.theme || "theme-awakening";

  $("chapterLabel").textContent = s.chapter;
  $("sceneLabel").textContent = `ฉาก ${s.id}`;
  $("chapterEyebrow").textContent = s.eyebrow;
  $("storyTitle").textContent = s.title;
  $("storyText").textContent = s.text;
  $("dialogue").textContent = s.dialogue || "";
  $("question").textContent = s.question;
  
  const placeholder = $("imagePlaceholder");
  placeholder.innerHTML = `<img src="${s.image}" alt="${s.title}" style="width:100%; height:100%; object-fit:cover; border-radius:18px; position:absolute; inset:0;">`;

  $("caption").textContent = s.caption;
  $("formContainer").innerHTML = "";
  $("footnote").textContent = "ไม่มีคำตอบถูกหรือผิด เลือกข้อที่ใกล้ใจเธอที่สุดในตอนนี้";

  const choices = $("choices");
  choices.innerHTML = "";

  const shuffledOptions = shuffleArray(s.options);

  shuffledOptions.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.innerHTML = `<span class="choice-letter">${String.fromCharCode(65 + idx)}</span><span>${opt.text}</span>`;
    btn.onclick = () => handleAnswer(s, opt);
    choices.appendChild(btn);
  });

  const estimatedTotal = Math.max(flowQueue.length + 1, 20);
  const pct = Math.min(92, Math.round(((currentStep + 1) / estimatedTotal) * 100));
  $("progressText").textContent = `ด่านที่ ${currentStep + 1} / ${flowQueue.length}`;
  $("progressBar").style.width = `${pct}%`;
}

function handleAnswer(scene, option) {
  if (option.tag) {
    scores[option.tag]++;
    if (scene.id === "5.2") {
      tieBreaker52 = option.tag;
    }
  }
  if (option.career) {
    const distCode = scene.id.split(".")[1];
    chosenCareers[distCode] = option.career;
  }
  currentStep++;
  renderScene();
}

function injectDistrictScenes() {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const first = sorted[0];
  const second = sorted[1];

  const selectedDistricts = [districtScenes[first[0]]];
  if (first[1] - second[1] <= 1) {
    selectedDistricts.push(districtScenes[second[0]]);
  }

  flowQueue = [...mainScenes, ...selectedDistricts, ...lateScenes];
}

function renderPassportForm() {
  document.body.className = "theme-vibrant";
  $("chapterLabel").textContent = "ประตูสุดท้าย";
  $("sceneLabel").textContent = "บัตรผ่านนักเดินทาง";
  $("chapterEyebrow").textContent = "FINAL GATE · TRAVELER PASS";
  $("storyTitle").textContent = "บัตรผ่านนักเดินทาง";
  $("storyText").textContent = "ก่อนเธอจะก้าวขึ้นเวทีใหญ่ ผู้เฝ้าประตูขอดูบัตรผ่านสักใบ กรอกเท่าที่สะดวกได้เลย ข้อไหนไม่อยากตอบก็ข้ามได้";
  $("dialogue").textContent = "“กรอกเสร็จแล้ว ก้าวขึ้นเวทีเพื่อดูตัวตนที่แท้จริงของเธอได้เลย!”";
  $("question").textContent = "";
  $("choices").innerHTML = "";
  
  const placeholder = $("imagePlaceholder");
  placeholder.innerHTML = `<img src="story-images/12.jpg" alt="Gate" style="width:100%; height:100%; object-fit:cover; border-radius:18px; position:absolute; inset:0;">`;

  $("caption").textContent = "อีกเพียงก้าวเดียวก่อนเฉลยผลลัพธ์";
  $("footnote").textContent = "ข้อมูลนี้ใช้เพื่อแนะนำแนวทางที่เหมาะกับเธอ (ข้ามได้ทุกข้อ)";
  $("progressText").textContent = "ประตูสุดท้าย";
  $("progressBar").style.width = "96%";

  const formHtml = `
    <div class="passport-form" id="passportForm">
      <div class="form-group">
        <label>1. ชื่อเล่นของเธอ</label>
        <input type="text" id="p_nickname" placeholder="เช่น น้องอิมเมจ (ข้ามได้)">
      </div>
      <div class="form-group">
        <label>2. ตอนนี้เรียนอยู่ชั้นไหน</label>
        <div class="chip-group" data-field="grade" data-max="1">
          <span class="chip-option">ม.4</span><span class="chip-option">ม.5</span><span class="chip-option">ม.6</span><span class="chip-option">ปวช.</span><span class="chip-option">ปวส.</span><span class="chip-option">อื่น ๆ</span>
        </div>
      </div>
      <div class="form-group">
        <label>3. เรียนสายอะไรอยู่</label>
        <div class="chip-group" data-field="program" data-max="1">
          <span class="chip-option">ศิลป์-คำนวณ</span><span class="chip-option">ศิลป์-ภาษา</span><span class="chip-option">วิทย์-คณิต</span><span class="chip-option">สายอาชีพ</span><span class="chip-option">อื่น ๆ</span>
        </div>
      </div>
      <div class="form-group">
        <label>4. อยู่จังหวัดอะไร</label>
        <input type="text" id="p_province" placeholder="เช่น กรุงเทพฯ, เชียงใหม่, ชลบุรี">
      </div>
      <div class="form-group">
        <label>5. รู้จักคณะนี้จากที่ไหน</label>
        <div class="chip-group" data-field="source" data-max="1">
          <span class="chip-option">Facebook</span><span class="chip-option">Instagram</span><span class="chip-option">TikTok</span><span class="chip-option">เพื่อนหรือรุ่นพี่</span><span class="chip-option">ครูแนะแนว</span><span class="chip-option">งานกิจกรรม</span><span class="chip-option">อื่น ๆ</span>
        </div>
      </div>
      <div class="form-group">
        <label>6. เลือกคณะโดยดูจากอะไรมากที่สุด (เลือกได้สูงสุด 2 ข้อ)</label>
        <div class="chip-group" data-field="factors" data-max="2">
          <span class="chip-option">ค่าเทอม</span><span class="chip-option">ทุนการศึกษา</span><span class="chip-option">ชื่อเสียงมหาวิทยาลัย</span><span class="chip-option">อาชีพหลังเรียนจบ</span><span class="chip-option">ผลงานของรุ่นพี่</span><span class="chip-option">การเดินทาง</span><span class="chip-option">ความชอบของตัวเอง</span><span class="chip-option">ผู้ปกครองสนับสนุน</span>
        </div>
      </div>
      <div class="form-group">
        <label>7. ตอนนี้อยู่ขั้นไหนของการเลือกคณะ</label>
        <div class="chip-group" data-field="stage" data-max="1">
          <span class="chip-option">เพิ่งเริ่มหาข้อมูล</span><span class="chip-option">กำลังเปรียบเทียบหลายที่</span><span class="chip-option">ตั้งใจสมัครแล้ว</span><span class="chip-option">รอผลสอบที่อื่นก่อน</span>
        </div>
      </div>
      <div class="form-group">
        <label>8. เคยทำงานสร้างสรรค์อะไรมาบ้าง (เลือกได้หลายข้อ)</label>
        <div class="chip-group" data-field="exp" data-max="7">
          <span class="chip-option">วาดรูป</span><span class="chip-option">ออกแบบ</span><span class="chip-option">ตัดต่อวิดีโอ</span><span class="chip-option">ทำเกม</span><span class="chip-option">จัดกิจกรรม</span><span class="chip-option">ถ่ายคอนเทนต์</span><span class="chip-option">ยังไม่เคยเลย</span>
        </div>
      </div>
      <div class="form-group">
        <label>9. อยากรับข่าวสารของคณะทางไหน</label>
        <div class="chip-group" data-field="channel" data-max="1">
          <span class="chip-option">LINE</span><span class="chip-option">อีเมล</span><span class="chip-option">Facebook</span><span class="chip-option">Instagram</span><span class="chip-option">โทรศัพท์</span>
        </div>
      </div>
    </div>
    <button class="start-btn" id="submitQuizBtn" style="width:100%; margin-top:16px;">ก้าวขึ้นเวที & ดูผลลัพธ์ของเธอ ✨</button>
  `;

  $("formContainer").innerHTML = formHtml;

  document.querySelectorAll(".chip-group").forEach(group => {
    const max = parseInt(group.dataset.max, 10);
    group.querySelectorAll(".chip-option").forEach(chip => {
      chip.onclick = () => {
        if (chip.classList.contains("active")) {
          chip.classList.remove("active");
        } else {
          const activeChips = group.querySelectorAll(".chip-option.active");
          if (max === 1) {
            activeChips.forEach(c => c.classList.remove("active"));
          } else if (activeChips.length >= max) {
            activeChips[0].classList.remove("active");
          }
          chip.classList.add("active");
        }
      };
    });
  });

  $("submitQuizBtn").onclick = () => {
    collectPassportData();
    showFinalResults();
  };
}

function collectPassportData() {
  passportData.nickname = $("p_nickname")?.value.trim() || "นักเดินทาง";
  passportData.province = $("p_province")?.value.trim() || "-";
  document.querySelectorAll(".chip-group").forEach(group => {
    const field = group.dataset.field;
    const vals = Array.from(group.querySelectorAll(".chip-option.active")).map(c => c.textContent);
    passportData[field] = vals.length ? vals.join(", ") : "-";
  });
}

function showFinalResults() {
  document.body.className = "theme-vibrant";
  $("mainLayout").classList.add("hidden");
  $("footerBar").classList.add("hidden");
  $("resultsSection").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  const sorted = Object.entries(scores).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    if (a[0] === tieBreaker52) return -1;
    if (b[0] === tieBreaker52) return 1;
    return 0;
  });

  const firstCode = sorted[0][0];
  const firstScore = sorted[0][1];
  const secondCode = sorted[1][0];
  const secondScore = sorted[1][1];

  const isHybrid = (firstScore - secondScore) <= 1;
  const winnerCodes = isHybrid ? [firstCode, secondCode] : [firstCode];

  const nick = passportData.nickname || "นักเดินทาง";
  $("resultMainTitle").textContent = `ยินดีต้อนรับสู่เวทีใหญ่, ${nick}!`;

  if (isHybrid) {
    const pairKey = [firstCode, secondCode].sort().join("+");
    const hybridName = hybridTitles[pairKey] || `${branchData[firstCode].roleTitle} & ${branchData[secondCode].roleTitle}`;
    $("resultSubtitle").textContent = `เธอมีพลังผสมผสานระหว่าง 2 สาย! นั่นคือ “${hybridName}” (${firstCode} + ${secondCode})`;
  } else {
    $("resultSubtitle").textContent = `ตัวตนที่โดดเด่นที่สุดของเธอใน Imagine City คือ “${branchData[firstCode].roleTitle}”`;
  }

  const showcase = $("winnerShowcase");
  showcase.innerHTML = "";
  winnerCodes.forEach(code => {
    showcase.appendChild(createWinnerCard(code));
  });

  const grid = $("charactersGrid");
  grid.innerHTML = "";
  Object.keys(branchData).forEach(code => {
    const info = branchData[code];
    const isWin = winnerCodes.includes(code);
    const card = document.createElement("div");
    card.className = `char-mini-card ${isWin ? "is-winner" : ""}`;
    card.style.setProperty("--char-color", info.color);

    card.innerHTML = `
      ${isWin ? `<div class="winner-ribbon">★ ตัวตนของเธอ</div>` : ""}
      <img src="${info.charImg}" alt="${info.roleTitle}">
      <div class="char-mini-code">${info.code}</div>
      <div class="char-mini-role">${info.roleTitle}</div>
      <div class="char-mini-score">${info.branchName}<br><strong>${scores[code]} คะแนน</strong></div>
    `;

    card.onclick = () => {
      showcase.innerHTML = "";
      showcase.appendChild(createWinnerCard(code));
      showcase.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    grid.appendChild(card);
  });
}

function createWinnerCard(code) {
  const info = branchData[code];
  const preferredCareer = chosenCareers[code];

  let orderedCareers = [...info.careers];
  if (preferredCareer) {
    orderedCareers = [
      preferredCareer,
      ...info.careers.filter(c => c !== preferredCareer)
    ];
  }

  const card = document.createElement("div");
  card.className = "winner-card";
  card.style.setProperty("--char-color", info.color);
  card.style.setProperty("--char-bg", info.bgTint);

  const tagsHtml = orderedCareers.map((c, idx) => {
    const isTop = (idx === 0 && preferredCareer);
    return `<span class="career-tag ${isTop ? "highlight" : ""}">${isTop ? "★ แนะนำตรงใจ: " : ""}${c}</span>`;
  }).join("");

  card.innerHTML = `
    <div class="winner-visual">
      <img src="${info.charImg}" alt="${info.roleTitle}">
      <div class="char-badge">${info.code} · ${scores[code]} คะแนน</div>
    </div>
    <div class="winner-info">
      <div class="eyebrow" style="color:${info.color}">${info.districtName}</div>
      <h2>${info.roleTitle}</h2>
      <div class="winner-branch">🎓 เรียนได้ที่: <strong>${info.branchName}</strong> (School of Digital Media)</div>
      <p class="winner-desc">${info.desc}</p>
      <div class="career-box">
        <div class="career-box-title">เส้นทางอาชีพที่ใกล้ตัวเธอ:</div>
        <div class="career-tags">${tagsHtml}</div>
      </div>
    </div>
  `;
  return card;
}

$("restartBtn").onclick = initGame;
$("logoReset").onclick = (e) => { e.preventDefault(); initGame(); };
$("playAgainBtn").onclick = initGame;

$("memberBtn").onclick = () => {
  $("memberSummary").innerHTML = `
    <strong>ชื่อเล่น:</strong> ${passportData.nickname || "-"}<br>
    <strong>ระดับชั้น / สาย:</strong> ${passportData.grade || "-"} (${passportData.program || "-"})<br>
    <strong>จังหวัด:</strong> ${passportData.province || "-"}<br>
    <strong>ช่องทางรับข่าวสาร:</strong> ${passportData.channel || "-"}
  `;
  $("memberModal").classList.remove("hidden");
};

$("closeModalBtn").onclick = () => $("memberModal").classList.add("hidden");
$("confirmMemberBtn").onclick = () => {
  alert("ลงทะเบียนสำเร็จ! ยินดีต้อนรับสู่ครอบครัว School of Digital Media (SDM) 🎉");
  $("memberModal").classList.add("hidden");
};

$("soundBtn").onclick = () => {
  alert("สามารถเชื่อมต่อไฟล์เสียง BGM ของ Imagine City ได้ที่ปุ่มนี้ครับ 🎵");
};

initGame();