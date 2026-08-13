import { useState } from 'react';
import { Key, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ApiKeyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  apiKey: string;
  modelId: string;
  maxPrice: number;
  onSave: (settings: { apiKey: string; modelId: string; maxPrice: number }) => void;
}

export function SettingsDialog({
  open,
  onOpenChange,
  apiKey,
  modelId,
  maxPrice,
  onSave,
}: ApiKeyDialogProps) {
  const [localApiKey, setLocalApiKey] = useState(apiKey);
  const [localModelId, setLocalModelId] = useState(modelId);
  const [localMaxPrice, setLocalMaxPrice] = useState(String(maxPrice));

  const handleSubmit = () => {
    const price = parseFloat(localMaxPrice) || 0;
    onSave({ apiKey: localApiKey.trim(), modelId: localModelId.trim(), maxPrice: price });
    onOpenChange(false);
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setLocalApiKey(apiKey);
      setLocalModelId(modelId);
      setLocalMaxPrice(String(maxPrice));
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            AI Settings
          </DialogTitle>
          <DialogDescription>
            Configure your API key, model selection, and pricing limits.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="api-key">API Key</Label>
            <Input
              id="api-key"
              type="password"
              placeholder="Enter your OpenRouter API key"
              value={localApiKey}
              onChange={e => setLocalApiKey(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  handleSubmit();
                }
              }}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="model-id">Model ID</Label>
            <Input
              id="model-id"
              placeholder="qwen/qwen3-coder:nitro"
              value={localModelId}
              onChange={e => setLocalModelId(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="max-price">Max Price ($/M tokens)</Label>
            <Input
              id="max-price"
              type="number"
              step="0.1"
              placeholder="4"
              value={localMaxPrice}
              onChange={e => setLocalMaxPrice(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!localApiKey.trim() || !localModelId.trim()}>
            Save Settings
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
