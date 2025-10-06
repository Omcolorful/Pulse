import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { 
  User, 
  CreditCard, 
  Gift, 
  X,
  Check,
  AlertTriangle
} from 'lucide-react';

interface UsernameChangeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUsername: string;
  hasUsedFreeChange: boolean;
  currency: string;
  onUsernameChange: (newUsername: string, isFirstChange: boolean) => void;
}

export function UsernameChangeModal({ 
  isOpen, 
  onClose, 
  currentUsername, 
  hasUsedFreeChange,
  currency,
  onUsernameChange 
}: UsernameChangeModalProps) {
  const [newUsername, setNewUsername] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [validationError, setValidationError] = useState('');

  const isFirstChange = !hasUsedFreeChange;
  const changeFee = isFirstChange ? 0 : 5;

  const validateUsername = (username: string): boolean => {
    if (username.length < 3) {
      setValidationError('Username must be at least 3 characters long');
      return false;
    }
    if (username.length > 20) {
      setValidationError('Username must be 20 characters or less');
      return false;
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      setValidationError('Username can only contain letters, numbers, underscores, and hyphens');
      return false;
    }
    if (username === currentUsername) {
      setValidationError('New username must be different from current username');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleUsernameChange = async () => {
    if (!validateUsername(newUsername)) return;

    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onUsernameChange(newUsername, isFirstChange);
    setIsProcessing(false);
    setNewUsername('');
    onClose();
  };

  const handleClose = () => {
    if (isProcessing) return;
    setNewUsername('');
    setValidationError('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md glass-card bg-white/95 backdrop-blur-md border border-orange-200/50">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-orange-800">
            <User className="w-5 h-5" />
            <span>Change Username</span>

          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Update your display name. {isFirstChange ? 'Your first change is free!' : `Additional changes cost ${changeFee} ${currency}.`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Username */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Current Username</Label>
            <div className="p-3 bg-gray-50 rounded-lg border">
              <span className="text-gray-800 font-medium">{currentUsername}</span>
            </div>
          </div>

          {/* New Username Input */}
          <div className="space-y-2">
            <Label htmlFor="new-username" className="text-sm font-medium text-gray-700">
              New Username
            </Label>
            <Input
              id="new-username"
              placeholder="Enter new username..."
              value={newUsername}
              onChange={(e) => {
                setNewUsername(e.target.value);
                if (validationError) {
                  validateUsername(e.target.value);
                }
              }}
              onBlur={() => newUsername && validateUsername(newUsername)}
              disabled={isProcessing}
              className="w-full"
            />
            {validationError && (
              <div className="flex items-center space-x-2 text-red-600 text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>{validationError}</span>
              </div>
            )}
          </div>

          {/* Pricing Information */}
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 border border-orange-200/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isFirstChange ? 'bg-green-100' : 'bg-orange-100'
                  }`}>
                    {isFirstChange ? (
                      <Gift className="w-5 h-5 text-green-600" />
                    ) : (
                      <CreditCard className="w-5 h-5 text-orange-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {isFirstChange ? 'First Change - Free!' : 'Username Change Fee'}
                    </p>
                    <p className="text-sm text-gray-600">
                      {isFirstChange 
                        ? 'Your first username change is completely free'
                        : 'Additional username changes require a small fee'
                      }
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  {isFirstChange ? (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      FREE
                    </Badge>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-lg font-semibold text-orange-600">
                        ${changeFee} {currency}
                      </p>
                      <p className="text-xs text-gray-500">One-time fee</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Separator className="bg-orange-200/50" />

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button 
              variant="outline" 
              onClick={handleClose}
              disabled={isProcessing}
              className="flex-1 border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleUsernameChange}
              disabled={!newUsername.trim() || !!validationError || isProcessing}
              className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              {isProcessing ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4" />
                  <span>
                    {isFirstChange ? 'Change Username (Free)' : `Pay $${changeFee} & Change`}
                  </span>
                </div>
              )}
            </Button>
          </div>

          {/* Additional Info */}
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-2">
              <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 text-xs font-medium">i</span>
              </div>
              <div className="text-sm text-blue-700 space-y-1">
                <p>• Username changes are permanent and cannot be undone</p>
                <p>• Choose carefully as frequent changes can confuse other players</p>
                <p>• Your wallet address and game history remain unchanged</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}