
import { StyleSheet, Text, View, ScrollView } from 'react-native'; 
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from './components/ProfileCard';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {}
      <ScrollView contentContainerStyle={styles.contentView}>
        {}
        <ProfileCard
          name="Cristiano Ronaldo"
          role="Fotboll Player"
          imageSource={require('./assets/Cristiano.png')} 
        />
        <ProfileCard
          name="Kylian Mbappé"
          role="Fotboll Player"
          imageSource={require('./assets/Mbappe.png')} 
        />
        <ProfileCard
          name="Luka Modrić"
          role="Fotboll Player"
          imageSource={require('./assets/Modric.png')} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  contentView: {
    padding: 20, 
  },
});