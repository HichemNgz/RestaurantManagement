-- CreateTable
CREATE TABLE "NeonHealthProbe" (
    "id" TEXT NOT NULL,
    "note" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NeonHealthProbe_pkey" PRIMARY KEY ("id")
);
