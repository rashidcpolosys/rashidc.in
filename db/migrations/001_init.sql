-- Everything editable on the site: projects, experience, skills, settings...
-- `draft` is what the admin edits; `published` is the only part visitors see.
CREATE TABLE content_items (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  collection   text NOT NULL,
  slug         text NOT NULL,
  position     integer NOT NULL DEFAULT 0,
  visible      boolean NOT NULL DEFAULT true,
  draft        jsonb NOT NULL,
  published    jsonb,
  published_at timestamptz,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (collection, slug)
);

CREATE INDEX content_items_order_idx ON content_items (collection, position);

-- One row per publish, so an earlier version can be restored.
CREATE TABLE content_revisions (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  item_id    bigint NOT NULL REFERENCES content_items (id) ON DELETE CASCADE,
  data       jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX content_revisions_item_idx ON content_revisions (item_id, created_at DESC);

-- The files themselves live in the private storage bucket.
CREATE TABLE media (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  object_key text NOT NULL UNIQUE,
  filename   text NOT NULL,
  mime_type  text NOT NULL,
  size_bytes integer NOT NULL CHECK (size_bytes > 0),
  width      integer,
  height     integer,
  alt        text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE resumes (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  object_key text NOT NULL UNIQUE,
  filename   text NOT NULL,
  size_bytes integer NOT NULL CHECK (size_bytes > 0),
  is_current boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- At most one resume can be the current one.
CREATE UNIQUE INDEX resumes_one_current_idx ON resumes (is_current) WHERE is_current;
