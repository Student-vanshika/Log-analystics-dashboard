import { useState } from 'react';
import { Card } from '@/app/components/ui/card';
import { Bot, Send, ChevronDown, ChevronUp, X } from 'lucide-react';
import { Input } from '@/app/components/ui/input';
import { SeverityBadge } from '@/app/components/SeverityBadge';

interface AIChatbotProps {
  context?: string;
}

export function AIChatbot({ context }: AIChatbotProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string; severity?: 'HIGH' | 'MEDIUM' | 'LOW' }>>([
    {
      role: 'assistant',
      content: 'Security Intelligence Assistant ready. Click any KPI, chart, or anomaly to analyze specific data.',
      severity: undefined
    }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user' as const, content: input };
    const assistantMessage = {
      role: 'assistant' as const,
      content: `Analysis: ${input}`,
      severity: 'HIGH' as const
    };

    setMessages([...messages, userMessage, assistantMessage]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-accent rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 border-2 border-accent/30"
      >
        <Bot className="w-6 h-6 text-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 z-50">
      <Card className="shadow-2xl bg-card border border-border">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">AI Assistant</h3>
              <p className="text-[10px] text-muted-foreground">
                {context || 'Ready to analyze'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsExpanded(false)}
            className="p-1 hover:bg-secondary rounded transition-colors"
          >
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-64 overflow-y-auto p-4 space-y-3 bg-background/50">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`${
                message.role === 'user'
                  ? 'bg-accent/10 ml-8'
                  : 'bg-secondary mr-8'
              } p-3 rounded-lg`}
            >
              {message.severity && (
                <div className="mb-2">
                  <SeverityBadge severity={message.severity} />
                </div>
              )}
              <p className="text-xs text-foreground whitespace-pre-line">{message.content}</p>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border bg-secondary/30">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about anomalies, users, or trends..."
              className="flex-1 text-xs bg-input-background border-border"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}