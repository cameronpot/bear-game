'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface EmailCaptureModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EmailCaptureModal({ open, onOpenChange }: EmailCaptureModalProps) {
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'email' | 'verify' | 'success'>('email')
  const [verificationCode, setVerificationCode] = useState('')

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    // TODO: Call API to send verification code
    setStep('verify')
  }

  const handleVerificationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!verificationCode) return

    // TODO: Call API to verify code
    setStep('success')
    setTimeout(() => {
      onOpenChange(false)
      // Redirect to game
      window.location.href = '/play'
    }, 2000)
  }

  const resetModal = () => {
    setStep('email')
    setEmail('')
    setVerificationCode('')
  }

  return (
    <Dialog open={open} onOpenChange={(open) => {
      onOpenChange(open)
      if (!open) resetModal()
    }}>
      <DialogContent className="sm:max-w-md bg-forest-800 border-amber-500/20">
        {step === 'email' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <DialogHeader>
              <DialogTitle className="text-amber-300">🐻 Join the Challenge!</DialogTitle>
              <DialogDescription className="text-amber-100">
                Enter your email to start playing and compete for exclusive rewards.
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleEmailSubmit} className="space-y-4 py-4">
              <div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-forest-700 border border-forest-600 rounded-md text-amber-100 placeholder-amber-200/50 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="consent"
                  className="rounded border-forest-600"
                  required
                />
                <label htmlFor="consent" className="text-sm text-amber-200">
                  I agree to receive game updates and exclusive offers
                </label>
              </div>
            </form>

            <DialogFooter>
              <Button 
                onClick={handleEmailSubmit}
                className="w-full bg-amber-500 hover:bg-amber-600 text-forest-900"
                disabled={!email}
              >
                Send Verification Code
              </Button>
            </DialogFooter>
          </motion.div>
        )}

        {step === 'verify' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <DialogHeader>
              <DialogTitle className="text-amber-300">📧 Check Your Email</DialogTitle>
              <DialogDescription className="text-amber-100">
                We sent a 6-digit code to {email}. Enter it below to verify your account.
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleVerificationSubmit} className="space-y-4 py-4">
              <div>
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  className="w-full px-3 py-2 bg-forest-700 border border-forest-600 rounded-md text-amber-100 placeholder-amber-200/50 focus:outline-none focus:border-amber-500 text-center text-lg tracking-widest"
                  maxLength={6}
                  required
                />
              </div>
            </form>

            <DialogFooter className="space-x-2">
              <Button 
                variant="outline"
                onClick={() => setStep('email')}
                className="border-forest-600 text-amber-200 hover:bg-forest-700"
              >
                Back
              </Button>
              <Button 
                onClick={handleVerificationSubmit}
                className="bg-amber-500 hover:bg-amber-600 text-forest-900"
                disabled={verificationCode.length !== 6}
              >
                Verify & Play
              </Button>
            </DialogFooter>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center py-8"
          >
            <div className="text-6xl mb-4">🎉</div>
            <DialogTitle className="text-amber-300 mb-2">Welcome to the Challenge!</DialogTitle>
            <DialogDescription className="text-amber-100">
              Your email is verified. Redirecting to the game...
            </DialogDescription>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  )
}
