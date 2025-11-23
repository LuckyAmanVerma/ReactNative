import styles from '@/assets/styles/components/ListComponent';
import React from 'react';
import { FlatList, Text } from 'react-native';

const ListComponent = () => {
    return (
        <FlatList
            data={[
                { key: 'D', header: true },
                { key: 'Devin' },
                { key: 'Dan' },
                { key: 'Dominic' },
                { key: 'J', header: true },
                { key: 'Jackson' },
                { key: 'James' },
                { key: 'Joel' },
                { key: 'John' },
                { key: 'Jillian' },
                { key: 'Jimmy' },
                { key: 'Julie' },
            ]}
            renderItem={({ item }) => <Text key={item.key} style={item.header ? styles.header : styles.item}>{item.key}</Text>}
        />
    );
};

export default ListComponent;