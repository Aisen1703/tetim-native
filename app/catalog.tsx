import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type Product = {
  id: number;
  name: string;
  price: number;
  sizes: string;
  image: string;
  description: string;
};

type CatalogSection = {
  title: string;
  subtitle: string;
  subcategories: string[];
  products: Product[];
};

const catalogData: Record<string, CatalogSection> = {
  accessories: {
    title: 'Аксессуары',
    subtitle: 'Подкатегории раздела',
    subcategories: ['Сумки', 'Рюкзаки', 'Кепки', 'Шапки', 'Носки', 'Ремни'],
    products: [
      {
        id: 1,
        name: 'Кепка Brand Mark',
        price: 1490,
        sizes: 'One size',
        image: 'https://placehold.co/600x720?text=Cap',
        description: 'Базовая кепка с фирменной посадкой.',
      },
      {
        id: 2,
        name: 'Рюкзак City Pack',
        price: 3990,
        sizes: 'One size',
        image: 'https://placehold.co/600x720?text=Backpack',
        description: 'Городской рюкзак для повседневной носки.',
      },
    ],
  },
  sale: {
    title: 'Акционные товары',
    subtitle: 'Товары со скидкой',
    subcategories: ['Сезонная распродажа', 'Последние размеры', 'Спецпредложения'],
    products: [
      {
        id: 3,
        name: 'Худи Urban Warm',
        price: 3290,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Sale+Hoodie',
        description: 'Худи по специальной цене.',
      },
    ],
  },
  pants: {
    title: 'Брюки и Шорты',
    subtitle: 'Основные позиции раздела',
    subcategories: ['Брюки', 'Шорты', 'Джоггеры', 'Карго'],
    products: [
      {
        id: 4,
        name: 'Брюки Trail Fit',
        price: 4590,
        sizes: 'S, M, L',
        image: 'https://placehold.co/600x720?text=Pants',
        description: 'Удобные брюки для города и outdoor.',
      },
    ],
  },
  hats: {
    title: 'Головные уборы',
    subtitle: 'Подкатегории раздела',
    subcategories: ['Кепки', 'Шапки', 'Панамы'],
    products: [
      {
        id: 5,
        name: 'Шапка North Beanie',
        price: 1290,
        sizes: 'One size',
        image: 'https://placehold.co/600x720?text=Beanie',
        description: 'Теплая шапка для холодной погоды.',
      },
    ],
  },
  hoodies: {
    title: 'Джемпера, свитшоты, толстовки',
    subtitle: 'Подкатегории раздела',
    subcategories: ['Свитшоты', 'Толстовки', 'Худи', 'Флисовые модели'],
    products: [
      {
        id: 6,
        name: 'Свитшот Basic Crew',
        price: 3590,
        sizes: 'S, M, L, XL',
        image: 'https://placehold.co/600x720?text=Sweatshirt',
        description: 'Минималистичный свитшот на каждый день.',
      },
      {
        id: 7,
        name: 'Худи Urban Warm',
        price: 4290,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Hoodie',
        description: 'Теплое худи свободного кроя.',
      },
    ],
  },
  vests: {
    title: 'Жилеты',
    subtitle: 'Подкатегории раздела',
    subcategories: ['Утепленные жилеты', 'Спортивные жилеты', 'Легкие жилеты'],
    products: [
      {
        id: 8,
        name: 'Жилет Urban Layer',
        price: 4990,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Vest',
        description: 'Легкий жилет для многослойных образов.',
      },
    ],
  },
  suits: {
    title: 'Костюмы, комплекты',
    subtitle: 'Подкатегории раздела',
    subcategories: ['Спортивные костюмы', 'Комплекты для команд', 'Повседневные комплекты'],
    products: [
      {
        id: 9,
        name: 'Костюм Active North',
        price: 6990,
        sizes: 'S, M, L, XL',
        image: 'https://placehold.co/600x720?text=Suit',
        description: 'Спортивный костюм для города и тренировок.',
      },
    ],
  },
  jackets: {
    title: 'Пуховики, куртки, ветровки',
    subtitle: 'Подкатегории раздела',
    subcategories: ['Пуховики', 'Куртки', 'Ветровки', 'Демисезонные модели'],
    products: [
      {
        id: 10,
        name: 'Куртка Outdoor Line',
        price: 8990,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Jacket',
        description: 'Функциональная модель для прогулок и поездок.',
      },
    ],
  },
  shirts: {
    title: 'Рубашки',
    subtitle: 'Подкатегории раздела',
    subcategories: ['Повседневные рубашки', 'Оверсайз модели', 'Фланель'],
    products: [
      {
        id: 11,
        name: 'Рубашка City Shirt',
        price: 3790,
        sizes: 'M, L, XL',
        image: 'https://placehold.co/600x720?text=Shirt',
        description: 'Легкая рубашка для повседневной носки.',
      },
    ],
  },
  tshirts: {
    title: 'Футболки и Лонгсливы',
    subtitle: 'Подкатегории раздела',
    subcategories: ['Футболки', 'Лонгсливы', 'Базовые модели', 'Оверсайз'],
    products: [
      {
        id: 12,
        name: 'Футболка Basic TETIM',
        price: 1990,
        sizes: 'S, M, L',
        image: 'https://placehold.co/600x720?text=T-Shirt',
        description: 'Базовая футболка из плотного хлопка.',
      },
    ],
  },
};

