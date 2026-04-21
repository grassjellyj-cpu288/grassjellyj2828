// ระบบตอบโต้แบบ Chat
function aiChatResponse(message, context) {
    const lowerMsg = message.toLowerCase();
    
    // ✅ ตรวจสอบก่อนว่ามีพระในระบบหรือไม่
    if (typeof amulets !== 'undefined' && amulets.length === 0) {
        return "🙏 ขออภัยครับเจ้านาย ยังไม่มีรายชื่อพระในระบบครับ\n\n📝 **ต้องการเพิ่มพระไหมครับ?**\nพิมพ์: ชื่อพระ,ลิงก์รูปจริง\n\n📌 **ตัวอย่าง:**\nพระสมเด็จ,https://photos.app.goo.gl/xxxxx\n\n⚠️ ลิงก์ต้องเป็นลิงก์จริงที่ใช้ได้นะครับ";
    }
    
    // ✅ ตรวจสอบการเพิ่มพระ (ต้องมีลิงก์จริง)
    if (lowerMsg.includes("เพิ่มพระ") || (lowerMsg.includes(",") && !lowerMsg.includes("ช่วย"))) {
        let dataText = message;
        if (lowerMsg.includes("เพิ่มพระ")) {
            dataText = message.substring(message.indexOf("เพิ่มพระ") + 4).trim();
        }
        
        const parts = dataText.split(",");
        if (parts.length >= 2) {
            const name = parts[0].trim();
            const link = parts[1].trim();
            
            // ✅ ตรวจสอบลิงก์
            if (!link.startsWith("http://") && !link.startsWith("https://")) {
                return "⚠️ ลิงก์ไม่ถูกต้องครับเจ้านาย\n\nลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://\n\n📌 ตัวอย่างลิงก์ที่ใช้ได้:\n- https://photos.app.goo.gl/xxxxx\n- https://icedrive.net/s/xxxxx\n- https://drive.google.com/xxxxx";
            }
            
            if (link === "https://example.com" || link.includes("example.com")) {
                return "⚠️ ลิงก์ตัวอย่างใช้ไม่ได้ครับเจ้านาย\n\nกรุณาใส่ลิงก์รูปจริงจาก:\n- Google Photos\n- Icedrive\n- Google Drive\n- หรือที่เก็บรูปอื่นๆ\n\n📌 ตัวอย่าง: https://photos.app.goo.gl/xxxxx";
            }
            
            if (name.length > 0 && link.length > 0) {
                const exists = amulets.some(a => a.name === name);
                if (exists) {
                    return `⚠️ มีพระชื่อ "${name}" อยู่ในระบบแล้วครับเจ้านาย\n\n📝 พิมพ์ "ลบพระ เลขที่" เพื่อลบพระเดิมก่อนแล้วค่อยเพิ่มใหม่`;
                }
                
                // แสดงเมนูเลือกจังหวัด
                return showProvinceMenuForChat(name, link);
            }
        }
        
        return "📝 **รูปแบบการเพิ่มพระที่ถูกต้อง**\n\nพิมพ์: ชื่อพระ,ลิงก์รูปจริง\n\n📌 **ตัวอย่าง:**\nพระสมเด็จ,https://photos.app.goo.gl/xxxxx\n\n⚠️ ลิงก์ต้องเป็นลิงก์ที่ใช้ได้จริงนะครับ";
    }
    
    // ส่วนที่เหลือเหมือนเดิม...
    if (lowerMsg.includes("สวัสดี") || lowerMsg.includes("hello") || lowerMsg.includes("หวัดดี")) {
        return "🙏 สวัสดีครับเจ้านาย! ยินดีต้อนรับสู่พระลึกลับแดนสยาม\n\n📝 พิมพ์ชื่อพระเพื่อค้นหา\n📌 พิมพ์ ชื่อพระ,ลิงก์ เพื่อเพิ่มพระใหม่\n⚠️ ลิงก์ต้องเป็นลิงก์รูปจริงนะครับ";
    }
    
    if (lowerMsg.includes("ช่วย") || lowerMsg.includes("แนะนำ")) {
        return "💡 **คำแนะนำ**\n\n🔍 ค้นหาพระ: พิมพ์ชื่อพระ เช่น 'พระรอด'\n📝 เพิ่มพระ: พิมพ์ ชื่อพระ,ลิงก์รูปจริง\n🗑️ ลบพระ: พิมพ์ 'ลบพระ เลขที่'\n📋 ดูทั้งหมด: พิมพ์ 'มีพระอะไรบ้าง'\n📍 ดูจังหวัด: พิมพ์ 'จังหวัดอะไรบ้าง'\n\n⚠️ ลิงก์ที่ใช้ได้: Google Photos, Icedrive, Google Drive";
    }
    
    if (lowerMsg.includes("ขอบคุณ") || lowerMsg.includes("ขอบใจ")) {
        return "😊 ด้วยความยินดีครับเจ้านาย";
    }
    
    // ตรวจสอบคำถาม "มีพระอะไรบ้าง"
    if (lowerMsg.includes("มีพระอะไร") || lowerMsg.includes("มีอะไรบ้าง") || 
        lowerMsg.includes("พระอะไร") || lowerMsg.includes("รายชื่อพระ") ||
        lowerMsg.includes("พระทั้งหมด") || lowerMsg.includes("ทั้งหมดกี่องค์")) {
        
        if (amulets.length === 0) {
            return "🙏 ยังไม่มีพระในระบบครับเจ้านาย พิมพ์ ชื่อพระ,ลิงก์ เพื่อเพิ่มพระใหม่เลยครับ";
        }
        
        const total = amulets.length;
        const nameList = amulets.map((a, index) => `${index + 1}. ${a.name} (${getCategoryThaiForChat(a.category)} - ${a.province})`).join('\n');
        
        return `📿 **รายชื่อพระทั้งหมด ${total} องค์** 📿\n\n${nameList}\n\n━━━━━━━━━━━━━━━━━━\n💡 คลิกการ์ดเพื่อดูรูป หรือพิมพ์ชื่อพระเพื่อค้นหา`;
    }
    
    // ตรวจสอบการลบพระ
    if (lowerMsg.includes("ลบพระ")) {
        const match = message.match(/\d+/);
        if (match) {
            const id = parseInt(match[0]) - 1;
            if (id >= 0 && id < amulets.length) {
                const removed = amulets.splice(id, 1)[0];
                if (typeof saveAmuletsToLocalStorage === 'function') {
                    saveAmuletsToLocalStorage();
                }
                return `🗑️ ลบพระ "${removed.name}" เรียบร้อยแล้วครับเจ้านาย\nตอนนี้มีพระทั้งหมด ${amulets.length} องค์`;
            } else {
                return `⚠️ ไม่พบพระลำดับที่ ${match[0]} ครับเจ้านาย\nพิมพ์ "มีพระอะไรบ้าง" เพื่อดูรายชื่อทั้งหมด`;
            }
        }
        return "📝 พิมพ์ \"ลบพระ เลขที่\" เพื่อลบพระครับ\nเช่น \"ลบพระ 1\"";
    }
    
    if (lowerMsg.includes("เก่ง") || lowerMsg.includes("ฉลาด")) {
        return "🙏 ขอบคุณมากครับเจ้านาย";
    }
    
    if (amulets.length > 0) {
        const randomAmulet = amulets[Math.floor(Math.random() * amulets.length)];
        return `🙏 ลองดู ${randomAmulet.name} สิครับ\n📍 จังหวัด: ${randomAmulet.province}\n📂 หมวด: ${getCategoryThaiForChat(randomAmulet.category)}\n\n💡 พิมพ์ชื่อพระเพื่อดูรายละเอียด หรือพิมพ์ "ชื่อพระ,ลิงก์" เพื่อเพิ่มพระใหม่`;
    }
    
    return "🙏 ยินดีต้อนรับครับเจ้านาย!\n\n📝 พิมพ์ ชื่อพระ,ลิงก์รูปจริง เพื่อเริ่มเพิ่มพระลงระบบ\n📌 ตัวอย่าง: พระสมเด็จ,https://photos.app.goo.gl/xxxxx";
}

