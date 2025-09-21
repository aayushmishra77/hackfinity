import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Phone, Mail, CreditCard, User, Stethoscope, Shield, Eye, EyeOff } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (userData: { name: string; phone: string; role: 'user' | 'health-worker'; language: string }) => void;
}

export function AuthScreen({ onLogin }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [authMethod, setAuthMethod] = useState<'phone' | 'email' | 'govt-id'>('phone');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    govtId: '',
    password: '',
    role: 'user' as 'user' | 'health-worker',
    language: 'en',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication - in real app would validate with backend
    onLogin({
      name: formData.name || 'John Doe',
      phone: formData.phone || '+91 9876543210',
      role: formData.role,
      language: formData.language,
    });
  };

  const authMethods = [
    { key: 'phone', label: 'Phone OTP', icon: Phone, placeholder: '+91 9876543210' },
    { key: 'email', label: 'Email', icon: Mail, placeholder: 'your@email.com' },
    { key: 'govt-id', label: 'Govt. ID', icon: CreditCard, placeholder: 'Aadhar/Health ID' },
  ];

  return (
    <div className="min-h-screen p-6 lg:p-12 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md lg:max-w-lg"
      >
        <Card className="p-6 lg:p-8 backdrop-blur-sm bg-white/95 shadow-2xl border-0">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Shield className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
            </div>
            <h2 className="mb-2 text-2xl lg:text-3xl">Welcome Back</h2>
            <p className="text-gray-600 lg:text-lg">Sign in to continue your health journey</p>
          </motion.div>

          <Tabs value={isLogin ? 'login' : 'signup'} onValueChange={(value) => setIsLogin(value === 'login')}>
            <TabsList className="grid w-full grid-cols-2 mb-6 lg:mb-8">
              <TabsTrigger value="login" className="lg:text-lg lg:py-3">Login</TabsTrigger>
              <TabsTrigger value="signup" className="lg:text-lg lg:py-3">Sign Up</TabsTrigger>
            </TabsList>

            <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-8">
              <TabsContent value="login" className="space-y-4 lg:space-y-6">
                {/* Auth Method Selection */}
                <div className="space-y-3">
                  <Label className="lg:text-lg">Login Method</Label>
                  <div className="grid grid-cols-3 gap-2 lg:gap-3">
                    {authMethods.map((method) => {
                      const Icon = method.icon;
                      return (
                        <Button
                          key={method.key}
                          type="button"
                          variant={authMethod === method.key ? 'default' : 'outline'}
                          className={`p-3 lg:p-4 h-auto flex flex-col items-center space-y-1 lg:space-y-2 ${
                            authMethod === method.key
                              ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white'
                              : ''
                          }`}
                          onClick={() => setAuthMethod(method.key as 'phone' | 'email' | 'govt-id')}
                        >
                          <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                          <span className="text-xs lg:text-sm">{method.label}</span>
                        </Button>
                      );
                    })}
                  </div>
                </div>

                {/* Input based on auth method */}
                <div>
                  <Label className="lg:text-lg">
                    {authMethods.find(m => m.key === authMethod)?.label}
                  </Label>
                  <Input
                    type={authMethod === 'email' ? 'email' : 'text'}
                    placeholder={authMethods.find(m => m.key === authMethod)?.placeholder}
                    value={authMethod === 'phone' ? formData.phone : authMethod === 'email' ? formData.email : formData.govtId}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      [authMethod === 'phone' ? 'phone' : authMethod === 'email' ? 'email' : 'govtId']: e.target.value
                    }))}
                    className="mt-1 lg:mt-2 lg:h-12 lg:text-lg"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <Label className="lg:text-lg">Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                      className="mt-1 lg:mt-2 pr-10 lg:h-12 lg:text-lg"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4 lg:w-5 lg:h-5" /> : <Eye className="w-4 h-4 lg:w-5 lg:h-5" />}
                    </button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="signup" className="space-y-4 lg:space-y-6">
                {/* Name */}
                <div>
                  <Label className="lg:text-lg">Full Name</Label>
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="mt-1 lg:mt-2 lg:h-12 lg:text-lg"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <Label className="lg:text-lg">Phone Number</Label>
                  <Input
                    type="tel"
                    placeholder="+91 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="mt-1 lg:mt-2 lg:h-12 lg:text-lg"
                    required
                  />
                </div>

                {/* Role Selection */}
                <div>
                  <Label className="lg:text-lg">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData(prev => ({ ...prev, role: value as 'user' | 'health-worker' }))}>
                    <SelectTrigger className="mt-1 lg:mt-2 lg:h-12 lg:text-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4" />
                          <span>Patient/User</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="health-worker">
                        <div className="flex items-center space-x-2">
                          <Stethoscope className="w-4 h-4" />
                          <span>Health Worker (ASHA)</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Password */}
                <div>
                  <Label className="lg:text-lg">Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                      className="mt-1 lg:mt-2 pr-10 lg:h-12 lg:text-lg"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4 lg:w-5 lg:h-5" /> : <Eye className="w-4 h-4 lg:w-5 lg:h-5" />}
                    </button>
                  </div>
                </div>
              </TabsContent>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 py-3 lg:py-4 rounded-full shadow-lg text-lg"
                >
                  {isLogin ? 'Sign In' : 'Create Account'}
                </Button>
              </motion.div>

              {/* Additional options */}
              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm lg:text-base text-gray-600 hover:text-gray-800 transition-colors"
                >
                  {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                </button>
              </div>
            </form>
          </Tabs>
        </Card>
      </motion.div>
    </div>
  );
}