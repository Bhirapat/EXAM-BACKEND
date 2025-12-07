import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const productRepo = {
  findAll: async (skip, take, sortField, sortOrder) =>
    prisma.product.findMany({
      skip,
      take,
      orderBy: { [sortField]: sortOrder }
    }),

  findById: async (id) =>
    prisma.product.findUnique({
      where: { id: Number(id) },
      include: { movements: true }
    }),

  findBySKU: async (sku) =>
    prisma.product.findUnique({ where: { sku } }),

  create: async (data) =>
    prisma.product.create({ data }),

  update: async (id, data) =>
    prisma.product.update({
      where: { id: Number(id) },
      data
    }),

  delete: async (id) =>
    prisma.product.delete({
      where: { id: Number(id) }
    })
};
