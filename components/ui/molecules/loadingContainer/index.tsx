import React, {ReactElement, useEffect} from "react";
import Rive, {RiveRef} from "rive-react-native";
import {View} from "react-native";

interface LoadingContainerProps {
    children: ReactElement<any>;
    loading: boolean;
}

const LoadingContainer = ({children, loading}: LoadingContainerProps) => {
    const riveRef = React.useRef<RiveRef>(null);

    const [pause, setPause] = React.useState(false);

    useEffect(() => {
        if (pause) {
            riveRef.current?.reset()
            riveRef.current?.play();
            setPause(false);
        }
    }, [pause]);

    useEffect(() => {
        if (loading) {
            riveRef.current?.play();
        } else {
            riveRef.current?.stop();
        }
    }, [loading]);

    return (
        <>
            {loading &&
                <View style={{
                    height: "100%",
                    width: "100%",
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    zIndex: 1000,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)'
                }}>
                    <Rive
                        ref={riveRef}
                        resourceName='loading'
                        autoplay={true}
                        onPause={() => setPause(true)}
                        style={{width: "50%", height: "100%", position: "absolute", top: 0, left: '25%', zIndex: 1001}}
                    />
                </View>}
            {children}
        </>
    )
}

export default LoadingContainer;