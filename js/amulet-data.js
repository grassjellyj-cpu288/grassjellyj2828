// ฐานข้อมูลพระเครื่อง (แยกตามจังหวัด)
let amulets = [];

// ฟังก์ชันบันทึกข้อมูลลง localStorage (บันทึกถาวร)
function saveAmuletsToLocalStorage() {
    localStorage.setItem('amulet_data', JSON.stringify(amulets));
    console.log('💾 บันทึกข้อมูลพระถาวรเรียบร้อย', amulets.length, 'องค์');
}

// ฟังก์ชันโหลดข้อมูลจาก localStorage
function loadAmuletsFromLocalStorage() {
    const saved = localStorage.getItem('amulet_data');
    if (saved) {
        try {
            const loaded = JSON.parse(saved);
            amulets.length = 0;
            loaded.forEach(a => amulets.push(a));
            console.log('📂 โหลดข้อมูลพระถาวรเรียบร้อย', amulets.length, 'องค์');
            return true;
        } catch(e) {
            console.error('โหลดข้อมูลล้มเหลว:', e);
        }
    }
    
    // ถ้าไม่มีข้อมูลใน localStorage ให้ใช้ข้อมูลเริ่มต้น
    if (amulets.length === 0) {
        loadDefaultAmulets();
    }
    return false;
}

