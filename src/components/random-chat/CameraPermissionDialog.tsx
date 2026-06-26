import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Camera, ShieldCheck, Clock, Check } from "lucide-react";

interface CameraPermissionDialogProps {
  open: boolean;
  onClose: () => void;
  onAllow: (remember: boolean) => void;
}

export function CameraPermissionDialog({ open, onClose, onAllow }: CameraPermissionDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-primary" />
            Camera & Microphone Access
          </DialogTitle>
          <DialogDescription>
            To connect with other believers via video chat, we need access to your camera and microphone.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Privacy assurance */}
          <div className="flex items-start gap-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
            <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Your Privacy is Protected</p>
              <p className="text-xs text-muted-foreground mt-1">
                Camera is only active during video chats. We never record or store video without consent.
              </p>
            </div>
          </div>

          {/* Permission options */}
          <div className="space-y-3">
            <Button 
              onClick={() => onAllow(true)} 
              className="w-full justify-start gap-3 h-auto py-3"
              variant="default"
            >
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <Check className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="font-medium">Always Allow While Visiting This Page</p>
                <p className="text-xs opacity-80">Camera auto-starts each time you visit</p>
              </div>
            </Button>

            <Button 
              onClick={() => onAllow(false)} 
              className="w-full justify-start gap-3 h-auto py-3"
              variant="outline"
            >
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                <Clock className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="font-medium">Allow Only This Time While Visiting This Page</p>
                <p className="text-xs text-muted-foreground">Ask me again on my next visit</p>
              </div>
            </Button>
          </div>
        </div>

        <div className="text-xs text-center text-muted-foreground">
          You can change this preference anytime in settings
        </div>
      </DialogContent>
    </Dialog>
  );
}
