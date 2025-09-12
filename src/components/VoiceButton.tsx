import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { voiceUtils } from '@/lib/voiceUtils';
import { useTranslation } from 'react-i18next';

interface VoiceButtonProps {
  onSpeechResult?: (text: string) => void;
  textToSpeak?: string;
  type?: 'listen' | 'speak';
  className?: string;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  onSpeechResult,
  textToSpeak,
  type = 'listen',
  className = ''
}) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { t, i18n } = useTranslation();
  
  const handleListen = () => {
    if (isListening) {
      voiceUtils.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      
      const langMap: Record<string, string> = {
        en: 'en-US',
        hi: 'hi-IN',
        ta: 'ta-IN', 
        te: 'te-IN'
      };
      
      voiceUtils.startListening(
        (text: string) => {
          onSpeechResult?.(text);
          setIsListening(false);
        },
        (error: any) => {
          console.error('Speech recognition error:', error);
          setIsListening(false);
        },
        langMap[i18n.language] || 'en-US'
      );
    }
  };
  
  const handleSpeak = () => {
    if (isSpeaking) {
      voiceUtils.stopSpeaking();
      setIsSpeaking(false);
    } else if (textToSpeak) {
      setIsSpeaking(true);
      
      const langMap: Record<string, string> = {
        en: 'en-US',
        hi: 'hi-IN',
        ta: 'ta-IN',
        te: 'te-IN'
      };
      
      voiceUtils.speak(textToSpeak, langMap[i18n.language] || 'en-US');
      
      // Reset speaking state after a delay
      setTimeout(() => {
        setIsSpeaking(false);
      }, textToSpeak.length * 100 + 1000);
    }
  };
  
  if (type === 'speak') {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={handleSpeak}
        disabled={!textToSpeak}
        className={`gap-2 ${className}`}
      >
        {isSpeaking ? (
          <VolumeX className="h-4 w-4 animate-pulse" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
        <span className="hidden sm:inline">
          {isSpeaking ? 'Stop' : t('playStatus')}
        </span>
      </Button>
    );
  }
  
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleListen}
      className={`gap-2 ${className} ${isListening ? 'ayur-glow' : ''}`}
    >
      {isListening ? (
        <MicOff className="h-4 w-4 animate-pulse text-primary" />
      ) : (
        <Mic className="h-4 w-4" />
      )}
      <span className="hidden sm:inline">
        {isListening ? t('listenMode') : t('voiceSearch')}
      </span>
    </Button>
  );
};