---
title: "Code0: Product Assessment and PRD"
order: 5
discipline: "Product Teardown · PRD"
question: "Can an AI coding tool be right about everything it says and still leave you with a broken change?"
summary: "I tested Code0, an AI engineering workspace for VS Code, on a real group project, checked its answers against the code, and turned the biggest gap into a full product requirements document for a feature called Impact Radius."
keyInsight: "Code0 was right about what it said and weaker about what it left out. A long, confident answer about a change missed a second chunker in another file, and one short follow-up question exposed it."
nature: "Assessment submission for a product management internship. Hands-on testing on one small repo, plus desk research. Not a shipped feature."
role: "Hands-on testing, answer verification, research, prioritisation, feature proposals and PRD"
methods: ["Hands-on product testing", "Claim-by-claim verification", "Weighted prioritisation", "Roadmapping", "PRD writing", "Wireframing", "Success metrics"]
accent: "#5de0ff"
stats:
  - value: "5 of 8"
    label: "setup steps were problems"
    note: "Between installing Code0 and a first useful answer"
  - value: "14"
    label: "improvement ideas, ranked"
  - value: "3"
    label: "feature proposals"
  - value: "1"
    label: "full PRD (Impact Radius)"
slides: "/img/cs/code0"
slideCount: 18
slideCaptions: ["Cover and contents", "Summary and what the brief asked for", "Setup experience and each part of Code0", "What worked, problems found and scores", "Examples 1 and 2: orientation and tracing one file", "Example 3 follow-up and Example 4: entry point", "Example 5: an edit, and the five examples together", "Problems in unfamiliar codebases, and the research", "Three root problems and fourteen ideas", "How the ideas were ranked, and the roadmap", "Proposals 1 and 2", "Proposal 3 and the start of the PRD", "Objectives, personas and user stories", "Functional requirements and user journey", "Wireframes: the panel and the approval strip", "Wireframe 3, states and architecture", "Milestones, metrics, acceptance criteria", "Risks, rollout and open questions", "Verification appendix and sources"]
deck: "/docs/Code0_Product_Assessment.pdf"
format: "36-page document, shown as 18 two-page spreads"
links:
  - label: "Repo used for testing"
    url: "https://github.com/Shaaan2005/Multi-Agent-AI-Research-Assistant-for-Scientific-Paper-Analysis"
---

## Overview

Code0 is an AI engineering workspace that runs inside VS Code. I installed it, opened a group project in it (a multi-agent research assistant for scientific papers) and gave it five tasks. After every answer I checked it against the code. The result is a 36-page document with my experience report, fourteen ranked improvement ideas, three feature proposals and one full PRD.

<div class="callout callout-note"><strong>Context:</strong> this was made for the Frigga Cloud Labs product management intern assessment. The project I tested on is a group project, not only my work, and I only tried one small repo of about 8,700 lines. What I say about large codebases is a guess, not a finding.</div>

## What I tested

I installed Code0, connected the repo, tried every tab (Git Tree, Chat, Functions, Tasks, Graph) and then gave it five tasks:

| # | Task | Result |
|---|---|---|
| 1 | Get to know the project | Correct, but shallow and partly repeated from the README |
| 2 | Trace how retrieval results are merged in one file | Correct and complete in 16 seconds |
| 3 | What else changes if I change the chunk size? | Partly right: it missed a separate chunker in another file |
| 4 | Find the real app and how to start it | Table correct; the one-word answer on the entry point was misleading |
| 5 | Fix an out-of-date README line | Right content, but a second line was removed and the summary hid it |

<div class="callout callout-observed"><strong>Observed:</strong> I compared 18 claims Code0 made against the repo (commit bae99ae). Twelve were correct. The other six were partly right, incomplete, misleading, credited to the wrong file or wrong. The project's own tests (11 of 11) pass on that snapshot.</div>

## What I found

