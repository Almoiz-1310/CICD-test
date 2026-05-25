-- Run once on an existing database before `npm run db:push`

ALTER TYPE "AssetType" RENAME VALUE 'static_microsite' TO 'microsite';
ALTER TYPE "AssetType" RENAME VALUE 'skill_plugin' TO 'skill';
ALTER TYPE "AssetType" ADD VALUE IF NOT EXISTS 'plugin';
UPDATE assets SET type = 'plugin' WHERE type::text = 'design_system';
