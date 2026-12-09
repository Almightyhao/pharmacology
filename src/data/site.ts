/* -------------------------------------------------------------------------- */
/*  所有網站文字都在這裡。內容整理自《國防醫學大學藥理學研究所研究生學習手冊》     */
/*  （115 學年度版，115 年 11 月編印）；分機表依 115 年度分機表（0114 版）更新。   */
/*  刻意不放上網站；所辦定稿後可在此補上。                                      */
/* -------------------------------------------------------------------------- */

export const institute = {
  nameZh: "國防醫學大學 藥理學研究所",
  nameEn: "Graduate Institute of Pharmacology, NDMU",
  short: "藥理所",
  edition: "116 學年度新生導覽",
  phone: "02-8792-3100",
  address: "114201 臺北市內湖區民權東路六段 161 號",
  officeHours: "週一至週五 08:00–17:00（例假日除外）",
  website: "https://wwwndmc.ndmutsgh.edu.tw/unit/100014/20",
  handbook: "https://wwwndmc.ndmutsgh.edu.tw/unit/100014/7148",
}

export const welcome = {
  director: "黃翊恭 教授（時任所長）",
  letter: [
    "恭喜各位錄取本所碩士班。學校已於 2025 年 8 月 1 日由「國防醫學院」升格更名為「國防醫學大學」，本所隸屬於藥學院，各位是升格後入學的新一屆研究生。",
    "研究所的求學不同於大學部：每一位研究生都要在指導教授指導下完成一個相對完整而獨立的研究，通過口試並撰寫碩士論文。邏輯思考、文字與口頭表達、實驗操作、資料彙整、結果分析與英文論文閱讀，都是學習重點。",
    "請務必珍惜在本所的兩年，入寶山勿空手還。",
  ],
  quote: "國防醫學大學藥理學研究所絕對會是一個讓你不會後悔的選擇。",
  mission: "栽培國內有志從事基礎醫學研究工作的人才，和訓練從事醫藥工作的人員更深一層對藥理學的專業知識及生命倫理之精進。",
  goal: "培養尊重生命和自然及學有專精的藥理學教學研究人才或醫療人員。",
  core: [
    { zh: "知識", en: "Knowledge", items: ["具備基本藥理學及相關之專業知識", "蒐集資料及文獻、分析數據及基本藥理學實驗操作之能力"] },
    { zh: "邏輯", en: "Logic", items: ["科學研究之邏輯思考及基本研究規劃之能力", "將科學成果以邏輯性的方式呈現"] },
    { zh: "語文", en: "Language & Literature", items: ["科學研究所需之基礎中、英文聽說讀寫能力", "藉由國際活動與課程，建立宏大之國際觀"] },
    { zh: "品德", en: "Morality", items: ["恪遵研究倫理與精神", "建立正確價值觀及個人生涯規劃"] },
  ],
}

export const researchAreas = [
  { name: "神經藥理學", en: "Neuropharmacology", desc: "疼痛與鎮痛藥物開發、藥物與酒精使用疾患、巴金森氏症等神經退化性疾病、神經發炎。" },
  { name: "心血管藥理學", en: "Cardiovascular", desc: "敗血症、熱中暑與熱休克、血管生理、血管周圍脂肪組織與血管張力調節。" },
  { name: "發炎／免疫藥理學", en: "Inflammation & Immunity", desc: "發炎與氧化壓力、停經後期生理病理、敗血症血小板低反應機制。" },
  { name: "新興研究方向", en: "Emerging", desc: "奈米藥物劑型設計、AI 輔助藥物開發、三維細胞模型藥物篩選（羅智暉助理教授，UCLA 生物工程博士）。" },
]

