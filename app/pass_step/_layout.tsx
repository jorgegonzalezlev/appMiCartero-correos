import PassStep from "@/app/pass_step/index";
import useAuthStore from "@/stores/auth/auth";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from 'react';
import useProfileStore from "@/stores/auth/profile";

const PassStepLayout = () => {
    const {email} = useLocalSearchParams();
    const [passwordTextField, setPasswordTextField] = React.useState<string>("");
    const [errorPasswordTextField, setErrorPasswordTextField] = React.useState<boolean>(false);
    const [successPasswordTextField, setSuccessPasswordTextField] = React.useState<boolean>(false);
    const [loading, setLoading] = React.useState<boolean>(false);
    const setAuthToken = useAuthStore(action => action.setAuthTokens)
    const getProfile = useProfileStore(action => action.getProfile)
    const router = useRouter();
    const token = useAuthStore(state => state.token)

    useEffect(() => {
        if(token !== null && token !== ""){
            setLoading(false);
            console.log("Navega al home")
            router.replace('/root_container');
        }
    }, [token]);

    useEffect(() => {
        if(passwordTextField.length > 0  && passwordTextField. length <8){
            setSuccessPasswordTextField(false)
            setErrorPasswordTextField(true)
        }else if (passwordTextField.length>=8){
            setSuccessPasswordTextField(true)
            setErrorPasswordTextField(false)
        }else{
            setSuccessPasswordTextField(false)
            setErrorPasswordTextField(false)
        }
    }, [passwordTextField]);

    const onPressChip = () => {
        router.back()
    }

    const login = async () => {
        setLoading(true)
        try {
            const response = await axios.post(`${process.env.EXPO_PUBLIC_API_URL}/auth/login`, {
                username: email,
                password: passwordTextField
            }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            if (response.status >= 200 && response.status < 300) {
                setAuthToken(response.data.token)
                getProfile()
                setLoading(false)
            }
        } catch (error: any) {
            if (error.response?.status === 222) {
                setErrorPasswordTextField(true);
            }
            setLoading(false)
            console.error("Login error:", error);
        }
    }

    return(
        <PassStep {
            //manera de pasar los props si tienen el mismo nombre
            ...{
                email,
                onPressChip,
                passwordTextField,
                setPasswordTextField,
                errorPasswordTextField,
                successPasswordTextField,
                login,
                loading
            }
        } />
    )
}



export default PassStepLayout