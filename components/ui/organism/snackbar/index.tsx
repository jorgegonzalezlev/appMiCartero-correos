import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, StyleSheet, Text, View } from 'react-native';

interface SnackbarMerkenProps {
    visible: boolean;
    message: string;
    onHide: () => void;
    duration?: number; // in milliseconds
}

const SnackbarMerken: React.FC<SnackbarMerkenProps> = ({
    visible,
    message,
    onHide,
    duration = 5000,
}) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [rendered, setRendered] = useState<boolean>(visible);

    useEffect(() => {
        // If visible becomes true, ensure we render and animate in
        if (visible) {
            setRendered(true);
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
            }).start();

            // clear any existing timer
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }

            // auto-hide after duration with fade out
            timerRef.current = setTimeout(() => {
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }).start(() => {
                    timerRef.current = null;
                    // Notify parent that snackbar should hide
                    onHide();
                    setRendered(false);
                });
            }, duration);
        } else if (rendered) {
            // visible turned false externally -> fade out then stop rendering
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }).start(() => {
                setRendered(false);
            });
        }

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible, duration, onHide, rendered]);

    if (!rendered) return null;

    return (
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
            <View style={styles.snackbar}>
                <Text style={styles.text}>{message}</Text>
            </View>
        </Animated.View>
    );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 32,
        left: 0,
        right: 0,
        // keep center alignment for contents
        alignItems: 'center',
        zIndex: 9999,
        paddingHorizontal: 16,
    },
    snackbar: {
        backgroundColor: '#212121', // Replace with your ColorManager.textPrimary
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 16,
        width: '100%',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    text: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '400',
    },
});

export default SnackbarMerken;