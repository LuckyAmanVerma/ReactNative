import React,{useState} from 'react';
import { View, Text, TextInput } from 'react-native';
import SafeAreaWrappper from '@/components/SafeAreaWrapper';
import ListComponent from '@/components/ListComponent';
import styles from '@/assets/styles';

const ViewBoxesWithColorAndText = () => {
  const [text, setText] = useState('');
  return (
    <SafeAreaWrappper>
      <View style={styles.app_wrapper}>
        <Text style={styles.title}>Hello World</Text>
        <TextInput
          placeholder="Enter text!"
          onChangeText={newText => setText(newText)}
          defaultValue={text}
          style={styles.input}
        />
        <ListComponent />
      </View>
    </SafeAreaWrappper>
  );
};

export default ViewBoxesWithColorAndText;