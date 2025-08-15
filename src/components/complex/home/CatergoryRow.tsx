import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {FontAwesome6} from '@expo/vector-icons';
import Text from '@/components/basic/Text';
import {useThemeColor} from '@/hooks/useThemeColor';

const CatergoryRow = ({
  title,
  onViewAll,
}: {
  title: string;
  onViewAll: () => void;
}) => {
  const colors = useThemeColor();
  return (
    <View style={styles.container}>
      <Text medium size={20} style={styles.title}>
        {title.toUpperCase()}
      </Text>
      <Pressable hitSlop={15} style={styles.viewAllButton} onPress={onViewAll}>
        <Text color={colors.secondary}>View all</Text>
        <FontAwesome6 name="chevron-right" size={11} color={colors.secondary} />
      </Pressable>
    </View>
  );
};

export default CatergoryRow;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    flex: 0.97,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
