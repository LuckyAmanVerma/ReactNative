import React from 'react';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const SafeAreaWrappper = ({children}: {children: React.ReactNode}) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flexDirection: 'row'}}>
       {children}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default SafeAreaWrappper;