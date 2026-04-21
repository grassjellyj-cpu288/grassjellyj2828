// Memory System - จำประวัติผู้ใช้
class MemorySystem {
    constructor() {
        this.history = [];
        this.lastSearch = null;
        this.lastCategory = "all";
        this.maxHistory = 10;
    }
    
    addToHistory(text) {
        this.history.unshift({
            text: text,
            timestamp: new Date().toLocaleString('th-TH')
        });
        
        if (this.history.length > this.maxHistory) {
            this.history.pop();
        }
        
        this.saveToLocalStorage();
    }
    
    setLastSearch(query) {
        this.lastSearch = query;
        this.saveToLocalStorage();
    }
    
    setLastCategory(category) {
        this.lastCategory = category;
        this.saveToLocalStorage();
    }
    
    getLastSearch() {
        return this.lastSearch;
    }
    
    getHistory() {
        return this.history;
    }
    
    getState() {
        return {
            lastSearch: this.lastSearch,
            lastCategory: this.lastCategory,
            history: this.history.slice(0, 3)
        };
    }
    
    saveToLocalStorage() {
        localStorage.setItem('amulet_memory', JSON.stringify({
            history: this.history,
            lastSearch: this.lastSearch,
            lastCategory: this.lastCategory
        }));
    }
    
    loadFromLocalStorage() {
        const saved = localStorage.getItem('amulet_memory');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.history = data.history || [];
                this.lastSearch = data.lastSearch || null;
                this.lastCategory = data.lastCategory || "all";
            } catch(e) {
                console.error('Error loading memory:', e);
            }
        }
    }
    
    clear() {
        this.history = [];
        this.lastSearch = null;
        this.lastCategory = "all";
        localStorage.removeItem('amulet_memory');
    }
}

const memorySystem = new MemorySystem();
memorySystem.loadFromLocalStorage();