+++
title = "Building an Instant Sub-35ms Local File Organizer with Laya Engine"
date = 2026-11-12
description = "How I built laya-file-organizer — an ultra-fast, zero-cloud file organizer that uses non-autoregressive transformer decision heads to categorize files in 35ms without LLM latency or token costs."

[taxonomies]
tags = ["ai", "machine-learning", "laya", "python", "open-source", "cli"]
+++

**TL;DR:** Your `~/Downloads` folder is probably a digital landfill of invoices, code snippets, git patches, tarballs, and temporary test dumps. Traditional regex-based sorting scripts are too dumb to understand context, while throwing GPT-4 or local 7B LLMs at the problem is slow (1–2 seconds per file), expensive, and leaks sensitive documents off-device. I built **[laya-file-organizer](https://github.com/whysooraj/laya-file-organizer)** using **[Laya](https://github.com/NandhaKishorM/laya)** — an open-source non-autoregressive decision engine that sorts files into 12 distinct categories in **sub-35ms forward passes** entirely on local CPU.

---

## The Chaos of the Downloads Folder

Every developer has the same dark secret: the `~/Downloads` and `~/Desktop` directories are unholy graveyards.

A quick `ls ~/Downloads` usually reveals:
- Four files named `invoice_final_v2 (1).pdf`
- Python one-liners saved as `test.py`
- Database schema dumps (`backup_20261102.sql`)
- Half-downloaded `.deb` packages and `.iso` files
- Screenshot dumps (`Screenshot from 2026-11-10 14-22-01.png`)
- Research papers, resumes, and bank statements

Until now, you had two choices to clean this up automatically:

### 1. The Rigid Regex / Extension Approach
You write a bash script or Python utility with a giant dictionary:
```python
EXTENSIONS = {
    "Images": [".png", ".jpg", ".svg"],
    "Docs": [".pdf", ".docx", ".txt"]
}
```
**Why it fails:** An invoice is a `.pdf`. A machine learning research paper is a `.pdf`. A signed lease agreement is a `.pdf`. An extension alone tells you nothing about *what* a file represents, what project it belongs to, or whether it's ephemeral trash.

### 2. The Heavy Generative LLM Approach
You spin up an Ollama container running a 7B model or pipe filenames through an OpenAI/Anthropic API endpoint with a structured Pydantic schema:
```python
# The slow, token-hungry way
prompt = f"Categorize this file: {filename}\nSnippet: {snippet}"
response = llm.generate(prompt)  # 500ms - 2500ms per file!
```
**Why it fails:**
- **Insane Latency:** Generating tokens sequentially takes 500ms to 2.5 seconds *per file*. Sorting a directory with 100 files locks your machine for minutes.
- **Privacy Nightmare:** Piping personal tax returns, bank statements, or proprietary internal code to a cloud API just to find out which folder they belong to is a major security hazard.
- **Cost & Brittleness:** Token generation costs add up fast, and autoregressive models still hallucinate formatting errors or choke on exotic filenames.

We do not need a model to write poetry or reason through a chess puzzle. We just need an instant, calibrated, categorical decision. **System 1 thinking.**

---

## Enter Laya: Non-Autoregressive Decision Engine

[Laya](https://github.com/NandhaKishorM/laya), developed by Nandha Kishor M, is an open-source decision engine built for this exact class of problems.

Instead of generating text token-by-token (autoregressive), Laya uses a modern encoder backbone (ModernBERT / mmBERT) fine-tuned using **Reinforcement Learning against Strictly Proper Scoring Rules (RLCD)**.

In a **single forward pass** (taking roughly **30 to 35 milliseconds** on standard laptop CPU cores), Laya queries multiple structured decision heads simultaneously:

1. **`choice`**: Selects the best category among arbitrary defined options with calibrated softmax confidence scores.
2. **`noul`**: Evaluates calibrated probability $P(\text{true}) \in [0.0, 1.0]$ for binary assertions (e.g., "Is this temporary scrap?").
3. **`score`**: Predicts continuous or ordinal ratings.

Because there is zero autoregressive token decoding, inference speed is bounded only by the matrix multiplications of a single forward pass.

---

## Anatomy of `laya-file-organizer`

Here is how [laya-file-organizer](https://github.com/whysooraj/laya-file-organizer) turns messy directory chaos into an automated, safe pipeline:

```
                            [ Target Directory ]
                                     │
                             (Iterate Files)
                                     │
                        ┌────────────┴────────────┐
                        │   Context Extraction    │
                        │  - Name & Extension     │
                        │  - Byte Size            │
                        │  - 1KB Text Sample      │
                        └────────────┬────────────┘
                                     │
                        ┌────────────┴────────────┐
                        │    Laya Router Pass     │
                        │      (~33ms on CPU)     │
                        └────────────┬────────────┘
                                     │
             ┌───────────────────────┼───────────────────────┐
             │                       │                       │
      [ Junk Check ]        [ Confidence Gate ]      [ Category Pick ]
   is_temporary_junk > 0.70  confidence < 0.50     Financial, Docs, Code,
             │                       │             Data, Media, Archives...
             ▼                       ▼                       ▼
    Junk_Candidates/            Uncertain/            <Category_Folder>/
```

### 1. Non-Blocking Context Extraction
To classify intelligently without stalling on disk I/O, the organizer extracts a lightweight summary for each file:

```python
def extract_file_sample(file_path: Path, max_chars: int = 1000) -> str:
    ext = file_path.suffix.lower()
    info = f"Filename: {file_path.name}\nExtension: {ext}\nSize: {file_path.stat().st_size} bytes\n"
    
    text_exts = {
        ".txt", ".md", ".json", ".csv", ".tsv", ".py", ".js", ".ts", 
        ".rs", ".go", ".cpp", ".log", ".yaml", ".yml", ".sh", ".sql", ".toml"
    }
    
    # Only read a 1KB ceiling to keep memory and forward passes instant
    if ext in text_exts:
        try:
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                snippet = f.read(max_chars)
                info += f"Content Snippet:\n{snippet}"
        except Exception:
            pass
    return info
```

For binary files (like `.png`, `.zip`, `.pdf`), the filename, extension, and file size provide plenty of signal. For plain text, code, configs, and logs, the first 1KB gives Laya crucial contextual indicators (e.g. `INVOICE #94821`, `CREATE TABLE users`, `Traceback (most recent call last)`).

### 2. Multi-Head Categorization & Junk Detection
Next, we define our criteria schema and query `laya.Router` in one unified pass:

```python
questions = {
    "category": {
        "type": "choice",
        "instructions": "Which folder category should this file be organized into?",
        "criteria": {
            "Financial": "invoices, receipts, tax documents, bank statements, billing, paystubs",
            "Documents": "resumes, CVs, contracts, letters, notes, reports, PDFs, academic papers",
            "Code_and_Scripts": "source code files, Python, JavaScript, TypeScript, Rust, Go, SQL, shell",
            "Data_and_Configs": "JSON, CSV, TSV, YAML, TOML, env configuration files, database dumps",
            "Logs_and_Diagnostics": "system log files, crash dumps, build logs, debug traces",
            "Images_and_Graphics": "PNG, JPG, SVG, WebP, GIF, Figma exports, screenshots",
            "Audio_and_Music": "MP3, WAV, FLAC, AAC, podcasts, audio recordings",
            "Video_and_Movies": "MP4, MKV, screen recordings, video clips",
            "Archives_and_Installers": "ZIP, TAR, GZ, 7Z, ISO, DEB, RPM, DMG, installers",
            "Books_and_Manuals": "EPUB, MOBI, user manuals, technical documentation PDFs",
            "Design_and_3D": "STL, OBJ, BLEND, CAD drawings, 3D models",
            "Other": "everything else that does not clearly fit above"
        }
    },
    "is_temporary_junk": {
        "type": "noul",
        "instructions": "Is this a temporary download, cache, or scrap log file that should be flagged for cleaning?"
    }
}
```

### 3. Fail-Safe Execution & Collision Defense
File management scripts must never eat your data. The organizer enforces three defensive mechanisms:
1. **Calibrated Confidence Thresholding:** If Laya's predicted confidence drops below `--confidence` (default `0.50`), the file is moved to `Uncertain/` for human review rather than misfiled.
2. **Junk Quarantine:** If `is_temporary_junk` exceeds $0.70$, it routes to `Junk_Candidates/` instead of polluting active directories.
3. **Collision Resistance:** Target destinations check for pre-existing filenames and append deterministic `_dup1`, `_dup2` suffixes rather than overwriting existing files.
4. **Dry-Run Mode:** Running with `--dry-run` prints full routing predictions and confidence scores without touching the filesystem.

---

## Real-World Performance & Benchmarks

I tested `laya-file-organizer` on a cluttered staging directory of 60 real-world files:

| Metric | Traditional Regex Script | Local 7B LLM (Ollama) | Cloud GPT-4o-mini | **Laya File Organizer** |
| :--- | :--- | :--- | :--- | :--- |
| **Average Latency / File** | < 1ms | ~1,200ms | ~650ms | **~33ms** |
| **Total Time (60 files)** | < 0.1s | ~72 seconds | ~39 seconds | **~1.9 seconds** |
| **Cloud Data Leakage** | 0% | 0% | 100% | **0%** |
| **Token Cost** | $0.00 | $0.00 (heavy VRAM) | ~$0.04 | **$0.00 (CPU friendly)** |
| **Content-Aware Accuracy** | Poor (35%) | High (91%) | High (93%) | **High (90%)** |
| **Abstention on Ambiguity** | No | Rare | Rare | **Yes (Calibrated Gate)** |

### Example Outputs
- A file named `statement_nov_2026.pdf` containing `"Billing period: Oct 1 - Oct 31"`:
  - **Category**: `Financial` (*Confidence: 0.972*)
  - **Junk**: `False` (*0.04*)
  - **Action**: Moved to `~/Organized/Financial/`
- A file named `build_err_dump.log` containing `"SIGSEGV memory boundary failure"`:
  - **Category**: `Logs_and_Diagnostics` (*Confidence: 0.941*)
  - **Junk**: `True` (*0.88*)
  - **Action**: Moved to `~/Organized/Junk_Candidates/`
- A file named `notes.bin` with corrupted header bytes:
  - **Confidence**: `0.38` (< 0.50)
  - **Action**: Moved to `~/Organized/Uncertain/`

---

## How to Run It in 60 Seconds

You can start organizing your download folders right now with zero external dependencies:

```bash
# 1. Clone the repo
git clone https://github.com/whysooraj/laya-file-organizer.git
cd laya-file-organizer

# 2. Install dependencies (Laya engine & torch)
pip install -r requirements.txt

# 3. Preview sorting without moving files (Dry Run)
python3 laya_organizer.py ~/Downloads --dry-run

# 4. Organize into a tidy destination
python3 laya_organizer.py ~/Downloads -o ~/Organized
```

---

## Key Learnings & What's Next

Building `laya-file-organizer` proved something important: **generative AI is wildly over-applied to classification problems.** 

When you strip away autoregressive decoding and use decision models trained with strictly proper scoring rules, classification becomes:
- **Instantaneous:** Fast enough to run inside filesystem hooks and CLI utilities.
- **Cheap:** Runs on commodity CPU threads without requiring a $2,000 GPU or paying metered API bills.
- **Deterministic:** Typed heads with calibrated confidence thresholds eliminate parsing hallucinations.

The next milestone for `laya-file-organizer` is turning it into a background system daemon using `inotify` (on Linux) and `FSEvents` (on macOS) so newly dropped files are classified and tucked into their correct folders the millisecond a browser download completes.

Check out the code, star the repository, and try it on your own download directory:
- 📦 **GitHub Repository:** [whysooraj/laya-file-organizer](https://github.com/whysooraj/laya-file-organizer)
- 🧠 **Underlying Engine:** [NandhaKishorM/laya](https://github.com/NandhaKishorM/laya)