// ฟังก์ชันแสดงเมนูจังหวัดใน Chat
function showProvinceMenuForChat(name, link) {
    const provinces = getAllProvincesWithCount();
    const provinceList = provinces.map((p, index) => `${index + 1}. ${p.province} (${p.count} องค์)`).join('\n');
    
    return `📝 **เพิ่มพระ "${name}"**\n\nเจ้านายอยากเก็บไว้จังหวัดไหนดีครับ?\n\n${provinceList}\n\n━━━━━━━━━━━━━━━━━━\n💡 พิมพ์ชื่อจังหวัด หรือเลขข้อ\n📌 เช่น "ลำพูน" หรือ "กรุงเทพ"\n\n🆕 หรือพิมพ์ "เพิ่มจังหวัด" เพื่อสร้างจังหวัดใหม่\n\n⚠️ หลังจากเลือกจังหวัดแล้ว จะถามหมวดหมู่ แล้วบันทึกถาวรให้เลยครับ`;
}

function getCategoryThaiForChat(category) {
    const categories = {
        'forest': '🌲 สายกรรมฐาน',
        'ancient': '🏺 พระโบราณ',
        'master': '🧘 พระเกจิ',
        'popular': '💎 ยอดนิยม'
    };
    return categories[category] || category;
}

function suggestSimilar(query) {
    if (!query || query.trim() === '') return null;
    
    if (amulets.length === 0) {
        return "🔍 ยังไม่มีพระในระบบครับเจ้านาย พิมพ์ ชื่อพระ,ลิงก์ เพื่อเพิ่มพระใหม่เลยครับ";
    }
    
    const similar = amulets.filter(a => 
        a.name.toLowerCase().includes(query.toLowerCase())
    );
    
    if (similar.length > 0) {
        const names = similar.map(s => s.name).join(", ");
        return `🔍 ไม่พบ "${query}" แต่เจอ${names} ลองดูครับ`;
    }
    
    return `🔍 ไม่พบ "${query}" ลองพิมพ์ชื่ออื่นดูนะครับ หรือพิมพ์ "มีพระอะไรบ้าง" เพื่อดูรายชื่อทั้งหมด`;
}