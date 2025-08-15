import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import moment from 'moment';
import Text from '@/components/basic/Text';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';
import {TournamentType} from '@/types/tournament';

const PopularTournamentCard = ({tournament}: {tournament: TournamentType}) => {
  const colors = useThemeColor();

  return (
    <View style={styles.container}>
      <Image source={{uri: tournament.image}} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text size={16} medium style={styles.title}>
          {tournament.title}
        </Text>
        <Text color={colors.gray500} numberOfLines={1}>
          {tournament.location}
        </Text>
        <Text color={colors.gray500}>
          {moment(tournament.date).format('DD MMMM, YYYY')}
        </Text>
      </View>
    </View>
  );
};

export default PopularTournamentCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginRight: widthPixel(15),
  },
  image: {
    width: widthPixel(160),
    height: heightPixel(96),
    borderRadius: 8,
  },
  infoContainer: {
    width: widthPixel(144),
  },
  title: {
    width: '100%',
    lineHeight: 20,
  },
});
