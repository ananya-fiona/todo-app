import React from 'react';
import { View, Text } from 'react-native';

const RegisterScreen = ({ navigation }: any) => {
  return (
    <Text onPress={() => navigation.navigate('Register')}>
  Go to Register
</Text>
  );
};

export default RegisterScreen;