
import { useRouter, useLocalSearchParams } from 'expo-router';
import RecoveryStep1Screen from './index';
import { useEffect, useState } from 'react';
import { isValidEmail } from "@/common/functions/email_validate";
import { validateRut, formatRut } from '@/common/utils/rut';
import React from 'react';

export default function RecoveryStep1Layout() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [userTextField, setUserTextField] = useState<string>(email ?? "");
  const [errorEmailTextField, setErrorEmailTextField] = useState<boolean>(false);
  const [successEmailTextField, setSuccessEmailTextField] = useState<boolean>(false);

  useEffect(() => {
    if (userTextField.length > 0) {
      const isEmail = userTextField.includes('@');
      if (isEmail) {
        if (isValidEmail(userTextField)) {
          setSuccessEmailTextField(true)
          setErrorEmailTextField(false)
        } else {
          setSuccessEmailTextField(false)
          setErrorEmailTextField(true)
        }
      } else {
        // Validación de RUT
        if (validateRut(userTextField)) {
          setSuccessEmailTextField(true)
          setErrorEmailTextField(false)
        } else {
          setSuccessEmailTextField(false)
          setErrorEmailTextField(true)
        }
      }
    } else {
      setSuccessEmailTextField(false)
      setErrorEmailTextField(false)
    }
  }, [userTextField])

  const [nameTextField, setNameTextField] = useState<string>("");
  const [errorNameTextField, setErrorNameTextField] = useState<boolean>(false);
  const [successNameTextField, setSuccessNameTextField] = useState<boolean>(false);

  useEffect(() => {
    if (nameTextField.length > 0) {
      setSuccessNameTextField(true);
      setErrorNameTextField(false);
    }
    else {
      setSuccessNameTextField(false);
      setErrorNameTextField(true);
    }

  }, [nameTextField]);

  const [lastNameTextField, setLastNameTextField] = useState<string>("");
  const [errorLastNameTextField, setErrorLastNameTextField] = useState<boolean>(false);
  const [successLastNameTextField, setSuccessLastNameTextField] = useState<boolean>(false);

  useEffect(() => {
    if (lastNameTextField.length > 0) {
      setSuccessLastNameTextField(true);
      setErrorLastNameTextField(false);
    }
    else {
      setSuccessLastNameTextField(false);
      setErrorLastNameTextField(true);
    }
  }, [lastNameTextField]);

  const [rut, setRut] = useState<string>("");
  const [rutActive, setRutActive] = useState<boolean>(true);
  const [rutValid, setRutValid] = useState<boolean>(false);

  useEffect(() => {
    if (rut.length > 0) {
      if (rutActive) {
        setRutValid(validateRut(rut));
      } else {
        setRutValid(rut.length >= 7);
      }
    } else {
      setRutValid(false);
    }
  }, [rut, rutActive]);

  const router = useRouter();
  const backScreen = () => {
    router.back();
  };
  const continueScreen = () => {
    router.push({
      pathname: '/recovery_password/step2',
      params: {
        email: userTextField,
        name: nameTextField,
        lastName: lastNameTextField,
        rut: rut,
      }
    });
  };
  return <RecoveryStep1Screen {...{ userTextField, setUserTextField, errorEmailTextField, successEmailTextField, onBack: backScreen, onContinue: continueScreen, nameTextField, setNameTextField, errorNameTextField, successNameTextField, lastNameTextField, setLastNameTextField, errorLastNameTextField, successLastNameTextField, rutActive, setRutActive, rutValid, setRutValid, rut, setRut }} />;
}
