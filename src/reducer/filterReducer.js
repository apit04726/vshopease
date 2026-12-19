const filterReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_FILTER_PRODUCTS": {
      const list = Array.isArray(action.payload) ? action.payload : [];
      if (list.length === 0) {
        return {
          ...state,
          filter_products: [],
          all_products: [],
          filters: {
            ...state.filters,
            maxPrice: 0,
            minPrice: 0,
            price: 0,
          },
          currentPage: 1,
        };
      }

      const priceArr = list.map((curElem) => Number(curElem.price) || 0);
      const maxPrice = Math.max(...priceArr);
      const minPrice = Math.min(...priceArr);

      return {
        ...state,
        filter_products: [...list],
        all_products: [...list],
        filters: {
          ...state.filters,
          maxPrice,
          minPrice,
          price: maxPrice,
        },
        currentPage: 1,
      };
    }

    case "SET_GRID_VIEW":
      return {
        ...state,
        grid_view: true,
      };

    case "SET_LIST_VIEW":
      return {
        ...state,
        grid_view: false,
      };

    case "GET_SORT_VALUE":
      return {
        ...state,
        sorting_value: action.payload,
        currentPage: 1,
      };

    case "SORTING_PRODUCTS": {
      const { filter_products, sorting_value } = state;
      const tempSortProduct = [...filter_products];

      const sortingProducts = (a, b) => {
        if (sorting_value === "lowest") return a.price - b.price;
        if (sorting_value === "highest") return b.price - a.price;
        if (sorting_value === "a-z") return a.name.localeCompare(b.name);
        if (sorting_value === "z-a") return b.name.localeCompare(a.name);
        return 0;
      };

      return {
        ...state,
        filter_products: tempSortProduct.sort(sortingProducts),
      };
    }

    case "UPDATE_FILTERS_VALUE": {
      const { name, value } = action.payload;
      return {
        ...state,
        filters: {
          ...state.filters,
          [name]: name === "price" ? Number(value) : value,
        },
        currentPage: 1,
      };
    }

    case "FILTER_PRODUCTS": {
      const { all_products } = state;
      let tempFilterProduct = [...all_products];
      const { text, category, company, color, price, maxPrice } = state.filters;

      if (text) {
        const query = text.toLowerCase().trim();
        tempFilterProduct = tempFilterProduct.filter(
          (curElem) =>
            curElem.name.toLowerCase().includes(query) ||
            curElem.category.toLowerCase().includes(query) ||
            (curElem.company && curElem.company.toLowerCase().includes(query))
        );
      }

      if (category !== "all") {
        tempFilterProduct = tempFilterProduct.filter(
          (curElem) => curElem.category === category
        );
      }

      if (company !== "all") {
        tempFilterProduct = tempFilterProduct.filter(
          (curElem) =>
            (curElem.company || "").toLowerCase() === company.toLowerCase()
        );
      }

      if (color !== "all") {
        tempFilterProduct = tempFilterProduct.filter(
          (curElem) =>
            Array.isArray(curElem.colors) && curElem.colors.includes(color)
        );
      }

      if (maxPrice > 0) {
        const maxSelected = Number(price);
        if (!Number.isNaN(maxSelected)) {
          tempFilterProduct = tempFilterProduct.filter(
            (curElem) => curElem.price <= maxSelected
          );
        }
      }

      return {
        ...state,
        filter_products: tempFilterProduct,
      };
    }

    case "CLEAR_FILTERS":
      return {
        ...state,
        filters: {
          ...state.filters,
          text: "",
          category: "all",
          company: "all",
          color: "all",
          price: state.filters.maxPrice,
        },
        currentPage: 1,
      };

    case "SET_CURRENT_PAGE":
      return {
        ...state,
        currentPage: action.payload,
      };

    default:
      return state;
  }
};

export default filterReducer;
