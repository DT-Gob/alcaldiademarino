/*
  Warnings:

  - Added the required column `contenido` to the `Noticia` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Noticia" ADD COLUMN     "contenido" TEXT NOT NULL;
