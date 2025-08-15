import React from 'react';
import {Pressable, StyleSheet} from 'react-native';
import Svg, {Path} from 'react-native-svg';
import Text from '@/components/basic/Text';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const FilterTabs = ({
  tag,
  isSelected,
  onSelect,
}: {
  tag: string;
  isSelected: boolean;
  onSelect: (tag: string) => void;
}) => {
  const colors = useThemeColor();
  const height = heightPixel(37);
  const width = widthPixel(119);
  const chevronWidth = widthPixel(8);

  const ChevronShape = () => {
    const pathData = `
      M ${chevronWidth} 0 
      L ${width - chevronWidth} 0 
      L ${width} ${height / 2} 
      L ${width - chevronWidth} ${height} 
      L ${chevronWidth} ${height} 
      L 0 ${height / 2} 
      Z
    `;

    return (
      <Svg width={width} height={height} style={styles.chevron}>
        <Path d={pathData} fill={isSelected ? colors.black : colors.card} />
      </Svg>
    );
  };

  return (
    <Pressable
      onPress={() => onSelect(tag)}
      style={[
        styles.tab,
        {
          width,
          height,
          marginLeft: wp(2),
        },
      ]}>
      <ChevronShape />
      <Text medium color={isSelected ? colors.background : colors.text}>
        {tag}
      </Text>
    </Pressable>
  );
};

export default FilterTabs;

const styles = StyleSheet.create({
  tab: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevron: {
    position: 'absolute',
  },
});
