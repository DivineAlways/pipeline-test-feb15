import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { TrendingUp, Users, Shield, Zap, BarChart3, Lock } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur-sm fixed w-full z-50 bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                <TrendingUp className="size-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">CryptoHub</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#community" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Community
              </a>
              <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-sm">
                Sign In
              </Button>
              <Button className="text-sm">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Gradient */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-background -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.1),transparent_50%)] -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(6,182,212,0.08),transparent_50%)] -z-10" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <span className="size-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary">{'Join 50,000+ Active Traders'}</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">
              Master Crypto Trading{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Together
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
              {'Connect with expert traders, share strategies, and grow your portfolio in the most supportive crypto community.'}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-base px-8 h-12 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                Join the Community
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 h-12">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">$2.5B+</div>
                <div className="text-sm text-muted-foreground">Trading Volume</div>
              </div>
              <div className="text-center border-x border-border/50">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">50K+</div>
                <div className="text-sm text-muted-foreground">Active Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              {'Access powerful tools and insights designed to help you make smarter trading decisions.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature Cards */}
            <Card className="p-6 hover:shadow-lg transition-shadow border-border/50 bg-card">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Users className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Community</h3>
              <p className="text-muted-foreground leading-relaxed">
                {'Learn from experienced traders and share strategies in real-time discussions.'}
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow border-border/50 bg-card">
              <div className="size-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <BarChart3 className="size-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Advanced Analytics</h3>
              <p className="text-muted-foreground leading-relaxed">
                {'Track market trends with sophisticated charts and real-time data analysis tools.'}
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow border-border/50 bg-card">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Safe</h3>
              <p className="text-muted-foreground leading-relaxed">
                {'Bank-level security ensures your data and assets are always protected.'}
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow border-border/50 bg-card">
              <div className="size-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Zap className="size-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground leading-relaxed">
                {'Execute trades instantly with our optimized infrastructure and zero lag.'}
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow border-border/50 bg-card">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <TrendingUp className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Market Signals</h3>
              <p className="text-muted-foreground leading-relaxed">
                {'Get real-time alerts on market movements and trading opportunities.'}
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow border-border/50 bg-card">
              <div className="size-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Lock className="size-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Private Channels</h3>
              <p className="text-muted-foreground leading-relaxed">
                {'Join exclusive groups and access premium insights from top traders.'}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background -z-10" />
        
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Ready to Level Up Your Trading?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
            {'Join thousands of successful traders who trust CryptoHub for their trading journey. Get started today with no credit card required.'}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="text-base px-10 h-14 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
              Start Trading Now
            </Button>
            <Button size="lg" variant="outline" className="text-base px-10 h-14">
              Schedule a Demo
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-6">
            {'Free for 14 days. No credit card required. Cancel anytime.'}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="size-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">CryptoHub</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {'The most trusted crypto trading community for serious traders.'}
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Roadmap</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Compliance</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Licenses</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
            <p>{'© 2026 CryptoHub. All rights reserved.'}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
