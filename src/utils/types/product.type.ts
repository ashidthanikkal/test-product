export type Product = {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
};

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}