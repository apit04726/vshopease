import { createContext, useContext, useReducer, useEffect } from "react";
import { useProductContext } from "./productcontex";
import reducer from "../reducer/filterReducer";

const FilterContext = createContext();

const initialState = {
  filter_products: [],
  all_products: [],
  grid_view: true,
  sorting_value: "lowest",
  currentPage: 1,
  productsPerPage: 9,
  filters: {
    text: "",
    category: "all",
    company: "all",
    color: "all",
    maxPrice: 0,
    price: 0,
    minPrice: 0,
  },
};

export const FilterContextProvider = ({ children }) => {
  const { products } = useProductContext();
  const [state, dispatch] = useReducer(reducer, initialState);

  const setGridView = () => dispatch({ type: "SET_GRID_VIEW" });
  const setListView = () => dispatch({ type: "SET_LIST_VIEW" });

  const sorting = (event) => {
    dispatch({ type: "GET_SORT_VALUE", payload: event.target.value });
  };

  const updateFilterValue = (event) => {
    const { name, value } = event.target;
    dispatch({ type: "UPDATE_FILTERS_VALUE", payload: { name, value } });
  };

  const clearFilters = () => dispatch({ type: "CLEAR_FILTERS" });

  const setCurrentPage = (page) => {
    dispatch({ type: "SET_CURRENT_PAGE", payload: page });
  };

  // Load products first when API resolves
  useEffect(() => {
    dispatch({ type: "LOAD_FILTER_PRODUCTS", payload: products });
  }, [products]);

  // Filter and sort whenever filters, sorting, or loaded products change
  useEffect(() => {
    if (state.all_products.length > 0) {
      dispatch({ type: "FILTER_PRODUCTS" });
      dispatch({ type: "SORTING_PRODUCTS" });
    }
  }, [state.all_products, state.sorting_value, state.filters]);

  const productsPerPage = state.productsPerPage || 9;
  const totalProducts = state.filter_products.length;
  const totalPages = Math.ceil(totalProducts / productsPerPage);
  const indexOfLastProduct = state.currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = state.filter_products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  useEffect(() => {
    if (totalPages > 0 && state.currentPage > totalPages) {
      dispatch({ type: "SET_CURRENT_PAGE", payload: 1 });
    }
  }, [totalPages, state.currentPage]);

  return (
    <FilterContext.Provider
      value={{
        ...state,
        setGridView,
        setListView,
        sorting,
        updateFilterValue,
        clearFilters,
        setCurrentPage,
        currentProducts,
        totalPages,
        totalProducts,
        currentPage: state.currentPage,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilterContext = () => useContext(FilterContext);