const categories = [
  { key: 'accessories', title: 'Аксессуары' },
  { key: 'sale', title: 'Акционные товары' },
  { key: 'pants', title: 'Брюки и Шорты' },
  { key: 'hats', title: 'Головные уборы' },
  { key: 'hoodies', title: 'Джемпера, свитшоты, толстовки' },
  { key: 'vests', title: 'Жилеты' },
  { key: 'suits', title: 'Костюмы, комплекты' },
  { key: 'jackets', title: 'Пуховики, куртки, ветровки' },
  { key: 'shirts', title: 'Рубашки' },
  { key: 'tshirts', title: 'Футболки и Лонгсливы' },
];

function formatPrice(value: number) {
  return `${Number(value || 0).toLocaleString('ru-RU')} ₽`;
}

function getAllProducts() {
  return Object.values(catalogData).flatMap((section) =>
    section.products.map((product) => ({
      ...product,
      categoryTitle: section.title,
    })),
  );
}

export default function CatalogScreen() {
  const [currentCategory, setCurrentCategory] = useState('accessories');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});

  const currentData = catalogData[currentCategory];

  const products = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return currentData.products.map((product) => ({
        ...product,
        categoryTitle: currentData.title,
      }));
    }

    return getAllProducts().filter((product) => {
      const name = product.name.toLowerCase();
      const description = product.description.toLowerCase();
      const category = product.categoryTitle.toLowerCase();

      return (
        name.includes(query) ||
        description.includes(query) ||
        category.includes(query)
      );
    });
  }, [search, currentCategory]);

  const pageTitle = search.trim() ? 'Поиск' : currentData.title;
  const pageSubtitle = search.trim()
    ? `Результаты по запросу: ${search}`
    : currentData.subtitle;

  const increaseCartItem = (productId: number) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const decreaseCartItem = (productId: number) => {
    setCart((prev) => {
      const nextQty = (prev[productId] || 0) - 1;
      const nextCart = { ...prev };

      if (nextQty <= 0) {
        delete nextCart[productId];
      } else {
        nextCart[productId] = nextQty;
      }

      return nextCart;
    });
  };

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.container}>
          <View style={styles.headerInner}>
            <TouchableOpacity onPress={() => router.push('/')}>
              <Image
                source={require('../assets/images/logo-full.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.catalogButton}>
              <Text style={styles.catalogButtonText}>Каталог</Text>
            </TouchableOpacity>

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Поиск по товарам"
              placeholderTextColor="#777"
              style={styles.searchInput}
            />

            <TouchableOpacity onPress={() => router.push('/cart')}>
              <Text style={styles.loginText}>Корзина {cartCount}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.container}>
        <View style={styles.catalogLayout}>
          <View style={styles.sidebar}>
            {categories.map((category) => {
              const active = category.key === currentCategory;

              return (
                <TouchableOpacity
                  key={category.key}
                  style={[styles.treeCategory, active && styles.treeCategoryActive]}
                  onPress={() => {
                    setCurrentCategory(category.key);
                    setSearch('');
                  }}
                >
                  <Text style={styles.treePlus}>⊕</Text>
                  <Text style={[styles.treeText, active && styles.treeTextActive]}>
                    {category.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.catalogContent}>
            <View style={styles.catalogHead}>
              <Text style={styles.catalogTitle}>{pageTitle}</Text>
              <Text style={styles.catalogSubtitle}>{pageSubtitle}</Text>
            </View>

            {!search.trim() && (
              <View style={styles.subcategoryGrid}>
                {currentData.subcategories.map((item) => (
                  <TouchableOpacity key={item} style={styles.subcategoryCard}>
                    <Text style={styles.subcategoryText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.productsGrid}>
              {products.map((product) => {
                const qty = cart[product.id] || 0;

                return (
                  <View key={product.id} style={styles.productCard}>
                    <TouchableOpacity
                      onPress={() => router.push(`/product/${product.id}`)}
                      style={styles.productImageWrap}
                    >
                      <Image
                        source={{ uri: product.image }}
                        style={styles.productImage}
                      />
                    </TouchableOpacity>

                    <View style={styles.productBody}>
                      <TouchableOpacity
                        onPress={() => router.push(`/product/${product.id}`)}
                      >
                        <Text style={styles.productCategory}>
                          {product.categoryTitle}
                        </Text>
                        <Text style={styles.productTitle}>{product.name}</Text>
                        <Text style={styles.productDesc}>
                          {product.description}
                        </Text>
                      </TouchableOpacity>

                      <View style={styles.productMeta}>
                        <Text style={styles.productPrice}>
                          {formatPrice(product.price)}
                        </Text>
                        <Text style={styles.productSize}>{product.sizes}</Text>
                      </View>

                      {qty > 0 ? (
                        <View style={styles.cartStepper}>
                          <TouchableOpacity
                            style={styles.stepperButton}
                            onPress={() => decreaseCartItem(product.id)}
                          >
                            <Text style={styles.stepperButtonText}>−</Text>
                          </TouchableOpacity>

                          <Text style={styles.stepperQty}>{qty} шт.</Text>

                          <TouchableOpacity
                            style={styles.stepperButton}
                            onPress={() => increaseCartItem(product.id)}
                          >
                            <Text style={styles.stepperButtonText}>+</Text>
                          </TouchableOpacity>
                        </View>
                      ) : (
                        <TouchableOpacity
                          style={styles.addCartButton}
                          onPress={() => increaseCartItem(product.id)}
                        >
                          <Text style={styles.addCartButtonText}>В корзину</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                );
              })}

              {products.length === 0 && (
                <Text style={styles.emptyText}>Ничего не найдено</Text>
              )}
            </View>
          </View>
        </View>
      </View>

      <View style={styles.toast}>
        <Text style={styles.toastText}>Каталог перенесён из HTML</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f6f3ee',
  },
  content: {
    paddingBottom: 40,
  },
  container: {
    width: '92%',
    maxWidth: 1320,
    alignSelf: 'center',
  },

  header: {
    backgroundColor: '#f6f3ee',
    borderBottomWidth: 1,
    borderBottomColor: '#e5ddd2',
  },
  headerInner: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  logo: {
    width: 220,
    height: 64,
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
    paddingHorizontal: 8,
  },

  catalogLayout: {
    paddingTop: 26,
    paddingBottom: 34,
    flexDirection: 'row',
    gap: 24,
    alignItems: 'flex-start',
  },
  sidebar: {
    width: 320,
    backgroundColor: '#f3f3f3',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 14,
    gap: 4,
  },
  treeCategory: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 10,
  },
  treeCategoryActive: {
    backgroundColor: '#f4de84',
  },
  treePlus: {
    color: '#7c7c7c',
    fontSize: 13,
    width: 16,
  },
  treeText: {
    flex: 1,
    color: '#222222',
    fontSize: 16,
  },
  treeTextActive: {
    fontWeight: '800',
  },

  catalogContent: {
    flex: 1,
    minWidth: 0,
  },
  catalogHead: {
    marginBottom: 18,
  },
  catalogTitle: {
    marginBottom: 6,
    color: '#111111',
    fontSize: 32,
    fontWeight: '900',
  },
  catalogSubtitle: {
    color: '#6c6c6c',
    fontSize: 16,
  },

  subcategoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginBottom: 24,
  },
  subcategoryCard: {
    width: '31.8%',
    minWidth: 180,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#e5ddd2',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  subcategoryText: {
    color: '#111111',
    fontWeight: '800',
    fontSize: 15,
  },

  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
  },
  productCard: {
    width: '31.7%',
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
    height: 310,
    backgroundColor: '#f3ede3',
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
  cartStepper: {
    width: '100%',
    minHeight: 46,
    borderRadius: 14,
    backgroundColor: '#f3ede3',
    borderWidth: 1,
    borderColor: '#e5ddd2',
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  stepperButton: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperButtonText: {
    color: '#111111',
    fontSize: 24,
    fontWeight: '800',
  },
  stepperQty: {
    flex: 1,
    textAlign: 'center',
    color: '#111111',
    fontWeight: '900',
  },

  emptyText: {
    color: '#6c6c6c',
    fontSize: 17,
  },
  toast: {
    display: 'none',
  },
  toastText: {
    color: '#FFFFFF',
  },
});