import { useRef, useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface WebRTCConfig {
  sessionId: string;
  localUserId: string;
  remoteUserId: string;
  isInitiator: boolean;
  onRemoteStream: (stream: MediaStream) => void;
  onConnectionStateChange: (state: RTCPeerConnectionState) => void;
}

const ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
];

export function useWebRTC() {
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const [connectionState, setConnectionState] = useState<RTCPeerConnectionState>('new');
  const configRef = useRef<WebRTCConfig | null>(null);
  const { toast } = useToast();

  const cleanup = useCallback(() => {
    console.log('[WebRTC] Cleaning up...');
    
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
      localStreamRef.current = null;
    }
    
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    
    if (channelRef.current) {
      supabase.removeChannel(channelRef.current);
      channelRef.current = null;
    }
    
    setConnectionState('new');
  }, []);

  const sendSignal = useCallback(async (type: string, payload: any) => {
    if (!channelRef.current || !configRef.current) return;
    
    console.log(`[WebRTC] Sending signal: ${type}`);
    
    await channelRef.current.send({
      type: 'broadcast',
      event: 'webrtc-signal',
      payload: {
        type,
        data: payload,
        from: configRef.current.localUserId,
        to: configRef.current.remoteUserId,
      }
    });
  }, []);

  const handleSignal = useCallback(async (signal: any) => {
    if (!peerConnectionRef.current || !configRef.current) return;
    if (signal.from === configRef.current.localUserId) return;
    if (signal.to !== configRef.current.localUserId) return;

    console.log(`[WebRTC] Received signal: ${signal.type}`);

    try {
      switch (signal.type) {
        case 'offer':
          await peerConnectionRef.current.setRemoteDescription(
            new RTCSessionDescription(signal.data)
          );
          const answer = await peerConnectionRef.current.createAnswer();
          await peerConnectionRef.current.setLocalDescription(answer);
          await sendSignal('answer', answer);
          break;

        case 'answer':
          await peerConnectionRef.current.setRemoteDescription(
            new RTCSessionDescription(signal.data)
          );
          break;

        case 'ice-candidate':
          if (signal.data) {
            await peerConnectionRef.current.addIceCandidate(
              new RTCIceCandidate(signal.data)
            );
          }
          break;
      }
    } catch (error) {
      console.error('[WebRTC] Signal handling error:', error);
    }
  }, [sendSignal]);

  const startLocalStream = useCallback(async (video: boolean = true) => {
    try {
      console.log('[WebRTC] Starting local stream...');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: video ? { facingMode: 'user', width: 640, height: 480 } : false,
        audio: true
      });
      localStreamRef.current = stream;
      console.log('[WebRTC] Local stream started');
      return stream;
    } catch (error) {
      console.error('[WebRTC] Media access error:', error);
      toast({
        title: "Camera/Microphone Access Required",
        description: "Please allow access to your camera and microphone.",
        variant: "destructive"
      });
      throw error;
    }
  }, [toast]);

  const initializePeerConnection = useCallback((config: WebRTCConfig) => {
    console.log('[WebRTC] Initializing peer connection...');
    configRef.current = config;

    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    peerConnectionRef.current = pc;

    // Add local tracks to connection
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => {
        console.log(`[WebRTC] Adding track: ${track.kind}`);
        pc.addTrack(track, localStreamRef.current!);
      });
    }

    // Handle remote stream
    pc.ontrack = (event) => {
      console.log('[WebRTC] Received remote track:', event.track.kind);
      if (event.streams[0]) {
        config.onRemoteStream(event.streams[0]);
      }
    };

    // Handle ICE candidates
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        console.log('[WebRTC] New ICE candidate');
        sendSignal('ice-candidate', event.candidate.toJSON());
      }
    };

    // Handle connection state changes
    pc.onconnectionstatechange = () => {
      console.log('[WebRTC] Connection state:', pc.connectionState);
      setConnectionState(pc.connectionState);
      config.onConnectionStateChange(pc.connectionState);
    };

    pc.oniceconnectionstatechange = () => {
      console.log('[WebRTC] ICE connection state:', pc.iceConnectionState);
    };

    return pc;
  }, [sendSignal]);

  const setupSignalingChannel = useCallback((sessionId: string) => {
    console.log('[WebRTC] Setting up signaling channel for session:', sessionId);
    
    const channel = supabase.channel(`webrtc-${sessionId}`, {
      config: { broadcast: { self: false } }
    });

    channel.on('broadcast', { event: 'webrtc-signal' }, ({ payload }) => {
      handleSignal(payload);
    });

    channel.subscribe((status) => {
      console.log('[WebRTC] Channel status:', status);
      if (status === 'SUBSCRIBED' && configRef.current?.isInitiator) {
        // Initiator creates and sends offer
        createOffer();
      }
    });

    channelRef.current = channel;
  }, [handleSignal]);

  const createOffer = useCallback(async () => {
    if (!peerConnectionRef.current) return;

    try {
      console.log('[WebRTC] Creating offer...');
      const offer = await peerConnectionRef.current.createOffer();
      await peerConnectionRef.current.setLocalDescription(offer);
      await sendSignal('offer', offer);
    } catch (error) {
      console.error('[WebRTC] Error creating offer:', error);
    }
  }, [sendSignal]);

  const connect = useCallback(async (config: WebRTCConfig) => {
    cleanup();
    
    try {
      // Start local stream first
      await startLocalStream(true);
      
      // Initialize peer connection
      initializePeerConnection(config);
      
      // Setup signaling
      setupSignalingChannel(config.sessionId);
      
    } catch (error) {
      console.error('[WebRTC] Connection error:', error);
      cleanup();
      throw error;
    }
  }, [cleanup, startLocalStream, initializePeerConnection, setupSignalingChannel]);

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
    connectionState,
    connect,
    cleanup,
    toggleVideo,
    toggleAudio,
    startLocalStream,
  };
}
