 const prisma = require("./prisma");

// Valid models should match names in prisma.schema.prisma
const allowedModels = Object.keys(prisma).filter(key =>
  typeof prisma[key] === "object" && !key.startsWith("_")
);

/**
 * Dynamic model getter
 * @param {string} modelName - Prisma model name
 */
function getModel(modelName) {
  if (!allowedModels.includes(modelName)) {
    throw new Error(`Model '${modelName}' does not exist in Prisma Client`);
  }
  return prisma[modelName];
}

module.exports = getModel;