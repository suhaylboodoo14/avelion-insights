CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- profiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  plan TEXT DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- data_sources
CREATE TABLE data_sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  file_url TEXT,
  schema_json JSONB,
  sector TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE data_sources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own data sources" ON data_sources FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own data sources" ON data_sources FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own data sources" ON data_sources FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own data sources" ON data_sources FOR DELETE USING (auth.uid() = user_id);

-- dashboards
CREATE TABLE dashboards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  source_id UUID REFERENCES data_sources(id) ON DELETE CASCADE,
  chart_config JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE dashboards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own dashboards" ON dashboards FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own dashboards" ON dashboards FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own dashboards" ON dashboards FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own dashboards" ON dashboards FOR DELETE USING (auth.uid() = user_id);

-- narratives
CREATE TABLE narratives (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  dashboard_id UUID REFERENCES dashboards(id) ON DELETE CASCADE NOT NULL,
  content TEXT,
  period TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE narratives ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view narratives of their dashboards" ON narratives FOR SELECT USING (
  EXISTS (SELECT 1 FROM dashboards WHERE dashboards.id = narratives.dashboard_id AND dashboards.user_id = auth.uid())
);
CREATE POLICY "Users can insert narratives for their dashboards" ON narratives FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM dashboards WHERE dashboards.id = narratives.dashboard_id AND dashboards.user_id = auth.uid())
);
CREATE POLICY "Users can update their narratives" ON narratives FOR UPDATE USING (
  EXISTS (SELECT 1 FROM dashboards WHERE dashboards.id = narratives.dashboard_id AND dashboards.user_id = auth.uid())
);
CREATE POLICY "Users can delete their narratives" ON narratives FOR DELETE USING (
  EXISTS (SELECT 1 FROM dashboards WHERE dashboards.id = narratives.dashboard_id AND dashboards.user_id = auth.uid())
);

-- upgrade_events
CREATE TABLE upgrade_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  trigger_type TEXT NOT NULL,
  converted BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE upgrade_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own upgrade events" ON upgrade_events FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own upgrade events" ON upgrade_events FOR INSERT WITH CHECK (auth.uid() = user_id);
