-- CreateTable
CREATE TABLE "Preset" (
    "id" SERIAL NOT NULL,
    "tujuan" TEXT NOT NULL,
    "lebar" INTEGER NOT NULL,
    "tinggi" INTEGER NOT NULL,
    "rasio" TEXT NOT NULL,
    "badge" TEXT NOT NULL DEFAULT 'bg-primary',
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Preset_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Preset_tujuan_key" ON "Preset"("tujuan");
