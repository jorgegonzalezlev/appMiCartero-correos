import React, {JSX} from 'react';
import {
    StyleSheet,
    Text,
    View,
    StyleProp,
    ViewStyle,
    TextStyle,
    FlatListProps,
    TouchableOpacity,
    ScrollView,
    FlatList,
} from 'react-native';
import {TextInput, TextInputProps as MerkenTextInputProps} from "../../atoms/MerkenInput";

function defaultKeyExtractor(_: any, index: number): string {
    return `key-${index}`;
}

function defaultRenderItems({item}: { item: any }): JSX.Element {
    const label = typeof item === 'object' && item !== null
        ? (item.direccion ?? item.nombre ?? item.name ?? String(item))
        : String(item);
    return <Text>{label}</Text>;
}

export interface AutocompleteInputProps {
    data: any[];
    containerStyle?: StyleProp<ViewStyle>;
    hideResults?: boolean;
    inputContainerStyle?: StyleProp<ViewStyle>;
    listContainerStyle?: StyleProp<ViewStyle>;
    onShowResults?: (showResults: boolean) => void;
    onStartShouldSetResponderCapture?: () => boolean;
    renderResultList?: typeof FlatList;
    renderTextInput?: (props: MerkenTextInputProps) => JSX.Element;
    flatListProps?: Partial<FlatListProps<any>>;
    minChars?: number;
    keepOpenOnSelect?: boolean;
    onItemSelect?: (item: any) => void;
    style?: StyleProp<TextStyle>;
}

// Tipo de props combinadas que recibe realmente el componente
export type AutoCompleteProps = AutocompleteInputProps & MerkenTextInputProps;