// ข้อมูลเริ่มต้น (✅ แก้ไขตรงนี้เพื่อเพิ่มพระ)
function loadDefaultAmulets() {
    const defaultAmulets = [
        // ========== จังหวัดลำพูน ==========
        { name: "พระรอดมหาวันพิมพ์กลาง", category: "ancient", province: "ลำพูน", link: "https://photos.app.goo.gl/SHUqBow99Rx5Ar1R6" },
        { name: "พระรอดมหาวันพิมพ์ใหญ่", category: "ancient", province: "ลำพูน", link: "https://icedrive.net/s/fhBkPzfWzVVVGSPSgYkt3AvR3NyF" },
        { name: "พระเปิม ลำพูน", category: "ancient", province: "ลำพูน", link: "https://photos.app.goo.gl/WQLyGwurT1kKj5Kn9" },
        
        // ========== จังหวัดสกลนคร ==========
        { name: "หลวงปู่ฝั้น อาจาโร", category: "forest", province: "สกลนคร", link: "https://icedrive.net/s/x6GVaxSRgGuDyxvNAYPVVNZQ6DbN" },
        { name: "หลวงปู่ฝั้น วัดป่าอุดมสมพร", category: "forest", province: "สกลนคร", link: "https://icedrive.net/s/YTVRj2Q2F5C7jw7iVATySXz12t4D" },
        
        // ========== จังหวัดสุพรรณบุรี ==========
        { name: "พระผงสุพรรณ", category: "ancient", province: "สุพรรณบุรี", link: "https://photos.app.goo.gl/yEmxTfQwAXW33bAw7" },
        
        // ========== จังหวัดพิจิตร ==========
        { name: "หลวงพ่อเงิน วัดบางคลาน", category: "master", province: "พิจิตร", link: "https://icedrive.net/s/S1bx3jv7Sfi96415gzaxQ5jiCtGV" },
        
        // ========== จังหวัดกรุงเทพ ==========
        { name: "หลวงพ่อเกษร วัดท่าพระ", category: "master", province: "กรุงเทพ", link: "https://icedrive.net/s/jb992PRiWg2htBuxaB4bZ1f6R7i8" },
        { name: "พระพุทโธน้อย แม่ชีบุญเรือน", category: "popular", province: "กรุงเทพ", link: "https://icedrive.net/s/vYkgSS3vTYAvVbkA97vSTki4tfXF" },
        { name: "หลวงปู่ไข่ วัดเชิงเลน", category: "master", province: "กรุงเทพ", link: "https://icedrive.net/s/Q5S1Yi6twu4xQTwf58gR3DPRY3uy" },
        { name: "พระเครื่องกรุงเทพ", category: "popular", province: "กรุงเทพ", link: "https://photos.app.goo.gl/GcmfNfKeiCzaTsFH8" },
        
        // ========== จังหวัดเชียงใหม่ ==========
        { name: "พระสามกรุเวียงท่ากาน", category: "ancient", province: "เชียงใหม่", link: "https://photos.app.goo.gl/NdjgmtvmYvhDnP1v7" },
        
        // ========== จังหวัดนครปฐม ==========
        { name: "พระเครื่องนครปฐม", category: "ancient", province: "นครปฐม", link: "https://photos.app.goo.gl/UQ2cR1LrqMvJePWVA" },
        
        // ========== จังหวัดอ่างทอง ==========
        { name: "พระเครื่องอ่างทอง", category: "ancient", province: "อ่างทอง", link: "https://photos.app.goo.gl/nw9RMNeWse2gnxgk7" },
        { name: "พระสมเด็จวัดเกษไชโยรุ่นสร้างเขื่อน ปี 2495", category: "ancient", province: "อ่างทอง", link: "https://icedrive.net/s/vAB71TV86z2kQ55C9y7gD4ZBkTC1" },
       
       // ========== จังหวัดตรัง ==========
        { name: "พระเครื่องเมืองตรัง", category: "popular", province: "ตรัง", link: "https://photos.app.goo.gl/BnHAyBYBLhnTxndCA" },
        
        // ========== จังหวัดนครนายก ==========
        { name: "พระเครื่องนครนายก", category: "popular", province: "นครนายก", link: "https://photos.app.goo.gl/jJDwJFZQPw72Wsr6A" },
        
        // ========== จังหวัดอยุธยา ==========
        { name: "พระเครื่องอยุธยา", category: "ancient", province: "อยุธยา", link: "https://photos.app.goo.gl/4XQMKJAjMaJmFzZAA" },
        
        // ========== จังหวัดอุตรดิตถ์ ==========
        { name: "พระเครื่องอุตรดิตถ์", category: "ancient", province: "อุตรดิตถ์", link: "https://photos.app.goo.gl/ghfZLTKCveMozpgk7" },
        
        // ========== ✅ เพิ่มพระใหม่ตรงนี้ ==========
        // ตัวอย่างการเพิ่มพระ:
        { name: "พระสมเด็จ", category: "popular", province: "กรุงเทพ", link: "https://photos.app.goo.gl/xxxxx" },
        { name: "หลวงพ่อทวด", category: "popular", province: "ปัตตานี", link: "https://photos.app.goo.gl/yyyyy" },
        { name: "พระขุนแผนบ้านกร่าง", category: "popular", province: "สุพรรณบุรี", link: "https://photos.app.goo.gl/zzzzz" },
        { name: "พระเกจิสุพรรณ", category: "ancient", province: "สุพรรณบุรี", link: "https://icedrive.net/s/gPYyZGN1vtT1uxaSBtktGSS1BwPv" },
        
     // 📌 วิธีการเพิ่ม: คัดลอกบรรทัดด้านล่างไปวาง แล้วแก้ไขข้อมูล
        // { name: "ชื่อพระ", category: "หมวดหมู่", province: "จังหวัด", link: "ลิงก์รูป" },
    ];
    
    defaultAmulets.forEach(a => amulets.push(a));
    saveAmuletsToLocalStorage();
    console.log('📦 โหลดข้อมูลเริ่มต้น', amulets.length, 'องค์');
}

// ✅ ฟังก์ชันเพิ่มพระใหม่ (บันทึกถาวร)
function addNewAmulet(name, category, province, link) {
    // ตรวจสอบว่ามีพระซ้ำหรือไม่
    const exists = amulets.some(a => a.name === name);
    if (exists) {
        return { success: false, message: `มีพระชื่อ "${name}" อยู่ในระบบแล้ว` };
    }
    
    // ตรวจสอบหมวดหมู่
    const validCategories = ["ancient", "forest", "master", "popular"];
    if (!validCategories.includes(category)) {
        return { success: false, message: `หมวดหมู่ไม่ถูกต้อง ต้องเป็น ${validCategories.join(", ")}` };
    }
    
    // เพิ่มพระใหม่
    const newAmulet = {
        name: name,
        category: category,
        province: province,
        link: link
    };
    amulets.push(newAmulet);
    
    // ✅ บันทึกถาวรทันที
    saveAmuletsToLocalStorage();
    
    // ✅ แจ้งเตือนให้ไปเพิ่มในไฟล์ด้วย
    console.log('⚠️ อย่าลืมไปเพิ่มพระในไฟล์ amulet-data.js ด้วยนะครับ');
    console.log(`📝 { name: "${name}", category: "${category}", province: "${province}", link: "${link}" },`);
    
    return { 
        success: true, 
        message: `✅ เพิ่มพระ "${name}" เรียบร้อยแล้ว`,
        total: amulets.length,
        amulet: newAmulet
    };
}

