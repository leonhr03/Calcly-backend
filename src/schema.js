export function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS exams (
      id       INTEGER PRIMARY KEY,
      year     INTEGER NOT NULL,
      type     TEXT    NOT NULL,
      filename TEXT    NOT NULL,
      pdf      BLOB    NOT NULL
    );
  `);
}
