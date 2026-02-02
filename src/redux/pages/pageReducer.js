const intialState = {
  home: true,
};
const pageReducer = (state = intialState, action) => {
  switch (action.type) {
    case "HOME":
      return { home: true, cart: false };
    case "CART":
      return { home: false };
    default:
      return state;
  }
};
export default pageReducer;
