-- A past paper filed as one exam year carries its academic year, e.g. '2025-26'.
-- Combined "all years" past papers and every other document type leave it NULL.
ALTER TABLE notes ADD COLUMN year TEXT;
