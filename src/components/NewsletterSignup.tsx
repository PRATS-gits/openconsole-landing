import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Mail, ArrowRight, Sparkles } from 'lucide-react';

export const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="bg-gradient-to-r from-green-500/20 to-emerald-600/20 rounded-2xl p-8 border border-green-500/30 backdrop-blur-sm text-center animate-fade-in-up">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Welcome to OpenConsole!</h3>
        <p className="text-green-200 mb-4">
          Thanks for joining our early access program. You'll be the first to know when we launch!
        </p>
        <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
          <Sparkles className="w-3 h-3 mr-1" />
          Early Access Member
        </Badge>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all duration-500 group">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
          <Mail className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors duration-300">
          Get Early Access
        </h3>
        <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
          Be among the first to experience the future of cloud management. 
          Join our early access program and shape the platform with us.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 focus:ring-blue-400/25 backdrop-blur-sm"
            required
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 group/btn"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Joining...
              </>
            ) : (
              <>
                Join Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
              </>
            )}
          </Button>
        </div>
        
        <div className="flex items-center justify-center text-xs text-gray-400 space-x-4">
          <div className="flex items-center">
            <CheckCircle className="w-3 h-3 mr-1 text-green-400" />
            No spam, ever
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-3 h-3 mr-1 text-green-400" />
            Unsubscribe anytime
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-3 h-3 mr-1 text-green-400" />
            Early access perks
          </div>
        </div>
      </form>

      {/* Benefits list */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10 group-hover:bg-white/10 transition-all duration-300">
          <div className="text-blue-400 font-semibold">30-Day Free Trial</div>
          <div className="text-gray-400">Full platform access</div>
        </div>
        <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10 group-hover:bg-white/10 transition-all duration-300">
          <div className="text-purple-400 font-semibold">Exclusive Features</div>
          <div className="text-gray-400">Beta access to new tools</div>
        </div>
        <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10 group-hover:bg-white/10 transition-all duration-300">
          <div className="text-green-400 font-semibold">Priority Support</div>
          <div className="text-gray-400">Direct access to our team</div>
        </div>
      </div>
    </div>
  );
};
