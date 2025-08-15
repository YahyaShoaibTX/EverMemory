import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Svg, {Path} from 'react-native-svg';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, wp} from '@/services/responsive';

const icons = {
  Home: {
    true: appIcons.homeTabFocused,
    false: appIcons.homeTab,
  },
  Map: {
    true: appIcons.mapTabFocused,
    false: appIcons.mapTab,
  },
  Profile: {
    true: appIcons.profileTabFocused,
    false: appIcons.profileTab,
  },
  Chat: {
    true: appIcons.chatTabFocused,
    false: appIcons.chatTab,
  },
  Create: {
    true: appIcons.createTabFocused,
    false: appIcons.createTab,
  },
};

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const {bottom} = useSafeAreaInsets();
  const colors = useThemeColor();

  const ChevronShape = () => {
    const height = heightPixel(52);
    const width = wp(90);
    const chevronWidth = heightPixel(20);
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
      <Svg width={width} height={height} style={{position: 'absolute'}}>
        <Path d={pathData} fill={colors.background} />
      </Svg>
    );
  };

  return (
    <View
      style={{
        position: 'absolute',
        bottom: bottom,
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: heightPixel(25),
      }}>
      <ChevronShape />
      <View
        style={[
          styles.tabBar,
          {backgroundColor: 'transparent', paddingBottom: bottom},
        ]}>
        {state.routes.map((route, index) => {
          const {options} = descriptors[route.key];
          const label = options.title ?? route.name;
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name as keyof typeof icons);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={[isFocused && styles.focused]}
              activeOpacity={0.9}>
              <Image
                source={icons[route.name as keyof typeof icons][`${isFocused}`]}
                style={{width: 24, height: 24}}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '75%',
  },
  focused: {
    transform: [{scale: 1.2}],
  },
});
