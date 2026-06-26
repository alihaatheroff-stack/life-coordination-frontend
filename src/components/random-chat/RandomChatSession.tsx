import type { RefObject } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Video, VideoOff, Mic, MicOff, SkipForward, Flag, Ban, MessageSquare, Loader2, Users,
} from "lucide-react";
import type { ChatMessage } from "@/services/randomChatApi";

export interface ConnectionStatusBadge {
  variant: "default" | "secondary" | "destructive" | "outline";
  label: string;
}

export interface RandomChatSessionProps {
  chatMode: string;
  messages: ChatMessage[];
  currentUserId: string | null;
  messageInput: string;
  setMessageInput: (value: string) => void;
  sendMessage: () => void;
  localVideoRef: RefObject<HTMLVideoElement | null>;
  remoteVideoRef: RefObject<HTMLVideoElement | null>;
  peerConnectionState: string;
  connectionStatus: ConnectionStatusBadge;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  toggleVideo: () => void;
  toggleAudio: () => void;
  nextUser: () => void;
  setShowReportDialog: (open: boolean) => void;
  handleBlock: () => void;
}

export function RandomChatSession({
  chatMode,
  messages,
  currentUserId,
  messageInput,
  setMessageInput,
  sendMessage,
  localVideoRef,
  remoteVideoRef,
  peerConnectionState,
  connectionStatus,
  isVideoEnabled,
  isAudioEnabled,
  toggleVideo,
  toggleAudio,
  nextUser,
  setShowReportDialog,
  handleBlock,
}: RandomChatSessionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Video/Chat Area */}
      <div className="lg:col-span-2">
        <div className="bg-card rounded-xl overflow-hidden shadow-lg border">
          {chatMode === 'video' ? (
            <div className="relative aspect-video bg-black">
              {/* Remote Video (Main) */}
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
              
              {/* Connection Status Overlay */}
              {peerConnectionState !== 'connected' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <div className="text-center text-white">
                    <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" />
                    <p className="text-lg">Connecting to peer...</p>
                    <Badge variant={connectionStatus.variant}>{connectionStatus.label}</Badge>
                  </div>
                </div>
              )}
              
              {/* Local Video (Picture-in-Picture) */}
              <div className="absolute bottom-4 right-4 w-48 aspect-video bg-muted rounded-lg overflow-hidden shadow-lg border-2 border-background">
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                {!isVideoEnabled && (
                  <div className="absolute inset-0 flex items-center justify-center bg-muted">
                    <VideoOff className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-96 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 ? (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  <p>Start the conversation...</p>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender_id === currentUserId ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs px-4 py-2 rounded-2xl ${
                      msg.sender_id === currentUserId
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}>
                      {msg.message}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
    
          {/* Controls Bar */}
          <div className="p-4 border-t flex items-center justify-between bg-muted/30">
            <div className="flex gap-2">
              {chatMode === 'video' && (
                <>
                  <Button
                    variant={isVideoEnabled ? "secondary" : "destructive"}
                    size="icon"
                    onClick={toggleVideo}
                    title={isVideoEnabled ? "Turn off camera" : "Turn on camera"}
                  >
                    {isVideoEnabled ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant={isAudioEnabled ? "secondary" : "destructive"}
                    size="icon"
                    onClick={toggleAudio}
                    title={isAudioEnabled ? "Mute" : "Unmute"}
                  >
                    {isAudioEnabled ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                  </Button>
                </>
              )}
            </div>
    
            <div className="flex gap-2">
              <Button onClick={nextUser} variant="outline" size="sm">
                <SkipForward className="h-4 w-4 mr-2" />
                Next
              </Button>
              <Button onClick={() => setShowReportDialog(true)} variant="outline" size="sm">
                <Flag className="h-4 w-4 mr-2" />
                Report
              </Button>
              <Button onClick={handleBlock} variant="destructive" size="sm">
                <Ban className="h-4 w-4 mr-2" />
                Block
              </Button>
            </div>
          </div>
    
          {/* Text Input for Text Mode */}
          {chatMode === 'text' && (
            <div className="p-4 border-t flex gap-2">
              <Input
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message..."
                className="flex-1"
              />
              <Button onClick={sendMessage}>
                <MessageSquare className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    
      {/* Sidebar */}
      <div className="space-y-4">
        <div className="bg-card rounded-xl p-4 shadow border">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Users className="h-4 w-4" />
            Session Info
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge variant={connectionStatus.variant}>{connectionStatus.label}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Mode</span>
              <Badge variant="outline">{chatMode === 'video' ? 'Video' : 'Text'}</Badge>
            </div>
          </div>
        </div>
    
        <div className="bg-card rounded-xl p-4 shadow border">
          <h3 className="font-semibold mb-3">🛡️ Safety Tips</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Don't share personal information</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Report inappropriate behavior</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Use the Next button anytime</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Block users you don't want to see again</span>
            </li>
          </ul>
        </div>
    
        <div className="bg-card rounded-xl p-4 shadow border">
          <h3 className="font-semibold mb-3">✝️ Community Values</h3>
          <p className="text-sm text-muted-foreground">
            This is a faith-centered space. Please be respectful, kind, and uplifting in all conversations.
          </p>
        </div>
      </div>
    </div>
  );
}
