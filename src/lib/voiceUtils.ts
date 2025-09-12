// Voice utilities for speech synthesis and recognition
export class VoiceUtils {
  private synthesis: SpeechSynthesis;
  private recognition: any; // SpeechRecognition
  
  constructor() {
    this.synthesis = window.speechSynthesis;
    
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
    }
  }
  
  // Text to Speech
  speak(text: string, lang: string = 'en-US'): void {
    if (!this.synthesis) {
      console.warn('Speech synthesis not supported');
      return;
    }
    
    // Stop any ongoing speech
    this.synthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.8;
    utterance.pitch = 1;
    
    // Get appropriate voice for language
    const voices = this.synthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(lang.split('-')[0])) || voices[0];
    if (voice) utterance.voice = voice;
    
    this.synthesis.speak(utterance);
  }
  
  // Speech to Text
  startListening(
    onResult: (text: string) => void,
    onError?: (error: any) => void,
    lang: string = 'en-US'
  ): void {
    if (!this.recognition) {
      console.warn('Speech recognition not supported');
      onError?.('Speech recognition not supported');
      return;
    }
    
    this.recognition.lang = lang;
    
    this.recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      onResult(result);
    };
    
    this.recognition.onerror = (event: any) => {
      onError?.(event.error);
    };
    
    this.recognition.start();
  }
  
  stopListening(): void {
    if (this.recognition) {
      this.recognition.stop();
    }
  }
  
  stopSpeaking(): void {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
  }
}

export const voiceUtils = new VoiceUtils();