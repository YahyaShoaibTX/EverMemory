import React from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import moment from 'moment';
import Text from '@/components/basic/Text';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';
import {TournamentType} from '@/types/tournament';

const TournamentCard = ({tournament}: {tournament: TournamentType}) => {
  const colors = useThemeColor();
  return (
    <View style={styles.cardContainer}>
      <Image source={{uri: tournament.image}} style={styles.image} />
      <View style={styles.titleRow}>
        <Text style={styles.titleText}>{tournament.title}</Text>
        <FlatList
          horizontal
          data={[...tournament.participants].slice(0, 4)}
          renderItem={({item}) => (
            <Image
              source={{uri: item.image}}
              style={styles.participantAvatar}
            />
          )}
        />
        <Text size={12}>
          {tournament.participants.length + ' people joined'}
        </Text>
      </View>
      <Text size={12} color={colors.gray500}>
        {tournament.location}
      </Text>
      <Text size={12} color={colors.gray500}>
        {moment(tournament.date).format('DD MMMM, YYYY')}
      </Text>
      <View style={styles.tagRow}>
        <View style={[styles.tagContainer, {backgroundColor: colors.card}]}>
          <Text size={10} color={colors.gray500} style={styles.tagText}>
            {tournament.format}
          </Text>
        </View>
        <View style={[styles.tagContainer, {backgroundColor: colors.card}]}>
          <Text size={10} color={colors.gray500} style={styles.tagText}>
            {tournament.level}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default TournamentCard;

const styles = StyleSheet.create({
  cardContainer: {
    marginVertical: 10,
  },
  image: {
    width: '100%',
    height: heightPixel(150),
    resizeMode: 'cover',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  titleText: {
    width: '62%',
  },
  participantAvatar: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderRadius: 15,
    marginRight: -5,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  tagContainer: {
    paddingVertical: 3,
    paddingHorizontal: 7,
    marginRight: 5,
    borderRadius: 4,
  },
  tagText: {
    textTransform: 'capitalize',
  },
});
