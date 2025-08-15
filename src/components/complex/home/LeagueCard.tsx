import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import Text from '@/components/basic/Text';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';

const LeagueCard = ({
  league,
}: {
  league: {title: string; image: ImageSourcePropType};
}) => {
  const colors = useThemeColor();

  return (
    <Pressable style={styles.container}>
      <View style={[styles.imageWrapper, {backgroundColor: colors.card}]}>
        <Image source={league.image} style={styles.image} />
      </View>
      <Text style={styles.title}>{league.title}</Text>
    </Pressable>
  );
};

export default LeagueCard;

const styles = StyleSheet.create({
  container: {
    width: widthPixel(80),
    height: heightPixel(122),
    marginRight: widthPixel(25),
    alignItems: 'center',
  },
  imageWrapper: {
    width: widthPixel(80),
    height: widthPixel(80),
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: widthPixel(48),
    height: widthPixel(48),
  },
  title: {
    width: '80%',
    textAlign: 'center',
    marginTop: 5,
  },
});
