import { stockRepo } from "../repository/stock.repository.js";
import { productRepo } from "../repository/product.repository.js";

export const stockService = {
  listByProduct: async (productId) => {
    return stockRepo.findByProduct(productId);
  },

  create: async ({ productId, quantity, type }) => {
    const product = await productRepo.findById(productId);
    if (!product) throw new Error("Product not found");

    const currentStock = await stockRepo.sumStock(productId);

    if (type === "OUT" && currentStock < quantity) {
      throw new Error("Insufficient stock");
    }

    return stockRepo.create({ productId, quantity, type });
  },

  delete: async (id) => {
    return stockRepo.delete(id);
  }
};
