// Main Application Controller
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const voiceBtn = document.getElementById('voiceBtn');
    const amuletGrid = document.getElementById('amuletGrid');
    const aiMessageDiv = document.getElementById('aiMessage');
    const filterChips = document.querySelectorAll('.filter-chip');
    const categoryLinks = document.querySelectorAll('.cat-link');
    
    let currentCategory = "all";
    let currentResults = [];
    let autoSpeak = true;
    
    // ✅ สถานะสำหรับการเพิ่มพระแบบโต้ตอบ
    let pendingAmulet = {
        name: null,
        link: null,
        step: null  // 'waiting_province' หรือ 'waiting_category'
    };
    
    function speakResponse(text) {
        if (autoSpeak && voiceSystem && voiceSystem.speak) {
            voiceSystem.speak(text);
        }
    }
    
    function getCategoryThai(category) {
        const categories = {
            'forest': 'สายกรรมฐาน',
            'ancient': 'พระโบราณ',
            'master': 'พระเกจิ',
            'popular': 'ยอดนิยม'
        };
        return categories[category] || category;
    }
    
    function getCategoryEmoji(category) {
        const emojis = {
            'forest': '',
            'ancient': '',
            'master': '',
            'popular': ''
        };
        return emojis[category] || '';
    }
    
    function renderAmulets(amuletsToRender, isFilterAll = false) {
        if (!amuletGrid) return;
        
        if (isFilterAll || (currentCategory === "all" && amuletsToRender.length === amulets.length && !isFilterAll)) {
            amuletGrid.classList.remove('show');
            return;
        }
        
        amuletGrid.classList.add('show');
        
        if (amuletsToRender.length === 0) {
            amuletGrid.innerHTML = '<div class="no-results">😔 ไม่พบพระที่ค้นหา ลองเปลี่ยนคำดูนะครับ</div>';
            return;
        }
        
        amuletGrid.innerHTML = amuletsToRender.map((amulet, index) => `
            <div class="amulet-card" data-link="${amulet.link || '#'}">
                <div class="amulet-img">${getCategoryEmoji(amulet.category)}</div>
                <div class="amulet-info">
                    <div class="amulet-name">${amulet.name}</div>
                    <div class="amulet-detail">
                        <span class="badge">🏷 ${getCategoryThai(amulet.category)}</span>
                        ${amulet.province ? `<span class="badge">📍 ${amulet.province}</span>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
        
        document.querySelectorAll('.amulet-card').forEach(card => {
            card.addEventListener('click', () => {
                const link = card.dataset.link;
                if (link && link !== '#') {
                    window.open(link, '_blank');
                }
            });
        });
    }
    
    function updateUI(results, category, message, isFilterAll = false) {
        currentResults = results;
        currentCategory = category;
        renderAmulets(results, isFilterAll);
        
        if (message) {
            aiMessageDiv.innerHTML = `💬 ${message}`;
            speakResponse(message);
        }
        
        filterChips.forEach(chip => {
            if (chip.dataset.filter === category) {
                chip.classList.add('active');
            } else {
                chip.classList.remove('active');
            }
        });
    }
    
    // ✅ ฟังก์ชันแสดงเมนูจังหวัด
    function showProvinceMenu(amuletName, amuletLink) {
        const provinces = getAllProvincesWithCount();
        const provinceList = provinces.map((p, index) => `${index + 1}. ${p.province} (${p.count} องค์)`).join('\n');
        
        const message = `📝 **เพิ่มพระ "${amuletName}"**\n\nเจ้านายอยากเก็บไว้จังหวัดไหนดีครับ?\n\n${provinceList}\n\n━━━━━━━━━━━━━━━━━━\n💡 พิมพ์ชื่อจังหวัด หรือเลขข้อ แล้วกด Enter\n📌 เช่น "ลำพูน" หรือ "กรุงเทพ"\n\n🆕 หรือพิมพ์ "เพิ่มจังหวัด" เพื่อสร้างจังหวัดใหม่`;
        
        aiMessageDiv.innerHTML = `💬 ${message}`;
        speakResponse(`เจ้านายอยากเก็บไว้จังหวัดไหนดีครับ`);
        
        pendingAmulet = {
            name: amuletName,
            link: amuletLink,
            step: 'waiting_province'
        };
    }
    
    // ✅ ฟังก์ชันแสดงเมนูหมวดหมู่
    function showCategoryMenu(amuletName, amuletLink, province) {
        const categories = [
            { key: 'ancient', name: ' พระโบราณ' },
            { key: 'forest', name: ' สายกรรมฐาน' },
            { key: 'master', name: ' พระเกจิอาจารย์' },
            { key: 'popular', name: ' พระยอดนิยม' }
        ];
        
        const categoryList = categories.map((c, index) => `${index + 1}. ${c.name}`).join('\n');
        
        const message = `📝 **เพิ่มพระ "${amuletName}"**\n📍 จังหวัด: ${province}\n\nเจ้านายอยากจัดอยู่ในหมวดไหนดีครับ?\n\n${categoryList}\n\n━━━━━━━━━━━━━━━━━━\n💡 พิมพ์ชื่อหมวด หรือเลขข้อ แล้วกด Enter\n📌 เช่น "พระโบราณ" หรือ "สายกรรมฐาน"`;
        
        aiMessageDiv.innerHTML = `💬 ${message}`;
        speakResponse(`เจ้านายอยากจัดอยู่ในหมวดไหนดีครับ`);
        
        pendingAmulet = {
            name: amuletName,
            link: amuletLink,
            province: province,
            step: 'waiting_category'
        };
    }
    
    // ✅ ฟังก์ชันเพิ่มจังหวัดใหม่
    function addNewProvince(provinceName) {
        const message = `✅ บันทึกจังหวัด "${provinceName}" เรียบร้อยครับ\n\nตอนนี้เจ้านายเลือกจังหวัด "${provinceName}" ใช่ไหมครับ? พิมพ์ "ใช่" หรือ "ไม่ใช่"`;
        aiMessageDiv.innerHTML = `💬 ${message}`;
        speakResponse(`บันทึกจังหวัด ${provinceName} เรียบร้อยครับ`);
        
        pendingAmulet.newProvince = provinceName;
        pendingAmulet.step = 'confirm_province';
    }
    
    // ✅ ฟังก์ชันเพิ่มพระแบบสมบูรณ์
    function completeAddAmulet(name, category, province, link) {
        const result = addNewAmulet(name, category, province, link);
        
        if (result.success) {
            const results = searchAmulets('', currentCategory);
            renderAmulets(results, currentCategory === "all");
            
            if (typeof renderProvinceLinks === 'function') {
                renderProvinceLinks();
            }
            
            const message = `✅ ${result.message}ครับเจ้านาย!\n\n📿 ชื่อ: ${name}\n📂 หมวด: ${getCategoryThai(category)}\n📍 จังหวัด: ${province}\n🔗 ลิงก์: ${link}\n\n🎉 ตอนนี้มีพระทั้งหมด ${result.total} องค์แล้วครับ\n💾 บันทึกถาวรเรียบร้อยแล้ว\n\n━━━━━━━━━━━━━━━━━━\n💡 พิมพ์ชื่อพระเพื่อค้นหา หรือพิมพ์ "ชื่อพระ,ลิงก์" เพื่อเพิ่มต่อ`;
            
            aiMessageDiv.innerHTML = `💬 ${message}`;
            speakResponse(`เพิ่มพระ ${name} เรียบร้อยแล้วครับ`);
            
            pendingAmulet = { name: null, link: null, step: null };
        } else {
            const message = `⚠️ ${result.message}ครับเจ้านาย\n\nกรุณาลองใหม่อีกครั้ง`;
            aiMessageDiv.innerHTML = `💬 ${message}`;
            speakResponse(result.message);
        }
    }
    
    // ✅ ตรวจสอบการพิมพ์ในช่องค้นหาสำหรับเพิ่มพระ
    function checkForAddAmulet(inputText) {
        const text = inputText.trim();
        
        if (pendingAmulet.step === 'waiting_province') {
            const provinces = getAllProvincesWithCount();
            
            const numMatch = text.match(/^\d+$/);
            if (numMatch) {
                const index = parseInt(numMatch[0]) - 1;
                if (index >= 0 && index < provinces.length) {
                    const selectedProvince = provinces[index].province;
                    showCategoryMenu(pendingAmulet.name, pendingAmulet.link, selectedProvince);
                    return true;
                }
            }
            
            const matchedProvince = provinces.find(p => p.province === text || p.province.toLowerCase() === text.toLowerCase());
            if (matchedProvince) {
                showCategoryMenu(pendingAmulet.name, pendingAmulet.link, matchedProvince.province);
                return true;
            }
            
            if (text.includes("เพิ่มจังหวัด") || text.toLowerCase().includes("new")) {
                aiMessageDiv.innerHTML = `💬 พิมพ์ชื่อจังหวัดที่ต้องการเพิ่มครับ`;
                speakResponse(`พิมพ์ชื่อจังหวัดที่ต้องการเพิ่มครับ`);
                pendingAmulet.step = 'add_new_province';
                return true;
            }
            
            showProvinceMenu(pendingAmulet.name, pendingAmulet.link);
            return true;
        }
        
        if (pendingAmulet.step === 'add_new_province') {
            if (text.length > 0) {
                addNewProvince(text);
            } else {
                aiMessageDiv.innerHTML = `💬 กรุณาพิมพ์ชื่อจังหวัดที่ต้องการเพิ่มครับ`;
                speakResponse(`กรุณาพิมพ์ชื่อจังหวัดที่ต้องการเพิ่มครับ`);
            }
            return true;
        }
        
        if (pendingAmulet.step === 'confirm_province') {
            if (text === "ใช่" || text.toLowerCase() === "ใช่" || text === "yes") {
                showCategoryMenu(pendingAmulet.name, pendingAmulet.link, pendingAmulet.newProvince);
            } else {
                pendingAmulet.step = 'waiting_province';
                showProvinceMenu(pendingAmulet.name, pendingAmulet.link);
            }
            return true;
        }
        
        if (pendingAmulet.step === 'waiting_category') {
            const categories = [
                { key: 'ancient', name: 'พระโบราณ', match: ['พระโบราณ', 'โบราณ', 'ancient'] },
                { key: 'forest', name: 'สายกรรมฐาน', match: ['สายกรรมฐาน', 'กรรมฐาน', 'สายป่า', 'forest'] },
                { key: 'master', name: 'พระเกจิอาจารย์', match: ['พระเกจิ', 'เกจิ', 'อาจารย์', 'master'] },
                { key: 'popular', name: 'พระยอดนิยม', match: ['ยอดนิยม', 'ดัง', 'popular'] }
            ];
            
            const numMatch = text.match(/^\d+$/);
            if (numMatch) {
                const index = parseInt(numMatch[0]) - 1;
                if (index >= 0 && index < categories.length) {
                    completeAddAmulet(pendingAmulet.name, categories[index].key, pendingAmulet.province, pendingAmulet.link);
                    return true;
                }
            }
            
            let matchedCategory = null;
            for (const cat of categories) {
                if (cat.match.some(m => text.toLowerCase().includes(m))) {
                    matchedCategory = cat;
                    break;
                }
            }
            
            if (matchedCategory) {
                completeAddAmulet(pendingAmulet.name, matchedCategory.key, pendingAmulet.province, pendingAmulet.link);
                return true;
            }
            
            showCategoryMenu(pendingAmulet.name, pendingAmulet.link, pendingAmulet.province);
            return true;
        }
        
        if (text.includes(",") && text.split(",").length >= 2) {
            const parts = text.split(",");
            const name = parts[0].trim();
            const link = parts[1].trim();
            
            if (name.length > 0 && link.length > 0) {
                const exists = amulets.some(a => a.name === name);
                if (exists) {
                    aiMessageDiv.innerHTML = `💬 ⚠️ มีพระชื่อ "${name}" อยู่ในระบบแล้วครับเจ้านาย`;
                    speakResponse(`มีพระชื่อ ${name} อยู่ในระบบแล้ว`);
                    return true;
                }
                
                showProvinceMenu(name, link);
                return true;
            }
        }
        
        return false;
    }
    
    function performSearch(query, category = currentCategory) {
        if (!query || query.trim() === '') {
            const results = searchAmulets('', category);
            const isAllCategory = (category === "all");
            updateUI(results, category, '📿 แสดงพระทั้งหมด', isAllCategory);
            return;
        }
        
        if (checkForAddAmulet(query)) {
            searchInput.value = '';
            return;
        }
        
        const aiResult = aiEngine.process(query, category);
        
        if (aiResult.type === "ACTION") {
            if (aiResult.searchResults) {
                const isResetAction = (aiResult.action.type === "RESET");
                updateUI(aiResult.searchResults, aiResult.newCategory || category, aiResult.response, isResetAction);
            } else {
                updateUI(currentResults, currentCategory, aiResult.response, false);
            }
        } else if (aiResult.type === "CHAT") {
            aiMessageDiv.innerHTML = `💬 ${aiResult.response}`;
            speakResponse(aiResult.response);
            if (amuletGrid) amuletGrid.classList.remove('show');
        }
        
        if (query && query.trim() !== '') {
            searchInput.value = '';
        }
    }
    
    function initVoice() {
        if (!voiceSystem || !voiceSystem.isSupported()) {
            if (voiceBtn) {
                voiceBtn.style.opacity = '0.5';
                voiceBtn.title = 'เบราว์เซอร์ของคุณไม่รองรับการสั่งงานด้วยเสียง';
            }
            return;
        }
        
        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => {
                if (voiceSystem.isListening) {
                    voiceSystem.stopListening();
                    voiceBtn.classList.remove('recording');
                    const statusDiv = document.getElementById('voiceStatus');
                    if (statusDiv) statusDiv.textContent = '';
                } else {
                    const started = voiceSystem.startListening();
                    if (started) {
                        voiceBtn.classList.add('recording');
                        const statusDiv = document.getElementById('voiceStatus');
                        if (statusDiv) statusDiv.textContent = '🎙️ กำลังฟัง... พูดเลยครับ';
                        voiceSystem.speak('กำลังฟังครับ พูดเลย');
                    }
                }
            });
        }
        
        voiceSystem.onResult = (transcript) => {
            const statusDiv = document.getElementById('voiceStatus');
            if (statusDiv) statusDiv.textContent = `🎤 คุณพูด: "${transcript}"`;
            if (searchInput) searchInput.value = transcript;
            performSearch(transcript);
            setTimeout(() => {
                if (statusDiv) statusDiv.textContent = '';
            }, 3000);
        };
        
        voiceSystem.onError = (error) => {
            const statusDiv = document.getElementById('voiceStatus');
            if (statusDiv) statusDiv.textContent = `❌ ${error}`;
            if (voiceBtn) voiceBtn.classList.remove('recording');
            setTimeout(() => {
                if (statusDiv) statusDiv.textContent = '';
            }, 3000);
        };
    }
    
    // Event Listeners
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            performSearch(searchInput.value);
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
    }
    
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const category = chip.dataset.filter;
            const results = searchAmulets('', category);
            const isAllCategory = (category === "all");
            updateUI(results, category, `📿 แสดงหมวดหมู่: ${chip.textContent}`, isAllCategory);
        });
    });
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.dataset.category;
            
            if (category) {
                const results = searchAmulets('', category);
                updateUI(results, category, `🔍 ${link.textContent}`, false);
            }
        });
    });
    
    document.body.addEventListener('click', (e) => {
        const provinceLink = e.target.closest('.province-link');
        if (provinceLink) {
            e.preventDefault();
            const province = provinceLink.dataset.province;
            if (province) {
                const results = searchAmulets(province, 'all', province);
                updateUI(results, 'all', `📍 แสดงพระจังหวัด ${province} (พบ ${results.length} รายการ)`, false);
            }
        }
    });
    
    const initialResults = searchAmulets('', 'all');
    updateUI(initialResults, 'all', '🙏 ยินดีต้อนรับสู่พระลึกลับแดนสยาม', true);
    
    initVoice();
});

function refreshUI() {
    const results = searchAmulets('', 'all');
    const amuletGrid = document.getElementById('amuletGrid');
    if (amuletGrid) {
        amuletGrid.classList.remove('show');
    }
    const aiMessageDiv = document.getElementById('aiMessage');
    if (aiMessageDiv) {
        aiMessageDiv.innerHTML = `💬 🔄 รีเฟรชข้อมูลเรียบร้อย มีพระทั้งหมด ${amulets.length} องค์`;
    }
    if (typeof renderProvinceLinks === 'function') {
        renderProvinceLinks();
    }
}