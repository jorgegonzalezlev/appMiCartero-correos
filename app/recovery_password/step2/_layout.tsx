import { useRouter, useLocalSearchParams } from 'expo-router';
import React, { useState, useEffect } from 'react';
import RecoveryStep2Screen from './index';

export default function RecoveryStep2Layout() {
  const { email, name, lastName, rut } = useLocalSearchParams<{ email: string, name: string, lastName: string, rut: string }>();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [infoAccepted, setInfoAccepted] = useState(false);

  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [doPasswordsMatch, setDoPasswordsMatch] = useState(false);

  useEffect(() => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const noSpecialChars = /^[a-zA-Z0-9]*$/.test(password);

    setIsPasswordValid(minLength && hasUpperCase && hasLowerCase && hasNumber && noSpecialChars);
  }, [password]);

  useEffect(() => {
    setDoPasswordsMatch(password === confirmPassword && confirmPassword.length > 0);
  }, [password, confirmPassword]);

  const router = useRouter();
  const backScreen = () => {
    router.back();
  };
  const continueScreen = () => {
    router.push('/recovery_password/step3');
  };

  const isContinueDisabled = !isPasswordValid || !doPasswordsMatch || !termsAccepted;

  return (
    <RecoveryStep2Screen
      onBack={backScreen}
      onContinue={continueScreen}
      email={email}
      name={name}
      lastName={lastName}
      rut={rut}
      password={password}
      setPassword={setPassword}
      confirmPassword={confirmPassword}
      setConfirmPassword={setConfirmPassword}
      termsAccepted={termsAccepted}
      setTermsAccepted={setTermsAccepted}
      infoAccepted={infoAccepted}
      setInfoAccepted={setInfoAccepted}
      isPasswordValid={isPasswordValid}
      doPasswordsMatch={doPasswordsMatch}
      isContinueDisabled={isContinueDisabled}
    />
  );
}

