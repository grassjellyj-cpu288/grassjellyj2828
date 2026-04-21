// AI Engine หลัก - รวมทุกอย่าง (ไม่มี memory)
class AIEngine {
    constructor() {
        // ไม่มี memory แล้ว
    }
    
    process(input, currentCategory = "all") {
        // ตรวจจับ Intent
        const intent = detectIntent(input);
        
        // สร้าง Action
        const action = createAction(intent, input);
        
        // ถ้าเป็น CHAT ให้ใช้ AI Chat
        if (action.type === "CHAT") {
            const chatResponse = aiChatResponse(input, {});
            return {
                type: "CHAT",
                action: action,
                response: chatResponse,
                searchResults: null
            };
        }
        
        // ถ้าเป็น ACTION (FILTER, SEARCH, RESET)
        let results = [];
        let newCategory = currentCategory;
        
        switch(action.type) {
            case "FILTER":
                newCategory = action.category;
                results = searchAmulets("", newCategory);
                break;
            case "SEARCH":
                results = searchAmulets(action.query, currentCategory);
                break;
            case "RESET":
                newCategory = "all";
                results = searchAmulets("", "all");
                break;
        }
        
        return {
            type: "ACTION",
            action: action,
            response: action.message || (results.length === 0 ? suggestSimilar(input) : `✅ พบ ${results.length} รายการ`),
            searchResults: results,
            newCategory: newCategory
        };
    }
}

const aiEngine = new AIEngine();