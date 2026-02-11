import React, { useRef, useState } from 'react';
import { Dimensions, StyleSheet, TextInput, TouchableWithoutFeedback, View } from 'react-native';

interface OtpCodeProps {
    length: number;
    correctCode?: string;
    onChangeCode?: (result: { isValid: boolean }) => void;
}

const OtpCode: React.FC<OtpCodeProps> = ({ length, correctCode, onChangeCode }) => {
    const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
    const [code, setCode] = useState<string[]>(Array(length).fill(''));
    const inputsRef = useRef<(TextInput | null)[]>([]);

    // Calculate box size responsively
    const screenWidth = Dimensions.get('window').width;
    const maxBoxWidth = 44;
    const minBoxWidth = 32;
    const boxSpacing = 8;
    const totalSpacing = boxSpacing * (length - 1);
    let boxWidth = Math.min(
        maxBoxWidth,
        Math.max(minBoxWidth, (screenWidth - 40 - totalSpacing) / length)
    );

    const handleChange = (text: string, idx: number) => {
        if (text.length > 1) text = text.slice(-1);
        const newCode = [...code];
        newCode[idx] = text;
        setCode(newCode);
        const joined = newCode.join('');
        const isValid = correctCode ? joined === correctCode : false;
        onChangeCode?.({ isValid });
        if (isValid) setFocusedIdx(null);
        if (text && idx < length - 1) {
            inputsRef.current[idx + 1]?.focus();
            setFocusedIdx(idx + 1);
        }
    };

    const handleKeyPress = (e: any, idx: number) => {
        if (e.nativeEvent.key === 'Backspace' && !code[idx] && idx > 0) {
            inputsRef.current[idx - 1]?.focus();
            setFocusedIdx(idx - 1);
        }
    };

    const handleInputFocus = (idx: number) => {
        setFocusedIdx(idx);
    };

    const handleOutsidePress = () => {
        setFocusedIdx(null);
    };

    const isCodeValid = correctCode ? code.join('') === correctCode : false;

    return (
        <TouchableWithoutFeedback onPress={handleOutsidePress}>
            <View style={styles.container}>
                {Array.from({ length }).map((_, idx) => (
                    <View
                        key={idx}
                        style={[
                            styles.inputWrapper,
                            { width: boxWidth, height: boxWidth, marginRight: idx < length - 1 ? boxSpacing : 0 },
                        ]}
                    >
                        <TextInput
                            ref={ref => { inputsRef.current[idx] = ref; }}
                            style={[
                                styles.input,
                                { fontSize: 24, lineHeight: 32, color: isCodeValid ? '#37994C' : '#676767', fontWeight: '700', fontFamily: 'Roboto' }
                            ]}
                            value={code[idx]}
                            onChangeText={text => handleChange(text, idx)}
                            onKeyPress={e => handleKeyPress(e, idx)}
                            keyboardType="number-pad"
                            maxLength={1}
                            textAlign="center"
                            autoFocus={idx === 0}
                            selectionColor={isCodeValid ? '#37994C' : '#676767'}
                            onFocus={() => handleInputFocus(idx)}
                        />
                        <View style={[styles.underline, { backgroundColor: isCodeValid ? '#37994C' : '#676767' }]} />
                    </View>
                ))}
            </View>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    inputWrapper: {
        backgroundColor: '#fff',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        width: '100%',
        height: '100%',
        textAlign: 'center',
        fontWeight: '700',
        fontFamily: 'Roboto',
    },
    underline: {
        width: '80%',
        height: 3,
        borderRadius: 2,
        backgroundColor: '#676767',
        marginTop: 4,
    },
});

export default OtpCode;