import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {
  CatergoryRow,
  FilterTabs,
  Header,
  LeagueCard,
  PlayerCard,
  PopularTournamentCard,
  Text,
  TextInput,
  TournamentCard,
  Wrapper,
} from '@/components';
import {appIcons} from '@/constants/assets';
import {
  LEAGUE_DATA,
  PLAYERS_DATA,
  UPCOMING_TOURNAMINTS,
} from '@/constants/dummyData';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, wp} from '@/services/responsive';

const Home = () => {
  const [selectedFilter, setSelectedFilter] = React.useState('🔥 Trending');

  return (
    <Wrapper>
      <Header />
      <TextInput
        onPress={() => {
          router.push('/main/SearchScreen');
        }}
        editable={false}
        placeholder="Search players, clubs or tournaments."
        leftIcon={appIcons.searchIcon}
        leftIconStyle={{width: wp(5), height: wp(5)}}
        rightIcon={appIcons.filterIcon}
        containerStyle={{marginTop: heightPixel(25)}}
        inputContainerStyle={{paddingHorizontal: wp(4), borderRadius: 0}}
      />
      <View style={{marginTop: 15}}>
        <FlatList
          data={['🔥 Trending', '⚽ Football', '🏀 Basketball', '🏏 Cricket']}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={KeyExtractor}
          renderItem={({item, index}) => {
            return (
              <FilterTabs
                tag={item}
                isSelected={item === selectedFilter}
                onSelect={setSelectedFilter}
              />
            );
          }}
        />
      </View>
      {selectedFilter !== '🔥 Trending' && (
        <Text style={{marginTop: 15}}>
          {'Search results for '}
          <Text bold>
            {`"${selectedFilter
              .replace(/^\p{Emoji_Presentation}+/gu, '')
              .trim()}"`}
          </Text>
        </Text>
      )}
      <CatergoryRow title="upcoming tournaments" onViewAll={() => {}} />
      <View style={{marginTop: 10}}>
        <FlatList
          data={UPCOMING_TOURNAMINTS}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={KeyExtractor}
          renderItem={({item}) => {
            return <PopularTournamentCard tournament={item} />;
          }}
        />
      </View>
      <CatergoryRow title="nearby clubs" onViewAll={() => {}} />
      <View style={{marginTop: 10}}>
        <FlatList
          data={LEAGUE_DATA}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={KeyExtractor}
          renderItem={({item}) => {
            return <LeagueCard league={item} />;
          }}
        />
      </View>
      <CatergoryRow title="upcoming tournaments" onViewAll={() => {}} />
      <FlatList
        data={UPCOMING_TOURNAMINTS.slice(0, 2)}
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={KeyExtractor}
        renderItem={({item}) => {
          return <TournamentCard tournament={item} />;
        }}
      />
      <CatergoryRow title="Suggested Players" onViewAll={() => {}} />
      <FlatList
        data={PLAYERS_DATA}
        scrollEnabled={false}
        numColumns={2}
        showsHorizontalScrollIndicator={false}
        keyExtractor={KeyExtractor}
        columnWrapperStyle={{justifyContent: 'space-between'}}
        renderItem={({item}) => {
          return <PlayerCard player={item} />;
        }}
        ListFooterComponent={() => <View style={{height: heightPixel(60)}} />}
      />
    </Wrapper>
  );
};

export default Home;

const styles = StyleSheet.create({});
