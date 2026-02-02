import { ADD_PRODUCT, ADD_QUANTITY, REMOVE_QUANTITY } from "./actionTypes";
import { initialState } from "./initialState";

const nextId = (items) => {
  return items.reduce((maxId, item) => Math.max(maxId, item.id), -1) + 1;
};

const productReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_PRODUCT:
      return [
        ...state,
        {
          id: nextId(state),
          ...action.payload,
          price: parseFloat(action.payload.price),
          quantity: parseInt(action.payload.quantity),
        },
      ];
    case ADD_QUANTITY:
      return state.map((product) => {
        if (product.id === action.payload.productID) {
          return {
            ...product,
            quantity: product.quantity + action.payload.quantity,
          };
        } else {
          return product;
        }
      });
    case REMOVE_QUANTITY:
      return state.map((product) => {
        if (product.id === action.payload.productID && product.quantity > 0) {
          return { ...product, quantity: product.quantity - 1 };
        }
        return product;
      });
    default:
      return state;
  }
};
