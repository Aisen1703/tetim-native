import React from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type FooterProps = {
  onInstagramPress?: () => void;
  onContactsPress?: () => void;
};

export default function Footer({
  onInstagramPress,
  onContactsPress,
}: FooterProps) {
  return (
    <View style={styles.footer}>
      <View style={styles.logoBlock}>
        <Image
          source={require('../assets/images/logo-full-white.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.footerText}>Локальный бренд одежды TETIM</Text>
      </View>

      <View style={styles.footerLinks}>
        <TouchableOpacity onPress={onInstagramPress} style={styles.footerLinkButton}>
          <Text style={styles.footerLinkText}>Instagram</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onContactsPress} style={styles.footerLinkButton}>
          <Text style={styles.footerLinkText}>Контакты</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 10,
    backgroundColor: '#17130E',
    borderRadius: 28,
    padding: 20,
  },
  logoBlock: {
    gap: 8,
  },
  logo: {
    width: 180,
    height: 60,
    tintColor: '#FFFFFF',
  },
  footerText: {
    color: '#D8CDBD',
    fontSize: 15,
    lineHeight: 20,
  },
  footerLinks: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 10,
  },
  footerLinkButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  footerLinkText: {
    color: '#17130E',
    fontWeight: '800',
  },
});