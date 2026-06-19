export const PIPELINE_STAGES = {
  buyer: ['new-lead', 'pre-approved', 'showing', 'offer', 'under-contract', 'closed'],
  seller: ['new-lead', 'listing-prep', 'active', 'under-contract', 'closed'],
  event: ['registered', 'attended', 'follow-up', 'converted'],
};

export const STAGE_LABELS = {
  'new-lead': 'New Lead',
  'pre-approved': 'Pre-Approved',
  showing: 'Showing',
  offer: 'Offer Made',
  'under-contract': 'Under Contract',
  closed: 'Closed',
  'listing-prep': 'Listing Prep',
  active: 'Active Listing',
  registered: 'Registered',
  attended: 'Attended',
  'follow-up': 'Follow-Up',
  converted: 'Converted',
};

export const AGENTS = [
  'Tara Carter',
  'Marcus Reyes',
  'Sofia Delgado',
  'Brian Holt',
  'Elena Vasquez',
];

export const SAMPLE_CONTACTS = [
  { id: 'C001', name: 'John Smith', phone: '(305) 555-0100', email: 'john.smith@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'pre-approved', deal_value: 650000, last_interaction: '2026-06-15', assigned_agent: 'Tara Carter', tags: ['buyer:hot', 'luxury:highnetworth'], notes: 'Looking in Pompano Beach area.' },
  { id: 'C002', name: 'Maria Gonzalez', phone: '(954) 555-0101', email: 'maria.g@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'showing', deal_value: 480000, last_interaction: '2026-06-10', assigned_agent: 'Marcus Reyes', tags: ['buyer:warm'], notes: '' },
  { id: 'C003', name: 'David Lee', phone: '(786) 555-0102', email: 'dlee@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'new-lead', deal_value: 525000, last_interaction: '2026-06-17', assigned_agent: 'Sofia Delgado', tags: ['buyer:cold'], notes: 'First-time buyer, needs financing guidance.' },
  { id: 'C004', name: 'Karen Whitfield', phone: '(561) 555-0103', email: 'karen.w@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'offer', deal_value: 920000, last_interaction: '2026-06-16', assigned_agent: 'Tara Carter', tags: ['buyer:hot', 'luxury:highnetworth'], notes: 'Offer submitted on waterfront property.' },
  { id: 'C005', name: 'Robert Chen', phone: '(305) 555-0104', email: 'rchen@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'under-contract', deal_value: 1100000, last_interaction: '2026-06-12', assigned_agent: 'Tara Carter', tags: ['buyer:hot', 'luxury:highnetworth'], notes: 'Cash buyer. Closing next month.' },
  { id: 'C006', name: 'Angela Brooks', phone: '(954) 555-0105', email: 'abrooks@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'pre-approved', deal_value: 410000, last_interaction: '2026-06-08', assigned_agent: 'Brian Holt', tags: ['buyer:warm'], notes: '' },
  { id: 'C007', name: 'Thomas Wright', phone: '(786) 555-0106', email: 'twright@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'showing', deal_value: 700000, last_interaction: '2026-06-14', assigned_agent: 'Elena Vasquez', tags: ['buyer:warm'], notes: 'Wants gated community.' },
  { id: 'C008', name: 'Patricia Adams', phone: '(561) 555-0107', email: 'padams@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'new-lead', deal_value: 380000, last_interaction: '2026-06-18', assigned_agent: 'Marcus Reyes', tags: ['buyer:cold'], notes: '' },
  { id: 'C009', name: 'James Foster', phone: '(305) 555-0108', email: 'jfoster@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'offer', deal_value: 615000, last_interaction: '2026-06-11', assigned_agent: 'Sofia Delgado', tags: ['buyer:hot'], notes: '' },
  { id: 'C010', name: 'Linda Marsh', phone: '(954) 555-0109', email: 'lmarsh@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'pre-approved', deal_value: 550000, last_interaction: '2026-06-09', assigned_agent: 'Tara Carter', tags: ['buyer:warm'], notes: '' },
  { id: 'C011', name: 'Steven Park', phone: '(786) 555-0110', email: 'spark@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'showing', deal_value: 495000, last_interaction: '2026-06-13', assigned_agent: 'Brian Holt', tags: ['buyer:warm'], notes: '' },
  { id: 'C012', name: 'Nancy Diaz', phone: '(561) 555-0111', email: 'ndiaz@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'new-lead', deal_value: 460000, last_interaction: '2026-06-17', assigned_agent: 'Elena Vasquez', tags: ['buyer:cold'], notes: '' },

  { id: 'C013', name: 'William Harper', phone: '(305) 555-0112', email: 'wharper@example.com', segment: 'seller', pipeline_name: 'seller', pipeline_stage: 'active', deal_value: 875000, last_interaction: '2026-06-15', assigned_agent: 'Tara Carter', tags: ['seller:luxury'], notes: 'Harbor Village listing.' },
  { id: 'C014', name: 'Diane Kowalski', phone: '(954) 555-0113', email: 'dkowalski@example.com', segment: 'seller', pipeline_name: 'seller', pipeline_stage: 'listing-prep', deal_value: 620000, last_interaction: '2026-06-10', assigned_agent: 'Marcus Reyes', tags: ['seller:standard'], notes: 'Staging scheduled.' },
  { id: 'C015', name: 'Frank Russo', phone: '(786) 555-0114', email: 'frusso@example.com', segment: 'seller', pipeline_name: 'seller', pipeline_stage: 'under-contract', deal_value: 1050000, last_interaction: '2026-06-16', assigned_agent: 'Tara Carter', tags: ['seller:luxury'], notes: 'Closing in 3 weeks.' },
  { id: 'C016', name: 'Cynthia Ortiz', phone: '(561) 555-0115', email: 'cortiz@example.com', segment: 'seller', pipeline_name: 'seller', pipeline_stage: 'active', deal_value: 540000, last_interaction: '2026-06-12', assigned_agent: 'Sofia Delgado', tags: ['seller:standard'], notes: '' },
  { id: 'C017', name: 'George Mitchell', phone: '(305) 555-0116', email: 'gmitchell@example.com', segment: 'seller', pipeline_name: 'seller', pipeline_stage: 'new-lead', deal_value: 715000, last_interaction: '2026-06-18', assigned_agent: 'Brian Holt', tags: ['seller:standard'], notes: 'Considering listing in Q3.' },

  { id: 'C018', name: 'Rachel Simmons', phone: '(954) 555-0117', email: 'rsimmons@realty.com', segment: 'agent', pipeline_name: '', pipeline_stage: '', deal_value: null, last_interaction: '2026-06-05', assigned_agent: 'Tara Carter', tags: ['referral:top'], notes: 'Sent 3 referrals YTD.' },
  { id: 'C019', name: 'Victor Alvarez', phone: '(786) 555-0118', email: 'valvarez@realty.com', segment: 'agent', pipeline_name: '', pipeline_stage: '', deal_value: null, last_interaction: '2026-06-02', assigned_agent: 'Marcus Reyes', tags: ['referral:active'], notes: '' },
  { id: 'C020', name: 'Helen Tran', phone: '(561) 555-0119', email: 'htran@realty.com', segment: 'agent', pipeline_name: '', pipeline_stage: '', deal_value: null, last_interaction: '2026-05-29', assigned_agent: 'Sofia Delgado', tags: ['referral:active'], notes: '' },
  { id: 'C021', name: 'Oscar Bennett', phone: '(305) 555-0120', email: 'obennett@realty.com', segment: 'agent', pipeline_name: '', pipeline_stage: '', deal_value: null, last_interaction: '2026-06-01', assigned_agent: 'Tara Carter', tags: ['referral:top'], notes: 'Top referral partner.' },
  { id: 'C022', name: 'Isabel Moreno', phone: '(954) 555-0121', email: 'imoreno@realty.com', segment: 'agent', pipeline_name: '', pipeline_stage: '', deal_value: null, last_interaction: '2026-05-25', assigned_agent: 'Elena Vasquez', tags: ['referral:active'], notes: '' },

  { id: 'C023', name: 'Carole Royce', phone: '(786) 555-0122', email: 'croyce@example.com', segment: 'past_client', pipeline_name: '', pipeline_stage: '', deal_value: null, last_interaction: '2026-06-19', assigned_agent: 'Tara Carter', tags: ['past_client:closed'], notes: 'Closed June 2026. Cash deal.' },
  { id: 'C024', name: 'Edward Kim', phone: '(561) 555-0123', email: 'ekim@example.com', segment: 'past_client', pipeline_name: '', pipeline_stage: '', deal_value: null, last_interaction: '2026-04-20', assigned_agent: 'Marcus Reyes', tags: ['past_client:closed'], notes: 'Closed April 2026.' },
  { id: 'C025', name: 'Susan Patel', phone: '(305) 555-0124', email: 'spatel@example.com', segment: 'past_client', pipeline_name: '', pipeline_stage: '', deal_value: null, last_interaction: '2026-03-15', assigned_agent: 'Sofia Delgado', tags: ['past_client:closed'], notes: 'Closed March 2026.' },

  { id: 'C026', name: 'Megan Cole', phone: '(954) 555-0125', email: 'mcole@example.com', segment: 'buyer', pipeline_name: 'buyer', pipeline_stage: 'new-lead', deal_value: 590000, last_interaction: '2026-06-18', assigned_agent: 'Brian Holt', tags: ['buyer:cold', 'event:7levels'], notes: 'Registered for 7 Levels Summer Series.' },
  { id: 'C027', name: 'Anthony Reid', phone: '(786) 555-0126', email: 'areid@example.com', segment: 'buyer', pipeline_name: 'event', pipeline_stage: 'attended', deal_value: 450000, last_interaction: '2026-06-17', assigned_agent: 'Elena Vasquez', tags: ['event:7levels'], notes: '' },
  { id: 'C028', name: 'Brenda Lopez', phone: '(561) 555-0127', email: 'blopez@example.com', segment: 'buyer', pipeline_name: 'event', pipeline_stage: 'follow-up', deal_value: 520000, last_interaction: '2026-06-16', assigned_agent: 'Tara Carter', tags: ['event:workshop'], notes: '' },
  { id: 'C029', name: 'Charles Doyle', phone: '(305) 555-0128', email: 'cdoyle@example.com', segment: 'buyer', pipeline_name: 'event', pipeline_stage: 'converted', deal_value: 680000, last_interaction: '2026-06-10', assigned_agent: 'Marcus Reyes', tags: ['event:7levels'], notes: 'Converted to active buyer.' },
  { id: 'C030', name: 'Donna Ferris', phone: '(954) 555-0129', email: 'dferris@example.com', segment: 'buyer', pipeline_name: 'event', pipeline_stage: 'registered', deal_value: null, last_interaction: '2026-06-19', assigned_agent: 'Sofia Delgado', tags: ['event:harborvillage'], notes: '' },
];

export const SAMPLE_CLOSED_DEALS = [
  { id: 'D001', address: '491 SE 15th Ave, Pompano Beach, FL 33060', close_date: '2026-06-23', sale_price: 850000, gci: 25500, buyer_name: 'Carole Royce', seller_name: 'Previous Owner', listing_agent: 'Tara Carter', referral_source: 'Agent Referral', tara_commission: 12750, agent_commission: 8160, broker_commission: 4590, notes: 'Cash deal. Closed on time.' },
  { id: 'D002', address: '1220 NE 12th St, Fort Lauderdale, FL 33304', close_date: '2026-05-30', sale_price: 1120000, gci: 33600, buyer_name: 'Edward Kim', seller_name: 'Coastal Holdings LLC', listing_agent: 'Tara Carter', referral_source: 'Direct', tara_commission: 16800, agent_commission: 10752, broker_commission: 6048, notes: 'Waterfront listing, multiple offers.' },
  { id: 'D003', address: '845 SW 2nd Ave, Boca Raton, FL 33432', close_date: '2026-05-15', sale_price: 695000, gci: 20850, buyer_name: 'Susan Patel', seller_name: 'Mark Jennings', listing_agent: 'Marcus Reyes', referral_source: 'Rachel Simmons', tara_commission: 7500, agent_commission: 9382, broker_commission: 3968, notes: '' },
  { id: 'D004', address: '300 Harbor Village Dr, Pompano Beach, FL 33062', close_date: '2026-04-28', sale_price: 980000, gci: 29400, buyer_name: 'Anthony Reid', seller_name: 'Harbor Village Estates', listing_agent: 'Tara Carter', referral_source: '7 Levels Summer Series', tara_commission: 14700, agent_commission: 9408, broker_commission: 5292, notes: 'Generated from event campaign.' },
  { id: 'D005', address: '77 Las Olas Blvd, Fort Lauderdale, FL 33301', close_date: '2026-04-10', sale_price: 1250000, gci: 37500, buyer_name: 'Charles Doyle', seller_name: 'Olas Properties LLC', listing_agent: 'Tara Carter', referral_source: '7 Levels Summer Series', tara_commission: 18750, agent_commission: 12000, broker_commission: 6750, notes: 'Luxury condo, cash buyer.' },
  { id: 'D006', address: '529 NW 4th St, Deerfield Beach, FL 33441', close_date: '2026-03-22', sale_price: 540000, gci: 16200, buyer_name: 'Linda Marsh', seller_name: 'Janet Coyle', listing_agent: 'Sofia Delgado', referral_source: 'Victor Alvarez', tara_commission: 5800, agent_commission: 7290, broker_commission: 3110, notes: '' },
  { id: 'D007', address: '910 SE 8th Ave, Pompano Beach, FL 33060', close_date: '2026-03-05', sale_price: 415000, gci: 12450, buyer_name: 'Megan Cole', seller_name: 'Estate of R. Hall', listing_agent: 'Brian Holt', referral_source: 'Direct', tara_commission: 4400, agent_commission: 5602, broker_commission: 2448, notes: 'Estate sale.' },
  { id: 'D008', address: '1455 E Atlantic Blvd, Pompano Beach, FL 33060', close_date: '2026-02-18', sale_price: 760000, gci: 22800, buyer_name: 'Robert Chen', seller_name: 'Beachside Holdings', listing_agent: 'Tara Carter', referral_source: 'Helen Tran', tara_commission: 10250, agent_commission: 12810, broker_commission: 5740, notes: '' },
  { id: 'D009', address: '60 Sunset Dr, Boca Raton, FL 33432', close_date: '2026-02-02', sale_price: 1380000, gci: 41400, buyer_name: 'Karen Whitfield', seller_name: 'Sunset Trust', listing_agent: 'Tara Carter', referral_source: 'Oscar Bennett', tara_commission: 18630, agent_commission: 16560, broker_commission: 6210, notes: 'Highest price point YTD.' },
  { id: 'D010', address: '212 SW 9th St, Fort Lauderdale, FL 33315', close_date: '2026-01-20', sale_price: 605000, gci: 18150, buyer_name: 'Steven Park', seller_name: 'Carla Whitman', listing_agent: 'Elena Vasquez', referral_source: 'Isabel Moreno', tara_commission: 6500, agent_commission: 8167, broker_commission: 3483, notes: '' },
];

export const SAMPLE_CAMPAIGNS = [
  { id: 'camp001', name: '7 Levels Summer Series 2026', start_date: '2026-06-17', end_date: '2026-07-08', cost: 2500, registrations: 67, attendees: 54, no_shows: 13, conversions: 3, roi: 127.5, status: 'active' },
  { id: 'camp002', name: 'Harbor Village Direct Mail', start_date: '2026-05-01', end_date: '2026-06-01', cost: 1800, registrations: 0, attendees: 0, no_shows: 0, conversions: 1, roi: 54.4, status: 'completed' },
  { id: 'camp003', name: 'Buyer Workshop June 2026', start_date: '2026-06-05', end_date: '2026-06-19', cost: 950, registrations: 32, attendees: 24, no_shows: 8, conversions: 1, roi: 54.7, status: 'active' },
];
