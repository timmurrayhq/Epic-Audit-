-- Epic Social Audit — Database Schema
-- Run this SQL in your Supabase SQL editor to create the required tables.

CREATE TABLE IF NOT EXISTS audits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ig_handle TEXT NOT NULL,
  ig_user_id TEXT,
  niche TEXT NOT NULL,
  profile_data JSONB,
  overall_score INTEGER,
  engagement_rate DECIMAL,
  funnel_distribution JSONB,
  posting_activity JSONB,
  audit_report TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id)
);

CREATE TABLE IF NOT EXISTS audit_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  audit_id UUID REFERENCES audits(id) ON DELETE CASCADE,
  ig_media_id TEXT,
  media_type TEXT,
  caption TEXT,
  funnel_stage TEXT,
  niche_relevance INTEGER,
  hook_score INTEGER,
  quality_score INTEGER,
  content_category TEXT,
  likes INTEGER,
  comments INTEGER,
  saves INTEGER,
  shares INTEGER,
  views INTEGER,
  analysis JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_recommendations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  audit_id UUID REFERENCES audits(id) ON DELETE CASCADE,
  severity TEXT CHECK (severity IN ('high', 'medium', 'low')),
  title TEXT,
  detail TEXT,
  sort_order INTEGER
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_audits_handle ON audits(ig_handle);
CREATE INDEX IF NOT EXISTS idx_audits_created_at ON audits(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_posts_audit_id ON audit_posts(audit_id);
CREATE INDEX IF NOT EXISTS idx_audit_recommendations_audit_id ON audit_recommendations(audit_id);
