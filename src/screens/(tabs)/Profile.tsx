import React from 'react';
import {StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Button} from '@/components';
import {useAuthStore} from '@/store';

const Profile = () => {
  const {logout} = useAuthStore();
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Button
        title="Log out"
        onPress={() => {
          (logout(), router.replace('/auth/Login'));
        }}
      />
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({});