export const faculty = [
  { name: "施志勤", title: "教授兼所長", phd: "國防醫學院 醫學科學研究所博士", focus: ["敗血症與熱中暑之生物預測指標與治療藥物", "血管周圍脂肪組織在血管張力調節中的角色", "敗血症和熱中暑血小板低反應的機制與治療"], room: "6120", ext: "18644", note: "同時兼任藥學研究所所長、高教深耕辦公室主任；專題討論課程負責老師" },
  { name: "黃翊恭", title: "教授", note: "兼國際事務處副處長", phd: "英國南安普頓大學 生理／藥理學博士", focus: ["Neuropeptide FF 及其類似物之生理功能與藥理學應用", "LVV-hemorphins 及 angiotensin IV 在中樞之調節作用", "麻醉及止痛藥物之新藥研發", "脊髓電生理學"], room: "6102 / 6309", ext: "18153 / 18670" },
  { name: "吳錦楨", title: "教授", phd: "英國倫敦大學 藥理學博士", focus: ["敗血症、自由基", "血管生理及藥理學"], room: "6266", ext: "18648 / 18987", note: "兼生物醫學科學學院院長暨生命科學研究所所長" },
  { name: "李燕媚", title: "教授", phd: "臺北醫學大學 醫學科學研究所博士", focus: ["停經後期的生理、病理及藥理學", "熱壓力與敗血症的預防及治療藥物", "發炎與氧化壓力"], room: "6357", ext: "18649" },
  { name: "施睿琥", title: "副教授", phd: "國防醫學院 醫學科學研究所博士", focus: ["神經科學（毒品神經毒性、巴金森氏症）", "放射藥學（正子造影）", "動物行為學"], room: "6354", ext: "18640" },
  { name: "洪浩淵", title: "助理教授", phd: "國防醫學院 醫學科學研究所博士", focus: ["酒精使用障礙與戒斷症候群之生物標記與治療", "外泌體於神經退化性疾病之診斷與治療", "微膠質細胞神經發炎與巴金森氏症", "結構導向設計開發新一代鴉片受體鎮痛藥物", "中草藥與小分子藥物於肺癌治療"], room: "6314", ext: "18679" },
  { name: "羅智暉 Chih-Hui Lo", title: "助理教授", phd: "美國加州大學洛杉磯分校（UCLA）生物工程學系博士", focus: ["奈米藥物劑型設計與開發", "AI 輔助藥物開發", "三維細胞模型於藥物篩選與藥理機轉研究"], room: "6304", ext: "18665", isNew: true },
]

export const jointFaculty = {
  joint: "陳元皓（神經外科／神經退化性疾病）、蔡建松、周濟眾、李宜勳、周志中、張偉嶠",
  emeritus: "陳介甫",
  link: "https://wwwndmc.ndmutsgh.edu.tw/unit/100014/688",
}

export const credits = { required: 19, elective: 11, total: 30 }

/** 必修科目（學分依學期） */
export const requiredCourses = [
  { zh: "藥理學研究原理及技術", en: "Principles and Techniques of Pharmacological Research", credits: 2, term: "研一上" },
  { zh: "藥理學專題討論（一）", en: "Pharmacological Seminar I", credits: 3, term: "研一上" },
  { zh: "藥理學（一）", en: "Pharmacology I", credits: 2, term: "研一上" },
  { zh: "藥理學專題討論（二）", en: "Pharmacological Seminar II", credits: 3, term: "研一下" },
  { zh: "藥理學（二）", en: "Pharmacology II", credits: 3, term: "研一下" },
  { zh: "論文（一）", en: "Thesis I", credits: 3, term: "研二上" },
  { zh: "論文（二）", en: "Thesis II", credits: 3, term: "研二下" },
]

/** 手冊「建議選修學分」 */
export const suggestedElectives = [
  { zh: "生物醫學論文之表述及寫作（必選修）", credits: 2, term: "研一上", unit: "藥理所" },
  { zh: "藥物與細胞膜", credits: 2, term: "研一上", unit: "藥理所" },
  { zh: "臨床藥學專題討論（一）", credits: 1, term: "研一上", unit: "藥理所" },
  { zh: "生理學（不含神經生理學）", credits: 4, term: "研一上", unit: "生理所" },
  { zh: "生物化學（蛋白質結構與功能、生物能量與代謝、腫瘤化學－細胞凋亡機轉）", credits: 3, term: "研一上", unit: "生化所" },
  { zh: "分子生物學", credits: 4, term: "研一上", unit: "生化所" },
  { zh: "高等轉譯藥理學", credits: 2, term: "研一下", unit: "藥理所" },
  { zh: "藥理學特論", credits: 2, term: "研一下", unit: "藥理所" },
  { zh: "臨床藥學專題討論（二）", credits: 1, term: "研一下", unit: "藥理所" },
  { zh: "神經生理學", credits: 2, term: "研一下", unit: "生理所" },
]

