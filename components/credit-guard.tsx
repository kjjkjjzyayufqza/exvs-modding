'use client';
import { useEffect } from 'react';
import { guardCredit } from '@/lib/credit-guard';

// The bundled copy of the guard. It keeps working when the inline script is stripped from a page.
export function CreditGuard() {
  useEffect(() => guardCredit(process.env.CREDIT_SEAL!), []);
  return null;
}
