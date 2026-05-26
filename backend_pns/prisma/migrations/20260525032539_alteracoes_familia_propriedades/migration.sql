/*
  Warnings:

  - You are about to drop the column `origem` on the `substances` table. All the data in the column will be lost.
  - You are about to drop the column `propriedades_fisico_quimicas` on the `substances` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "substances" DROP COLUMN "origem",
DROP COLUMN "propriedades_fisico_quimicas",
ADD COLUMN     "especie" TEXT[],
ADD COLUMN     "familia" TEXT[],
ADD COLUMN     "genero" TEXT[],
ADD COLUMN     "mlogp" DOUBLE PRECISION,
ADD COLUMN     "mw" DOUBLE PRECISION,
ADD COLUMN     "nhbacc" DOUBLE PRECISION,
ADD COLUMN     "nhbdon" DOUBLE PRECISION,
ADD COLUMN     "rbn" DOUBLE PRECISION,
ADD COLUMN     "tpsa" DOUBLE PRECISION;
