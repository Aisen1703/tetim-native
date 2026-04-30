import React from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type HeaderProps = {
  cartCount: number;
  onCartPress: () => void;
};

export default function Header({ cartCount, onCartPress }: HeaderProps) {
  return (
    <View style={styles.header}>
      <View>
        <Image
          source={require('../assets/images/logo-full.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.subtitle}>YKT Brand · online shop</Text>
      </View>

      <TouchableOpacity style={styles.cartButton} onPress={onCartPress}>
        <Text style={styles.cartButtonText}>Корзина</Text>

        {cartCount > 0 && <Text style={styles.badge}>{cartCount}</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    width: 180,
    height: 60,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 13,
    color: '#756A5B',
  },
  cartButton: {
    backgroundColor: '#17130E',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cartButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  badge: {
    backgroundColor: '#FFFFFF',
    color: '#17130E',
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    textAlign: 'center',
    overflow: 'hidden',
    fontWeight: '800',
  },
});