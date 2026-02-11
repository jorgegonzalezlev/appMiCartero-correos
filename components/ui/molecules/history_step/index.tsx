import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export interface HistoryStepProps {
  label: string;
  completed?: boolean;
  showConnectorBelow?: boolean;
}

const HistoryStep: React.FC<HistoryStepProps> = ({ label, completed = false, showConnectorBelow = false }) => {
  const circleStyle = completed ? styles.stepCircleCompleted : styles.stepCirclePending;
  const textStyle = completed ? styles.stepTextCompleted : styles.stepTextPending;
  const iconName = completed ? 'check' : 'timelapse';
  const iconColor = completed ? ColorManager.custom240Merken : ColorManager.custom020;

  return (
    <View style={styles.stepRow}>
      <View style={styles.stepIconColumn}>
        <View style={[styles.stepCircleBase, circleStyle]}>
          <MaterialIcons name={iconName} size={16} color={iconColor} />
        </View>
        {showConnectorBelow && <View style={styles.stepConnector} />}
      </View>
      <Text style={[styles.stepTextBase, textStyle]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepIconColumn: {
    alignItems: 'center',
    marginRight: 12,
  },
  stepCircleBase: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleCompleted: {
    backgroundColor: ColorManager.helpSuccessBackgroundColor,
  },
  stepCirclePending: {
    backgroundColor: ColorManager.custom095,
  },
  stepConnector: {
    width: 2,
    height: 25,
    backgroundColor: ColorManager.dividerColor,
  },
  stepTextBase: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 5,
  },
  stepTextCompleted: {
    color: ColorManager.custom240Merken,
    fontWeight: '500',
  },
  stepTextPending: {
    color: ColorManager.custom020,
    fontWeight: '500',
  },
});

export default HistoryStep;
