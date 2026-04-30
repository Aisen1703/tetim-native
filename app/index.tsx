import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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

const navCategories = ['Аксессуары', 'Брюки', 'Худи', 'Куртки', 'Футболки'];

const promoCategories = [
  'Спортивные костюмы',
  'Футболки',
  'Outdoor',
  'Командная форма',
  'Худи',
  'Пуховики, куртки, ветровки',
  'Рубашки',
  'Футболки и Лонгсливы',
];

const products = [
  {
    id: 1,
    title: 'TETIM Hoodie',
    category: 'Худи',
    price: '6 900 ₽',
    size: 'S–XL',
    image: require('../assets/images/afisha1.jpg'),
    description: 'Функциональное худи для города и активного отдыха.',
  },
  {
    id: 2,
    title: 'TETIM Outdoor',
    category: 'Outdoor',
    price: '7 900 ₽',
    size: 'S–XL',
    image: require('../assets/images/afisha2.jpg'),
    description: 'Одежда для прогулок, спорта и повседневной носки.',
  },
  {
    id: 3,
    title: 'TETIM T-shirt',
    category: 'Футболки',
    price: '3 500 ₽',
    size: 'S–XL',
    image: require('../assets/images/afisha3.jpg'),
    description: 'Базовая футболка с лаконичным дизайном.',
  },
  {
    id: 4,
    title: 'TETIM Jacket',
    category: 'Куртки',
    price: '9 900 ₽',
    size: 'S–XL',
    image: require('../assets/images/afisha4.jpg'),
    description: 'Куртка для города, ветра и переменчивой погоды.',
  },
];

const advantages = [
  {
    title: '',
    text: 'Доставка по городу и удобное оформление заказа.',
  },
  {
    title: 'Кэшбек',
    text: 'Теперь вы получаете 5% кэшбэка баллами с каждого оплаченного заказа и можете оплатить ими до 100% следующего заказа.',
  },
  {
    title: 'Личный кабинет',
    text: 'История заказов и профиль покупателя.',
  },
  {
    title: 'Интеграция с CRM',
    text: 'Заказы можно передавать в amoCRM и дальше в 1С.',
  },
];

export default function HomeScreen() {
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
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
      <View style={styles.header}>
        <View style={styles.topLine}>
          <View style={styles.container}>
            <View style={styles.topLineInner}>
              <View style={styles.topLineLeft}>
                <Text style={styles.topLineText}>Доставка по Якутску</Text>
                <Text style={styles.topLineText}>Дежнева 30</Text>
              </View>

              <View style={styles.topLineRight}>
                <Text style={styles.topLineText}>Каталог</Text>
                <Text style={styles.topLineText}>Корзина</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.container}>
          <View style={styles.mainHeader}>
            <Image
  source={require('../assets/images/logo-full.png')}
  style={styles.logoImage}
  resizeMode="contain"
