import Login from "@/app/login/index";
import { isValidEmail } from "@/common/functions/email_validate";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";

const LoginLayout = () => {
    const router = useRouter();
    const [userTextField, setUserTextField] = React.useState<string>("");
    const [loading, setLoading] = React.useState<boolean>(false);
    const [errorEmailTextField, setErrorEmailTextField] = React.useState<boolean>(false);
    const [successEmailTextField, setSuccessEmailTextField] = React.useState<boolean>(false);

    useEffect(() => {
        if (userTextField.length > 0) {
            if (isValidEmail(userTextField)) {
                setSuccessEmailTextField(true)
                setErrorEmailTextField(false)
            } else {
                setSuccessEmailTextField(false)
                setErrorEmailTextField(true)
            }
        } else {
            setSuccessEmailTextField(false)
            setErrorEmailTextField(false)
        }
    }, [userTextField])

    const verifyUser = async () => {

        try {
            setLoading(true)
            console.log("URL: ", process.env.EXPO_PUBLIC_API_URL)
            const response = await axios.get(`${process.env.EXPO_PUBLIC_API_URL}/auth/verify/${userTextField}`);
            if (response.status === 200) {
                if(response?.data?.active){
                setLoading(false)
                router.navigate({
                    pathname: '/pass_step',
                    params: {email: userTextField}
                });
                }else {
                    setLoading(false)
                    router.navigate({
                        pathname: '/recovery_password/step1',
                        params: {email: userTextField}
                    });
                }
            } else {
                router.navigate({
                    pathname: '/recovery_password/step1',
                    params: {email: userTextField}
                })
            }
        } catch (error: any) {
            setLoading(false)
            if (error.response?.status === 401) {
                console.log("Usuario no autorizado")
            }
            console.error("Error verifying user:", error);
        }
    }

    const recoveryScreen = () => {
        router.push({
            pathname: '/recovery_password/step1',
            params: { email: userTextField }
        });
    };

    return (
        <Login {...{
            userTextField,
            setUserTextField,
            errorEmailTextField,
            successEmailTextField,
            verifyUser,
            loading,
            recoveryScreen
        }}/>
    )
};

export default LoginLayout;