export const AutocompleteInput = React.forwardRef(function AutocompleteInputComponent(
    props: AutoCompleteProps,
    ref: React.ForwardedRef<any>
) {
    const {
        data,
        containerStyle,
        hideResults,
        inputContainerStyle,
        listContainerStyle,
        onShowResults,
        onStartShouldSetResponderCapture = () => false,
        renderResultList: ResultList = FlatList,
        renderTextInput: customRenderTextInput,
        flatListProps,
        style,
        minChars = 3,
        keepOpenOnSelect = false,
        onItemSelect,
        ...textInputProps
    } = props;

    const [inputHeight, setInputHeight] = React.useState(0);
    const initialLen = (typeof (textInputProps as any).value === 'string')
        ? ((textInputProps as any).value as string).length
        : (typeof (textInputProps as any).defaultValue === 'string')
            ? ((textInputProps as any).defaultValue as string).length
            : 0;
    const [queryLength, setQueryLength] = React.useState<number>(initialLen);
    const [forceShowResults, setForceShowResults] = React.useState<boolean>(false);
    const [suppressUntilType, setSuppressUntilType] = React.useState<boolean>(false);
    const internalInputRef = React.useRef<any>(null);

    // Sync queryLength when parent controls value prop
    React.useEffect(() => {
        const v = (textInputProps as any).value;
        if (typeof v === 'string') {
            setQueryLength(v.length);
            // Reset forced visibility when external value changes
            setForceShowResults(false);
        }
    }, [(textInputProps as any).value]);

    function renderResultList() {
        const internalKeyExtractor = (item: any, index: number) => {
            if (item && typeof item === 'object') {
                const idPart = item.id != null ? String(item.id) : 'noid';
                const namePart = item.direccion ?? item.nombre ?? item.name ?? '';
                // Garantiza clave única incluso con ids repetidos (como 0,0,0)
                if (idPart !== 'noid' || namePart) {
                    return `${idPart}-${namePart || index}`;
                }
            }
            // Fallback estable por índice si no hay datos útiles
            return defaultKeyExtractor(item, index);
        };

        const internalRenderItem = ({ item }: { item: any }) => {
            const label = typeof item === 'object' && item !== null
                ? (item.direccion ?? item.nombre ?? item.name ?? String(item))
                : String(item);

            const onPress = () => {
                // Update internal query length so visibility logic reacts immediately
                setQueryLength(label.length);
                // Optionally force results to remain visible after selecting
                if (keepOpenOnSelect) {
                    setForceShowResults(true);
                    setSuppressUntilType(false);
                } else {
                    // Hide results until the user types again
                    setForceShowResults(false);
                    setSuppressUntilType(true);
                }
                // Propagate selection to external listeners
                if (typeof onItemSelect === 'function') {
                    onItemSelect(item);
                }
                // Propagate value to input change handlers
                if (typeof (textInputProps as any).onChangeText === 'function') {
                    (textInputProps as any).onChangeText(label);
                } else if (typeof (textInputProps as any).onChange === 'function') {
                    (textInputProps as any).onChange({ nativeEvent: { text: label } });
                }
                // Try to keep focus on the input for continued interaction
                requestAnimationFrame(() => {
                    const current: any = (internalInputRef as any)?.current ?? null;
                    if (current && typeof current.focus === 'function') {
                        try { current.focus(); } catch {}
                    }
                });
            };

            return (
                <TouchableOpacity onPress={onPress} style={styles.item}>
                    <Text>{label}</Text>
                </TouchableOpacity>
            );
        };

        const listProps = {
            data,
            renderItem: flatListProps?.renderItem ?? internalRenderItem,
            keyExtractor: flatListProps?.keyExtractor ?? internalKeyExtractor,
            ...flatListProps,
            style: [styles.list, flatListProps?.style],
        } as any;
        return (
            <ScrollView
                style={styles.scroll}
                keyboardShouldPersistTaps="handled"
                nestedScrollEnabled
                showsVerticalScrollIndicator
            >
                <ResultList {...listProps} scrollEnabled={false} />
            </ScrollView>
        );
    }

    function renderTextInput() {
        const originalOnChangeText = (textInputProps as any).onChangeText;
        const originalOnChange = (textInputProps as any).onChange;

        const handleChangeText = (text: string) => {
            setQueryLength(text?.length ?? 0);
            // User is typing again; stop forcing the results visibility
            if (forceShowResults) setForceShowResults(false);
            if (suppressUntilType) setSuppressUntilType(false);
            if (typeof originalOnChangeText === 'function') {
                originalOnChangeText(text);
            }
        };

        const handleChange = (e: any) => {
            const text = e?.nativeEvent?.text;
            if (typeof text === 'string') {
                setQueryLength(text.length);
                if (forceShowResults) setForceShowResults(false);
                if (suppressUntilType) setSuppressUntilType(false);
            }
            if (typeof originalOnChange === 'function') {
                originalOnChange(e);
            }
        };

        const renderProps: any = {
            ...textInputProps,
            style: [styles.input, style],
            ref: (node: any) => {
                internalInputRef.current = node;
                if (typeof ref === 'function') {
                    ref(node);
                } else if (ref && typeof (ref as any) === 'object') {
                    (ref as any).current = node;
                }
            },
            onChangeText: handleChangeText,
            onChange: handleChange,
        };

        if (customRenderTextInput) {
            return customRenderTextInput(renderProps);
        }

        return <TextInput {...renderProps} />;
    }

    const showResults = data.length > 0 && !suppressUntilType && (queryLength >= minChars || forceShowResults);
    onShowResults?.(showResults);

    return (
        <View style={[styles.container, containerStyle]}>
            <View style={[styles.inputContainer, inputContainerStyle]} onLayout={(e) => setInputHeight(e.nativeEvent.layout.height)}>
                {renderTextInput()}
            </View>
            {!hideResults && showResults && (
                <View
                    style={[styles.overlay, { top: inputHeight }, listContainerStyle]}
                    pointerEvents="box-none"
                    onStartShouldSetResponderCapture={onStartShouldSetResponderCapture}
                >
                    {renderResultList()}
                </View>
            )}
        </View>
    );
});

const border = {
    borderColor: '#b9b9b9',
    borderRadius: 1,
    borderWidth: 1,
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
    },
    input: {
        backgroundColor: 'transparent',
    },
    inputContainer: {
        marginBottom: 0,
    },
    list: {
        ...border,
        backgroundColor: 'white',
        borderTopWidth: 0,
        margin: 0,
        marginTop: 0,
    },
    scroll: {
        maxHeight: 200,
    },
    overlay: {
        position: 'absolute',
        left: 0,
        right: 0,
        zIndex: 1000, // iOS stacking
        elevation: 6, // Android stacking
    },
    item: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#e0e0e0',
    },
});

export default AutocompleteInput;