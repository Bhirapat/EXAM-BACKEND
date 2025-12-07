import { stockService } from "../service/stock.service.js";

export const stockController = {
  listByProduct: async (req, res) => {
    const data = await stockService.listByProduct(req.params.id);
    res.json({ success: true, data });
  },

  create: async (req, res) => {
    try {
      const data = await stockService.create(req.body);
      res.json({ success: true, data });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  delete: async (req, res) => {
    try {
      await stockService.delete(req.params.id);
      res.json({ success: true });
    } catch (err) {
      res.status(404).json({ success: false, message: err.message });
    }
  }
};
