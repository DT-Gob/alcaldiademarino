/*
  Warnings:

  - You are about to drop the column `autor` on the `Noticia` table. All the data in the column will be lost.
  - Added the required column `autorId` to the `Noticia` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Noticia" DROP COLUMN "autor",
ADD COLUMN     "autorId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Noticia" ADD CONSTRAINT "Noticia_autorId_fkey" FOREIGN KEY ("autorId") REFERENCES "public"."Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
