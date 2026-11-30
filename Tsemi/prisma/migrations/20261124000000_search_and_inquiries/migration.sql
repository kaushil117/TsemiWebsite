CREATE TABLE "SearchDocument" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "href" TEXT NOT NULL
);

CREATE INDEX "SearchDocument_full_text_idx" ON "SearchDocument" USING GIN ((
    setweight(to_tsvector('english', "title"), 'A') ||
    setweight(to_tsvector('english', "category"), 'B') ||
    setweight(to_tsvector('english', "description"), 'C')
));

CREATE TABLE "Inquiry" (
    "id" UUID PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "notificationId" TEXT
);
