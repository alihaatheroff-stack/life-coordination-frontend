import { Card } from "@/components/ui/card";
import { UserCircle, Briefcase, Users, Heart } from "lucide-react";

interface RoleSelectionProps {
  onRoleSelect: (role: string) => void;
}

export const RoleSelection = ({ onRoleSelect }: RoleSelectionProps) => {
  const roles = [
    {
      id: 'believer',
      title: 'Believer',
      description: 'Faith-based life coordination and spiritual growth',
      icon: Heart,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'non_believer',
      title: 'Non-Believer',
      description: 'Personal development and life balance guidance',
      icon: UserCircle,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'professional',
      title: 'Professional/Service Provider',
      description: 'Offer services and connect with clients',
      icon: Briefcase,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'client',
      title: 'Client/Seeker',
      description: 'Find professionals and services',
      icon: Users,
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Welcome to Life Coordination</h2>
        <p className="text-muted-foreground">Choose your journey path to get started</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <Card
              key={role.id}
              className="p-6 cursor-pointer transition-all hover:scale-105 hover:shadow-lg"
              onClick={() => onRoleSelect(role.id)}
            >
              <div className="space-y-4">
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${role.color} flex items-center justify-center`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{role.title}</h3>
                  <p className="text-sm text-muted-foreground">{role.description}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="text-center">
        <button
          onClick={() => onRoleSelect('guest')}
          className="text-sm text-muted-foreground hover:underline"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
};