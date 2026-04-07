import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useState } from "react";
import { Copy, Check, AlertCircle, Smartphone, MessageSquare } from "lucide-react";

export default function TwoFactorAuth() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("totp");
  const [showQRModal, setShowQRModal] = useState(false);
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showPhoneVerification, setShowPhoneVerification] = useState(false);

  // Mock QR code and backup codes
  const qrCodeUrl = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=otpauth://totp/MurphApp:user@example.com?secret=JBSWY3DPEBLW64TMMQ======&issuer=MurphApp";
  const backupCodes = [
    "1234-5678-9012",
    "2345-6789-0123",
    "3456-7890-1234",
    "4567-8901-2345",
    "5678-9012-3456",
    "6789-0123-4567",
    "7890-1234-5678",
    "8901-2345-6789",
    "9012-3456-7890",
    "0123-4567-8901",
  ];

  const handleCopyBackupCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Backup code copied to clipboard");
  };

  const handleEnableTOTP = () => {
    if (!verificationCode || verificationCode.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }
    toast.success("Two-Factor Authentication enabled successfully!");
    setShowQRModal(false);
    setShowBackupCodes(true);
  };

  const handleEnableSMS = () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error("Please enter a valid phone number");
      return;
    }
    setShowPhoneVerification(true);
    toast.info("Verification code sent to your phone");
  };

  const handleVerifyPhone = () => {
    if (!verificationCode || verificationCode.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }
    toast.success("SMS Two-Factor Authentication enabled successfully!");
    setShowPhoneVerification(false);
    setPhoneNumber("");
    setVerificationCode("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Two-Factor Authentication</h1>
          <p className="text-gray-600 dark:text-gray-400">Secure your account with an additional layer of protection</p>
        </div>

        {/* Status Card */}
        <Card className="p-6 mb-8 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900 dark:to-amber-800 border-0">
          <div className="flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Enhance Your Security</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Two-factor authentication adds an extra layer of security to your account. Even if someone has your password, they won't be able to access your account without the second factor.
              </p>
            </div>
          </div>
        </Card>

        {/* Authentication Methods */}
        <Card className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="totp" className="flex items-center gap-2">
                <Smartphone className="h-4 w-4" />
                Authenticator App
              </TabsTrigger>
              <TabsTrigger value="sms" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                SMS
              </TabsTrigger>
            </TabsList>

            {/* TOTP Tab */}
            <TabsContent value="totp" className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Authenticator App Setup</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                  Use an authenticator app like Google Authenticator, Microsoft Authenticator, or Authy to generate time-based codes.
                </p>

                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-4">Step 1: Scan QR Code</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Open your authenticator app and scan this QR code:
                    </p>
                    <Button onClick={() => setShowQRModal(true)} className="w-full">
                      Show QR Code
                    </Button>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-4">Step 2: Verify Code</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Enter the 6-digit code from your authenticator app:
                    </p>
                    <Input
                      placeholder="000000"
                      maxLength={6}
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ""))}
                      className="mb-4"
                    />
                    <Button onClick={handleEnableTOTP} className="w-full" disabled={verificationCode.length !== 6}>
                      Enable Authenticator App
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* SMS Tab */}
            <TabsContent value="sms" className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">SMS Setup</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                  Receive verification codes via SMS to your phone number.
                </p>

                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-4">Enter Phone Number</h4>
                    <Label htmlFor="phone" className="text-sm font-medium">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      placeholder="+1 (555) 123-4567"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="mt-2 mb-4"
                    />
                    <Button onClick={handleEnableSMS} className="w-full" disabled={phoneNumber.length < 10}>
                      Send Verification Code
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Backup Codes Info */}
        <Card className="p-6 mt-8 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-0">
          <h3 className="font-bold text-gray-900 dark:text-white mb-2">Save Your Backup Codes</h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
            Keep these backup codes in a safe place. You can use them to access your account if you lose access to your authenticator app or phone.
          </p>
        </Card>
      </div>

      {/* QR Code Modal */}
      <Dialog open={showQRModal} onOpenChange={setShowQRModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Scan QR Code</DialogTitle>
            <DialogDescription>
              Use your authenticator app to scan this QR code
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-center py-6">
            <img src={qrCodeUrl} alt="QR Code" className="w-64 h-64" />
          </div>

          <p className="text-xs text-center text-gray-500 dark:text-gray-400">
            If you can't scan, enter this key manually: JBSWY3DPEBLW64TMMQ======
          </p>
        </DialogContent>
      </Dialog>

      {/* Backup Codes Modal */}
      <Dialog open={showBackupCodes} onOpenChange={setShowBackupCodes}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Save Your Backup Codes</DialogTitle>
            <DialogDescription>
              Store these codes in a safe place. You'll need one if you lose access to your authenticator.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {backupCodes.map((code, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                onClick={() => handleCopyBackupCode(code)}
              >
                <code className="font-mono text-sm font-medium text-gray-900 dark:text-white">{code}</code>
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 text-gray-500" />
                )}
              </div>
            ))}
          </div>

          <Button onClick={() => setShowBackupCodes(false)} className="w-full">
            I've Saved My Codes
          </Button>
        </DialogContent>
      </Dialog>

      {/* Phone Verification Modal */}
      <Dialog open={showPhoneVerification} onOpenChange={setShowPhoneVerification}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify Phone Number</DialogTitle>
            <DialogDescription>
              Enter the 6-digit code sent to {phoneNumber}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              placeholder="000000"
              maxLength={6}
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ""))}
            />

            <div className="flex gap-2">
              <Button onClick={() => setShowPhoneVerification(false)} variant="outline" className="flex-1">
                Cancel
              </Button>
              <Button
                onClick={handleVerifyPhone}
                className="flex-1"
                disabled={verificationCode.length !== 6}
              >
                Verify & Enable
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