export const otherElectives = [
  "醫用電子學", "生物統計學與實驗設計（護研所）", "神經藥理學", "心臟血管藥理學",
  "轉譯醫學臨床實務（醫科所）", "生物醫學及生技產業新知（微免所）", "生物醫學工程特論",
]

export const advisorSteps = [
  { t: "先去參觀實驗室", d: "完成新生報到之前，就可以到各老師的實驗室參觀見習，請事先與老師約好時間。" },
  { t: "參加新生座談會", d: "座談會結束後（開學前），填寫選指導教授名單，交給負責彙整的老師。" },
  { t: "依序填 5 個志願", d: "專任助理教授以上的教師都可以填。" },
  { t: "雙方意願配對", d: "新生人數 ≥ 有意願指導的老師人數時，優先讓每位老師各指導 1 位；少於時，依學生與老師雙方意願決定。無法配合時由所長指定。" },
]

export const advisorNotes = [
  "選定後須持指導教授書面同意書，向所辦登記。",
  "中途更換指導教授，需準備轉換聲明書（正本三份）及新指導教授同意書，經所主任核備，無違規定則十日後生效。",
  "未得原指導教授書面同意，不得把原研究計畫或成果當作與新指導教授的共同成果或學位論文內容。",
  "未依規定逕自更換指導教授者，學位考試成績不予承認。",
]

export const seminar = {
  lead: "專題討論由施志勤教授負責。第一學期由所上隨機分配老師指導，多方面研讀藥理學各領域期刊論文；第二學期選定指導教授後，改由指導教授指定與碩士論文相關的論文。",
  rules: [
    { k: "每學期", v: "1～2 次專題報告 ＋ 1 次期末考" },
    { k: "報告前 4 週", v: "找負責指導的老師討論要報告的論文" },
    { k: "報告前 1 週", v: "公布摘要（格式請教該篇的指導老師），並請老師修改、試講" },
    { k: "正式報告", v: "PowerPoint 約 70 分鐘，討論 20～30 分鐘" },
    { k: "補充書面報告", v: "若被要求，兩週內交給施志勤老師" },
    { k: "外賓演講", v: "演講後一週內交 1～2 頁心得報告給施志勤老師" },
  ],
  tip: "8 月中就要注意 e-mail 信箱與所網站的專題討論課表，暑假就可以開始準備。主持得好會加分，聽講時發問也能加分。",
}

export const spaces = [
  {
    room: "6103 · 6209",
    name: "系研討室 · 藥理學專用教室",
    rules: ["非藥理學科人員不得單獨進入", "上課前備好筆電、簡報筆、投影機（至 6101 系辦登記借用，教室用「教室借用系統」）", "為外系授課老師準備茶水（茶杯茶包在系辦領）", "下課關冷氣、關燈、鎖門；依輪值表每週清掃至少一次"],
  },
  {
    room: "6307",
    name: "研究生閱覽室",
    rules: ["書籍雜誌僅供參閱，請勿攜出，用完歸位", "微波爐用後保持清潔", "電動螢幕用完記得捲上", "離開時關冷氣、關燈、關門"],
  },
  {
    room: "6305 · 6261 · 6265",
    name: "Q 水間 · RO 水間",
    rules: ["RO 水：一般生化測試、緩衝液、電泳液等，每次 ≤ 20 公升", "超純水：分子生物、酵素反應、細胞培養液等，每次 ≤ 1 公升", "接水時要在旁等候，用後簽名", "機器異常請通知施志勤老師（分機 18644）"],
  },
  {
    room: "6213",
    name: "細胞培養室",
    rules: ["門外脫鞋，在緩衝區換室內拖鞋與實驗衣", "操作台：紫外燈 15–20 分鐘 → 75% 酒精擦拭 → 抽風至少 10 分鐘", "檯面中央為無菌區、邊緣非無菌；勿阻塞前後通氣口", "使用儀器需先受訓並填寫紀錄；離開關燈關電源（培養箱除外）並上鎖"],
  },
]

