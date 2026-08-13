
export const CART_ACTIONS = {
  ADD_ITEM: "ADD_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  CLEAR_CART: "CLEAR_CART",
};

export const initialCartState = {
  items: [], // [{ id, title, price, image, quantity }]
};

export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const { product, quantity } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);

      const items = existing
        ? state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...state.items,
            {
              id: product.id,
              title: product.title,
              price: product.price,
              image: product.image,
              quantity,
            },
          ];

      return { ...state, items };
    }

    case CART_ACTIONS.REMOVE_ITEM: {
      const items = state.items.filter((item) => item.id !== action.payload.id);
      return { ...state, items };
    }

    case CART_ACTIONS.CLEAR_CART:
      return { ...initialCartState };

    default:
      return state;
  }
}
