// Voice Recognition System + Text-to-Speech
class VoiceSystem {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.onResult = null;
        this.onError = null;
        this.synth = window.speechSynthesis;
        this.isSpeaking = false;
        this.init();
    }
    
    init() {
        // Speech Recognition (รับเสียง)
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.lang = 'th-TH';
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.maxAlternatives = 1;
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                console.log('🎤 ได้ยิน:', transcript);
                if (this.onResult) {
                    this.onResult(transcript);
                }
                this.stopListening();
            };
            
            this.recognition.onerror = (event) => {
                console.error('🎤 Voice error:', event.error);
                let errorMsg = event.error;
                if (event.error === 'not-allowed') {
                    errorMsg = 'ไม่ได้รับอนุญาตให้ใช้ไมโครโฟน กรุณาอนุญาตการใช้งานไมโครโฟน';
                } else if (event.error === 'no-speech') {
                    errorMsg = 'ไม่พบเสียงพูด กรุณาพูดอีกครั้ง';
                } else if (event.error === 'audio-capture') {
                    errorMsg = 'ไม่พบไมโครโฟน กรุณาเชื่อมต่อไมโครโฟน';
                } else if (event.error === 'network') {
                    errorMsg = 'เครือข่ายมีปัญหา กรุณาตรวจสอบอินเทอร์เน็ต';
                }
                if (this.onError) {
                    this.onError(errorMsg);
                }
                this.stopListening();
            };
            
            this.recognition.onend = () => {
                console.log('🎤 การฟังสิ้นสุด');
                this.isListening = false;
            };
            
            this.recognition.onstart = () => {
                console.log('🎤 เริ่มฟัง...');
            };
        } else {
            console.warn('🎤 เบราว์เซอร์ไม่รองรับ Speech Recognition');
        }
    }
    
    // เริ่มฟังเสียง
    startListening() {
        if (!this.recognition) {
            console.error('🎤 ไม่รองรับการรับเสียง');
            if (this.onError) {
                this.onError('เบราว์เซอร์ของคุณไม่รองรับการสั่งงานด้วยเสียง');
            }
            return false;
        }
        
        if (this.isListening) {
            console.log('🎤 กำลังฟังอยู่แล้ว');
            return false;
        }
        
        try {
            this.recognition.start();
            this.isListening = true;
            console.log('🎤 เริ่มฟังเสียงเรียบร้อย');
            return true;
        } catch(e) {
            console.error('🎤 เริ่มฟังล้มเหลว:', e);
            if (this.onError) {
                this.onError('ไม่สามารถเริ่มการฟังได้');
            }
            return false;
        }
    }
    
    // หยุดฟังเสียง
    stopListening() {
        if (this.recognition && this.isListening) {
            try {
                this.recognition.stop();
                console.log('🎤 หยุดฟังเรียบร้อย');
            } catch(e) {
                console.error('🎤 หยุดฟังล้มเหลว:', e);
            }
            this.isListening = false;
        }
    }
    
    // ตรวจสอบว่ารองรับเสียงหรือไม่
    isSupported() {
        return this.recognition !== null;
    }
    
    // ตรวจสอบว่ากำลังฟังอยู่หรือไม่
    isCurrentlyListening() {
        return this.isListening;
    }
    
    // ==================== พูดตอบกลับ ====================
    
    // พูดข้อความ
    speak(text, onEnd = null) {
        if (!this.synth) {
            console.warn('🔊 ไม่รองรับการพูดตอบกลับ');
            if (onEnd) onEnd();
            return;
        }
        
        // หยุดการพูดก่อนหน้า
        this.stopSpeaking();
        
        // ตัดข้อความให้สั้นลงถ้ายาวเกินไป
        let speakText = text;
        if (text.length > 200) {
            const lines = text.split('\n');
            const firstLine = lines[0];
            if (firstLine.length > 150) {
                speakText = firstLine.substring(0, 150) + '...';
            } else {
                speakText = firstLine;
            }
        }
        
        // ลบ Emoji และสัญลักษณ์
        speakText = speakText.replace(/[📿🙏💬🔍📍🏺🌲🧘💎🎭]/g, '');
        speakText = speakText.replace(/[*_`]/g, '');
        
        const utterance = new SpeechSynthesisUtterance(speakText);
        utterance.lang = 'th-TH';
        utterance.rate = 0.85;      // ความเร็วพูด
        utterance.pitch = 1.0;      // ระดับเสียง
        utterance.volume = 1.0;     // ความดัง
        
        // เลือกเสียงภาษาไทย
        const voices = this.synth.getVoices();
        const thaiVoice = voices.find(voice => voice.lang === 'th-TH');
        if (thaiVoice) {
            utterance.voice = thaiVoice;
        }
        
        utterance.onstart = () => {
            console.log('🔊 เริ่มพูด:', speakText.substring(0, 50));
            this.isSpeaking = true;
        };
        
        utterance.onend = () => {
            console.log('🔊 พูดจบ');
            this.isSpeaking = false;
            if (onEnd) onEnd();
        };
        
        utterance.onerror = (event) => {
            console.error('🔊 พูดผิดพลาด:', event);
            this.isSpeaking = false;
            if (onEnd) onEnd();
        };
        
        this.synth.speak(utterance);
    }
    
    // หยุดพูด
    stopSpeaking() {
        if (this.synth && this.isSpeaking) {
            this.synth.cancel();
            this.isSpeaking = false;
            console.log('🔊 หยุดพูด');
        }
    }
    
    // พูดผลการค้นหาแบบสั้น
    speakSearchResult(count, query) {
        if (count > 0) {
            this.speak(`พบ ${count} รายการ`);
        } else {
            this.speak(`ไม่พบ ${query}`);
        }
    }
    
    // พูดชื่อพระ
    speakAmuletName(name) {
        this.speak(`พระ${name}`);
    }
    
    // พูดต้อนรับ
    speakWelcome() {
        this.speak('ยินดีต้อนรับสู่พระลึกลับแดนสยาม');
    }
}

// สร้าง instance
const voiceSystem = new VoiceSystem();

// โหลด voices เมื่อพร้อม
if (voiceSystem.synth) {
    voiceSystem.synth.onvoiceschanged = () => {
        console.log('🔊 โหลดเสียงภาษาไทยเรียบร้อย');
    };
}

// ฟังก์ชันเริ่มฟังเสียง (สำหรับเรียกจากภายนอก)
function startVoice(callback) {
    voiceSystem.onResult = callback;
    return voiceSystem.startListening();
}

// ฟังก์ชันพูด (สำหรับเรียกจากภายนอก)
function speak(text) {
    voiceSystem.speak(text);
}

// ฟังก์ชันหยุดฟัง
function stopVoice() {
    voiceSystem.stopListening();
}

console.log('🎤 ระบบเสียงพร้อมใช้งาน');