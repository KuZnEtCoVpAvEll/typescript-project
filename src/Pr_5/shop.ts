// Типи товарів
export type BaseProduct = {
    id: number;
    name: string;
    price: number;
};

export type Electronics = BaseProduct & {
    category: 'electronics';
    warranty: number; // місяців
};

export type Clothing = BaseProduct & {
    category: 'clothing';
    size: string;
    color: string;
};

export type Book = BaseProduct & {
    category: 'book';
    author: string;
    pages: number;
};

// Generic функції для пошуку та фільтрації

/**
 * Знаходить товар за id
 * @param products масив товарів
 * @param id ідентифікатор товару
 * @returns товар або undefined
 */
export const findProduct = <T extends BaseProduct>(products: T[], id: number): T | undefined => {
    return products.find(p => p.id === id);
};

/**
 * Фільтрує товари за максимальною ціною
 * @param products масив товарів
 * @param maxPrice максимальна ціна
 * @returns масив товарів, що відповідають ціні
 */
export const filterByPrice = <T extends BaseProduct>(products: T[], maxPrice: number): T[] => {
    return products.filter(p => p.price <= maxPrice);
};

// Типи та функції для кошика
export type CartItem<T extends BaseProduct> = {
    product: T;
    quantity: number;
};

/**
 * Додає товар у кошик
 * @param cart масив елементів кошика
 * @param product товар
 * @param quantity кількість
 * @returns оновлений кошик
 */
export const addToCart = <T extends BaseProduct>(
    cart: CartItem<T>[],
    product: T | undefined,
    quantity: number
): CartItem<T>[] => {
    if (!product) return cart; // перевірка
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ product, quantity });
    }
    return cart;
};

/**
 * Підраховує загальну вартість кошика
 * @param cart масив елементів кошика
 * @returns загальна сума
 */
export const calculateTotal = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
};

// Тестові дані та використання
const electronics: Electronics[] = [
    { id: 1, name: "Телефон", price: 10000, category: 'electronics', warranty: 24 },
    { id: 2, name: "Ноутбук", price: 30000, category: 'electronics', warranty: 36 }
];

const clothing: Clothing[] = [
    { id: 3, name: "Футболка", price: 500, category: 'clothing', size: 'M', color: 'red' },
    { id: 4, name: "Джинси", price: 1200, category: 'clothing', size: 'L', color: 'blue' }
];

const books: Book[] = [
    { id: 5, name: "TypeScript для початківців", price: 700, category: 'book', author: 'Ivan', pages: 350 },
];

// Використання функцій
const phone = findProduct(electronics, 1);
let cart: CartItem<BaseProduct>[] = [];
cart = addToCart(cart, phone, 1);
cart = addToCart(cart, clothing[0], 2);
cart = addToCart(cart, books[0], 1);

console.log("Кошик:", cart);
console.log("Загальна сума:", calculateTotal(cart));

const cheapItems = filterByPrice([...electronics, ...clothing, ...books], 1000);
console.log("Товари до 1000:", cheapItems);
