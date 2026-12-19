import axios from "axios";
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
} from "react";
import reducer from "../reducer/productReducer";
import {
  SET_API_DATA,
  SET_SINGLE_ERROR,
  SET_SINGLE_PRODUCT,
  SET_SINGLE_LOADING,
  SET_LOADING,
  API_ERROR,
} from "../common/content";

const AppContext = createContext();

const DUMMY_BASE = "https://dummyjson.com/products";
const FALLBACK_API = "https://fakestoreapi.com/products";

// Strictly ONLY 3 curated store categories: Beauty, Accessories, Clothes
const CATEGORY_MAP = {
  beauty: "Beauty",
  "skin-care": "Beauty",
  fragrances: "Beauty",
  "womens-bags": "Accessories",
  "womens-jewellery": "Accessories",
  sunglasses: "Accessories",
  "mens-watches": "Accessories",
  "womens-watches": "Accessories",
  "mens-shirts": "Clothes",
  "womens-dresses": "Clothes",
  tops: "Clothes",
};

const STORE_CATEGORIES = ["Beauty", "Accessories", "Clothes"];
const DUMMY_SLUGS = Object.keys(CATEGORY_MAP);

const COLOR_PALETTES = {
  Beauty: ["#F43F5E", "#FB7185", "#FDE68A", "#0F172A"],
  Accessories: ["#0B1F3A", "#0284C7", "#D97706", "#CBD5E1"],
  Clothes: ["#0F172A", "#10B981", "#2563EB", "#E2E8F0"],
};

const formatSubcategory = (cat = "") =>
  String(cat)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();

// Convert USD-based API prices to realistic INR paise (FormatPrice divides by 100)
const toInrPaise = (usdPrice = 0) => Math.round(Number(usdPrice) * 84 * 100);

const mapDummyCategory = (slug = "") => CATEGORY_MAP[String(slug).toLowerCase()] || null;

const mapFakeStoreCategory = (cat = "") => {
  const lower = String(cat).toLowerCase();
  if (lower.includes("jewel")) return "Accessories";
  if (lower.includes("clothing")) return "Clothes";
  return null;
};

const transformDummyProduct = (product) => {
  const id = String(product.id);
  const storeCategory = mapDummyCategory(product.category) || "Accessories";
  const gallery =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.thumbnail
      ? [product.thumbnail]
      : [];

  return {
    id,
    name: product.title || "Product",
    company: product.brand || formatSubcategory(product.category),
    subcategory: formatSubcategory(product.category),
    price: toInrPaise(product.price),
    discountPercentage: Number(product.discountPercentage) || 0,
    description: product.description || "",
    category: storeCategory,
    stock: typeof product.stock === "number" ? product.stock : 15,
    stars: Number(product.rating) || 4.0,
    reviews: Array.isArray(product.reviews)
      ? product.reviews.length
      : Math.max(12, Math.floor((Number(product.id) * 17) % 180)),
    featured: Number(product.rating) >= 4.2,
    colors: COLOR_PALETTES[storeCategory] || COLOR_PALETTES.Accessories,
    image: product.thumbnail || gallery[0] || "",
    images: gallery.map((url, idx) => ({
      url,
      filename: `${id}-${idx + 1}.webp`,
    })),
  };
};

const transformFakeStoreProduct = (product) => {
  const id = String(product.id);
  const storeCategory = mapFakeStoreCategory(product.category) || "Clothes";
  return {
    id,
    name: product.title || "Product",
    company: formatSubcategory(product.category),
    subcategory: formatSubcategory(product.category),
    price: toInrPaise(product.price),
    discountPercentage: 18,
    description: product.description || "",
    category: storeCategory,
    stock: 20,
    stars: Number(product.rating?.rate) || 4.0,
    reviews: Number(product.rating?.count) || 24,
    featured: Number(product.rating?.rate) >= 4.0,
    colors: COLOR_PALETTES[storeCategory] || COLOR_PALETTES.Clothes,
    image: product.image || "",
    images: product.image
      ? [{ url: product.image, filename: `${id}-1.jpg` }]
      : [],
  };
};

const initialState = {
  isLoading: false,
  isError: false,
  products: [],
  featureProducts: [],
  isSingleLoading: false,
  singleProduct: {},
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const getProducts = useCallback(async () => {
    dispatch({ type: SET_LOADING });
    try {
      const results = await Promise.allSettled(
        DUMMY_SLUGS.map((slug) =>
          axios.get(`${DUMMY_BASE}/category/${slug}?limit=12`, { timeout: 10000 })
        )
      );

      const seen = new Set();
      const products = [];

      results.forEach((result) => {
        if (result.status === "fulfilled") {
          const list = Array.isArray(result.value?.data?.products)
            ? result.value.data.products
            : [];
          list.forEach((item) => {
            if (!seen.has(item.id) && mapDummyCategory(item.category)) {
              seen.add(item.id);
              products.push(transformDummyProduct(item));
            }
          });
        }
      });

      if (products.length === 0) throw new Error("Empty curated product list");
      dispatch({ type: SET_API_DATA, payload: products });
      return;
    } catch {
      try {
        const res = await axios.get(FALLBACK_API, { timeout: 10000 });
        const raw = Array.isArray(res.data) ? res.data : [];
        const filtered = raw.filter((item) => mapFakeStoreCategory(item.category));
        if (filtered.length === 0) throw new Error("Empty fallback list");
        dispatch({
          type: SET_API_DATA,
          payload: filtered.map(transformFakeStoreProduct),
        });
      } catch {
        dispatch({ type: API_ERROR });
      }
    }
  }, []);

  const getSingleProduct = useCallback(async (idOrUrl) => {
    dispatch({ type: SET_SINGLE_LOADING });
    const rawId = String(idOrUrl || "").includes("/")
      ? String(idOrUrl).split("/").pop()
      : String(idOrUrl || "");

    try {
      const res = await axios.get(`${DUMMY_BASE}/${rawId}`, { timeout: 10000 });
      if (!res.data || !res.data.id) throw new Error("Invalid product");
      const transformed = transformDummyProduct(res.data);
      dispatch({
        type: SET_SINGLE_PRODUCT,
        payload: { ...transformed, image: transformed.images },
      });
    } catch {
      try {
        const res = await axios.get(`${FALLBACK_API}/${rawId}`, { timeout: 10000 });
        const transformed = transformFakeStoreProduct(res.data);
        dispatch({
          type: SET_SINGLE_PRODUCT,
          payload: { ...transformed, image: transformed.images },
        });
      } catch {
        dispatch({ type: SET_SINGLE_ERROR });
      }
    }
  }, []);

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  return (
    <AppContext.Provider
      value={{
        ...state,
        categories: STORE_CATEGORIES,
        getProducts,
        getSingleProduct,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

const useProductContext = () => useContext(AppContext);

export { AppProvider, AppContext, useProductContext, STORE_CATEGORIES };
