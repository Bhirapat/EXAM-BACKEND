import { productService } from "../service/product.service.js";

export const productController = {
  list: async (req, res) => {
    try {
      const page = Number(req.query.page) || 1;
      const pageSize = Number(req.query.pageSize) || 10;
      const sort = req.query.sort || "id:asc";

      const data = await productService.list(page, pageSize, sort);
      res.json({ success: true, data });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  get: async (req, res) => {
    try {
      const data = await productService.get(req.params.id);
      res.json({ success: true, data });
    } catch (err) {
      res.status(404).json({ success: false, message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      const data = await productService.create(req.body);
      res.status(201).json({ success: true, data });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  update: async (req, res) => {
    try {
      const data = await productService.update(req.params.id, req.body);
      res.json({ success: true, data });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  delete: async (req, res) => {
    try {
      await productService.delete(req.params.id);
      res.json({ success: true });
    } catch (err) {
      res.status(404).json({ success: false, message: err.message });
    }
  }
};