/>

            <TouchableOpacity style={styles.catalogButton}>
              <Text style={styles.catalogButtonText}>Каталог</Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Поиск по товарам"
              placeholderTextColor="#777"
              style={styles.searchInput}
            />

            <TouchableOpacity>
              <Text style={styles.loginText}>Войти</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cartButton}>
              <Text style={styles.cartButtonText}>Корзина 0</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.categoryNav}>
          <View style={styles.container}>
            <View style={styles.categoryNavInner}>
              {navCategories.map((item) => (
                <TouchableOpacity key={item}>
                  <Text style={styles.categoryNavText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </View>

      <View style={styles.heroSection}>
        <View style={styles.container}>
          <View style={styles.heroGrid}>
            <View
              style={[
                styles.heroSlider,
                { backgroundColor: slideColors[activeSlide] },
              ]}
            >
              <Image source={slides[activeSlide]} style={styles.heroImage} />

              <TouchableOpacity
                style={[styles.heroArrow, styles.heroArrowPrev]}
                onPress={prevSlide}
              >
                <Text style={styles.heroArrowText}>‹</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.heroArrow, styles.heroArrowNext]}
                onPress={nextSlide}
              >
                <Text style={styles.heroArrowText}>›</Text>
              </TouchableOpacity>

              <View style={styles.heroDots}>
                {slides.map((_, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setActiveSlide(index)}
                    style={[
                      styles.heroDot,
                      activeSlide === index && styles.heroDotActive,
                    ]}
                  />
                ))}
              </View>
            </View>

            <View style={styles.heroContent}>
              <Text style={styles.heroLabel}>Новая коллекция</Text>

              <Text style={styles.heroTitle}>
                Функциональная одежда для города, спорта и outdoor
              </Text>

              <Text style={styles.heroText}>
                Структура сайта как у большого интернет-магазина: удобный
                каталог, отдельная корзина, подборки и категории.
              </Text>

              <View style={styles.heroButtons}>
                <TouchableOpacity style={styles.btnDark}>
                  <Text style={styles.btnDarkText}>Каталог</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.btnLight}>
                  <Text style={styles.btnLightText}>
                    Индивидуальный заказ
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.container}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Популярные категории</Text>
          </View>

          <View style={styles.promoCategoriesGrid}>
            {promoCategories.map((item) => (
              <TouchableOpacity key={item} style={styles.promoCategoryCard}>
                <Text style={styles.promoCategoryText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.sectionAlt}>
        <View style={styles.container}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Хиты продаж</Text>
            <TouchableOpacity>
              <Text style={styles.sectionLink}>Смотреть все</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.productsGrid}>
            {products.map((product) => (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productImageWrap}>
                  <Image source={product.image} style={styles.productImage} />
                </View>

                <View style={styles.productBody}>
                  <Text style={styles.productCategory}>{product.category}</Text>
                  <Text style={styles.productTitle}>{product.title}</Text>
                  <Text style={styles.productDesc}>{product.description}</Text>

                  <View style={styles.productMeta}>
                    <Text style={styles.productPrice}>{product.price}</Text>
                    <Text style={styles.productSize}>{product.size}</Text>
                  </View>

                  <TouchableOpacity style={styles.addCartButton}>
                    <Text style={styles.addCartButtonText}>В корзину</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.container}>
          <View style={styles.promoBannerGrid}>
            <View style={styles.darkBanner}>
              <Text style={styles.darkBannerLabel}>Для команд</Text>
              <Text style={styles.darkBannerTitle}>
                Пошив формы, мерча и комплектов под заказ
              </Text>
              <Text style={styles.darkBannerText}>
                Для клубов, организаций, спортивных мероприятий и корпоративных
                команд.
              </Text>
            </View>

            <View style={styles.goldBanner}>
              <Text style={styles.goldBannerLabel}>Спецпредложение</Text>
              <Text style={styles.goldBannerTitle}>
                Подборки и акции для сезонных коллекций
              </Text>
              <Text style={styles.goldBannerText}>
                На этой зоне можно выводить распродажи, новинки и специальные
                предложения.
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.sectionAlt}>
        <View style={styles.container}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Преимущества</Text>
          </View>

          <View style={styles.advantagesGrid}>
            {advantages.map((item, index) => (
              <View key={index} style={styles.advantageBox}>
                {!!item.title && (
                  <Text style={styles.advantageTitle}>{item.title}</Text>
                )}
                <Text style={styles.advantageText}>{item.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.container}>
          <View style={styles.footerGrid}>
            <View style={styles.footerBrand}>
              <Image
  source={require('../assets/images/logo-full-white.png')}
  style={styles.footerLogoImage}
  resizeMode="contain"
/>
              <Text style={styles.footerBrandText}>
                Локальный бренд одежды TETIM
              </Text>
            </View>

            <View style={styles.footerCol}>
              <Text style={styles.footerTitle}>Каталог</Text>
              <Text style={styles.footerLink}>Все товары</Text>
              <Text style={styles.footerLink}>Худи</Text>
              <Text style={styles.footerLink}>Футболки</Text>
              <Text style={styles.footerLink}>Куртки</Text>
            </View>

            <View style={styles.footerCol}>
              <Text style={styles.footerTitle}>Информация</Text>
              <Text style={styles.footerLink}>Доставка</Text>
              <Text style={styles.footerLink}>Оплата</Text>
              <Text style={styles.footerLink}>Возврат</Text>
            </View>

            <View style={styles.footerCol}>
              <Text style={styles.footerTitle}>Контакты</Text>
              <Text style={styles.footerPhone}>+7 (999) 999-99-99</Text>

              <View style={styles.footerSocials}>
                <TouchableOpacity style={styles.socialButton}>
                  <Text style={styles.socialButtonText}>MAX</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                  <Text style={styles.socialButtonText}>WA</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                  <Text style={styles.socialButtonText}>IG</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <Text style={styles.copyright}>© 2026 AISEN_AFANASEV</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f6f3ee',
  },
  pageContent: {
    paddingBottom: 0,
  },
  container: {
    width: '92%',
    maxWidth: 1320,
    alignSelf: 'center',
  },

  header: {
    backgroundColor: 'rgba(246, 243, 238, 0.96)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  topLine: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  topLineInner: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topLineLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  topLineRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  topLineText: {
    color: '#6c6c6c',
    fontSize: 14,
    fontWeight: '500',
  },

  mainHeader: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  logo: {
    width: 260,
    fontSize: 54,
    fontWeight: '900',
    color: '#050505',
    letterSpacing: -4,
  },
  catalogButton: {
    backgroundColor: '#131313',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
  },
  catalogButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#fffdf8',
    borderWidth: 1,
    borderColor: '#e5ddd2',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111111',
  },
  loginText: {
    color: '#111111',
    fontWeight: '800',
    fontSize: 16,
    paddingHorizontal: 6,
  },
  cartButton: {
    backgroundColor: '#131313',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
  },
  cartButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },

  categoryNav: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.03)',
  },
  categoryNavInner: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 26,
  },
  categoryNavText: {
    color: '#6c6c6c',
    fontWeight: '700',
    fontSize: 16,
  },

  heroSection: {
    paddingTop: 26,
    paddingBottom: 18,
  },
  heroGrid: {
    flexDirection: 'row',
    gap: 18,
    alignItems: 'stretch',
  },
  heroSlider: {
    width: 430,
    minHeight: 520,
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    width: '100%',
    height: 520,
    resizeMode: 'contain',
  },
  heroArrow: {
    position: 'absolute',
    top: '50%',
    width: 44,
    height: 44,
    marginTop: -22,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  heroArrowPrev: {
    left: 14,
  },
  heroArrowNext: {
    right: 14,
  },
  heroArrowText: {
    color: '#FFFFFF',
    fontSize: 34,
    lineHeight: 36,
    fontWeight: '700',
  },
  heroDots: {
    position: 'absolute',
    bottom: 14,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    zIndex: 10,
  },
  heroDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  heroDotActive: {
    backgroundColor: '#FFFFFF',
  },
  heroContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 42,
    justifyContent: 'center',
    shadowColor: '#111111',
    shadowOpacity: 0.08,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 12 },
  },
  heroLabel: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(210,154,52,0.14)',
    color: '#b87a08',
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 18,
  },
  heroTitle: {
    fontSize: 46,
    lineHeight: 50,
    fontWeight: '900',
    color: '#111111',
    maxWidth: 560,
  },
  heroText: {
    marginTop: 20,
    color: '#6c6c6c',
    fontSize: 18,
    lineHeight: 26,
    maxWidth: 760,
  },
  heroButtons: {
    marginTop: 26,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  btnDark: {
    backgroundColor: '#131313',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  btnDarkText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
  },
  btnLight: {
    backgroundColor: '#e6e2db',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  btnLightText: {
    color: '#111111',
    fontWeight: '900',
    fontSize: 16,
  },

  section: {
    paddingVertical: 18,
  },
  sectionAlt: {
    paddingVertical: 18,
  },
  sectionTitleRow: {
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#111111',
  },
  sectionLink: {
    color: '#b87a08',
    fontWeight: '800',
    fontSize: 16,
  },

  promoCategoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
  },
  promoCategoryCard: {
    width: '15.4%',
    minWidth: 170,
    minHeight: 96,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#111111',
    shadowOpacity: 0.08,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 12 },
  },
  promoCategoryText: {
    color: '#111111',
    textAlign: 'center',
    fontWeight: '900',
    fontSize: 16,
    lineHeight: 20,
  },

  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
  },
  productCard: {
    width: '23.9%',
    minWidth: 240,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    overflow: 'hidden',
    shadowColor: '#111111',
    shadowOpacity: 0.08,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 12 },
  },
  productImageWrap: {
    width: '100%',
    height: 300,
    backgroundColor: '#f3ede3',
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  productBody: {
    padding: 18,
  },
  productCategory: {
    color: '#6c6c6c',
    fontSize: 13,
    marginBottom: 8,
  },
  productTitle: {
    color: '#111111',
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 8,
  },
  productDesc: {
    color: '#6c6c6c',
    fontSize: 15,
    lineHeight: 21,
    minHeight: 44,
    marginBottom: 12,
  },
  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 10,
  },
  productPrice: {
    color: '#111111',
    fontSize: 17,
    fontWeight: '900',
  },
  productSize: {
    color: '#6c6c6c',
    fontSize: 14,
  },
  addCartButton: {
    width: '100%',
    minHeight: 46,
    borderRadius: 14,
    backgroundColor: '#131313',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCartButtonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 15,
  },

  promoBannerGrid: {
    flexDirection: 'row',
    gap: 18,
  },
  darkBanner: {
    flex: 1,
    minHeight: 250,
    backgroundColor: '#131313',
    borderRadius: 22,
    padding: 32,
  },
  darkBannerLabel: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(210,154,52,0.14)',
    color: '#d29a34',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    fontWeight: '800',
    marginBottom: 18,
  },
  darkBannerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
    marginBottom: 16,
  },
  darkBannerText: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 17,
    lineHeight: 25,
  },
  goldBanner: {
    flex: 1,
    minHeight: 250,
    backgroundColor: '#d29a34',
    borderRadius: 22,
    padding: 32,
  },
  goldBannerLabel: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.25)',
    color: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    fontWeight: '800',
    marginBottom: 18,
  },
  goldBannerTitle: {
    color: '#181818',
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
    marginBottom: 16,
  },
  goldBannerText: {
    color: '#6c5d45',
    fontSize: 17,
    lineHeight: 25,
  },

  advantagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
  },
  advantageBox: {
    width: '23.9%',
    minWidth: 240,
    minHeight: 180,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
    shadowColor: '#111111',
    shadowOpacity: 0.08,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 12 },
  },
  advantageTitle: {
    color: '#111111',
    fontWeight: '900',
    fontSize: 20,
    marginBottom: 12,
  },
  advantageText: {
    color: '#6c6c6c',
    fontSize: 17,
    lineHeight: 23,
  },

  footer: {
    marginTop: 40,
    backgroundColor: '#111111',
    paddingTop: 44,
    paddingBottom: 18,
  },
  footerGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 40,
    paddingBottom: 36,
  },
  footerBrand: {
    width: 260,
  },
  footerLogo: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -4,
    marginBottom: 12,
  },
  footerBrandText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    lineHeight: 24,
  },
  footerCol: {
    minWidth: 200,
    gap: 12,
  },
  footerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
  footerLink: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 16,
    marginBottom: 12,
  },
  footerPhone: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 18,
  },
  footerSocials: {
    flexDirection: 'row',
    gap: 10,
  },
  socialButton: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  copyright: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.14)',
    paddingTop: 18,
    color: 'rgba(255,255,255,0.72)',
    textAlign: 'center',
    fontSize: 14,
  },
  logoImage: {
  width: 260,
  height: 70,
},
footerLogoImage: {
  width: 220,
  height: 70,
  tintColor: '#FFFFFF',
  marginBottom: 12,
},
});