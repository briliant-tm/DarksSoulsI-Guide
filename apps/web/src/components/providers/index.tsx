'use client';

import React, { ReactNode } from 'react';
import { ClientThemeProvider } from './theme-provider';
import { QueryProvider } from './query-provider';
import { AuthProvider } from '@/contexts/AuthContext';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps): JSX.Element {
  return (
    <AuthProvider>
      <ClientThemeProvider>
        <QueryProvider>{children}</QueryProvider>
      </ClientThemeProvider>
    </AuthProvider>
  );
}
