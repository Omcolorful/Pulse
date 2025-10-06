import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X } from 'lucide-react';

interface TeamMember {
  role: string;
  name: string;
  description: string;
  qualities: string[];
  color: string;
  image: string;
  personalNote: string;
}

interface TeamMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: TeamMember | null;
}

export function TeamMemberModal({ isOpen, onClose, member }: TeamMemberModalProps) {
  if (!member) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md glass-card glass-card-white border-none shadow-2xl">
        {/* Header with close button */}
        <DialogHeader className="relative">
          <button
            onClick={onClose}
            className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
          
          {/* Profile Section - Centered and Clean */}
          <div className="text-center space-y-4 pt-2">
            {/* Profile Image - Larger for focus */}
            <div className="w-28 h-28 rounded-full overflow-hidden shadow-xl mx-auto">
              <ImageWithFallback
                src={member.image}
                alt={`${member.name} profile`}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name and Role */}
            <div className="space-y-1">
              <DialogTitle className="text-xl font-bold text-clean-primary">
                {member.name}
              </DialogTitle>
              <p className="text-sm text-clean-muted">
                {member.role}
              </p>
              <DialogDescription className="text-sm text-clean-secondary">
                Learn more about {member.name} and their role in building Omcolorful Pulse
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Personal Statement - Minimal and Clean */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 text-center">
            <p className="text-sm text-clean-secondary italic leading-relaxed">
              "{member.personalNote}"
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}