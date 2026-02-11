import React, { useContext, useEffect, useMemo } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useLocalSearchParams, useNavigation } from 'expo-router'
import { ShippingViewContext } from '@/app/tracking/_layout'
import AppBar from '@/components/ui/molecules/appbar'
import { ColorManager } from '@/constants/ColorManager'

type Params = { code?: string; createdAt?: string };

const TrackingDetailsScreen = () => {
  const navigation = useNavigation();
  const params = useLocalSearchParams<Params>();

  const { searchTracking, trackingResult, loading } = useContext(ShippingViewContext);

  const code = useMemo(() => (typeof params.code === 'string' ? params.code : ''), [params.code]);
  const createdAt = useMemo(() => (typeof params.createdAt === 'string' ? params.createdAt : undefined), [params.createdAt]);

  useEffect(() => {
    // Buscar detalles apenas se abra, si viene código por parámetro
    if (code) {
      // Ignoramos el return ya que el contexto maneja estado/errores
      // @ts-ignore
      searchTracking(code);
    }
  }, [code, searchTracking]);

  const history: any[] = Array.isArray(trackingResult?.historial)
    ? trackingResult.historial
    : [];

  return (
    <View style={{ flex: 1, backgroundColor: ColorManager.onPrimary }}>
      <AppBar title="Detalle de seguimiento" onBack={() => navigation.goBack()} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado */}
        <View style={styles.headerCard}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.headerLabel}>CÓD. SEGUIMIENTO:</Text>
            <Text style={styles.headerValue}>{code || '—'}</Text>
          </View>
          <View style={{ height: 12 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.headerLabel}>FECHA CREACIÓN:</Text>
            <Text style={styles.headerValue}>{createdAt || '—'}</Text>
          </View>
        </View>

        {/* Línea de tiempo del estado actual */}
        <View style={{ paddingHorizontal: 8 }}>
          {history.length > 0 ? (
            <View>
              {history.map((item, idx) => {
                const title = item?.Estado || item?.EstadoEnvio || item?.estado || '—';
                const dateTxt = item?.Fecha || item?.FechaEvento || item?.fecha || '';
                const isFirst = idx === 0; // asumiendo que el primer item es el más reciente
                return (
                  <View key={`${idx}-${title}`} style={styles.timelineRow}>
                    <View style={styles.timelineLeft}>
                      {/* Punto + línea */}
                      <View style={[styles.dot, isFirst && styles.dotActive]} />
                      {idx < history.length - 1 && <View style={styles.line} />}
                    </View>
                    <View style={styles.timelineContent}>
                      <Text style={[styles.stepTitle, isFirst && styles.stepTitleActive]}>{title}</Text>
                      {!!dateTxt && (
                        <Text style={styles.stepDate}>{dateTxt}</Text>
                      )}
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={{ paddingVertical: 24 }}>
              <Text style={styles.emptyText}>{loading ? 'Cargando…' : 'Sin información de seguimiento'}</Text>
            </View>
          )}
        </View>

        {/* Trazabilidad (lista simple debajo) */}
        {history.length > 0 && (
          <View style={{ marginTop: 16 }}>
            <Text style={styles.sectionTitle}>Trazabilidad</Text>
            {history.map((item, idx) => (
              <View key={`trace-${idx}`} style={styles.traceItem}>
                <Text style={styles.traceTitle}>{item?.Estado || item?.estado || '—'}</Text>
                {!!item?.Detalle && <Text style={styles.traceSubtitle}>{item.Detalle}</Text>}
                {!!item?.Fecha && <Text style={styles.traceDate}>{item.Fecha}</Text>}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  headerCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  headerLabel: {
    color: ColorManager.textQuaternary,
    fontSize: 12,
    letterSpacing: 0.4,
  },
  headerValue: {
    color: ColorManager.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    marginTop: 8,
    marginBottom: 8,
    color: ColorManager.textPrimary,
    fontWeight: '700',
    fontSize: 16,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  timelineLeft: {
    width: 24,
    alignItems: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#D0D4DD',
    borderWidth: 2,
    borderColor: '#C6CBD6',
  },
  dotActive: {
    backgroundColor: '#E6F7EC',
    borderColor: '#42C767',
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: '#C6CBD6',
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 16,
    marginLeft: 8,
  },
  stepTitle: {
    color: ColorManager.textPrimary,
    fontSize: 16,
  },
  stepTitleActive: {
    fontWeight: '700',
  },
  stepDate: {
    color: ColorManager.textQuaternary,
    marginTop: 4,
    fontSize: 12,
  },
  emptyText: {
    textAlign: 'center',
    color: ColorManager.textQuaternary,
  },
  traceItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  traceTitle: {
    color: ColorManager.textPrimary,
    fontWeight: '600',
  },
  traceSubtitle: {
    marginTop: 4,
    color: ColorManager.textSecondary,
  },
  traceDate: {
    marginTop: 8,
    color: ColorManager.textQuaternary,
    fontSize: 12,
  },
});

export default TrackingDetailsScreen