- **Setup was the weakest part.** Five of the eight steps between installing and a useful answer went wrong. The chat looked ready, but I only found out OpenRouter was not connected after I sent my first question.
- **Graph and Functions were empty for me.** Graph said "0 nodes · 0 edges" and Functions said the folder is not an indexed repository. Neither told me what to do next.
- **Focused questions work well.** Code0 shows which files it read, gives time and cost on every answer, and asks before it edits anything.
- **It can be right and still leave things out.** In Example 3 the answer took 2 minutes 16 seconds, even searched for the right numbers, and still never mentioned the file that mattered. When I asked a narrower follow-up it found the file in 10 seconds.
- **An approved edit changed more than I asked.** README line 76 was removed, and the summary said "the only change was to README.md line 75". The diff in the approval pop-up was also cut off on the right.

<div class="callout callout-observed"><strong>Why it matters:</strong> in the 2025 Stack Overflow Developer Survey, as reported by InfoWorld, VentureBeat and The Decoder, 66% of developers named answers that are "almost right, but not quite" as their biggest frustration, and 46% said they do not trust the accuracy of AI output. I read these through news coverage, not the raw data.</div>

## Three root problems

1. **You can't see if it's ready.** Users can't tell whether Code0 is set up and indexed until something fails.
2. **You can't see what was left out.** Neither the user nor the tool knows what an answer didn't cover.
3. **You can't see what a change touches.** What a change affects, and what an edit really changed, isn't shown before you approve it.

## Fourteen ideas, ranked

I scored each idea from 1 to 5 on helpfulness to developers (40%), ease of building (25%), strength of my evidence (20%) and how hard it is to copy (15%). The scores are my own judgement, not measured data.

| Rank | Idea | Score |
|---|---|---|
| 1 | Impact Radius: what a change touches | 4.50 |
| 2 | Answer Coverage Report | 4.45 |
| 3 | Scope-Guarded Edits | 4.20 |
| 4 | Setup readiness checklist | 4.15 |
| 5 | Index status and local repo mode | 4.05 |

The other nine are in the PDF, including line-level citations, a how-to-run map, an agent context pack and UI polish. I put the cheap basics first in the roadmap, because there is no point adding trust features to a product whose main screens are empty for new users.

## Three proposals

<div class="callout callout-reco"><strong>Recommendation:</strong> fix the basics first (setup check, index status, naming), then build Impact Radius, then add the trust features.</div>

- **Impact Radius.** For any function, class, file or planned edit, show a ranked list of everything it touches: code that uses it, tests, parallel implementations with no link, docs and config, and generated files. Each item shows file, line, a reason and a High, Medium or Low confidence label.
- **Answer Coverage Report.** A folded report under every long answer: what was read and searched, what matched but wasn't read, and which areas weren't looked at, with an overall confidence band.
- **Scope-Guarded Edits.** A scope check inside the approval pop-up that compares the request with the real diff, highlights unrequested deletions and writes the summary from the real diff.

## The PRD: Impact Radius

The full PRD covers the problem statement, objectives and non-goals, three personas, thirteen user stories, eighteen functional requirements, non-functional requirements, the user journey, wireframes, architecture, milestones, success metrics, acceptance criteria, risks and open questions.

<div class="callout callout-observed"><strong>The test case behind it:</strong> changing the default chunk size in <code>ownrag/text.py</code> touches code that calls it, tests, a separate copy of the logic with no link, docs and generated files. Code0's text answer covered the first two well and missed or half-covered the rest.</div>

Targets in the PRD include a result in 3 seconds or less on an indexed repo, at least 85% recall and 75% precision on a test set, and at least 60% of Code0-assisted edits approved after the impact was viewed.

<div class="callout callout-projected"><strong>Projected:</strong> every target in the PRD is a proposal to be calibrated against a baseline measured during discovery. I have no Code0 usage data, and the personas still need checking with 6 to 8 interviews.</div>

## How this was made

I did all the hands-on testing in Code0 myself and took the screenshots. I used Claude, an AI assistant, heavily for the line-by-line checking of Code0's answers, the survey research, and drafting and designing the document. I reviewed the findings and the text, and the opinions about Code0 come from my own testing.

## What I did not test

I did not test the Session Usage panel or the Tasks plan flow, because my small edit skipped it. The next step would be to talk to developers who recently joined a new codebase, to check that these problems are real for them and that my scores make sense.
