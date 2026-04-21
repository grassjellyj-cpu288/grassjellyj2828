// ระบบทำความเข้าใจ Intent
const intentPatterns = {
    forest: ["สายป่า", "ป่า", "กรรมฐาน", "พระป่า", "สายกรรมฐาน", "forest", "พระกรรมฐาน"],
    ancient: ["พระกรุ", "โบราณ", "กรุ", "พระโบราณ", "ancient", "พระเก่า", "กรุเก่า"],
    master: ["เกจิ", "อาจารย์", "พระเกจิ", "หลวงพ่อ", "master", "เกจิอาจารย์"],
    popular: ["ยอดนิยม", "ดัง", "ขายดี", "popular", "ยอดฮิต", "พระดัง"],
    search: ["ค้นหา", "หา", "หาพระ", "search", "หาหน่อย"],
    showAll: ["ทั้งหมด", "ทุกอัน", "ดูทั้งหมด", "show all", "reset", "รีเซ็ต"],
    hello: ["สวัสดี", "hello", "hi", "หวัดดี", "สวัสดีครับ", "สวัสดีค่ะ", "หวัดดีครับ"],
    help: ["ช่วยหน่อย", "แนะนำ", "มีอะไรบ้าง", "ทำอะไรได้บ้าง", "help", "ช่วยเหลือ"]
};

function detectIntent(text) {
    const lowerText = text.toLowerCase();
    
    for (const [intent, patterns] of Object.entries(intentPatterns)) {
        if (patterns.some(p => lowerText.includes(p))) {
            return intent;
        }
    }
    
    const amuletMatch = amulets.find(a => 
        lowerText.includes(a.name.toLowerCase())
    );
    
    if (amuletMatch) return "search";
    return "unknown";
}

// สร้าง Action จาก Intent (ไม่มี memory)
function createAction(intent, text) {
    const lowerText = text.toLowerCase();
    
    switch(intent) {
        case "forest":
            return { type: "FILTER", category: "forest", message: "🌲 แสดงพระสายกรรมฐาน" };
        case "ancient":
            return { type: "FILTER", category: "ancient", message: "🏺 แสดงพระกรุโบราณ" };
        case "master":
            return { type: "FILTER", category: "master", message: "🧘 แสดงพระเกจิอาจารย์" };
        case "popular":
            return { type: "FILTER", category: "popular", message: "💎 แสดงพระยอดนิยม" };
        case "showAll":
            return { type: "RESET", message: "📿 แสดงพระทั้งหมด" };
        default:
            const matchedAmulet = amulets.find(a => 
                lowerText.includes(a.name.toLowerCase())
            );
            if (matchedAmulet) {
                return { type: "SEARCH", query: matchedAmulet.name, message: `🔍 พบ ${matchedAmulet.name}` };
            }
            return { type: "CHAT", message: text };
    }
}