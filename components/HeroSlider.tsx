import React, { useEffect, useState } from 'react';
import {
    Image,
    ImageSourcePropType,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const slides: ImageSourcePropType[] = [
  require('../assets/images/afisha1.jpg'),
  require('../assets/images/afisha2.jpg'),
  require('../assets/images/afisha3.jpg'),
  require('../assets/images/afisha4.jpg'),
];

const slideColors = ['#d8c900', '#4aa7d8', '#d88422', '#b26722'];

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View
      style={[
        styles.slider,
        {
          backgroundColor: slideColors[activeSlide],
        },
      ]}
    >
      <Image source={slides[activeSlide]} style={styles.image} />

      <TouchableOpacity style={[styles.arrow, styles.arrowLeft]} onPress={prevSlide}>
        <Text style={styles.arrowText}>‹</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.arrow, styles.arrowRight]} onPress={nextSlide}>
        <Text style={styles.arrowText}>›</Text>
      </TouchableOpacity>

      <View style={styles.dots}>
        {slides.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setActiveSlide(index)}
            style={[styles.dot, activeSlide === index && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slider: {
    width: 430,
    minHeight: 520,
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 520,
    resizeMode: 'contain',
  },
  arrow: {
    position: 'absolute',
    top: '50%',
    width: 44,
    height: 44,
    marginTop: -22,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowLeft: {
    left: 14,
  },
  arrowRight: {
    right: 14,
  },
  arrowText: {
    color: '#FFFFFF',
    fontSize: 36,
    lineHeight: 38,
    fontWeight: '700',
  },
  dots: {
    position: 'absolute',
    bottom: 14,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  dotActive: {
    backgroundColor: '#FFFFFF',
  },
});