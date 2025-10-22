import { AudioRecorder } from "@/components/AudioRecorder";
import { SpeechToText } from "@/components/SpeechToText";
import { TextTranslator } from "@/components/TextTranslator";
import { TextToSpeech } from "@/components/TextToSpeech";
import { Headphones } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mb-4 shadow-[var(--shadow-glow)]">
            <Headphones className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Audio & Speech Studio
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Record, transcribe, translate, and synthesize speech in multiple languages - all in your browser
          </p>
        </header>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AudioRecorder />
          <SpeechToText />
          <TextTranslator />
          <TextToSpeech />
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
        </footer>
      </div>
    </div>
  );
};

export default Index;
