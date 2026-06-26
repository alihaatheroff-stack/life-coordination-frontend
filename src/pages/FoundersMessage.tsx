import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { 
  Cross, Sun, Flame, Heart, Shield, Eye, Users, 
  Sparkles, Crown, Star, ArrowRight, ChevronRight,
  BookOpen, Globe, Zap
} from "lucide-react";

export default function FoundersMessage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      {/* Header */}
      <div className="bg-[#1e3a5f] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <span className="font-bold text-sm uppercase tracking-wider whitespace-nowrap text-amber-400">
            Our Founders
          </span>
          <span className="text-white/30">|</span>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm truncate">
              The Father, The Son, and The Holy Spirit — The True Foundation
            </p>
          </div>
        </div>
      </div>

      {/* Nav Header */}
      <div className="bg-[#0f2137] border-b border-white/10 py-4 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center">
              <Crown className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Our Founders</h1>
          </div>
          <div className="hidden lg:flex items-center gap-6 text-white/80">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <Link to="/about-us" className="hover:text-amber-400 transition-colors">About Us</Link>
            <span className="text-amber-400">Founders</span>
            <Link to="/board-of-directors" className="hover:text-amber-400 transition-colors">B.O.D.</Link>
          </div>
          <Button 
            onClick={() => navigate("/register")}
            className="bg-amber-500 hover:bg-amber-600 text-white"
          >
            Join Us
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section - The Trinity */}
        <div className="text-center mb-16">
          <Badge className="mb-6 bg-amber-500/20 text-amber-400 border-amber-500/30 text-sm px-4 py-2">
            <Crown className="h-4 w-4 mr-2" />
            The Divine Foundation
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
            Our <span className="text-amber-400">True</span> Founders
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Jesus Network is founded not by man, but by the eternal Godhead — 
            Father, Son, and Holy Spirit. All glory belongs to Him alone.
          </p>
        </div>

        {/* The Trinity Cards - Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {/* God the Father */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 border-0 group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507692049790-de58290a4334?w=600')] bg-cover bg-center opacity-20" />
            <div className="relative p-8 h-[400px] flex flex-col">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6">
                <Crown className="h-10 w-10 text-white" />
              </div>
              <Badge className="w-fit mb-4 bg-white/20 text-white border-0">
                The Father
              </Badge>
              <h2 className="text-3xl font-bold text-white mb-4">God Almighty</h2>
              <p className="text-white/80 flex-1">
                The Creator of all things, the Alpha and Omega. Our Heavenly Father who loves us unconditionally 
                and sent His only Son for our salvation. The source of all wisdom, power, and grace.
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-white/60 text-sm italic">
                  "For God so loved the world that he gave his one and only Son..." — John 3:16
                </p>
              </div>
            </div>
          </Card>

          {/* Jesus Christ */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-rose-600 via-red-700 to-orange-800 border-0 group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600')] bg-cover bg-center opacity-20" />
            <div className="relative p-8 h-[400px] flex flex-col">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6">
                <Cross className="h-10 w-10 text-white" />
              </div>
              <Badge className="w-fit mb-4 bg-white/20 text-white border-0">
                The Son
              </Badge>
              <h2 className="text-3xl font-bold text-white mb-4">Jesus Christ</h2>
              <p className="text-white/80 flex-1">
                The Messiah, our Lord and Savior. He came to earth, lived a perfect life, died on the cross for our sins, 
                and rose again. Through Him, we have eternal life and direct access to the Father.
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-white/60 text-sm italic">
                  "I am the way, the truth, and the life. No one comes to the Father except through me." — John 14:6
                </p>
              </div>
            </div>
          </Card>

          {/* Holy Spirit */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 border-0 group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600')] bg-cover bg-center opacity-20" />
            <div className="relative p-8 h-[400px] flex flex-col">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6">
                <Flame className="h-10 w-10 text-white" />
              </div>
              <Badge className="w-fit mb-4 bg-white/20 text-white border-0">
                The Spirit
              </Badge>
              <h2 className="text-3xl font-bold text-white mb-4">Holy Spirit</h2>
              <p className="text-white/80 flex-1">
                The Comforter, our Guide and Counselor. He dwells within believers, empowers us for service, 
                convicts us of sin, and leads us into all truth. The active presence of God in our lives.
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-white/60 text-sm italic">
                  "But the Advocate, the Holy Spirit... will teach you all things." — John 14:26
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Why We Remain Discreet */}
        <Card className="bg-[#1e3a5f]/50 border-white/10 p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Eye className="h-6 w-6 text-amber-400" />
            <h2 className="text-2xl font-bold text-white">Why We Remain Discreet</h2>
          </div>
          
          <p className="text-white/70 mb-8 max-w-3xl">
            Jesus Network deliberately keeps human founders anonymous. This is not about hiding — 
            it's about ensuring all glory, honor, and attention remains on God alone. 
            No personal recognition, no ego, no distraction from the true message.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { 
                icon: Shield, 
                title: "Divine Guidance", 
                desc: "Attention shifts to the Father — creating space for His direction",
                color: "text-sky-400"
              },
              { 
                icon: Eye, 
                title: "Removes Distraction", 
                desc: "Your spirit can reach God's presence more freely",
                color: "text-purple-400"
              },
              { 
                icon: Heart, 
                title: "Fosters Humility", 
                desc: "Prevents ego from clouding the message — focus on Jesus alone",
                color: "text-rose-400"
              },
              { 
                icon: Users, 
                title: "Genuine Engagement", 
                desc: "Community focuses on embodying His love and principles",
                color: "text-emerald-400"
              },
            ].map((item, idx) => (
              <Card key={idx} className="bg-white/5 border-white/10 p-5">
                <item.icon className={`h-8 w-8 ${item.color} mb-3`} />
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </Card>
            ))}
          </div>
        </Card>

        {/* Spiritual Impact */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="h-6 w-6 text-amber-400" />
            <h2 className="text-2xl font-bold text-white">The Spiritual Impact</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Focus on Jesus Alone",
                desc: "It's important to behave properly toward every person, regardless of who they might be. Different doctrines, one Savior.",
                color: "from-sky-500/20 to-sky-600/10",
                icon: Cross
              },
              {
                title: "Spirit Manifests Freely",
                desc: "May allow the Spirit of God in you to be more revealed, manifesting more freely as the guiding force in every interaction.",
                color: "from-emerald-500/20 to-emerald-600/10",
                icon: Flame
              },
              {
                title: "Promotes Love & Acceptance",
                desc: "Bullying and mistreating others are replaced with love. Profiling based on biases distracts from the true message we embrace.",
                color: "from-rose-500/20 to-rose-600/10",
                icon: Heart
              },
              {
                title: "Opens Spiritual Growth",
                desc: "Be more open to your spiritual growth and movement of the Holy Spirit, reaching out to the Spirit of God to work in you.",
                color: "from-purple-500/20 to-purple-600/10",
                icon: Zap
              },
            ].map((item, idx) => (
              <Card key={idx} className={`bg-gradient-to-br ${item.color} border-white/10 p-6`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/60 text-sm">{item.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Scripture Foundation */}
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/10 border-amber-500/20 p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="h-6 w-6 text-amber-400" />
            <h2 className="text-2xl font-bold text-white">Scriptural Foundation</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                verse: "Matthew 28:19",
                text: "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit."
              },
              {
                verse: "2 Corinthians 13:14",
                text: "The grace of the Lord Jesus Christ and the love of God and the fellowship of the Holy Spirit be with you all."
              },
              {
                verse: "1 John 5:7",
                text: "For there are three that bear witness in heaven: the Father, the Word, and the Holy Spirit; and these three are one."
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <Badge className="mb-3 bg-amber-500/20 text-amber-400 border-amber-500/30">
                  {item.verse}
                </Badge>
                <p className="text-white/80 text-sm italic leading-relaxed">"{item.text}"</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Transparency Note */}
        <Card className="bg-[#1e3a5f]/30 border-white/10 p-6 mb-12">
          <p className="text-white/50 text-sm italic text-center">
            If the human stewards behind this network ever decide to disclose their identities, 
            it will be because they either continued to feel isolated or faced undue criticism. 
            Until then, we remain discreet to honor God alone. All glory to the Father, Son, and Holy Spirit.
          </p>
        </Card>

        {/* CTA Section */}
        <div className="rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Together, Glorify God
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Support this mission and be part of creating a space where the Spirit of God 
            is explored with less distraction. Keep Him at the forefront of every interaction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-amber-600 hover:bg-white/90"
              onClick={() => navigate("/donations")}
            >
              <Heart className="mr-2 h-5 w-5" />
              Support This Mission
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate("/about-us")}
            >
              <ArrowRight className="mr-2 h-5 w-5" />
              Learn About Us
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#0f2137] border-t border-white/10 py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center text-white/50 text-sm">
          <p>© 2025 Jesus Network. Founded by the Father, Son, and Holy Spirit. All glory to God.</p>
        </div>
      </div>
    </div>
  );
}
