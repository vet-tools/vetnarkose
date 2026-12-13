// Versionsangaben. Im Repo steht hier der lokale Entwicklungsstand.
// Die GitHub Action überschreibt die Datei beim Ausliefern:
//   Beta:  { kanal:'beta',  version:'0.1.0', commit:'…', datum:'…' }
//   Alpha: { kanal:'alpha', nach:'0.1.0',    commit:'…', datum:'…' }
self.VN_BUILD = { kanal: 'dev', version: null, nach: null, commit: null, datum: null };
