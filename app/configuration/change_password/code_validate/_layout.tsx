import React, {useEffect, useRef, useState} from "react";
import CodeValidateScreen from "@/app/configuration/change_password/code_validate/index";
import { TextInput } from "react-native";
import { useNavigation, useRouter, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import useCodeValidator from "@/hooks/useCodeValidator";
import useCambioCorreo from "@/hooks/useCambioCorreo";
import useProfileStore from "@/stores/auth/profile";

const OTP_LENGTH = 5;
const INITIAL_TIMER = 180; // 3 minutes

const CodeValidateLayout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const params = useLocalSearchParams<{ keyticket?: string }>();

    const { loading, run } = useCodeValidator();
    const { loading: resendLoading, run: resend } = useCambioCorreo();

    const [code, setCode] = useState<string[]>(new Array(OTP_LENGTH).fill(""));
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
    const [timer, setTimer] = useState(INITIAL_TIMER);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [keyTicket, setKeyTicket] = useState<string>(params?.keyticket || "");

    const inputs = useRef<(TextInput | null)[]>([]);

    const {mail} = useProfileStore();
    // Temporizador dependiente del estado para poder reiniciarlo al presionar "Reenviar"
    useEffect(() => {
        if (timer <= 0) return;
        const id = setTimeout(() => setTimer((t) => Math.max(0, t - 1)), 1000);
        return () => clearTimeout(id);
    }, [timer]);

    const handleChangeText = (text: string, index: number) => {
        // Permitir solo dígitos (también al pegar)
        const onlyDigits = text.replace(/\D/g, "");
        const newCode = [...code];

        // Manejo de pegado (o múltiples caracteres)
        if (onlyDigits.length > 1) {
            const clipped = onlyDigits.slice(0, OTP_LENGTH).split("");
            for (let i = 0; i < OTP_LENGTH; i++) {
                newCode[i] = clipped[i] || "";
            }
            setCode(newCode);
            if (errorMessage) setErrorMessage(null);
            const nextFocus = Math.min(clipped.length, OTP_LENGTH - 1);
            inputs.current[nextFocus]?.focus();
            return;
        }

        // Entrada de un solo carácter
        if (onlyDigits.length === 0) {
            // Si se ingresó un carácter no numérico, no actualizar (o limpiar si borró)
            // Si el texto original es vacío, significa borrado
            if (text === "") {
                newCode[index] = "";
                setCode(newCode);
            }
            return;
        }

        newCode[index] = onlyDigits;
        setCode(newCode);
        if (errorMessage) setErrorMessage(null);
        if (onlyDigits && index < OTP_LENGTH - 1) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === "Backspace") {
            if (!code[index] && index > 0) {
                inputs.current[index - 1]?.focus();
                const newCode = [...code];
                newCode[index - 1] = "";
                setCode(newCode);
            }
        }
    };

    const handleVerify = async () => {
        const fullCode = code.join("");
        setErrorMessage(null);
        if (fullCode.length !== OTP_LENGTH) {
            setErrorMessage(`Debes ingresar los ${OTP_LENGTH} dígitos del código.`);
            return;
        }

        const kt = keyTicket || params?.keyticket || "";
        if (!kt) {
            setErrorMessage("No se encontró el identificador de verificación. Toca 'Reenviar ahora' y vuelve a intentarlo.");
            return;
        }

        const res = await run({ keyTicket: kt, code: fullCode });
        if (res.ok) {
            setErrorMessage(null);
            router.push('/configuration/change_password/password_insert');
        } else {
            setErrorMessage("El código no es válido. Inténtalo nuevamente.");
        }
    };

    const handleResend = async () => {
        // Limpiar errores y código antes de reenviar
        setErrorMessage(null);
        setCode(new Array(OTP_LENGTH).fill(""));
        try {
            const res = await resend();
            if (!res.ok) {
                setErrorMessage(res.error || "No se pudo reenviar el código. Inténtalo más tarde.");
                return;
            }
            // Extraer el nuevo keyTicket si viene en la data
            try {
                const kt = (res.data as any)?.msg?.keyTicket;
                if (typeof kt === 'string' && kt) {
                    setKeyTicket(kt);
                }
            } catch {
                // noop
            }
            // Reiniciar el temporizador
            setTimer(INITIAL_TIMER);
        } catch (e: any) {
            setErrorMessage(e?.message || "No se pudo reenviar el código. Inténtalo más tarde.");
        }
    };

    return (
        <LoadingContainer loading={loading || resendLoading}>
            <CodeValidateScreen
                code={code}
                focusedIndex={focusedIndex}
                timer={timer}
                inputs={inputs}
                onChangeText={handleChangeText}
                onKeyPress={handleKeyPress}
                onFocusInput={(i) => setFocusedIndex(i)}
                onBlurInput={() => setFocusedIndex(null)}
                onVerify={handleVerify}
                onResend={handleResend}
                bottomInset={insets.bottom}
                onBack={navigation.goBack as () => void}
                email={mail || ""}
                title="Cambiar contraseña"
                errorMessage={errorMessage || undefined}
            />
        </LoadingContainer>
    );
};

export default CodeValidateLayout;