import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

const App = () => {
  
  const profileImageSource = require('./pictureprof.jpg'); 
  
  return (
   
    <View style={styles.background}> 
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
      
        <Text style={styles.paragraph}>Student Profile</Text>

     
        <View style={styles.card}> 
          
         
          <View style={styles.profilePictureContainer}>
            <Image
              source={profileImageSource} 
              style={styles.profilePictureImage}
            />
          </View>
          
          <View style={styles.cardContent}> 
            
            
            <View style={styles.inlineDetailRow}>
              <Text style={styles.labelInline}>Name:</Text>
              <Text style={styles.valueInline}>Neil Angelo M. Crisostomo</Text>
            </View>

            
            <View style={styles.inlineDetailRow}>
              <Text style={styles.labelInline}>Age:</Text>
              <Text style={styles.valueInline}>21 years old</Text>
            </View>

          
            <View style={styles.inlineDetailRow}>
              <Text style={styles.labelInline}>Course/Year/Section:</Text>
              <Text style={styles.valueInline}>BSCS 3-3</Text>
            </View>

          }
            <View style={styles.section}>
              <Text style={styles.labelBlock}>About me:</Text>
              <Text style={styles.valueBlock}>
                I am a humble and kind person who always strives to improve myself.
              </Text>
            </View>

            
            <View style={styles.section}>
              <Text style={styles.labelBlock}>Achievements:</Text>
              <Text style={styles.valueBlock}>• I have learned to accept and appreciate who I am.
</Text>
            </View>

           
            <View style={styles.section}>
              <Text style={styles.labelBlock}>Skills:</Text>
              {['I am a good cook.', 'I am a hardworking and dedicated coder.', 'I have knowledge and experience in programming languages such as Java, HTML, CSS, and React Native.'].map((skill, index) => (
                <Text key={index} style={styles.skillItem}>• {skill}</Text>
              ))}
            </View>

          </View>
        </View>
      </ScrollView>
    </View>
  );
}


const colors = {
    primaryBackground: '#F7F3E8',  
    accentBrown: '#A77977',      
    cardBackground: '#FFFFFF',    
    darkText: '#3C332B',          
}


const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.primaryBackground, 
    paddingTop: 40,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 20,
  },
  paragraph: {
    marginBottom: 40, 
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    color: colors.accentBrown, 
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  card: {
    backgroundColor: colors.cardBackground, 
    borderRadius: 15,
    paddingHorizontal: 25,
    paddingVertical: 20, 
    width: '90%',
    maxWidth: 400,
    position: 'relative', 
    shadowColor: colors.darkText,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 20,
    
    marginTop: 50, 
    borderColor: colors.accentBrown, 
    borderWidth: 1,
  },
  cardContent: {
    marginTop: 10, 
  },

  
  profilePictureContainer: {
    
    position: 'absolute',
    top: -50, 
    right: 25, 
    width: 100, 
    height: 100,
    borderRadius: 50, 
    backgroundColor: colors.cardBackground, 
    borderColor: colors.accentBrown, 
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', 
    zIndex: 10, 
  },
  profilePictureImage: { 
    width: '100%',
    height: '100%',
    resizeMode: 'cover', 
  },


  inlineDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1, 
    borderBottomColor: '#EEEEEE', 
  },
  labelInline: {
    fontWeight: '700',
    fontSize: 16,
    color: colors.darkText,
    marginRight: 8, 
  },
  valueInline: {
    fontSize: 16,
    color: colors.darkText,
    fontWeight: '400', 
  },

 
  section: {
    marginTop: 15,
    marginBottom: 5,
  },
  labelBlock: {
    fontWeight: '700',
    fontSize: 18,
    color: colors.darkText,
    marginBottom: 5,
  },
  valueBlock: {
    fontSize: 16,
    color: colors.darkText,
    marginTop: 3,
    paddingLeft: 10,
  },
  skillItem: {
    fontSize: 16,
    color: colors.darkText,
    marginTop: 3,
    marginLeft: 15,
    fontWeight: '400',
  }
});

export default App;