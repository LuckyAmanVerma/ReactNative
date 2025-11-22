import React from 'react';
import {View, Text} from 'react-native';
import SafeAreaWrappper from '@/components/SafeAreaWrapper';
// SCSS import for web build

const ViewBoxesWithColorAndText = () => {
  return (
    <SafeAreaWrappper>
       <View className='app_wrapper'>
         <Text className='title'>Minimal app — SCSS enabled</Text>
       </View>
    </SafeAreaWrappper>
  );
};

export default ViewBoxesWithColorAndText;