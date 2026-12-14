import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis;

const createPrismaClient = () => {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  });
  return new PrismaClient({ adapter });
};

// আগের কানেকশন থাকলে সেটিই ব্যবহার করবে, নাহলে নতুন তৈরি করবে
const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

const connectDb = async () => {
  try {
    await prisma.$connect();
    console.log("PostgreSQL connected successfully!");
  } catch (error) {
    console.error("PostgreSQL connection failed:", error);
    // Vercel-এ process.exit(1) ব্যবহার না করে error থ্রো করা নিরাপদ
    throw error;
  }
};

export { prisma, connectDb };