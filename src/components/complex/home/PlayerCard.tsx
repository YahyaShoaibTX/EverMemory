import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {AntDesign} from '@expo/vector-icons';
import Button from '@/components/basic/Button';
import Text from '@/components/basic/Text';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';

const PlayerCard = ({player}: any) => {
  const colors = useThemeColor();
  return (
    <View style={styles.cardContainer}>
      <Image source={{uri: player.image}} style={styles.playerImage} />
      <Text size={16} style={styles.playerName}>
        {player.name}
      </Text>
      <Text size={14} color={colors.gray500} style={styles.playerSports}>
        {'Football | Basketball'}
      </Text>
      <Button
        title="Add Friend"
        width={widthPixel(130)}
        height={heightPixel(33)}
        chevronWidth={widthPixel(8)}
        color={colors.text}
        onPress={() => {}}
        component={
          <View style={styles.buttonContent}>
            <AntDesign name="adduser" size={15} color={colors.background} />
            <Text color={colors.background}>{'Add Friend'}</Text>
          </View>
        }
      />
    </View>
  );
};

export default PlayerCard;

const styles = StyleSheet.create({
  cardContainer: {
    width: widthPixel(180),
    marginTop: 10,
  },
  playerImage: {
    width: '100%',
    height: heightPixel(139),
  },
  playerName: {
    textAlign: 'center',
    marginTop: 10,
  },
  playerSports: {
    textAlign: 'center',
    marginTop: 5,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
});
