import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Shield, Users, FileCheck, TrendingUp, Lock, Clock } from "lucide-react";

const CivicCore = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/95 via-cyan-900/90 to-indigo-900/95" />
        
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <div className="flex justify-center mb-6">
            <Shield className="w-24 h-24 text-cyan-400" />
          </div>
          
          <h1 className="text-7xl font-bold mb-6">CivicCore</h1>
          <p className="text-3xl mb-4 font-semibold">Sovereign Voting & Decision-Making</p>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
            Secure, transparent elections and polls for teams, organizations, and communities - built on verified identity
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-cyan-500 hover:bg-cyan-600 text-white text-lg px-8 py-6"
              onClick={() => navigate("/vote")}
            >
              View Active Ballots
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6"
              onClick={() => navigate("/vote/create")}
            >
              Create Ballot
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-indigo-900">
              Built for Integrity
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every feature designed to ensure fair, transparent, and secure decision-making
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Verified Identity */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-8 border-2 border-indigo-200">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-indigo-900">ID Verified Voting</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every vote cast by a verified LC member. Eliminates fraud, duplicate votes, and ensures one person = one vote.
              </p>
            </div>

            {/* Multiple Vote Types */}
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-2xl p-8 border-2 border-cyan-200">
              <div className="w-16 h-16 bg-cyan-600 rounded-2xl flex items-center justify-center mb-6">
                <FileCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-cyan-900">Flexible Ballot Types</h3>
              <p className="text-muted-foreground leading-relaxed">
                Single-choice, multiple-choice, ranked-choice, and approval voting - choose the right tool for your decision.
              </p>
            </div>

            {/* Anonymous Options */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border-2 border-purple-200">
              <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-purple-900">Privacy Controls</h3>
              <p className="text-muted-foreground leading-relaxed">
                Choose anonymous or public voting. See who participated without exposing how they voted.
              </p>
            </div>

            {/* Real-Time Results */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border-2 border-green-200">
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-green-900">Live Results</h3>
              <p className="text-muted-foreground leading-relaxed">
                Optional real-time results dashboard or hide results until voting closes - you control transparency.
              </p>
            </div>

            {/* Group Integration */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 border-2 border-orange-200">
              <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-orange-900">Group-Based Access</h3>
              <p className="text-muted-foreground leading-relaxed">
                Create ballots for specific LC Groups, teams, or all verified members - perfect for organizations.
              </p>
            </div>

            {/* Audit Trails */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-8 border-2 border-indigo-200">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-indigo-900">Tamper-Proof Audit</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every vote cryptographically signed and timestamped. Complete audit trail for transparency and accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-indigo-900 via-cyan-900 to-indigo-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-20 h-20 mx-auto mb-8 text-cyan-400" />
          <h2 className="text-5xl font-bold mb-6">Trusted Decision-Making</h2>
          <p className="text-2xl mb-8 opacity-90 leading-relaxed">
            No data mining. No advertising. Just secure, transparent governance for your community.
          </p>
          <Button 
            size="lg" 
            className="bg-cyan-500 hover:bg-cyan-600 text-white text-xl px-12 py-7"
            onClick={() => navigate("/vote/create")}
          >
            Create Your First Ballot
          </Button>
        </div>
      </section>
    </div>
  );
};

export default CivicCore;