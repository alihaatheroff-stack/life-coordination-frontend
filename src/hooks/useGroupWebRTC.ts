import { useRef, useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Participant {
  odic: string;
  stream?: MediaStream;
  connection?: RTCPeerConnection;
}

interface GroupWebRTCConfig {
  roomId: string;
  localUserId: string;
  onParticipantJoined: (userId: string, stream: MediaStream) => void;
  onParticipantLeft: (userId: string) => void;
}

const ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
];

export function useGroupWebRTC() {
  const localStreamRef = useRef<MediaStream | null>(null);
  const peerConnectionsRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const configRef = useRef<GroupWebRTCConfig | null>(null);
  const [participants, setParticipants] = useState<Map<string, MediaStream>>(new Map());
  const [isConnected, setIsConnected] = useState(false);
  const { toast } = useToast();

  const cleanup = useCallback(() => {
    console.log('[GroupWebRTC] Cleaning up...');
    
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
      localStreamRef.current = null;
    }
    
    peerConnectionsRef.current.forEach((pc) => {
      pc.close();
    });
    peerConnectionsRef.current.clear();
    
    if (channelRef.current) {
      supabase.removeChannel(channelRef.current);
      channelRef.current = null;
    }
    
    setParticipants(new Map());
    setIsConnected(false);
  }, []);

  const sendSignal = useCallback(async (type: string, payload: any, targetUserId?: string) => {
    if (!channelRef.current || !configRef.current) return;
    
    console.log(`[GroupWebRTC] Sending signal: ${type} to ${targetUserId || 'all'}`);
    
    await channelRef.current.send({
      type: 'broadcast',
      event: 'group-webrtc-signal',
      payload: {
        type,
        data: payload,
        from: configRef.current.localUserId,
        to: targetUserId,
        roomId: configRef.current.roomId,
      }
    });
  }, []);

  const createPeerConnection = useCallback((remoteUserId: string): RTCPeerConnection => {
    console.log(`[GroupWebRTC] Creating peer connection for: ${remoteUserId}`);
    
    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    
    // Add local tracks
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => {
        pc.addTrack(track, localStreamRef.current!);
      });
    }
    
    // Handle remote stream
    pc.ontrack = (event) => {
      console.log(`[GroupWebRTC] Received track from: ${remoteUserId}`);
      if (event.streams[0]) {
        setParticipants(prev => {
          const updated = new Map(prev);
          updated.set(remoteUserId, event.streams[0]);
          return updated;
        });
        configRef.current?.onParticipantJoined(remoteUserId, event.streams[0]);
      }
    };
    
    // Handle ICE candidates
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        sendSignal('ice-candidate', event.candidate.toJSON(), remoteUserId);
      }
    };
    
    pc.onconnectionstatechange = () => {
      console.log(`[GroupWebRTC] Connection state with ${remoteUserId}:`, pc.connectionState);
      if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
        handleParticipantLeft(remoteUserId);
      }
    };
    
    peerConnectionsRef.current.set(remoteUserId, pc);
    return pc;
  }, [sendSignal]);

  const handleParticipantLeft = useCallback((userId: string) => {
    console.log(`[GroupWebRTC] Participant left: ${userId}`);
    
    const pc = peerConnectionsRef.current.get(userId);
    if (pc) {
      pc.close();
      peerConnectionsRef.current.delete(userId);
    }
    
    setParticipants(prev => {
      const updated = new Map(prev);
      updated.delete(userId);
      return updated;
    });
    
    configRef.current?.onParticipantLeft(userId);
  }, []);

  const handleSignal = useCallback(async (signal: any) => {
    if (!configRef.current) return;
    if (signal.from === configRef.current.localUserId) return;
    if (signal.to && signal.to !== configRef.current.localUserId) return;

    console.log(`[GroupWebRTC] Received signal: ${signal.type} from ${signal.from}`);

    try {
      switch (signal.type) {
        case 'join': {
          // New participant joined, create offer for them
          const pc = createPeerConnection(signal.from);
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          await sendSignal('offer', offer, signal.from);
          break;
        }
        
        case 'offer': {
          let pc = peerConnectionsRef.current.get(signal.from);
          if (!pc) {
            pc = createPeerConnection(signal.from);
          }
          await pc.setRemoteDescription(new RTCSessionDescription(signal.data));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          await sendSignal('answer', answer, signal.from);
          break;
        }
        
        case 'answer': {
          const pc = peerConnectionsRef.current.get(signal.from);
          if (pc) {
            await pc.setRemoteDescription(new RTCSessionDescription(signal.data));
          }
          break;
        }
        
        case 'ice-candidate': {
          const pc = peerConnectionsRef.current.get(signal.from);
          if (pc && signal.data) {
            await pc.addIceCandidate(new RTCIceCandidate(signal.data));
          }
          break;
        }
        
        case 'leave': {
          handleParticipantLeft(signal.from);
          break;
        }
      }
    } catch (error) {
      console.error('[GroupWebRTC] Signal handling error:', error);
    }
  }, [createPeerConnection, sendSignal, handleParticipantLeft]);

  const startLocalStream = useCallback(async (video: boolean = true) => {
    try {
      console.log('[GroupWebRTC] Starting local stream...');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: video ? { facingMode: 'user', width: 640, height: 480 } : false,
        audio: true
      });
      localStreamRef.current = stream;
      console.log('[GroupWebRTC] Local stream started');
      return stream;
    } catch (error) {
      console.error('[GroupWebRTC] Media access error:', error);
      toast({
        title: "Camera/Microphone Access Required",
        description: "Please allow access to your camera and microphone.",
        variant: "destructive"
      });
      throw error;
    }
  }, [toast]);

  const joinRoom = useCallback(async (config: GroupWebRTCConfig) => {
    cleanup();
    configRef.current = config;
    
    try {
      // Start local stream
      await startLocalStream(true);
      
      // Setup signaling channel
      const channel = supabase.channel(`video-room-${config.roomId}`, {
        config: { broadcast: { self: false } }
      });

      channel.on('broadcast', { event: 'group-webrtc-signal' }, ({ payload }) => {
        handleSignal(payload);
      });

      await channel.subscribe((status) => {
        console.log('[GroupWebRTC] Channel status:', status);
        if (status === 'SUBSCRIBED') {
          setIsConnected(true);
          // Announce that we've joined
          sendSignal('join', { userId: config.localUserId });
        }
      });

      channelRef.current = channel;
      
    } catch (error) {
      console.error('[GroupWebRTC] Join room error:', error);
      cleanup();
      throw error;
    }
  }, [cleanup, startLocalStream, handleSignal, sendSignal]);

  const leaveRoom = useCallback(async () => {
    if (configRef.current && channelRef.current) {
      await sendSignal('leave', { userId: configRef.current.localUserId });
    }
    cleanup();
  }, [cleanup, sendSignal]);

  const toggleVideo = useCallback((enabled: boolean) => {
    if (localStreamRef.current) {
      localStreamRef.current.getVideoTracks().forEach(track => {
        track.enabled = enabled;
      });
    }
  }, []);

  const toggleAudio = useCallback((enabled: boolean) => {
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach(track => {
        track.enabled = enabled;
      });
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return {
    localStream: localStreamRef.current,
    localStreamRef,
    participants,
    isConnected,
    joinRoom,
    leaveRoom,
    cleanup,
    toggleVideo,
    toggleAudio,
    startLocalStream,
  };
}
