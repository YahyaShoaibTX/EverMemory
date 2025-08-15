import React from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Entypo, FontAwesome6, Octicons} from '@expo/vector-icons';
import {Header, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel, wp} from '@/services/responsive';

const SearchScreen = () => {
  const colors = useThemeColor();

  return (
    <Wrapper scrollable={false}>
      <Header />
      <View style={styles.searchBar}>
        <Pressable
          onPress={() => router.dismiss()}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
          style={styles.backButton}>
          <Entypo name="chevron-small-left" size={wp(8)} color={colors.text} />
        </Pressable>

        <TextInput
          placeholder="Search players, clubs or tournaments."
          leftIcon={appIcons.searchIcon}
          leftIconStyle={styles.leftIcon}
          rightIcon={appIcons.filterIcon}
          inputContainerStyle={styles.inputContainer}
          noTitle
          containerStyle={styles.inputContainerStyle}
        />
      </View>

      <FlatList
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text size={16} color={colors.gray400}>
              SearchScreen
            </Text>
          </View>
        )}
        data={[
          'Slickrock Bike Trail',
          'Slickrock Bike Trail',
          'Slickrock Bike Trail',
        ]}
        renderItem={({item}) => (
          <View style={styles.itemRow}>
            <View style={styles.itemLeft}>
              <Octicons name="history" size={24} color="black" />
              <Text size={16}>{item}</Text>
            </View>
            <Pressable hitSlop={10}>
              <FontAwesome6 name="xmark" size={24} color="black" />
            </Pressable>
          </View>
        )}
      />
    </Wrapper>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: heightPixel(25),
    gap: 20,
  },
  backButton: {
    width: widthPixel(24),
    height: widthPixel(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftIcon: {
    width: wp(5),
    height: wp(5),
  },
  inputContainer: {
    paddingHorizontal: wp(4),
    borderRadius: 0,
    height: heightPixel(45),
  },
  inputContainerStyle: {
    flex: 1,
  },
  listHeader: {
    marginTop: 25,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  itemLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});
