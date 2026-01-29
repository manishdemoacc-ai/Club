import { Users, Network, Target, Zap, Shield, TrendingUp, Handshake, Lightbulb, Users2, Building2, Menu, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { useState, useEffect } from 'react';
import { ThemeProvider } from '@/app/components/ThemeProvider';
import { LoginDialog } from '@/app/components/LoginDialog';
import { UserProfile } from '@/app/components/UserProfile';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

interface User {
  name: string;
  email: string;
  avatar?: string;
  club?: string;
  loginMethod?: 'google' | 'github' | 'email';
}

function AppContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleJoinNetwork = () => {
    setLoginOpen(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/70 dark:bg-gray-950/70 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/50 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Network className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <span className="text-xl font-semibold text-gray-900 dark:text-white">Forgeit</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('how-it-works')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                How It Works
              </button>
              <button onClick={() => scrollToSection('features')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('use-cases')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Use Cases
              </button>
              
              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                )}
              </button>

              {user ? (
                <UserProfile user={user} onLogout={handleLogout} />
              ) : (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setLoginOpen(true)}
                  className="border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950"
                >
                  Login
                </Button>
              )}
              <Button 
                size="sm" 
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                onClick={handleJoinNetwork}
              >
                Join Network
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-900 dark:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200/50 dark:border-gray-800/50">
              <div className="flex flex-col gap-4">
                <button onClick={() => scrollToSection('how-it-works')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">
                  How It Works
                </button>
                <button onClick={() => scrollToSection('features')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">
                  Features
                </button>
                <button onClick={() => scrollToSection('use-cases')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">
                  Use Cases
                </button>
                
                <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-800">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Theme</span>
                  <button
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    {theme === 'dark' ? (
                      <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    ) : (
                      <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    )}
                  </button>
                </div>

                {user ? (
                  <UserProfile user={user} onLogout={handleLogout} />
                ) : (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setLoginOpen(true)}
                    className="w-full border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400"
                  >
                    Login
                  </Button>
                )}
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 w-full">Join Network</Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} onSuccess={handleLoginSuccess} />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
              <span className="text-sm text-blue-700 dark:text-blue-300">Building Connected Communities</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6 text-gray-900 dark:text-white tracking-tight">
              Connecting Clubs.<br />
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                Empowering Collaboration.
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              A unified networking platform bringing together club communities across Chennai. Connect with Rotaract, Entrepreneurship, Tech, Social, and Cultural clubs in one ecosystem.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-lg px-8 py-6 w-full sm:w-auto"
                onClick={handleJoinNetwork}
              >
                Join the Network
              </Button>
              <Button size="lg" variant="outline" className="border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 text-lg px-8 py-6 w-full sm:w-auto">
                Explore Connections
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">5+</div>
                <div className="text-gray-600 dark:text-gray-400">Club Categories</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">1000+</div>
                <div className="text-gray-600 dark:text-gray-400">Potential Members</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">∞</div>
                <div className="text-gray-600 dark:text-gray-400">Collaboration Opportunities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rest of sections will be added in next steps */}
      
      {/* Problem Statement Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl mb-4 text-gray-900 dark:text-white">The Challenge</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto dark:text-gray-400">
              Despite having vibrant club communities, we face critical barriers to collaboration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 border-2 border-gray-100 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-red-100 flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">Isolated Communities</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Clubs operate in silos, missing opportunities for cross-collaboration and shared impact
              </p>
            </Card>

            <Card className="p-8 border-2 border-gray-100 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-orange-100 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">Underutilized Skills</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Talented members remain invisible beyond their own clubs, limiting growth potential
              </p>
            </Card>

            <Card className="p-8 border-2 border-gray-100 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-yellow-100 flex items-center justify-center mb-6">
                <Network className="w-7 h-7 text-yellow-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">No Central Platform</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Without a unified system, networking happens inefficiently through scattered channels
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-6">
                <span className="text-sm">The Forgeit Solution</span>
              </div>
              <h2 className="text-4xl sm:text-5xl mb-6">One Platform.<br />Infinite Connections.</h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Forgeit brings together all club communities in Chennai into a single, intelligent networking ecosystem
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg mb-1">City-Level Network</h4>
                    <p className="text-blue-100">Connect with members across all clubs in one place</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg mb-1">Smart Matching</h4>
                    <p className="text-blue-100">Skill-based and need-based connections powered by intelligent filtering</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Handshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg mb-1">Direct Collaboration</h4>
                    <p className="text-blue-100">Find partners, volunteers, and co-founders instantly</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 rounded-2xl">
                  <div className="text-3xl mb-2">🎯</div>
                  <p className="text-sm">Rotaract Clubs</p>
                </Card>
                <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 rounded-2xl">
                  <div className="text-3xl mb-2">💡</div>
                  <p className="text-sm">Entrepreneurship</p>
                </Card>
                <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 rounded-2xl">
                  <div className="text-3xl mb-2">💻</div>
                  <p className="text-sm">Tech Communities</p>
                </Card>
                <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 rounded-2xl">
                  <div className="text-3xl mb-2">🤝</div>
                  <p className="text-sm">Social Impact</p>
                </Card>
                <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 rounded-2xl col-span-2">
                  <div className="text-3xl mb-2">🎨</div>
                  <p className="text-sm">Cultural Clubs</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl mb-4 text-gray-900">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get connected in four simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-8 bg-white border-2 border-gray-100 rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl mb-6">
                1
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Create Profile</h3>
              <p className="text-gray-600 leading-relaxed">
                Sign up and build your professional profile in minutes
              </p>
            </Card>

            <Card className="p-8 bg-white border-2 border-gray-100 rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl mb-6">
                2
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Select Club & Skills</h3>
              <p className="text-gray-600 leading-relaxed">
                Choose your clubs and showcase your unique skills
              </p>
            </Card>

            <Card className="p-8 bg-white border-2 border-gray-100 rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl mb-6">
                3
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Add Needs or Offers</h3>
              <p className="text-gray-600 leading-relaxed">
                Share what you're looking for or what you can contribute
              </p>
            </Card>

            <Card className="p-8 bg-white border-2 border-gray-100 rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl mb-6">
                4
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Discover & Connect</h3>
              <p className="text-gray-600 leading-relaxed">
                Find perfect matches and start collaborating instantly
              </p>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl mb-4 text-gray-900 dark:text-white">Platform Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto dark:text-gray-400">
              Everything you need to build meaningful connections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-8 border-2 border-blue-100 rounded-2xl hover:shadow-xl transition-all hover:border-blue-300">
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">Smart Search & Filters</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Find exactly who you need with advanced search and intelligent filtering
              </p>
            </Card>

            <Card className="p-8 border-2 border-purple-100 rounded-2xl hover:shadow-xl transition-all hover:border-purple-300">
              <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
                <Users2 className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">Cross-Club Collaboration</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Break down silos and work with members from different clubs
              </p>
            </Card>

            <Card className="p-8 border-2 border-green-100 rounded-2xl hover:shadow-xl transition-all hover:border-green-300">
              <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">Verified Members</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Connect confidently with verified club members and organizations
              </p>
            </Card>

            <Card className="p-8 border-2 border-orange-100 rounded-2xl hover:shadow-xl transition-all hover:border-orange-300">
              <div className="w-14 h-14 rounded-xl bg-orange-100 flex items-center justify-center mb-6">
                <Lightbulb className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">AI Recommendations</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Get smart suggestions for connections based on your needs (coming soon)
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl mb-4 text-gray-900">Real-World Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Forgeit transforms collaboration
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="p-8 bg-white rounded-2xl border-2 border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Event Organizers</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "I needed 50 volunteers for our social impact event. Through Forgeit, I connected with members from 3 different clubs who were passionate about the cause."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-sm">👤</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Priya, Rotaract President</p>
                  <p className="text-xs text-gray-500">Chennai College Network</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-white rounded-2xl border-2 border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Entrepreneurs</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "Finding a technical co-founder was impossible until I discovered Forgeit. I matched with a computer science student who shared my vision."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <span className="text-sm">👤</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Arjun, Startup Founder</p>
                  <p className="text-xs text-gray-500">E-Cell Member</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-white rounded-2xl border-2 border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-6">
                <Handshake className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Club Collaborations</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "Our tech club partnered with a social service club through Forgeit. We built an app for their NGO partners - a win-win collaboration."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-sm">👤</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Meera, Tech Club Lead</p>
                  <p className="text-xs text-gray-500">Anna University</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Smart City & Social Impact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-6">
              <span className="text-sm text-blue-700">Building Digital Infrastructure</span>
            </div>
            <h2 className="text-4xl sm:text-5xl mb-4 text-gray-900 dark:text-white">Smart City. Stronger Community.</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto dark:text-gray-400">
              Forgeit is more than a platform—it's the digital backbone for Chennai's social ecosystem
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-100 rounded-2xl">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">Digital Social Infrastructure</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Creating a robust network layer that enables seamless collaboration across the city
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-purple-50 to-white border-2 border-purple-100 rounded-2xl">
              <div className="w-14 h-14 rounded-xl bg-purple-600 flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">Stronger Ecosystem</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Amplifying the collective impact of clubs through connected collaboration
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-green-50 to-white border-2 border-green-100 rounded-2xl">
              <div className="w-14 h-14 rounded-xl bg-green-600 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900 dark:text-white">Future Ready</h3>
              <p className="text-gray-600 leading-relaxed dark:text-gray-400">
                Disaster response coordination and rapid community mobilization (coming soon)
              </p>
            </Card>
          </div>

          {/* Impact Stats */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-12 text-white">
            <div className="text-center mb-12">
              <h3 className="text-3xl mb-4">Imagine the Possibilities</h3>
              <p className="text-blue-100 text-lg">When clubs connect, communities thrive</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl mb-2">🌟</div>
                <p className="text-sm text-blue-100">Cross-pollination of ideas</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-2">⚡</div>
                <p className="text-sm text-blue-100">Faster problem solving</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-2">🤝</div>
                <p className="text-sm text-blue-100">Shared resources & expertise</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-2">🚀</div>
                <p className="text-sm text-blue-100">Accelerated social impact</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl sm:text-6xl mb-6 text-gray-900">
            Be Part of Chennai's<br />
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Connected Club Ecosystem
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of club members, organizers, and changemakers building a more connected future
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-12 py-7 w-full sm:w-auto shadow-lg">
              Get Started Now
            </Button>
            <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-12 py-7 w-full sm:w-auto">
              Learn More
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-600" />
              <span>Verified Members</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-600" />
              <span>Instant Connections</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Growing Community</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Network className="w-8 h-8 text-blue-400" />
                <span className="text-xl font-semibold">Forgeit</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-4">
                Connecting clubs and empowering collaboration across Chennai's vibrant community ecosystem.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Use Cases</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 Forgeit. Building connected communities.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}