export const scholarships = [
  { name: "入學伯樂獎學金", amount: "2 萬元", who: "藥理所校友會", cond: "考取本所碩士班，同時考上臺大、陽明交大、成大者（名額不限）；碩一上、下學期末各頒 1 萬元。" },
  { name: "研究生助學金", amount: "每月 3,000–12,000 元", who: "各指導教授", cond: "入學後依指導教授研究計畫給予（不限名額）。" },
  { name: "學業成績優良獎學金", amount: "8,000 / 6,000 / 5,000 元", who: "藥理所校友會", cond: "研二校慶時依成績頒發 1～3 名。" },
  { name: "藥師專業獎學金", amount: "8,000 元", who: "藥學系 P71 李明志董事長", cond: "具藥師執照且第一學年學業成績比序最優者，研二校慶時頒發一名。" },
  { name: "詹益欣教育長獎學金", amount: "5,000 元", who: "國防醫學大學校友會", cond: "研二校慶時頒發一名。" },
  { name: "英文考試獎學金", amount: "補助報名費半數", who: "藥理所校友會", cond: "英文檢定報名（註冊）費用之半數（不限名額）。" },
  { name: "國際會議出國補助", amount: "註冊費與交通費各半", who: "藥理所校友會", cond: "參加國際會議之大會註冊費與交通費各補助半數（數名）。" },
]

export const ta = "在學研究生可擔任教學助理（TA），協助分組討論、實驗課、批改作業等。須出席教師發展中心的「教學助理認證研習會」；擔任滿一年（TA-A／B 需 108 小時）可取得「教學助理證書」。"

export const graduation = [
  { t: "修滿 30 學分", d: "必修 19 學分 ＋ 選修 11 學分。本校其他碩博士班開授的科目均可列為選修。" },
  { t: "研究倫理教育", d: "每學期開課，擇一學期修課。完成教育部臺灣學術倫理教育資源中心線上課程 6 小時並通過總測驗，才能申請學位考試。" },
  { t: "加入台灣藥理學會", d: "新生入學後須加入學生會員（入會費 100 元、常年會費 200 元，需兩位會員介紹）。" },
  { t: "研二 JACBS 壁報", d: "研二將研究成果投稿生物醫學聯合學術年會（JACBS）進行壁報論文報告，作為畢業論文學分的依據。" },
  { t: "論文撰寫與口試", d: "論文以中文撰寫，A4、14 號字、隔行繕打；口試稿若有錯誤須列表更正，更正不得超過 30 項次。" },
]

export const thesisSpecs = [
  ["用紙", "A4（29.7 × 21.0 公分）"],
  ["字體", "14 號中文字，單面隔行橫排，每行約 30 字"],
  ["邊界", "上 3 公分，下、左、右各 2.5 公分"],
  ["正文", "緒言、材料與方法、結果、討論、結論、參考文獻"],
  ["文獻", "外文在前、中文在後；期刊名縮寫依 NLM Catalog"],
  ["材料", "實驗材料必須註明廠牌及產地"],
]

/** 兩年航線 */
export const journey = [
  { when: "入學前 · 暑假", items: ["約老師參觀實驗室", "8 月中起注意 e-mail 與專題討論課表", "開始準備第一次專題報告"] },
  { when: "開學前", items: ["新生座談會", "填寫 5 個指導教授志願"] },
  { when: "研一上", items: ["必修 7 學分（研究原理及技術、專題討論一、藥理學一）", "專題討論由所上分配老師指導", "加入台灣藥理學會學生會員"] },
  { when: "研一下", items: ["必修 6 學分（專題討論二、藥理學二）", "改由指導教授指定論文研讀", "研究倫理教育（可擇此學期）"] },
  { when: "研二上", items: ["論文（一）", "校慶：成績優良、藥師專業等獎學金"] },
  { when: "研二下", items: ["論文（二）", "JACBS 壁報發表", "學位考試（口試）與論文定稿"] },
]

