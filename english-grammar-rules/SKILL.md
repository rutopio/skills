---
name: english-grammar-rules
description: Review and enforce nuanced English grammar rules covering the Oxford comma, semicolons, em dashes, hyphens, smart quotes, split infinitives, double negatives, irregular plurals, conditional mood, collective noun agreement, and "only" placement. Use when the user asks to proofread English text, check grammar, review writing style, or enforce punctuation conventions.
disable-model-invocation: true
---

# English Grammar Rules

A reference of commonly misunderstood or overlooked English grammar rules. When reviewing or producing English text, apply these rules and flag violations.

## 1. The Oxford Comma

In a series of three or more items, **always place a comma before the conjunction** to prevent ambiguity.

```
-- CORRECT (three separate entities):
I met my teachers, Lily, and Lucy.

-- AMBIGUOUS (could mean Lily and Lucy ARE the teachers):
I met my teachers, Lily and Lucy.
```

Omitting the Oxford comma can change meaning entirely. The first sentence describes meeting three parties; the second could describe meeting only two people (the teachers being Lily and Lucy).

## 2. The Semicolon

A semicolon joins two independent clauses without a conjunction, signaling that the ideas are closely related.

```
I have a busy day ahead; I need to finish my work, attend a meeting,
and prepare for a presentation.

She traveled extensively last year; she visited countries in Europe,
Asia, and Africa.
```

Each clause on either side of the semicolon must be able to stand alone as a complete sentence.

## 3. The Em Dash

The em dash (---) is a versatile punctuation mark that can replace parentheses, commas, or colons for stronger emphasis or abrupt interruption.

```
-- Emphasis / elaboration (replaces colon):
The party was fantastic---I enjoyed every moment.

-- Parenthetical insertion (replaces commas or parentheses):
I bought the groceries---milk, eggs, and bread---at the supermarket.
```

Use an em dash when you want more visual weight than a comma but less formality than a colon.

## 4. The Split Infinitive

A split infinitive places an adverb between "to" and the verb (e.g., "to boldly go"). This is **acceptable in modern English** and often reads more naturally.

```
She decided to boldly pursue her dreams.
He promised to carefully consider all the options.
```

However, in formal or academic writing, some style guides still prefer keeping the infinitive intact:

```
-- Formal alternative:
She decided to pursue her dreams boldly.
He promised to consider all the options carefully.
```

**Default**: allow split infinitives for clarity. Only restructure when formal register is required and the meaning is preserved.

## 5. The Double Negative

In standard English, two negatives cancel each other out (making a positive). However, in informal speech and certain dialects, double negatives are used for emphasis.

```
-- Informal emphasis (non-standard):
I can't get no satisfaction.    (= I cannot get any satisfaction)
I don't want none of that.     (= I do not want any of that)

-- Standard form:
I can't get any satisfaction.
I don't want any of that.
```

**Default**: use standard single-negative form. Only use double negatives when deliberately preserving voice, dialect, or rhetorical tone.

## 6. Irregular Plural Nouns

Some English nouns do not follow the regular "-s"/"-es" plural pattern. Common irregular plurals to watch for:

| Singular | Plural | Pattern |
|----------|--------|---------|
| child | children | -ren suffix |
| ox | oxen | -en suffix |
| phenomenon | phenomena | Greek origin |
| criterion | criteria | Greek origin |
| datum | data | Latin origin |
| mouse | mice | vowel change |
| tooth | teeth | vowel change |
| person | people | suppletive |
| cactus | cacti | Latin origin |
| appendix | appendices | Latin origin |

When reviewing text, flag any regularized form of these words (e.g., "phenomenons", "criterions", "childs").

## 7. The Conditional Mood (Subjunctive)

Use "would" or "could" + base verb to express hypothetical or unreal situations.

```
-- Second conditional (present unreal):
If I won the lottery, I would travel the world.
If I could fly, I would soar through the clouds.

-- Common error:
If I would win the lottery, I would travel the world.   [WRONG]
```

The "if" clause takes the simple past; the main clause takes "would" + base form. Never put "would" in the "if" clause for second conditionals.

## 8. Verb Agreement with Collective Nouns

Collective nouns (team, family, committee, group) can take singular or plural verbs depending on meaning:

```
-- Acting as a unit (singular):
The team is practicing for the tournament.
The family enjoys spending time together.

-- Acting as individuals (plural, more common in British English):
The team are arguing about strategy among themselves.
The family have gone their separate ways.
```

**Default**: treat the collective noun as singular when it acts as a unified whole. Use plural only when emphasizing individual members acting independently.

## 9. Placement of "Only"

The position of "only" in a sentence changes its meaning. Place "only" **immediately before the word or phrase it modifies**.

```
Only she said I was wrong.    (= nobody else said it)
She only said I was wrong.    (= she said it but did nothing else)
She said only I was wrong.    (= everyone else was right)
She said I was only wrong.    (= I was merely wrong, nothing worse)
```

When reviewing text, check whether "only" is adjacent to its intended target. Misplaced "only" is one of the most common sources of unintended ambiguity in English.

## 10. Hyphens

A hyphen has exactly three functions. Do not use it for anything else.

1. **Split a word** across lines (line-break hyphenation).
2. **Join compound words**: state-of-the-art, well-known, up-to-date.
3. **Join prefixes to words**: anti-inflammatory, ex-president, mid-century.

A hyphen is **not** a dash. Do not use a hyphen where an en dash (range) or em dash (parenthetical) belongs.

```
-- Compound modifier before a noun:
a well-known author          (hyphenated)
the author is well known     (no hyphen after the noun)

-- Prefix:
mid-2020s, anti-pattern, ex-CEO

-- NOT a hyphen:
pages 10-20      [WRONG -- use en dash: pages 10--20]
I went home-late [WRONG -- hyphen has no business here]
```

## 11. Smart Quotes (Typographic Quotes)

Always use curly / typographic quotes in any text intended to be permanent or professional. Straight (dumb) quotes are typewriter relics.

| Character | Name | Use |
|-----------|------|-----|
| ‘ ’ | Single curly quotes | Quotation inside a quotation, or possessive in some styles |
| “ ” | Double curly quotes | Primary quotation marks |
| ' " | Straight / dumb quotes | Never in finished prose |

```
-- WRONG (straight quotes):
She said "hello" and I said 'goodbye'.

-- CORRECT (smart quotes):
She said “hello” and I said ‘goodbye’.
```

Straight quotes are acceptable in source code, terminal output, and configuration files where typographic characters could cause parsing errors. For foot/inch marks (5'10", 4"x6"), use the prime symbol where available.

Straight quotes are acceptable **only** in source code, terminal output, and configuration files where typographic characters could cause parsing errors.

## Audit Workflow

When reviewing a piece of English text:

1. **Scan for serial commas** -- ensure Oxford commas are present in all lists of three or more.
2. **Check semicolons** -- verify both sides are independent clauses.
3. **Review dashes** -- confirm em dashes are used consistently (not hyphens or en dashes).
4. **Flag split infinitives** -- keep them unless formal register demands otherwise.
5. **Catch double negatives** -- convert to standard form unless preserving voice.
6. **Verify irregular plurals** -- no regularized forms.
7. **Check conditionals** -- no "would" in "if" clauses.
8. **Verify collective noun agreement** -- singular for unity, plural for individuals.
9. **Audit "only" placement** -- must be adjacent to the word it modifies.
10. **Check hyphens** -- used only for compounds, prefixes, and line breaks; not in place of dashes.
11. **Enforce smart quotes** -- curly quotes in prose; straight quotes only in code or config.
