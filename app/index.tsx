import React from 'react';
import Rive, {Fit} from 'rive-react-native';
import {StatusBar, View} from "react-native";
import {useRouter} from 'expo-router';
import useAuthStore from "@/stores/auth/auth";
import useProfileStore from "@/stores/auth/profile";

export default function Root() {
    const router = useRouter();
    const user = useAuthStore(state => state.token)
    const getProfile = useProfileStore(action => action.getProfile)

    return (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <StatusBar
                animated={true}
                backgroundColor="#D61500"
            />
            <Rive
                resourceName='splash_screen'
                onPause={() => {
                    if (user.length > 0) {
                        //saltar al home
                        getProfile()
                        router.replace('/root_container')
                    } else {
                        router.replace('/onboarding')
                    }
                }}
                autoplay={true}
                fit={Fit.FitWidth}
                style={{width: "100%", height: "100%"}}
            />
        </View>
    );
}
