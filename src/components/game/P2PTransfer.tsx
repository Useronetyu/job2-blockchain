import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { Send, ArrowRight, CheckCircle2, Loader2, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';

export const P2PTransfer = () => {
  const { playSuccess } = useSoundEffects();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [isTransferring, setIsTransferring] = useState(false);
  const [step, setStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const steps = [
    { label: 'Verifying on Blockchain...', icon: Loader2 },
    { label: 'Securing Funds...', icon: Shield },
    { label: 'Transfer Complete!', icon: CheckCircle2 },
  ];

  const handleTransfer = async () => {
    if (!recipient || !amount || parseFloat(amount) <= 0) return;

    setIsTransferring(true);
    setStep(0);

    // Simulate blockchain steps
    for (let i = 0; i < steps.length; i++) {
      setStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    playSuccess();
    setIsTransferring(false);
    setShowSuccess(true);
    setRecipient('');
    setAmount('');

    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <>
      <div className="premium-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-bronze">
            <Send className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">Transfer Assets</h3>
            <p className="text-sm text-muted-foreground">Send to any wallet</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">
              Recipient Address
            </label>
            <Input
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="min-h-[48px] bg-secondary border-0 rounded-xl"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">
              Amount
            </label>
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="min-h-[48px] bg-secondary border-0 rounded-xl"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleTransfer}
            disabled={!recipient || !amount}
            className={`w-full min-h-[48px] rounded-xl py-3 font-semibold transition-all flex items-center justify-center gap-2 ${
              recipient && amount
                ? 'gradient-premium text-primary-foreground shadow-card'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <span>Send</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>

      {/* Transfer Progress Modal */}
      <Dialog open={isTransferring} onOpenChange={() => {}}>
        <DialogContent className="glass-card max-w-sm">
          <div className="text-center py-4">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">
              Processing Transfer
            </h3>
            <div className="space-y-4">
              {steps.map((s, i) => {
                const Icon = s.icon;
                const isActive = step === i;
                const isComplete = step > i;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: isActive || isComplete ? 1 : 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      isComplete ? 'bg-green-100' : isActive ? 'gradient-bronze' : 'bg-muted'
                    }`}>
                      <Icon className={`h-5 w-5 ${
                        isComplete ? 'text-green-600' : isActive ? 'text-primary-foreground animate-spin' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <span className={`font-medium ${
                      isActive || isComplete ? 'text-foreground' : 'text-muted-foreground'
                    }`}>
                      {s.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-xl bg-green-100 px-6 py-3 shadow-elevated"
          >
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <span className="font-medium text-green-800">Transfer Successful!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
