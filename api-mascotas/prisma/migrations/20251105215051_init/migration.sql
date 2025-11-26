/*
  Warnings:

  - You are about to drop the `Owner` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `id_dueño` on the `Mascota` table. All the data in the column will be lost.
  - Added the required column `id_dueno` to the `Mascota` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Owner_correo_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Owner";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "Dueno" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "telefono" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Descripcion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "id_mascota" INTEGER NOT NULL,
    "descripcion" TEXT NOT NULL,
    CONSTRAINT "Descripcion_id_mascota_fkey" FOREIGN KEY ("id_mascota") REFERENCES "Mascota" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Mascota" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "edad" INTEGER NOT NULL,
    "id_dueno" INTEGER NOT NULL,
    CONSTRAINT "Mascota_id_dueno_fkey" FOREIGN KEY ("id_dueno") REFERENCES "Dueno" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Mascota" ("edad", "id", "nombre", "tipo") SELECT "edad", "id", "nombre", "tipo" FROM "Mascota";
DROP TABLE "Mascota";
ALTER TABLE "new_Mascota" RENAME TO "Mascota";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Dueno_correo_key" ON "Dueno"("correo");

-- CreateIndex
CREATE UNIQUE INDEX "Descripcion_id_mascota_key" ON "Descripcion"("id_mascota");
