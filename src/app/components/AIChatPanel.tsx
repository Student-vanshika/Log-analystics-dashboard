import { Card } from '@/app/components/ui/card';
import { Bot, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/app/components/ui/input';

interface AIChatPanelProps {
  context?: string;
  onQuery?: () => void;
}

export function AIChatPanel({ context }: AIChatPanelProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: 'Security Intelligence AI ready. Ask about anomalies, user behavior, or threat patterns.'
    }
  ]);

  const suggestedPrompts = [
    // 'Show total event statistics',
    'Summarize screen capture activity',
    'Analyze clipboard activity trends',
    'Review user session metrics',
    'Provide system summary overview',
    'Detail anomaly detection results'
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user' as const, content: input };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch('http://localhost:9200/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: input })
      });
      const data = await response.json();
      const assistantMessage = {
        role: 'assistant' as const,
        content: data.content || 'No response from backend.'
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant' as const, content: 'Error: Unable to reach backend.' }
      ]);
    }
    setInput('');
    if (typeof onQuery === 'function') {
      onQuery();
    }
  };

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
  };

  // Always make messages area scrollable
  const handleSendWithScroll = () => {
    handleSend();
  };

  return (
    <Card className="p-5 bg-card border border-border shadow-sm rounded-xl h-full flex flex-col" style={{ minHeight: '340px' }}>
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-foreground">AI Security Assistant</h3>
          <p className="text-xs text-muted-foreground">{context || 'Ready to analyze'}</p>
        </div>
        <Sparkles className="w-4 h-4 text-accent" />
      </div>

      {/* Suggested Prompts */}
      {messages.length === 1 && (
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">Suggested queries:</p>
          <div className="grid grid-cols-2 gap-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handlePromptClick(prompt)}
                className="text-left px-3 py-2 text-xs bg-secondary text-foreground rounded-lg hover:bg-accent hover:text-white transition-colors border border-border hover:border-accent"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4 min-h-0" style={{ maxHeight: '220px' }}>
        {messages.map((message, index) => (
          <div
            key={index}
            className={`${
              message.role === 'user'
                ? 'bg-accent/10 ml-8 border-l-2 border-accent'
                : 'bg-muted mr-8'
            } p-3 rounded-lg`}
          >
            <p className="text-xs text-foreground whitespace-pre-line leading-relaxed">
              {message.content}
            </p>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 pt-4 border-t border-border">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendWithScroll()}
          placeholder="Ask about security insights..."
          className="flex-1 text-sm bg-input-background border-border"
        />
        <button
          onClick={handleSendWithScroll}
          disabled={!input.trim()}
          className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </Card>
  );
}