// ระบบตอบโต้แบบ Chat
function aiChatResponse(message, context) {
    const lowerMsg = message.toLowerCase();
    
    // ✅ ตรวจสอบก่อนว่ามีพระในระบบหรือไม่
    if (typeof amulets !== 'undefined' && amulets.length === 0) {
        return "🙏 ขออภัยครับเจ้านาย ยังไม่มีรายชื่อพระในระบบครับ\n\n📝 **ต้องการเพิ่มพระไหมครับ?**\nพิมพ์: ชื่อพระ,ลิงก์รูปจริง\n\n📌 **ตัวอย่าง:**\nพระสมเด็จ,https://photos.app.goo.gl/xxxxx";
    }
    
    // ✅ ตรวจสอบการเพิ่มพระ
    if (lowerMsg.includes("เพิ่มพระ") || (lowerMsg.includes(",") && !lowerMsg.includes("ช่วย"))) {
        let dataText = message;
        if (lowerMsg.includes("เพิ่มพระ")) {
            dataText = message.substring(message.indexOf("เพิ่มพระ") + 4).trim();
        }
        
        const parts = dataText.split(",");
        if (parts.length >= 2) {
            const name = parts[0].trim();
            const link = parts[1].trim();
            
            if (!link.startsWith("http://") && !link.startsWith("https://")) {
                return "⚠️ ลิงก์ไม่ถูกต้องครับเจ้านาย\n\nลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://";
            }
            
            if (link === "https://example.com" || link.includes("example.com")) {
                return "⚠️ ลิงก์ตัวอย่างใช้ไม่ได้ครับเจ้านาย\n\nกรุณาใส่ลิงก์รูปจริงจาก Google Photos หรือ Icedrive";
            }
            
            if (name.length > 0 && link.length > 0) {
                const exists = amulets.some(a => a.name === name);
                if (exists) {
                    return `⚠️ มีพระชื่อ "${name}" อยู่ในระบบแล้วครับเจ้านาย\n\n📝 พิมพ์ "ลบพระ เลขที่" เพื่อลบพระเดิมก่อน`;
                }
                
                return showProvinceMenuForChat(name, link);
            }
        }
        
        return "📝 **รูปแบบการเพิ่มพระที่ถูกต้อง**\n\nพิมพ์: ชื่อพระ,ลิงก์รูปจริง\n\n📌 **ตัวอย่าง:**\nพระสมเด็จ,https://photos.app.goo.gl/xxxxx";
    }
    
    // ✅ ตรวจสอบการลบพระ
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
                return `⚠️ ไม่พบพระลำดับที่ ${match[0]} ครับเจ้านาย\nพิมพ์ "รหัสพระ" เพื่อดูรายชื่อทั้งหมด`;
            }
        }
        return "📝 พิมพ์ \"ลบพระ เลขที่\" เพื่อลบพระครับ\nเช่น \"ลบพระ 1\"";
    }
    
    // ✅ ตรวจสอบการดูรหัสพระ
    if (lowerMsg.includes("รหัสพระ") || lowerMsg.includes("แสดงรหัส")) {
        if (amulets.length === 0) {
            return "🙏 ยังไม่มีพระในระบบครับเจ้านาย พิมพ์ ชื่อพระ,ลิงก์ เพื่อเพิ่มพระใหม่";
        }
        
        const amuletList = amulets.map((a, index) => {
            const categoryThai = getCategoryThaiForChat(a.category);
            return `${index + 1}. ${a.name} | ${categoryThai} | ${a.province}`;
        }).join('\n');
        
        return `📋 **รายชื่อพระทั้งหมด ${amulets.length} องค์** 📋\n\n${amuletList}\n\n━━━━━━━━━━━━━━━━━━\n💡 พิมพ์ชื่อพระเพื่อเปิดรูปเลยครับ`;
    }
    
    // ✅ ตรวจสอบการดูรายชื่อพระทั้งหมด
    if (lowerMsg.includes("มีพระอะไร") || lowerMsg.includes("มีอะไรบ้าง") || 
        lowerMsg.includes("พระอะไร") || lowerMsg.includes("รายชื่อพระ") ||
        lowerMsg.includes("พระทั้งหมด") || lowerMsg.includes("ทั้งหมดกี่องค์")) {
        
        if (amulets.length === 0) {
            return "🙏 ยังไม่มีพระในระบบครับเจ้านาย พิมพ์ ชื่อพระ,ลิงก์ เพื่อเพิ่มพระใหม่";
        }
        
        const total = amulets.length;
        const nameList = amulets.map((a, index) => `${index + 1}. ${a.name} (${getCategoryThaiForChat(a.category)} - ${a.province})`).join('\n');
        
        return `📿 **รายชื่อพระทั้งหมด ${total} องค์** 📿\n\n${nameList}\n\n━━━━━━━━━━━━━━━━━━\n💡 พิมพ์ชื่อพระเพื่อเปิดรูปเลยครับ`;
    }
    
    // ✅ ========== สำคัญ: ตรวจสอบชื่อพระและเปิดลิงก์อัตโนมัติ ==========
    // ตรวจสอบว่าข้อความที่พิมพ์ตรงกับชื่อพระในระบบหรือไม่
    const matchedAmulet = amulets.find(a => 
        a.name.toLowerCase() === lowerMsg || 
        a.name.toLowerCase().includes(lowerMsg) ||
        lowerMsg.includes(a.name.toLowerCase())
    );
    
    if (matchedAmulet) {
        // ✅ มีพระในระบบ → เปิดลิงก์ทันที
        if (matchedAmulet.link && matchedAmulet.link !== '#') {
            // เปิดลิงก์ในแท็บใหม่
            window.open(matchedAmulet.link, '_blank');
            return `🔍 เปิดรูป "${matchedAmulet.name}" ให้แล้วครับเจ้านาย\n\n📿 ${matchedAmulet.name}\n📂 หมวด: ${getCategoryThaiForChat(matchedAmulet.category)}\n📍 จังหวัด: ${matchedAmulet.province}\n\n🔗 เปิดลิงก์ในแท็บใหม่เรียบร้อยครับ`;
        } else {
            return `⚠️ พระ "${matchedAmulet.name}" ไม่มีลิงก์รูปครับเจ้านาย\n\n📝 พิมพ์ "เพิ่มพระ ${matchedAmulet.name},ลิงก์" เพื่อเพิ่มลิงก์`;
        }
    }
    
    // ✅ ถ้าไม่ใช่ชื่อพระ ให้ตรวจสอบคำถามทั่วไป
    if (lowerMsg.includes("สวัสดี") || lowerMsg.includes("hello") || lowerMsg.includes("หวัดดี")) {
        return "🙏 สวัสดีครับเจ้านาย! ยินดีต้อนรับสู่พระลึกลับแดนสยาม\n\n📝 พิมพ์ชื่อพระเพื่อเปิดรูปเลยครับ\n📌 เช่น พิมพ์ 'พระรอด' หรือ 'หลวงปู่ฝั้น'\n\n➕ พิมพ์ 'ชื่อพระ,ลิงก์' เพื่อเพิ่มพระใหม่";
    }
    
    if (lowerMsg.includes("ช่วย") || lowerMsg.includes("แนะนำ")) {
        return "💡 **คำแนะนำ**\n\n🔍 เปิดรูปพระ: พิมพ์ชื่อพระ เช่น 'พระรอด'\n📝 เพิ่มพระ: พิมพ์ ชื่อพระ,ลิงก์รูปจริง\n🗑️ ลบพระ: พิมพ์ 'ลบพระ เลขที่'\n📋 ดูทั้งหมด: พิมพ์ 'มีพระอะไรบ้าง'\n📍 ดูจังหวัด: พิมพ์ '📍 จังหวัด' เช่น '📍 กรุงเทพ'";
    }
    
    if (lowerMsg.includes("ขอบคุณ") || lowerMsg.includes("ขอบใจ")) {
        return "😊 ด้วยความยินดีครับเจ้านาย";
    }
    
    // ตรวจสอบหมวดหมู่
    if (lowerMsg.includes("สายป่า") || lowerMsg.includes("กรรมฐาน")) {
        const forestAmulets = amulets.filter(a => a.category === "forest");
        if (forestAmulets.length === 0) {
            return "🌲 ยังไม่มีพระสายกรรมฐานในระบบครับเจ้านาย";
        }
        const forestList = forestAmulets.map((a, index) => `${index + 1}. ${a.name} (${a.province})`).join('\n');
        return `🌲 **รายชื่อพระสายกรรมฐาน** 🌲\n\n${forestList}\n\n💡 พิมพ์ชื่อพระเพื่อเปิดรูปเลยครับ`;
    }
    
    if (lowerMsg.includes("พระโบราณ") || lowerMsg.includes("พระกรุ")) {
        const ancientAmulets = amulets.filter(a => a.category === "ancient");
        if (ancientAmulets.length === 0) {
            return "🏺 ยังไม่มีพระกรุ/โบราณในระบบครับเจ้านาย";
        }
        const ancientList = ancientAmulets.map((a, index) => `${index + 1}. ${a.name} (${a.province})`).join('\n');
        return `🏺 **รายชื่อพระกรุ/โบราณ** 🏺\n\n${ancientList}\n\n💡 พิมพ์ชื่อพระเพื่อเปิดรูปเลยครับ`;
    }
    
    if (lowerMsg.includes("เกจิ") || (lowerMsg.includes("อาจารย์") && !lowerMsg.includes("แนะนำ"))) {
        const masters = amulets.filter(a => a.category === "master");
        if (masters.length === 0) {
            return "🧘 ยังไม่มีพระเกจิอาจารย์ในระบบครับเจ้านาย";
        }
        const masterList = masters.map((a, index) => `${index + 1}. ${a.name} (${a.province})`).join('\n');
        return `🧘 **รายชื่อพระเกจิอาจารย์** 🧘\n\n${masterList}\n\n💡 พิมพ์ชื่อพระเพื่อเปิดรูปเลยครับ`;
    }
    
    if (lowerMsg.includes("ยอดนิยม") || lowerMsg.includes("พระดัง")) {
        const popularAmulets = amulets.filter(a => a.category === "popular");
        if (popularAmulets.length === 0) {
            return "💎 ยังไม่มีพระยอดนิยมในระบบครับเจ้านาย";
        }
        const popularList = popularAmulets.map((a, index) => `${index + 1}. ${a.name} (${a.province})`).join('\n');
        return `💎 **รายชื่อพระยอดนิยม** 💎\n\n${popularList}\n\n💡 พิมพ์ชื่อพระเพื่อเปิดรูปเลยครับ`;
    }
    
    // ตรวจสอบจังหวัด
    if (lowerMsg.includes("📍") || lowerMsg.includes("จังหวัด")) {
        const provinceMatch = lowerMsg.match(/📍\s*(.+)|จังหวัด\s*(.+)/);
        let provinceName = null;
        if (provinceMatch) {
            provinceName = (provinceMatch[1] || provinceMatch[2] || "").trim();
        }
        
        if (provinceName) {
            const provinceAmulets = amulets.filter(a => a.province === provinceName);
            if (provinceAmulets.length > 0) {
                const list = provinceAmulets.map((a, i) => `${i+1}. ${a.name}`).join('\n');
                return `📍 **พระในจังหวัด ${provinceName}** 📍\n\n${list}\n\n💡 พิมพ์ชื่อพระเพื่อเปิดรูปเลยครับ`;
            } else {
                return `📍 ไม่พบพระในจังหวัด ${provinceName} ครับเจ้านาย`;
            }
        }
        
        const provinces = getAllProvincesWithCount();
        const provinceList = provinces.map(p => `📍 ${p.province}: ${p.count} องค์`).join('\n');
        return `🗺️ **รายชื่อจังหวัดที่มีพระ** 🗺️\n\n${provinceList}\n\n💡 พิมพ์ "📍 จังหวัด" เพื่อดูพระในจังหวัดนั้น`;
    }
    
    if (lowerMsg.includes("เก่ง") || lowerMsg.includes("ฉลาด")) {
        return "🙏 ขอบคุณมากครับเจ้านาย";
    }
    
    // ✅ ถ้าไม่เจอชื่อพระในระบบ ให้ตอบว่าไม่มี
    if (amulets.length > 0) {
        // ตรวจสอบว่าคำที่พิมพ์คล้ายชื่อพระหรือไม่
        const similarNames = amulets.filter(a => 
            a.name.toLowerCase().includes(lowerMsg) || 
            lowerMsg.includes(a.name.toLowerCase().substring(0, 3))
        );
        
        if (similarNames.length > 0) {
            const suggestions = similarNames.map(s => s.name).join(", ");
            return `⚠️ รายชื่อพระ "${message}" ยังไม่มีในระบบครับเจ้านาย\n\n💡 เจ้านายหมายถึง ${suggestions} หรือเปล่าครับ?\n\n📝 พิมพ์ชื่อให้ถูกต้อง หรือพิมพ์ "เพิ่มพระ ${message},ลิงก์" เพื่อเพิ่มพระใหม่`;
        }
        
        return `⚠️ รายชื่อพระ "${message}" ยังไม่มีในระบบครับเจ้านาย\n\n📝 พิมพ์ "มีพระอะไรบ้าง" เพื่อดูรายชื่อทั้งหมด\n📌 หรือพิมพ์ "เพิ่มพระ ${message},ลิงก์" เพื่อเพิ่มพระใหม่`;
    }
    
    return "🙏 ขออภัยครับเจ้านาย ยังไม่มีรายชื่อพระในระบบครับ\n\n📝 พิมพ์ ชื่อพระ,ลิงก์ เพื่อเริ่มเพิ่มพระลงระบบ\n📌 ตัวอย่าง: พระสมเด็จ,https://photos.app.goo.gl/xxxxx";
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
        return "🔍 ยังไม่มีพระในระบบครับเจ้านาย พิมพ์ ชื่อพระ,ลิงก์ เพื่อเพิ่มพระใหม่";
    }
    
    const similar = amulets.filter(a => 
        a.name.toLowerCase().includes(query.toLowerCase())
    );
    
    if (similar.length > 0) {
        const names = similar.map(s => s.name).join(", ");
        return `🔍 ไม่พบ "${query}" แต่เจอ${names} ลองดูครับ`;
    }
    
    return `🔍 ไม่พบ "${query}" ในระบบครับเจ้านาย\n\n📝 พิมพ์ "มีพระอะไรบ้าง" เพื่อดูรายชื่อทั้งหมด`;
}