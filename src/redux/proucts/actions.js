import { ADD_PRODUCT, ADD_QUANTITY, REMOVE_QUANTITY } from "./actionTypes";
export const addProduct = (product) => {
  return {
    type: ADD_PRODUCT,
    payload: product,
  };
};

export const addQuantity = (productID, quantity) => {
  return {
    type: ADD_QUANTITY,
    payload: { productID, quantity },
  };
};

export const removeQuantity = (productID) => {
  return {
    type: REMOVE_QUANTITY,
    payload: { productID },
  };
};
