// lib/backend/otp-store.ts
// Shared OTP store for development
// In production, use Redis or a proper cache solution

interface OTPData {
  otp: string;
  expiresAt: Date;
}

class OTPStore {
  private store = new Map<string, OTPData>();

  set(email: string, otp: string, expiresAt: Date) {
    this.store.set(email, { otp, expiresAt });
    console.log(`📝 OTP stored for ${email}: ${otp} (expires: ${expiresAt.toISOString()})`);
  }

  get(email: string): OTPData | undefined {
    const data = this.store.get(email);
    console.log(`🔍 OTP lookup for ${email}:`, data ? `Found (${data.otp})` : 'Not found');
    return data;
  }

  delete(email: string) {
    const deleted = this.store.delete(email);
    console.log(`🗑️  OTP deleted for ${email}:`, deleted ? 'Success' : 'Not found');
    return deleted;
  }

  has(email: string): boolean {
    return this.store.has(email);
  }
}

// Export singleton instance
export const otpStore = new OTPStore();
