/*
  Warnings:

  - The `tags` column on the `Post` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `view` column on the `Post` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "public"."Post" DROP COLUMN "tags",
ADD COLUMN     "tags" TEXT[],
DROP COLUMN "view",
ADD COLUMN     "view" INTEGER NOT NULL DEFAULT 0;
