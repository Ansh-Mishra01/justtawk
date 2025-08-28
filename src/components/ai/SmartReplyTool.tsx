'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BotMessageSquare, Loader2, Sparkles } from 'lucide-react';
import { generateSmartReplies, SmartReplyOutput } from '@/ai/flows/smart-reply-suggestions';

export function SmartReplyTool() {
  const { toast } = useToast();
  const [message, setMessage] = useState('');
  const [suggestions, setSuggestions] = useState<SmartReplyOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateReplies = async () => {
    if (!message.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter an incoming message.',
      });
      return;
    }
    setIsLoading(true);
    setSuggestions(null);
    try {
      const result = await generateSmartReplies({ message });
      setSuggestions(result);
    } catch (error) {
      console.error('Failed to generate smart replies:', error);
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Could not generate replies. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied!',
      description: 'Suggestion copied to clipboard.',
    });
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <BotMessageSquare className="h-8 w-8 text-primary" />
            <div>
                <CardTitle className="font-headline text-xl">AI Smart Reply</CardTitle>
                <CardDescription>Get AI-powered reply suggestions.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Enter an incoming customer message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-[100px]"
          disabled={isLoading}
        />
        <Button
          onClick={handleGenerateReplies}
          disabled={isLoading}
          className="w-full font-bold"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Generate Suggestions
        </Button>

        {suggestions && suggestions.suggestions.length > 0 && (
          <div className="space-y-2 pt-4">
            <h4 className="font-semibold text-muted-foreground">Suggested Replies:</h4>
            <div className="flex flex-wrap gap-2">
              {suggestions.suggestions.map((reply, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="h-auto whitespace-normal text-left"
                  onClick={() => handleSuggestionClick(reply)}
                >
                  {reply}
                </Button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
