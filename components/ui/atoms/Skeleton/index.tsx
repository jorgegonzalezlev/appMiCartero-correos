import React from 'react';
import {DimensionValue, StyleSheet, View, LayoutChangeEvent} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';


interface SkeletonProps {
    variant?: 'circular' | 'rectangular';
    children?: React.ReactNode;
    width?: DimensionValue
    height?: DimensionValue
    loading?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({
                                                      variant = 'rectangular',
                                                      children,
                                                      width,
                                                      height,
                                                      loading = false
                                                  }) => {
    // Valores compartidos para el shimmer
    const containerWidth = useSharedValue(0);
    const progress = useSharedValue(-1);

    React.useEffect(() => {
        if (loading) {
            // Anima de -1 a 1 continuamente
            progress.value = withRepeat(
                withTiming(1, { duration: 1200, easing: Easing.linear }),
                -1,
                false
            );
        } else {
            progress.value = -1;
        }
    }, [loading, progress]);

    const onLayout = React.useCallback((e: LayoutChangeEvent) => {
        containerWidth.value = e.nativeEvent.layout.width;
    }, [containerWidth]);

    // Estilo animado del panel "shimmer" (barra de luz)
    const shimmerStyle = useAnimatedStyle(() => {
        const gw = containerWidth.value * 0.6; // ancho de la banda luminosa
        const start = -gw;                      // empieza fuera a la izquierda
        const end = containerWidth.value;       // termina fuera a la derecha
        const t = (progress.value + 1) / 2;     // normaliza -1..1 => 0..1
        const translateX = start + (end - start) * t;

        return {
            width: gw,
            transform: [{ translateX }],
        };
    });

    return (
        <View onLayout={onLayout} style={[styles.container, {width, height}]}>
            <View style={[styles.childrenContainer, {opacity: loading ? 0 : 1}]}>
                {children}
            </View>
            {loading && (
                <View
                    style={[
                        styles.skeleton,
                        variant === 'circular' ? styles.circular : styles.rectangular,
                    ]}
                >
                    {/* Base gris */}
                    <View style={StyleSheet.absoluteFill} pointerEvents="none">
                        <View style={[StyleSheet.absoluteFill, { backgroundColor: '#696969' }]} />
                    </View>
                    {/* Banda animada con gradiente blanco -> gris -> blanco */}
                    <Animated.View
                        pointerEvents="none"
                        style={[
                            StyleSheet.absoluteFill,
                            styles.overflowHidden,
                            shimmerStyle,
                        ]}
                    >
                        <LinearGradient
                            colors={['#696969', '#FFFFFF', '#696969']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={StyleSheet.absoluteFill}
                        />
                    </Animated.View>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        width: 'auto',
        height: 'auto',
    },
    childrenContainer: {
        opacity: 1,
    },
    skeleton: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        backgroundColor: 'transparent',
    },
    overflowHidden: {
        overflow: 'hidden',
        height: '100%',
        borderRadius: 0,
    },
    rectangular: {
        borderRadius: 4,
    },
    circular: {
        borderRadius: 9999,
    },
});