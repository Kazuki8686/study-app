-- CreateTable
CREATE TABLE "weekly_records" (
    "id" SERIAL NOT NULL,
    "subject_id" INTEGER NOT NULL,
    "date" TEXT NOT NULL,
    "minutes" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "weekly_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "yearly_records" (
    "id" SERIAL NOT NULL,
    "subject_id" INTEGER NOT NULL,
    "month" TEXT NOT NULL,
    "minutes" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "yearly_records_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "weekly_records_date_idx" ON "weekly_records"("date");

-- CreateIndex
CREATE UNIQUE INDEX "weekly_records_subject_id_date_key" ON "weekly_records"("subject_id", "date");

-- CreateIndex
CREATE INDEX "yearly_records_month_idx" ON "yearly_records"("month");

-- CreateIndex
CREATE UNIQUE INDEX "yearly_records_subject_id_month_key" ON "yearly_records"("subject_id", "month");

-- AddForeignKey
ALTER TABLE "weekly_records" ADD CONSTRAINT "weekly_records_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "yearly_records" ADD CONSTRAINT "yearly_records_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
