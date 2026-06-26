import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Video, MessageSquare, Users, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useVideoChatVerification } from '@/hooks/useVideoChatVerification';

export default function VideoChat() {
  const navigate = useNavigate();
  useVideoChatVerification();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Safe Connect</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Button variant="ghost">Meet New People</Button>
              <Button variant="ghost">Chat Rooms</Button>
              <Button variant="ghost">Video Rooms</Button>
            </nav>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => navigate('/auth')}>Sign In</Button>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white" onClick={() => navigate('/auth')}>
                Join Now
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Connect & Chat with
          <br />
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            People Worldwide
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Experience seamless video calls, join engaging chat rooms, and meet new people through our modern, secure platform designed for meaningful connections.
        </p>
        <div className="flex gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            onClick={() => navigate('/random-chat')}
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Meet New People
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate('/interests')}>
            <Users className="mr-2 h-5 w-5" />
            Explore Rooms
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4">
              <Video className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Random Video Chat</h3>
            <p className="text-muted-foreground">
              Connect instantly with strangers worldwide through secure video calls
            </p>
          </Card>

          <Card className="p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Chat Rooms</h3>
            <p className="text-muted-foreground">
              Join topic-based rooms and engage in meaningful conversations
            </p>
          </Card>

          <Card className="p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Group Video Rooms</h3>
            <p className="text-muted-foreground">
              Host or join group video calls with up to 12 participants
            </p>
          </Card>
        </div>
      </section>

      {/* 1v1 Chat Options */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-600">Random 1v1 Chat</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">Meet Someone New</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect instantly with one person from around the world. Choose your preferred chat style for a personal 1-on-1 conversation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold mb-3">1v1 Video Chat</h3>
            <p className="text-muted-foreground mb-6">
              Face-to-face conversation with one random person. See and hear each other in real-time for a personal connection.
            </p>
            <div className="flex gap-4 mb-6">
              <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">1-on-1</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">HD Video</span>
            </div>
            <Button 
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white"
              onClick={() => navigate('/random-chat/live?mode=video')}
            >
              Start Video Chat
            </Button>
          </Card>

          <Card className="p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold mb-3">1v1 Text Chat</h3>
            <p className="text-muted-foreground mb-6">
              Quick and easy messaging with one stranger. Perfect for casual, private conversations without video.
            </p>
            <div className="flex gap-4 mb-6">
              <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">Anonymous</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">Instant</span>
            </div>
            <Button 
              className="w-full"
              variant="outline"
              onClick={() => navigate('/random-chat/live?mode=text')}
            >
              Start Text Chat
            </Button>
          </Card>
        </div>

        <p className="text-center mt-8 text-muted-foreground">
          Want to chat with multiple people?{' '}
          <Button variant="link" className="p-0" onClick={() => navigate('/interests')}>
            Create a Room or Join a Room
          </Button>{' '}
          below for group conversations
        </p>
      </section>

      {/* Community Guidelines */}
      <section className="bg-purple-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Safe & Verified Community</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            All users are ID-verified for accountability. Be respectful, report inappropriate behavior, and enjoy genuine connections in a safe environment.
          </p>
        </div>
      </section>
    </div>
  );
}
