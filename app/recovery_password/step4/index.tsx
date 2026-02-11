import BgLogo from '@/assets/svg/bg-logo';
import { HandsOk } from '@/assets/svg/hands-ok';
import { LogoCorreos } from '@/assets/svg/logo-correos';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {Button} from "@/components/ui/atoms/MerkenButton";

interface RecoveryStep4ScreenProps {
  onContinue?: () => void;
}

export default function RecoveryStep4Screen({ onContinue }: RecoveryStep4ScreenProps) {

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F8F8' }}>
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ flex: 1, paddingVertical: 8, paddingHorizontal: 16, alignItems: 'center' }} showsVerticalScrollIndicator={false}>
            <View style={styles.spacingScreen}>
              <LogoCorreos />
            </View>
            <View style={styles.spacingImg}>
              <HandsOk />
            </View>
            <Text style={styles.contentStart}>Te damos la bienvenida nuestra</Text>
            <Text style={styles.title}>
              App de CorreosChile
            </Text>
            <Text style={styles.content}>Ahora podrás hacer envíos desde la comodidad de tu hogar, guardar envíos en tu panel de seguimiento y mucho más.</Text>
            <Text style={styles.content}>Te invitamos a descubrir todo lo que tenemos para ti </Text>
          </ScrollView>
        </View>
        <View style={{ width: '90%', marginHorizontal: 16 }}>
          <Button disabled={false} text={"Comenzamos"} onPress={onContinue ?? (() => { })} />
        </View>
      </View>
      <View style={{ position: 'absolute', top: '75%', left: '-20%', right: '-20%', bottom: 0, zIndex: -1 }} pointerEvents="none">
        <BgLogo />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  spacingScreen: {
    marginTop: '20%',
  },
  spacingImg: {
    marginTop: 27.5,
    marginBottom: 28.79
  },
  contentContainer: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  title: {
    paddingTop: 16,
    paddingBottom: 16,
    textAlign: 'center',
    alignSelf: 'center',
    color: '#262626',
    fontFamily: 'Roboto',
    fontSize: 26,
    fontStyle: 'normal',
    fontWeight: '600',
    lineHeight: 35,
  },
  contentStart: {
    fontFamily: 'Roboto',
    fontSize: 16,
    fontStyle: 'normal',
    fontWeight: '400',
    lineHeight: 28,
    color: '#262626',
  },
  content: {
    fontFamily: 'Roboto',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '400',
    lineHeight: 21,
    letterSpacing: 0.25,
    color: '#474747',
    textAlign: 'center',
    marginBottom: 24
  },
});