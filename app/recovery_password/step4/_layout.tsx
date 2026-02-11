import { Stack, useRouter } from 'expo-router';
import React from 'react';
import RecoveryStep4Screen from './index';

export default function RecoveryStep3Layout() {
  const router = useRouter();
  const continueScreen = () => {
    router.push('/login');
  };
  return <RecoveryStep4Screen onContinue={continueScreen} />;
}