/** 依「115 年度教師辦公室及研究室分機表」（0114 版）逐列照錄 */
export const extensions: { who: string; ext: string; room: string; sub?: boolean }[] = [
  { who: "黃翊恭 教授", ext: "18153 / 18670", room: "6102 / 6309" },
  { who: "系辦公室 助教　曾浩宸", ext: "18152", room: "6101", sub: true },
  { who: "助理　陳映潔", ext: "18669", room: "6308", sub: true },
  { who: "吳錦楨 教授", ext: "18648 / 18987", room: "6266" },
  { who: "研究生　李欣曄、施佩嬅", ext: "18648", room: "6358", sub: true },
  { who: "助理　陳奕柔、王柏翔、王廷安", ext: "18648", room: "6358", sub: true },
  { who: "李燕媚 教授", ext: "18649", room: "6357" },
  { who: "研究生　張馨云", ext: "18650", room: "6359", sub: true },
  { who: "助理　陳德君", ext: "18653", room: "6268", sub: true },
  { who: "助理　盤彤", ext: "18643", room: "6356", sub: true },
  { who: "施志勤 教授兼所長", ext: "18644", room: "6120" },
  { who: "研究生　黃堃哲", ext: "18652", room: "6122", sub: true },
  { who: "助理　吳軒萱、黃詩婷", ext: "18652", room: "6122", sub: true },
  { who: "施睿琥 副教授", ext: "18640", room: "6354" },
  { who: "研究生　陳宥燊", ext: "18641", room: "6353", sub: true },
  { who: "實驗室", ext: "18639", room: "6352", sub: true },
  { who: "實驗室　林咏霓", ext: "18637", room: "6351", sub: true },
  { who: "洪浩淵 助理教授", ext: "18679", room: "6314" },
  { who: "研究生　劉慈恩、許慈宏", ext: "18677", room: "6313", sub: true },
  { who: "助理　曾家盈、洪振洋", ext: "18677", room: "6313", sub: true },
  { who: "羅智暉 助理教授", ext: "18665", room: "6304" },
  { who: "顏茂雄 教授", ext: "18654", room: "6360" },
  { who: "陳元皓 教授", ext: "18676 / 12532", room: "6312" },
  { who: "助理／研究生　郭東泰、吳泋𣽆", ext: "18673", room: "6311", sub: true },
  { who: "講師及合聘老師辦公室", ext: "", room: "6201" },
  { who: "系研討室", ext: "18663", room: "6103" },
  { who: "藥理學專用教室", ext: "18671", room: "6209" },
  { who: "研究生閱覽室", ext: "18668", room: "6307" },
]

export const links = [
  { name: "師資介紹", url: "https://wwwndmc.ndmutsgh.edu.tw/unit/100014/688" },
  { name: "碩士班課程地圖", url: "https://wwwndmc.ndmutsgh.edu.tw/unit/100014/6740" },
  { name: "學生專區（獎學金、學習手冊、檔案下載）", url: "https://wwwndmc.ndmutsgh.edu.tw/unit/100014/7148" },
  { name: "教室借用系統", url: "https://sites.google.com/view/ndmupharmacologybookingsystem" },
  { name: "數位學習平台 2.0", url: "https://eclass.ndmutsgh.edu.tw/" },
  { name: "藥理學科 Facebook 社團", url: "https://www.facebook.com/groups/354265178031677/" },
  { name: "台灣藥理學會（入會說明）", url: "https://pharmacology.org.tw/?page_id=25882" },
  { name: "生物醫學聯合學術年會 JACBS", url: "https://jacbs.org.tw/" },
  { name: "臺灣學術倫理教育資源中心", url: "https://ethics.moe.edu.tw/" },
]

/** 官方社群與連結。qr 檔在 public/qr/，由網址產生（換網址時記得重產 QR）。 */
export const socials = [
  { id: "line", name: "LINE 官方帳號", handle: "加入好友，招生與活動通知", url: "https://lin.ee/UxecJJc", qr: "qr/line.svg", color: "#06c755" },
  { id: "instagram", name: "Instagram", handle: "@ndmu_pharmacology", url: "https://www.instagram.com/ndmu_pharmacology/", qr: "qr/instagram.svg", color: "#d6249f" },
  { id: "threads", name: "Threads", handle: "@ndmu_pharmacology", url: "https://www.threads.com/@ndmu_pharmacology", qr: "qr/threads.svg", color: "#101010" },
  { id: "facebook", name: "Facebook", handle: "藥理所 Facebook 社團", url: "https://www.facebook.com/share/g/18m8cGmMYA/", qr: "qr/facebook.svg", color: "#1877f2" },
  { id: "linktree", name: "Linktree", handle: "所有連結一次看", url: "https://linktr.ee/ndmc18152", qr: "qr/linktree.svg", color: "#43e660" },
  { id: "site", name: "藥理所官網", handle: "國防醫學大學藥理學研究所", url: "https://wwwndmc.ndmutsgh.edu.tw/unit/100014/20", logo: "logo-pharmacology.png", color: "#1f6fd1" },
] as const
