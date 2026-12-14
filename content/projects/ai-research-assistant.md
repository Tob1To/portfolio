---
title: "Multi-Agent AI Research Assistant for Scientific Paper Analysis"
shortTitle: "AI Research Assistant"
order: 3
category: "AI · RAG · Final-Year Project"
summary: "A multi-agent system that reads research papers, compares them with related work and answers questions. Every answer is tied to its page and citation, and unrelated queries are declined instead of answered with made-up content."
tags: ["Python", "RAG", "ChromaDB", "TF-IDF", "Multi-agent", "Streamlit"]
cover: "/img/projects/research-assistant.png"
coverCaption: "Illustration of the retrieval workflow."
status: "In progress · final-year B.Tech project"
role: "Building the system end to end as my final-year B.Tech project"
badge: "Final-year project"
diagram: "rag"
metrics:
  - value: "26"
    label: "page paper ingested"
    note: "Midterm evaluation document"
  - value: "142"
    label: "chunks"
    note: "Created from that paper"
  - value: "All"
    label: "workflow tests passed"
    note: "At midterm"
  - value: "0"
    label: "invented answers to off-topic queries"
    note: "Unrelated queries were declined in tests"
metricsNote: "Midterm results on one test paper. Retrieval and citation quality have not been formally benchmarked yet, which is the next step."
links:
  - label: "GitHub repository"
    url: "https://github.com/Shaaan2005/Multi-Agent-AI-Research-Assistant-for-Scientific-Paper-Analysis"
---

## The problem

Research papers are long and dense. General AI chat tools often give confident answers that the paper does not support. I wanted an assistant that **only answers from the document**, shows *where* each answer came from, and says so when a question can't be answered from the paper.

## How it works

### 1. Ingestion and chunking
Users upload a paper through the **Streamlit** interface. The text is extracted with page numbers kept, then split into overlapping chunks. At midterm, a **26-page paper became 142 chunks**.

### 2. Hybrid retrieval
Each chunk is indexed two ways:

- **ChromaDB vector search** for semantic matches, where the meaning is similar but the wording differs.
- **TF-IDF retrieval** for exact terms, such as model names, symbols and dataset names, which embeddings can miss.

The results are combined so that both conceptual and keyword-heavy questions find the right passages.

### 3. Agents and response
The system is organised as cooperating agents covering three jobs: **reading** the paper, **comparing** it with related work, and **answering** questions. Answers are grounded in the retrieved chunks and **tied to page and citation** so the user can check them.

### 4. Refusal
If the retrieved context doesn't support an answer, the assistant **declines** instead of inventing one.

## Testing and validation

- Workflow tests check that answers are grounded in the document.
- Tests also check that unrelated queries are refused.
- At midterm, the system **passed all workflow tests** and declined unrelated queries instead of inventing answers.

## Limitations

- Evaluated on a single paper so far. Multi-paper behaviour is untested.
- Retrieval and citation quality have not yet been measured with formal metrics.
- PDF extraction can struggle with complex tables, equations and two-column layouts.

## Next steps

- Analysis across multiple papers.
- Integration with academic research APIs to pull related work automatically.
- Formal evaluation of retrieval and citation quality.

<div class="callout callout-todo"><strong>To add:</strong> Streamlit interface screenshots and the agent roles and models used, from the repository.</div>
