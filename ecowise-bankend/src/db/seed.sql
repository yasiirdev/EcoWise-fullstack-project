-- Tip content. Applied by `pnpm db:init` after schema.sql.
-- Safe to run multiple times: tips are matched by title, so editing a body here
-- and re-running `pnpm db:init` updates it. Categories must match those in
-- src/Models/hardcoded.js ("Packaging", "Electronics", "Other") or be "General".

INSERT INTO tips (category, title, body) VALUES
  ('Packaging', 'Carry a reusable bottle',
   'A refillable bottle replaces dozens of single-use plastic bottles a year. Fill it from the tap where the water is safe to drink.'),
  ('Packaging', 'Bring your own bag',
   'Keep a foldable bag in your pocket or backpack so you never need a new paper or plastic bag at checkout.'),
  ('Packaging', 'Choose refills and bulk',
   'Larger sizes and refill packs use less packaging per use than many small containers.'),
  ('Packaging', 'Skip the extra wrapping',
   'Pick loose fruit and vegetables instead of pre-packed ones, and say no to gift wrap and extra bags.'),

  ('Electronics', 'Keep devices longer',
   'Most of a phone or laptop''s footprint comes from manufacturing it, so using it an extra year or two is one of the biggest savings you can make.'),
  ('Electronics', 'Repair before replacing',
   'A new battery or screen has a far smaller footprint than a new device. Check a local repair shop before upgrading.'),
  ('Electronics', 'Buy refurbished',
   'Certified refurbished devices work like new without the emissions of manufacturing a new one.'),
  ('Electronics', 'Recycle old electronics properly',
   'Take old devices to an e-waste collection point so their metals can be recovered instead of ending up in landfill.'),

  ('Other', 'Wait before you buy',
   'Waiting 48 hours before a non-essential purchase helps you skip impulse buys you might never use.'),
  ('Other', 'Borrow or rent',
   'For tools and items you rarely use, borrowing from friends or renting avoids buying something new.'),
  ('Other', 'Buy second-hand',
   'Pre-owned furniture, clothes and books do the same job with a fraction of the footprint of new ones.'),
  ('Other', 'Choose durable products',
   'Products that last and can be repaired spread their manufacturing footprint over many more years.'),

  ('General', 'Scan before you buy',
   'Check a product on the Detection page before checkout to compare its footprint with alternatives.'),
  ('General', 'Combine your shopping trips',
   'Doing errands in one trip cuts transport emissions and reduces impulse purchases.'),
  ('General', 'Wash clothes at 30°C',
   'Most clothes get clean at 30°C, and heating the water uses most of a washing machine''s energy.'),
  ('General', 'Try more plant-based meals',
   'Swapping some meat-based meals for plant-based ones is one of the most effective ways to lower your food footprint.'),
  ('General', 'Switch off standby',
   'Turning devices off at the wall instead of leaving them on standby saves electricity every day.'),
  ('General', 'Line-dry your laundry',
   'Drying clothes on a rack instead of in a tumble dryer saves a lot of energy over a year.')
AS new
ON DUPLICATE KEY UPDATE category = new.category, body = new.body;
