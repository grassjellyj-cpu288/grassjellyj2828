// shared-data.js - ข้อมูลกลางที่ทุกหน้าใช้ร่วมกัน
const STORAGE_KEY = "amuletData_shared_v3";

// ข้อมูลพระเริ่มต้น
const DEFAULT_AMULETS = [
    { id: 1, name: "หลวงปู่ทวด วัดช้างให้", img: "https://via.placeholder.com/300x200?text=หลวงปู่ทวด", url: "#", category: "จังหวัดต่างๆ", createdAt: new Date().toISOString() },
    { id: 2, name: "พระสมเด็จ วัดระฆัง", img: "https://via.placeholder.com/300x200?text=พระสมเด็จ", url: "#", category: "พระเกจิยอดนิยม", createdAt: new Date().toISOString() },
    { id: 3, name: "หลวงพ่อคูณ ปริสุทโธ", img: "https://via.placeholder.com/300x200?text=หลวงพ่อคูณ", url: "#", category: "พระเกจิเก่า", createdAt: new Date().toISOString() },
    { id: 4, name: "พระรอด วัดหริภุญชัย", img: "https://via.placeholder.com/300x200?text=พระรอด", url: "#", category: "พระโบราณ", createdAt: new Date().toISOString() },
    { id: 5, name: "หลวงปู่ศุข วัดปากคลองมะขามเฒ่า", img: "https://via.placeholder.com/300x200?text=หลวงปู่ศุข", url: "#", category: "พระเกจิเก่า", createdAt: new Date().toISOString() },
    { id: 6, name: "พระผงสุพรรณ", img: "https://via.placeholder.com/300x200?text=พระผงสุพรรณ", url: "#", category: "จังหวัดต่างๆ", createdAt: new Date().toISOString() },
    { id: 7, name: "หลวงพ่อเงิน วัดบางคลาน", img: "https://via.placeholder.com/300x200?text=หลวงพ่อเงิน", url: "#", category: "พระเกจิยอดนิยม", createdAt: new Date().toISOString() },
    { id: 8, name: "พระนางพญา", img: "https://via.placeholder.com/300x200?text=พระนางพญา", url: "#", category: "พระโบราณ", createdAt: new Date().toISOString() }
];

function loadSharedAmulets() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored && stored !== "undefined" && stored !== "null" && stored !== "") {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
                console.log("โหลดข้อมูลจาก localStorage:", parsed.length, "รายการ");
                return parsed;
            }
        }
    } catch(e) { 
        console.error("โหลดข้อมูลล้มเหลว:", e); 
    }
    
    // ถ้าไม่มีข้อมูลใน localStorage ให้ใช้ข้อมูลเริ่มต้น
    console.log("ไม่มีข้อมูลใน localStorage ใช้ข้อมูลเริ่มต้น:", DEFAULT_AMULETS.length, "รายการ");
    return [...DEFAULT_AMULETS];
}

function saveSharedAmulets(data) {
    try {
        if (!Array.isArray(data)) return false;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        console.log("บันทึกข้อมูลสำเร็จ:", data.length, "รายการ");
        return true;
    } catch(e) { 
        console.error("บันทึกข้อมูลล้มเหลว:", e);
        return false; 
    }
}

function addSharedAmulet(name, img, url, category = "ทั่วไป") {
    if (!name || !url) return { success: false, message: "กรุณากรอกชื่อและลิงก์" };
    const amulets = loadSharedAmulets();
    if (amulets.some(a => a.name === name)) return { success: false, message: "มีชื่อพระนี้อยู่แล้ว" };
    const newAmulet = { 
        id: Date.now(), 
        name, 
        img: img || "https://via.placeholder.com/300x200?text=" + encodeURIComponent(name), 
        url, 
        category, 
        createdAt: new Date().toISOString() 
    };
    amulets.push(newAmulet);
    saveSharedAmulets(amulets);
    return { success: true, message: "เพิ่มพระสำเร็จ", data: newAmulet };
}

function deleteSharedAmulet(id) {
    const amulets = loadSharedAmulets();
    const newAmulets = amulets.filter(a => a.id !== id);
    saveSharedAmulets(newAmulets);
    return newAmulets;
}

function updateSharedAmulet(id, name, img, url) {
    const amulets = loadSharedAmulets();
    const index = amulets.findIndex(a => a.id === id);
    if (index !== -1) {
        amulets[index] = { 
            ...amulets[index], 
            name, 
            img: img || "https://via.placeholder.com/300x200?text=" + encodeURIComponent(name), 
            url, 
            updatedAt: new Date().toISOString() 
        };
        saveSharedAmulets(amulets);
        return true;
    }
    return false;
}

function searchSharedAmulets(keyword) {
    const amulets = loadSharedAmulets();
    if (!keyword) return amulets;
    return amulets.filter(a => a.name.toLowerCase().includes(keyword.toLowerCase()));
}

function getAmuletsByCategory(category) {
    const amulets = loadSharedAmulets();
    if (category === "ทั้งหมด") return amulets;
    return amulets.filter(a => a.category === category);
}

// ฟังก์ชันสำหรับ debug
function debugAmulets() {
    const amulets = loadSharedAmulets();
    console.log("=== ข้อมูลพระทั้งหมด ===");
    console.log("จำนวน:", amulets.length);
    console.log("รายชื่อ:", amulets.map(a => a.name));
    console.log("แยกตามหมวดหมู่:");
    const categories = {};
    amulets.forEach(a => {
        if (!categories[a.category]) categories[a.category] = [];
        categories[a.category].push(a.name);
    });
    console.log(categories);
    return amulets;
}

console.log("✅ shared-data.js โหลดเรียบร้อย");