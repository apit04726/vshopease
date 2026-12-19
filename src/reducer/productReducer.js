import {
  SET_LOADING,
  SET_API_DATA,
  API_ERROR,
  SET_SINGLE_LOADING,
  SET_SINGLE_PRODUCT,
  SET_SINGLE_ERROR,
} from "../common/content";

const CURATED_ORDER = ["Beauty", "Accessories", "Clothes"];

const productReducer = (state, action) => {
  switch (action.type) {
    case SET_LOADING:
      return {
        ...state,
        isLoading: true,
        isError: false,
      };

    case SET_API_DATA: {
      const list = Array.isArray(action.payload) ? action.payload : [];

      // Pick 2 top-rated items from each of the 3 categories (Beauty, Accessories, Clothes)
      const balanced = [];
      CURATED_ORDER.forEach((cat) => {
        const matches = list
          .filter((item) => item.category === cat)
          .sort((a, b) => (b.stars || 0) - (a.stars || 0));
        balanced.push(...matches.slice(0, 2));
      });

      const featureData =
        balanced.length > 0
          ? balanced
          : [...list].sort((a, b) => (b.stars || 0) - (a.stars || 0)).slice(0, 6);

      return {
        ...state,
        isLoading: false,
        isError: false,
        products: list,
        featureProducts: featureData,
      };
    }

    case API_ERROR:
      return {
        ...state,
        isLoading: false,
        isError: true,
      };

    case SET_SINGLE_LOADING:
      return {
        ...state,
        isSingleLoading: true,
        isError: false,
      };

    case SET_SINGLE_PRODUCT:
      return {
        ...state,
        isSingleLoading: false,
        isError: false,
        singleProduct: action.payload || {},
      };

    case SET_SINGLE_ERROR:
      return {
        ...state,
        isSingleLoading: false,
        isError: true,
      };

    default:
      return state;
  }
};

export default productReducer;
