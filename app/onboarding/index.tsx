import BgLogo from "@/assets/svg/bg-logo";
import { HandsOnBoard } from "@/assets/svg/hands-onboard";
import { TrackOnBoard } from "@/assets/svg/track-onboard";
import { TruckOnBoard } from "@/assets/svg/truck-onboard";
import SlidingDot from "@/components/ui/atoms/dotIndicator";
import { useRouter } from "expo-router";
import React from 'react';
import {
    Animated,
    Dimensions,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";
import { SafeAreaView } from 'react-native-safe-area-context';

const {width} = Dimensions.get('screen');

const Onboarding = () => {
    const router = useRouter();
    const scrollX = React.useRef(new Animated.Value(0)).current;
    const keyExtractor = React.useCallback((_: any, index: { toString: () => any; }) => index.toString(), []);
    //Current item index of flatlist
    const [activeIndex, setActiveIndex] = React.useState(0);
    let flatListRef = React.useRef(null);
    const gotoNextPage = () => {
        if (activeIndex + 1 < data.length) {
            // @ts-ignore
            flatListRef.current.scrollToIndex({
                index: activeIndex + 1,
                animated: true,
            });
        }
    };

    const skipToStart = () => {
        // @ts-ignore
        flatListRef.current.scrollToIndex({
            index: data.length - 1,
            animated: true,
        });
    };

    const data = [
        <>
            <View style={styles.mainContainer}>
                <TruckOnBoard height={240} width={240}/>
                <Text style={styles.textHead}>Vamos donde estés</Text>
                <Text style={styles.textSubHead}>Retiramos tu envío programándolo en pocos pasos.</Text>
            </View>
        </>,
        <>
            <View style={styles.mainContainer}>
                <TrackOnBoard height={240} width={240}/>
                <Text style={styles.textHead}>Sigue tus envíos donde quieras</Text>
                <Text style={styles.textSubHead}>Donde sea que estés realiza los seguimientos de tus envíos nacionales e internacionales.</Text>
            </View>
        </>,
        <>
            <View style={styles.mainContainer}>
                <HandsOnBoard height={240} width={240}/>
                <Text style={styles.textHead}>Fácil, rápido y juntos</Text>
                <Text style={styles.textSubHead}>En contacto siempre con tus seres queridos, y con nosotros.</Text>
            </View>
        </>
    ]

    const onViewRef = React.useRef(({viewableItems}: any) => {
        setActiveIndex(viewableItems[0].index);
    });
    const viewConfigRef = React.useRef({viewAreaCoveragePercentThreshold: 50});
    const renderItem = React.useCallback(({item}: { item: React.ReactNode }) => {
        return (
            <View style={[styles.itemContainer]}>
                <Animated.View>
                    {item}
                </Animated.View>
            </View>
        );
    }, []);

    return (
        <SafeAreaView style={{flex: 1}}>
            <View style={[styles.container]}>
                <StatusBar hidden/>
                <Animated.View style={[styles.background, {
                    transform: [{
                        translateY: scrollX.interpolate({
                            inputRange: [0, width, width * 2],
                            outputRange: [40, 0, -40]
                        })
                    }]
                }]}>
                <BgLogo/>
                </Animated.View>
                <View style={styles.dotSection}>
                    <TouchableOpacity
                        style={[styles.button]}
                        onPress={() => skipToStart()}
                    >
                        <Text style={[styles.textOmit]}>Omitir</Text>
                    </TouchableOpacity>
                </View>
                <Animated.FlatList
                    ref={flatListRef}
                    onViewableItemsChanged={onViewRef.current}
                    viewabilityConfig={viewConfigRef.current}
                    data={data}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    showsHorizontalScrollIndicator={false}
                    pagingEnabled
                    horizontal
                    decelerationRate={'normal'}
                    scrollEventThrottle={16}
                    onScroll={Animated.event(
                        [{nativeEvent: {contentOffset: {x: scrollX}}}],
                        {
                            useNativeDriver: false,
                        }
                    )}
                />
                <View style={styles.dotSection}>
                    {activeIndex !== data.length - 1 ?
                        <>
                            <SlidingDot
                                data={data}
                                scrollX={scrollX}
                                dotSize={12}
                                containerStyle={{flex: 1}}
                            />
                            <TouchableOpacity
                                style={[styles.button]}
                                onPress={() => gotoNextPage()}
                            >
                                <Text style={[styles.textOmit]}>Siguiente</Text>
                            </TouchableOpacity>
                        </> :
                        <View style={styles.mainButtonContainer}>
                            <Button text={"Comencemos"} onPress={() => {
                                router.replace('/login')
                            }}/>
                        </View>
                    }
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#F8F8F8"
    },
    itemContainer: {
        flex: 1,
        width,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonContainer: {
        flexDirection: 'row',
    },
    button: {
        margin: 20,
        fontWeight: '700',
        marginBottom: 30
    },
    buttonText: {
        color: '#fff',
    },
    background: {
        position: 'absolute',
        height: '100%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        position: "relative",
        height: '100%',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    mainContainer: {
        alignItems: "center"
    },
    textHead: {
        fontSize: 22,
        color: '#212121',
        fontFamily: 'Roboto_500Medium',
        textAlign: 'center',
        marginTop: 54
    },
    textSubHead: {
        width: 280,
        paddingHorizontal: 16,
        fontSize: 14,
        color: '#474747',
        fontFamily: 'Roboto_400Regular',
        textAlign: 'center',
        marginTop: 40
    },
    sectionOmit: {
        width: '100%',
        marginEnd: 16,
        marginTop: 24,
        alignItems: "flex-end"
    },
    textOmit: {
        color: '#DF6161',
        fontFamily: 'Roboto_400Regular',
        fontSize: 14,
        textAlign: 'right',
        letterSpacing: 0.035,
    },
    dotSection: {
        alignItems: "flex-end",
        width: "100%",
        justifyContent: "center",
    },
    mainButtonContainer: {
        width: "100%",
        paddingHorizontal: 16,
        marginBottom:16,
    }
});

export default Onboarding;