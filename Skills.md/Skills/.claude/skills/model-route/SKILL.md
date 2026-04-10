# Model Route Command

Auto-recommend the best model tier for the current task.

## Triggers

- `/model-route [task-description] [--budget low|med|high]`
- "recommend model", "which model should I use"

## Routing Heuristic

| Complexity | Budget  | Recommended | Fallback |
|------------|---------|-------------|----------|
| deterministic, mechanical, low-risk | any | haiku | sonnet |
| implementation, refactor, standard review | any | sonnet | opus |
| architecture, deep review, ambiguous requirements | any | opus | sonnet |

**Complexity Indicators:**
- `haiku`: "fix typo", "rename", "add comment", "change color", "update config", "small edit"
- `sonnet`: "implement feature", "refactor", "write tests", "add endpoint", "fix bug", "standard review"
- `opus`: "design system", "architect", "unclear requirements", "deep security review", "complex migration"

**Budget Override:**
- `--budget low`: prefer haiku, fallback to sonnet
- `--budget high`: prefer opus, fallback to sonnet
- `--budget med` (default): use standard heuristic

## Output Format

```
## Model Route Recommendation

| Field | Value |
|-------|-------|
| **Recommended** | sonnet |
| **Confidence** | 85% |
| **Fallback** | opus |
| **Rationale** | Implementation task with standard complexity, sonnet is optimal balance of capability and cost. |
```

## Model Options

- haiku: Anthropic Claude Haiku
- sonnet: Anthropic Claude Sonnet (default)
- opus: Anthropic Claude Opus

> Extensible: add more tiers as needed (e.g., gemini, grok, mixtral).
