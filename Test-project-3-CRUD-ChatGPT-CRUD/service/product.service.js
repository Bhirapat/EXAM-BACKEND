import { productRepo } from "../repository/product.repository.js";
import { stockRepo } from "../repository/stock.repository.js";

export const productService = {
  list: async (page, pageSize, sort) => {
    const skip = (page - 1) * pageSize;
    const take = pageSize;

    let [sortField, sortOrder] = sort.split(":");
    sortOrder = sortOrder || "asc";

    return productRepo.findAll(skip, take, sortField, sortOrder);
  },

  get: async (id) => {
    const product = await productRepo.findById(id);
    if (!product) throw new Error("Product not found");

    const stock = await stockRepo.sumStock(id);

    return { ...product, stock };
  },

  create: async (data) => {
    const exists = await productRepo.findBySKU(data.sku);
    if (exists) throw new Error("SKU already exists");
    if (data.price < 1) throw new Error("Invalid price");

    return productRepo.create(data);
  },

  update: async (id, data) => {
    return productRepo.update(id, data);
  },

  delete: async (id) => {
    return productRepo.delete(id);
  }
};
