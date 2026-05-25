-- Migrate AssetStatus enum to workflow states (run before prisma db push on existing DBs)
-- draft, submitted, under_review, approved, rework_requested, decommissioned

CREATE TYPE "AssetStatus_new" AS ENUM (
  'draft',
  'submitted',
  'under_review',
  'approved',
  'rework_requested',
  'decommissioned'
);

ALTER TABLE "assets"
  ALTER COLUMN "status" DROP DEFAULT;

ALTER TABLE "assets"
  ALTER COLUMN "status" TYPE "AssetStatus_new"
  USING (
    CASE "status"::text
      WHEN 'draft' THEN 'draft'::"AssetStatus_new"
      WHEN 'active' THEN 'submitted'::"AssetStatus_new"
      WHEN 'in_review' THEN 'under_review'::"AssetStatus_new"
      WHEN 'approved' THEN 'approved'::"AssetStatus_new"
      WHEN 'polished' THEN 'approved'::"AssetStatus_new"
      WHEN 'changes_requested' THEN 'rework_requested'::"AssetStatus_new"
      WHEN 'rejected' THEN 'rework_requested'::"AssetStatus_new"
      WHEN 'deprecated' THEN 'decommissioned'::"AssetStatus_new"
      ELSE 'draft'::"AssetStatus_new"
    END
  );

ALTER TABLE "assets"
  ALTER COLUMN "status" SET DEFAULT 'draft'::"AssetStatus_new";

DROP TYPE "AssetStatus";
ALTER TYPE "AssetStatus_new" RENAME TO "AssetStatus";

-- KPI snapshot column rename (optional; skip if column already renamed)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'kpi_snapshots' AND column_name = 'polished_asset_count'
  ) THEN
    ALTER TABLE "kpi_snapshots" RENAME COLUMN "polished_asset_count" TO "approved_asset_count";
  END IF;
END $$;
