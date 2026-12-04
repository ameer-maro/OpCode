CREATE TABLE IF NOT EXISTS opcode_research_cache (query_hash text PRIMARY KEY, results jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
