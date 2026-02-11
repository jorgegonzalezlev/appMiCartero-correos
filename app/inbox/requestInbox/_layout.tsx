import React from "react";
import RequestInboxScreen from "@/app/inbox/requestInbox/index";
import { useNavigation } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePredictCommunes } from "@/hooks/usePredictCommunes";
import { useSnackbar } from "@/hooks/useSnackbar";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RequestInboxLayout = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { showSnackbar } = useSnackbar();

  const [nombre, setNombre] = React.useState("");
  const [apellido, setApellido] = React.useState("");
  const [comuna, setComuna] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [telefono, setTelefono] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const nombreOk = nombre.trim().length > 0;
  const apellidoOk = apellido.trim().length > 0;
  const comunaOk = comuna.trim().length > 0;
  const emailOk = emailRegex.test(email.trim());
  const telefonoOk = telefono.trim().length >= 7; // validación simple
  const isValid = nombreOk && apellidoOk && comunaOk && emailOk && telefonoOk;

  // Autocomplete de comunas
  const { communes, loading } = usePredictCommunes(comuna, { minChars: 2 });

  const onSubmit = async () => {
    if (!isValid || submitting) return;
    try {
      setSubmitting(true);
      const payload = {
        name: nombre.trim(),
        last_name: apellido.trim(),
        phone: telefono.trim(),
        email: email.trim(),
        suscription: true,
        comune: comuna.trim(),
      } as const;

      const res = await fetch(
        "https://dev-mwmicartero.correos.cl/forms/mailbox",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Bearer enc.v1.ymhHP-RoVNS20UZx.zIVHAeCXv0h46dvqBIfG2w.O0xcMrdn0nLlR9BrSXmT5JC8PfgFnGiurWjYq7h24vCPWdES7B1gSCD1Ewg2UZTwUNoO9XngD2ac5Ze15GHIFvX6RSkkByJSvixVoepllR_A1WZFdW9u18SOD2BIo36RNcgMpn7naf9hBQvYHzb3f1QgOX7IvS7Ue1ZDSucM3ZpKFb0PkAQsnV4Gk8R7jxVdl6a9gOysbZqS7EG9P3bX7QDMzLAaKQwOucgT2AnWD-60hJhpXUtWwGk9oNIWJd8EGz6s4x5RjIELMoG3ZIU0RTcal4rztf8ODLQwKHJ4S2ytr2Rj8GZztg",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`Error ${res.status}: ${text || res.statusText}`);
      }

      showSnackbar("Hemos recibido tu solicitud de casilla.");
      // Opcional: console para debugging
      console.log("Solicitud enviada", payload);
    } catch (e: any) {
      console.error("Error enviando solicitud de casilla", e);
      showSnackbar(e?.message ? String(e.message) : "Inténtalo nuevamente más tarde.");
    } finally {
      setSubmitting(false);
    }
  };

  const onComunaSelect = (item: any) => {
    const label = (item && (item.nombre || item.name || item.direccion)) || String(item);
    setComuna(label);
  };

  return (
    <RequestInboxScreen
      // values
      nombre={nombre}
      apellido={apellido}
      comuna={comuna}
      email={email}
      telefono={telefono}
      // flags
      nombreOk={nombreOk}
      apellidoOk={apellidoOk}
      comunaOk={comunaOk}
      emailOk={emailOk}
      telefonoOk={telefonoOk}
      isValid={isValid}
      // data
      communes={communes}
      communesLoading={loading}
      submitting={submitting}
      // handlers
      onNombreChange={setNombre}
      onApellidoChange={setApellido}
      onComunaChange={setComuna}
      onComunaSelect={onComunaSelect}
      onEmailChange={setEmail}
      onTelefonoChange={(t) => setTelefono(t.replace(/[^0-9+ ]/g, ""))}
      onSubmit={onSubmit}
      onBack={navigation.goBack}
      // layout
      insetBottom={insets.bottom}
      insetLeft={insets.left}
      insetRight={insets.right}
    />
  );
};

export default RequestInboxLayout;