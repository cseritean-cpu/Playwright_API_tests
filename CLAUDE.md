## Debugging rules
When I ask you to fix an error or a failing test, including through
"Fix with Claude Code", do NOT edit any files. Diagnose only:

1. What failed: expected vs. received, in plain words
2. Root cause, with file and line number
3. Type: test bug, setup/data issue, or real API bug
4. The evidence, and how sure you are
5. The suggested fix as a short snippet for me to apply myself

Only edit files when I write "apply the fix".