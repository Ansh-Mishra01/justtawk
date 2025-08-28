'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronRight, Loader2, Mail, Phone } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('phone');
  const [identity, setIdentity] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = () => {
    setIsLoading(true);
    // Simulate sending OTP
    setTimeout(() => {
      setOtpSent(true);
      setIsLoading(false);
    }, 1500);
  };

  const handleLogin = () => {
    setIsLoading(true);
    // Simulate OTP verification and persist auth state
    setTimeout(() => {
      localStorage.setItem('justtawk-auth-status', 'true');
      router.push('/login/basic-info');
    }, 1500);
  };

  return (
    <div className="p-4 flex flex-col items-center justify-center min-h-full">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">Welcome Back</CardTitle>
          <CardDescription>Login to manage your call centre</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!otpSent ? (
            <div className="space-y-4">
               <div className="grid grid-cols-2 gap-2">
                 <Button variant={loginMethod === 'phone' ? 'default' : 'outline'} onClick={() => setLoginMethod('phone')}>
                    <Phone className="mr-2"/> Phone
                 </Button>
                  <Button variant={loginMethod === 'email' ? 'default' : 'outline'} onClick={() => setLoginMethod('email')}>
                    <Mail className="mr-2"/> Email
                 </Button>
               </div>
              <div>
                <Label htmlFor={loginMethod}>{loginMethod === 'phone' ? 'Mobile Number' : 'Email Address'}</Label>
                <Input
                  id={loginMethod}
                  type={loginMethod === 'email' ? 'email' : 'tel'}
                  placeholder={loginMethod === 'phone' ? '+91 98765 43210' : 'you@example.com'}
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <Button onClick={handleSendOtp} className="w-full font-bold" disabled={isLoading || identity.length < 5}>
                {isLoading ? <Loader2 className="animate-spin" /> : 'Send OTP'}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label htmlFor="otp">Enter OTP</Label>
                <p className="text-sm text-muted-foreground mb-2">An OTP has been sent to {identity}</p>
                <Input
                  id="otp"
                  type="text"
                  placeholder="_ _ _ _ _ _"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  disabled={isLoading}
                  maxLength={6}
                  className="text-center tracking-[0.5em]"
                />
              </div>
              <Button onClick={handleLogin} className="w-full font-bold" disabled={isLoading || otp.length < 6}>
                 {isLoading ? <Loader2 className="animate-spin" /> : <>Login <ChevronRight /></>}
              </Button>
               <Button variant="link" size="sm" onClick={() => { setOtpSent(false); setOtp('')}}>
                Back
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