// ✅ ฟังก์ชันลบพระ (บันทึกถาวร)
function deleteAmulet(index) {
    if (index >= 0 && index < amulets.length) {
        const removed = amulets.splice(index, 1)[0];
        saveAmuletsToLocalStorage();
        console.log(`⚠️ อย่าลืมลบพระ "${removed.name}" ออกจากไฟล์ amulet-data.js ด้วยนะครับ`);
        return { success: true, message: `🗑️ ลบพระ "${removed.name}" เรียบร้อย`, removed: removed };
    }
    return { success: false, message: "ไม่พบพระที่ต้องการลบ" };
}

// ฟังก์ชันค้นหาพระ
function searchAmulets(query, category = "all", province = null) {
    if (!query && category === "all" && !province) return amulets;
    
    let results = amulets;
    
    if (category !== "all") {
        results = results.filter(a => a.category === category);
    }
    
    if (province) {
        results = results.filter(a => a.province === province);
    }
    
    if (query) {
        const lowerQuery = query.toLowerCase();
        results = results.filter(amulet => 
            amulet.name.toLowerCase().includes(lowerQuery) ||
            amulet.province.toLowerCase().includes(lowerQuery)
        );
    }
    
    return results;
}

// ฟังก์ชันดึงจังหวัดทั้งหมด
function getAllProvinces() {
    return [...new Set(amulets.map(a => a.province))];
}

// ฟังก์ชันดึงพระตามจังหวัด
function getAmuletsByProvince(province) {
    return amulets.filter(a => a.province === province);
}

// ฟังก์ชันนับจำนวนพระแยกตามจังหวัด
function getProvinceCount() {
    const provinces = {};
    amulets.forEach(a => {
        if (!provinces[a.province]) provinces[a.province] = 0;
        provinces[a.province]++;
    });
    return provinces;
}

// ฟังก์ชันแสดงจังหวัดทั้งหมดพร้อมจำนวน
function getAllProvincesWithCount() {
    const provinceCount = getProvinceCount();
    return Object.keys(provinceCount).map(province => ({
        province: province,
        count: provinceCount[province]
    }));
}

// ฟังก์ชันนับจำนวนพระแยกตามหมวดหมู่
function getCategoryCount() {
    return {
        forest: amulets.filter(a => a.category === "forest").length,
        ancient: amulets.filter(a => a.category === "ancient").length,
        master: amulets.filter(a => a.category === "master").length,
        popular: amulets.filter(a => a.category === "popular").length,
        total: amulets.length
    };
}

// ดึงรายชื่อพระทั้งหมด
function getAllAmuletNames() {
    return amulets.map(a => a.name);
}

// ดึงข้อมูลพระทั้งหมด
function getAllAmulets() {
    return amulets;
}

// แสดงสรุปข้อมูล
function getSummary() {
    const categories = getCategoryCount();
    const provinces = getProvinceCount();
    
    return {
        total: amulets.length,
        categories: categories,
        provinces: provinces
    };
}

// โหลดข้อมูลเมื่อเริ่มต้น
loadAmuletsFromLocalStorage();

// ประกาศตัวแปรให้เข้าถึงได้จากภายนอก
window.amulets = amulets;
window.addNewAmulet = addNewAmulet;
window.deleteAmulet = deleteAmulet;
window.updateAmulet = updateAmulet;
window.saveAmuletsToLocalStorage = saveAmuletsToLocalStorage;
window.getAllProvincesWithCount = getAllProvincesWithCount;