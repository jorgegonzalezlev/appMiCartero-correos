import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import RecoveryStep3Screen from './index';

export default function RecoveryStep3Layout() {
  const [contador, setContador] = useState<number>(10);
  const [contadorActive, setContadorActive] = useState<boolean>(true);

  // Función para reiniciar el contador
  const resetContador = () => {
    setContador(60);
    setContadorActive(true);
  };

  React.useEffect(() => {
    if (!contadorActive) return;
    if (contador === 0) {
      setContadorActive(false);
      return;
    }
    const timer = setTimeout(() => {
      setContador((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [contador, contadorActive]);

  const router = useRouter();
  const backScreen = () => {
    router.back();
  };
  const continueScreen = () => {
    router.push('/recovery_password/step4');
  };
  return <RecoveryStep3Screen {...{ onBack: backScreen, onContinue: continueScreen, contador, resetContador }} />;
}
