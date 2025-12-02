-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Subscription" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "logo" TEXT,
    "amount" DECIMAL(15,2) NOT NULL,
    "frequency" TEXT NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "next_date" TIMESTAMP(3) NOT NULL,
    "category" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Subscription_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BudgetPeriod" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BudgetPeriod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Income" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amount" DECIMAL(15,2) NOT NULL,
    "budget_period_id" UUID NOT NULL,
    "paid_date" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Income_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Expense" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amount" DECIMAL(15,2) NOT NULL,
    "budget_period_id" UUID NOT NULL,
    "receipt_url" TEXT,
    "subscription_id" UUID,
    "due_date" TIMESTAMP(3),
    "paid_date" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Expense_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Subscription_start_date_idx" ON "Subscription"("start_date");

-- CreateIndex
CREATE INDEX "Subscription_next_date_idx" ON "Subscription"("next_date");

-- CreateIndex
CREATE INDEX "Subscription_category_idx" ON "Subscription"("category");

-- CreateIndex
CREATE INDEX "BudgetPeriod_start_date_idx" ON "BudgetPeriod"("start_date");

-- CreateIndex
CREATE INDEX "BudgetPeriod_end_date_idx" ON "BudgetPeriod"("end_date");

-- CreateIndex
CREATE UNIQUE INDEX "BudgetPeriod_start_date_end_date_key" ON "BudgetPeriod"("start_date", "end_date");

-- CreateIndex
CREATE INDEX "Income_budget_period_id_category_idx" ON "Income"("budget_period_id", "category");

-- CreateIndex
CREATE INDEX "Income_budget_period_id_idx" ON "Income"("budget_period_id");

-- CreateIndex
CREATE INDEX "Income_category_idx" ON "Income"("category");

-- CreateIndex
CREATE INDEX "Expense_budget_period_id_idx" ON "Expense"("budget_period_id");

-- CreateIndex
CREATE INDEX "Expense_budget_period_id_category_idx" ON "Expense"("budget_period_id", "category");

-- CreateIndex
CREATE INDEX "Expense_budget_period_id_receipt_url_idx" ON "Expense"("budget_period_id", "receipt_url");

-- CreateIndex
CREATE INDEX "Expense_budget_period_id_subscription_id_idx" ON "Expense"("budget_period_id", "subscription_id");

-- CreateIndex
CREATE INDEX "Expense_category_idx" ON "Expense"("category");

-- CreateIndex
CREATE INDEX "Expense_receipt_url_idx" ON "Expense"("receipt_url");

-- CreateIndex
CREATE INDEX "Expense_subscription_id_idx" ON "Expense"("subscription_id");

-- CreateIndex
CREATE UNIQUE INDEX "Expense_subscription_id_due_date_key" ON "Expense"("subscription_id", "due_date");

-- AddForeignKey
ALTER TABLE "Income" ADD CONSTRAINT "Income_budget_period_id_fkey" FOREIGN KEY ("budget_period_id") REFERENCES "BudgetPeriod"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Expense" ADD CONSTRAINT "Expense_budget_period_id_fkey" FOREIGN KEY ("budget_period_id") REFERENCES "BudgetPeriod"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Expense" ADD CONSTRAINT "Expense_subscription_id_fkey" FOREIGN KEY ("subscription_id") REFERENCES "Subscription"("id") ON DELETE CASCADE ON UPDATE CASCADE;
