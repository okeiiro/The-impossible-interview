// TYPED-ANSWER MATCHING: checks whether what the player typed fits a rule.
// A rule can be:
//   "alice"            -> exact match (ignores upper/lower case and extra spaces)
//   ["alice", "ali"]   -> any of several rules (each one can be any kind of rule)
//   /^al/              -> a regular expression
//   (text) => boolean  -> your own function (text is already trimmed + lowercase)
export function matches(rule, input) {
  const t = input.trim().toLowerCase();                              // normalise what was typed
  if (typeof rule === "string") return t === rule.toLowerCase();     // exact text
  if (Array.isArray(rule)) return rule.some((r) => matches(r, input)); // one of several
  if (rule instanceof RegExp) return rule.test(t);                   // regular expression
  if (typeof rule === "function") return rule(t);                    // custom function
  return false;                                                      // unknown kind of rule
}
