import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const stockRepo = {
  findByProduct: async (productId) =>
    prisma.stockMovement.findMany({
      where: { productId: Number(productId) },
      orderBy: { createdAt: "desc" }
    }),

  create: async (data) =>
    prisma.stockMovement.create({ data }),

  delete: async (id) =>
    prisma.stockMovement.delete({
      where: { id: Number(id) }
    }),

  sumStock: async (productId) => {
    const movements = await prisma.stockMovement.findMany({
      where: { productId: Number(productId) }
    });

    return movements.reduce((total, m) => {
      return total + (m.type === "IN" ? m.quantity : -m.quantity);
    }, 0);
  }
};
