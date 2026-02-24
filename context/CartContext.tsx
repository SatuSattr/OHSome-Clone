import React, { createContext, useContext, useState } from 'react';

export interface CartItemType {
    id: number;
    title: string;
    variant: string;
    price: string | number;
    originalPrice?: string;
    imageSource: any;
    quantity: number;
    selected: boolean;
}

interface CartContextType {
    cartItems: CartItemType[];
    addToCart: (item: Omit<CartItemType, 'quantity' | 'selected'>) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, delta: number) => void;
    toggleSelect: (id: number) => void;
    toggleSelectAll: (selectAll: boolean) => void;
    subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Start with empty array eventually, but let's initialize with the demo items to avoid blank space initially, or just empty.
    const [cartItems, setCartItems] = useState<CartItemType[]>([]);

    const addToCart = (newItem: Omit<CartItemType, 'quantity' | 'selected'>) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.id === newItem.id);
            if (existing) {
                return prev.map(item =>
                    item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...newItem, quantity: 1, selected: true }];
        });
    };

    const removeFromCart = (id: number) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id: number, delta: number) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQuantity = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQuantity };
            }
            return item;
        }));
    };

    const toggleSelect = (id: number) => {
        setCartItems(prev => prev.map(item =>
            item.id === id ? { ...item, selected: !item.selected } : item
        ));
    };

    const toggleSelectAll = (selectAll: boolean) => {
        setCartItems(prev => prev.map(item => ({ ...item, selected: selectAll })));
    };

    const subtotal = cartItems.reduce((sum, item) => {
        if (!item.selected) return sum;
        // Handle price strings like "Rp175.000" or raw numbers
        let numericPrice = 0;
        if (typeof item.price === 'string') {
            numericPrice = parseInt(item.price.replace(/[^0-9]/g, ''), 10);
        } else {
            numericPrice = item.price;
        }
        return sum + (numericPrice * item.quantity);
    }, 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            toggleSelect,
            toggleSelectAll,
            subtotal
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
