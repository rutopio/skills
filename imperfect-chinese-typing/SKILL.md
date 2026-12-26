---

name: imperfect-chinese-typing
description: Rewrite Chinese text so it reads like a quick, unproofread message, with sparse and believable input-method slips, looser phrasing, and small punctuation lapses. Use when asked to make Chinese text look casually typed, add natural typos, or simulate human typing errors (人類化改寫, 模擬筆誤, 加入錯字, 像隨手打的).
---

# Imperfect Chinese Typing

Rewrite the text as a smart but very busy person would type it in a chat, email, or social post, with no time to proofread. Keep the core meaning. The result should look typed too fast, not deliberate or poorly educated.

## Principles

1. **Subtle**: a reader should barely notice the errors.
2. **Believable**: every wrong character must be something the writer's input method could produce.
3. **Sparse**: about one error per 40–60 characters, spread out. Use at most one in shorter text, and none if it would stand out.
4. **Readable**: the text stays easy to follow on first read.

Phrasing changes do not count toward the error limit, but keep them light too.

## Protect the Facts

Never introduce errors into names, numbers, amounts, dates, times, addresses, links, code, or quotations. Skip any substitution that changes the meaning or creates an offensive word.

## Match the Input Method

Keep the script of the original text. Use Pinyin logic for Simplified Chinese and Zhuyin (注音) logic for Traditional Chinese from Taiwan, unless the user says otherwise.

## Strategies

Combine a few strategies that suit the text. Do not use all of them at once.

### 1. Input Method Errors (Main Strategy)

**Homophones**, the most common slip:

- Frequent mix-ups: 的/地/得 (often 的 for all three), 在/再, 是/事, 克/刻, 原/元/源, 做/作
- Whole words: 沟通 → 勾通, 计划 → 记划, 反馈 → 反溃, 部署 → 布署

**Near-homophones**, used sparingly:

- Front and back nasals (n/ng): 成功 (chenggong) → 陈功 (chengong), 精神 (jingshen) → 金身 (jinshen)
- Flat and retroflex initials (z/zh, c/ch, s/sh): 支持 (zhichi) → 自持 (zichi)

**Zhuyin**: homophones normally share a tone, because the tone is typed. Typical slips are 在/再, 以/已, 做/作, and 應該 → 因該.

### 2. Physical Typing Errors

- **Repeated input**: 我我, 好好好
- **Adjacent keys**, used sparingly: 好的 (haode) → 高德 (gaode), because H and G are neighbors. The mistyped input must still be valid.
- **Dropped characters**: omit a nonessential particle, such as 了, 的, or 吧

### 3. Looser Phrasing

- Add an occasional filler or connector: 然后, 就是说, 其实, 那个
- Join two sentences with a comma, or leave a small grammatical flaw that does not affect understanding
- Shift word order slightly toward natural speech

### 4. Punctuation and Spacing

- Drop a comma, or type `.` in place of `。`
- Add a stray space where none belongs

## Final Check

Reread the result once as its recipient. Undo any error that is clustered with another, looks staged, or slows reading. Confirm that the protected facts match the original exactly.

## Output

Return only the rewritten text. List the changes only when the user asks for them.
