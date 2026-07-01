-- CreateEnum
CREATE TYPE "StatusEnum" AS ENUM ('pending', 'completed');

-- CreateEnum
CREATE TYPE "CashFlowType" AS ENUM ('income', 'expense');

-- CreateEnum
CREATE TYPE "Frequency" AS ENUM ('daily', 'weekly', 'biweekly', 'monthly');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" TEXT NOT NULL,
    "phone_number" TEXT,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Category" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Recurring" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "frequency" "Frequency" NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "next_date" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Recurring_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cycle" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "name" TEXT,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "frequency" "Frequency" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cycle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CashFlow" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amount" DECIMAL(15,2) NOT NULL,
    "cycle_id" UUID NOT NULL,
    "receipt_url" TEXT,
    "recurring_id" UUID,
    "paid_date" TIMESTAMP(3),
    "type" "CashFlowType" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "StatusEnum" NOT NULL DEFAULT 'completed',

    CONSTRAINT "CashFlow_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Category_name_key" ON "Category"("name");

-- CreateIndex
CREATE INDEX "Recurring_user_id_idx" ON "Recurring"("user_id");

-- CreateIndex
CREATE INDEX "Recurring_user_id_start_date_idx" ON "Recurring"("user_id", "start_date");

-- CreateIndex
CREATE INDEX "Recurring_user_id_next_date_idx" ON "Recurring"("user_id", "next_date");

-- CreateIndex
CREATE INDEX "Cycle_user_id_idx" ON "Cycle"("user_id");

-- CreateIndex
CREATE INDEX "Cycle_user_id_start_date_idx" ON "Cycle"("user_id", "start_date");

-- CreateIndex
CREATE INDEX "Cycle_user_id_end_date_idx" ON "Cycle"("user_id", "end_date");

-- CreateIndex
CREATE UNIQUE INDEX "Cycle_user_id_start_date_end_date_key" ON "Cycle"("user_id", "start_date", "end_date");

-- CreateIndex
CREATE INDEX "CashFlow_user_id_idx" ON "CashFlow"("user_id");

-- CreateIndex
CREATE INDEX "CashFlow_user_id_cycle_id_idx" ON "CashFlow"("user_id", "cycle_id");

-- CreateIndex
CREATE INDEX "CashFlow_user_id_cycle_id_category_idx" ON "CashFlow"("user_id", "cycle_id", "category");

-- CreateIndex
CREATE INDEX "CashFlow_user_id_cycle_id_recurring_id_idx" ON "CashFlow"("user_id", "cycle_id", "recurring_id");

-- CreateIndex
CREATE INDEX "CashFlow_user_id_cycle_id_recurring_id_paid_date_idx" ON "CashFlow"("user_id", "cycle_id", "recurring_id", "paid_date");

-- CreateIndex
CREATE INDEX "CashFlow_user_id_category_idx" ON "CashFlow"("user_id", "category");

-- CreateIndex
CREATE INDEX "CashFlow_user_id_recurring_id_idx" ON "CashFlow"("user_id", "recurring_id");

-- CreateIndex
CREATE INDEX "CashFlow_receipt_url_idx" ON "CashFlow"("receipt_url");

-- AddForeignKey
ALTER TABLE "Recurring" ADD CONSTRAINT "Recurring_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cycle" ADD CONSTRAINT "Cycle_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CashFlow" ADD CONSTRAINT "CashFlow_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CashFlow" ADD CONSTRAINT "CashFlow_cycle_id_fkey" FOREIGN KEY ("cycle_id") REFERENCES "Cycle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CashFlow" ADD CONSTRAINT "CashFlow_recurring_id_fkey" FOREIGN KEY ("recurring_id") REFERENCES "Recurring"("id") ON DELETE SET NULL ON UPDATE CASCADE;
