"""Подготовка текста к озвучке английским голосом (Supertonic 3, lang='en').
Модель сама читает английские слова; помогаем только там, где она ошибается: числа и даты — словами,
аббревиатуры — по буквам, код вроде df.info() или get_order — как его произносят вслух, служебные символы — словами."""
import re

SAY = {  # как произносят вслух (только то, что синтезатор иначе читает неверно)
 'json': 'jay-son', 'n8n': 'n eight n', 'sql': 'sequel', 'gui': 'gooey', 'ui': 'U I', 'ux': 'U X', 'id': 'I D', 'ids': 'I Ds',
 'api': 'A P I', 'apis': 'A P Is', 'sdk': 'S D K', 'llm': 'L L M', 'llms': 'L L Ms', 'mcp': 'M C P', 'rag': 'rag', 'crm': 'C R M',
 'kpi': 'K P I', 'kpis': 'K P Is', 'seo': 'S E O', 'faq': 'F A Q', 'mvp': 'M V P', 'cta': 'C T A', 'ctr': 'C T R', 'csv': 'C S V',
 'pdf': 'P D F', 'html': 'H T M L', 'css': 'C S S', 'url': 'U R L', 'urls': 'U R Ls', 'xml': 'X M L', 'b2b': 'B to B', 'b2c': 'B to C',
 'ai': 'A I', 'gpt': 'G P T', 'chatgpt': 'chat G P T', 'hr': 'H R', 'it': 'it', 'cfo': 'C F O', 'ceo': 'C E O', 'roi': 'R O I',
 'roas': 'row-as', 'romi': 'ro-mee', 'wcag': 'W C A G', 'utc': 'U T C', 'df': 'D F', 'pd': 'P D', 'md': 'M D', 'env': 'env',
 'readme': 'read me', 'gitignore': 'git ignore', 'usestate': 'use state', 'useeffect': 'use effect', 'vs': 'versus',
 'etc': 'et cetera', 'e.g.': 'for example', 'i.e.': 'that is', 'ok': 'okay', 'svg': 'S V G', 'png': 'P N G', 'jpg': 'jay-peg',
 'mp3': 'M P three', 'mp4': 'M P four', 'ios': 'i O S', 'px': 'pixels', 'cpa': 'C P A', 'cpc': 'C P C', 'cpm': 'C P M',
 'ebitda': 'ee-bit-dah', 'bm25': 'B M twenty-five', 'h1': 'H one', 'h2': 'H two', 'h3': 'H three', 'dns': 'D N S',
 'http': 'H T T P', 'https': 'H T T P S', 'a/b': 'A B', 'ats': 'A T S', 'iso': 'I S O', 'sop': 'S O P', 'cte': 'C T E',
 'bi': 'B I', 'dt': 'D T', 'str': 'string', 'cron': 'cron', 'vite': 'veet', 'supabase': 'supa-base', 'macos': 'mac O S',
 'claude.md': 'claude dot M D', 'llm-as-judge': 'L L M as judge', 'nda': 'N D A', 'gdpr': 'G D P R', 'pii': 'P I I',
}
LETTER_ACRONYM = re.compile(r'^[A-Z]{2,5}s?$')
SYM = [('→', ', then '), ('←', ' '), ('≈', ' about '), ('≥', ' at least '), ('≤', ' at most '), ('×', ' times '),
       ('%', ' percent'), ('&', ' and '), ('+', ' plus '), ('=', ' equals '), ('…', '...'), ('«', ''), ('»', ''), ('"', ''),
       ('“', ''), ('”', ''), ('`', ''), ('*', ''), ('_', ' '), ('#', ''), ('|', ', '), ('{', ''), ('}', ''), ('[', ''), (']', ''),
       ('<', ''), ('>', ''), ('/', ' slash '), ('@', ' at ')]

def word(tok):
    low = tok.lower()
    if low in SAY: return SAY[low]
    if LETTER_ACRONYM.match(tok):  # аббревиатура — по буквам (APIs → A P Is)
        base, pl = (tok[:-1], 's') if tok.endswith('s') and len(tok) > 2 else (tok, '')
        return ' '.join(base) + pl
    if re.fullmatch(r'[a-z]+[A-Z][A-Za-z]*', tok):  # camelCase → слова
        return ' '.join(x.lower() for x in re.findall(r'[A-Z]?[a-z]+|[A-Z]+(?![a-z])', tok))
    return tok

def numbers(t):
    try: from num2words import num2words
    except ImportError: return t
    t = re.sub(r'(?<=\d),(?=\d{3}\b)', '', t)                              # 2,300 → 2300
    t = re.sub(r'\$\s*(\d+(?:\.\d+)?)', r'\1 dollars', t); t = re.sub(r'€\s*(\d+(?:\.\d+)?)', r'\1 euros', t)
    t = re.sub(r'(\d)\s*[-–]\s*(\d)', r'\1 to \2', t)                       # 3–7 → 3 to 7
    t = re.sub(r'\b(\d{1,2}):(\d{2})\b', lambda m: m.group(1) + ' ' + (m.group(2) if m.group(2) != '00' else "o'clock"), t)
    def conv(m):
        x = m.group(0)
        try:
            if re.fullmatch(r'(19|20)\d\d', x): return num2words(int(x), lang='en', to='year')
            return num2words(float(x) if '.' in x else int(x), lang='en')
        except Exception: return x
    t = re.sub(r'\b(\d+)(st|nd|rd|th)\b', lambda m: num2words(int(m.group(1)), lang='en', to='ordinal'), t)
    return re.sub(r'\d+(?:\.\d+)?', conv, t)

DOTTED = sorted([k for k in SAY if '.' in k], key=len, reverse=True)

def normalize(text):
    t = text
    for k in DOTTED: t = re.sub(r'(?i)(?<![\w.])' + re.escape(k) + r'(?![\w])', SAY[k], t)
    t = re.sub(r'(?<=[A-Za-z_])\(([^()]*)\)', r' \1', t)          # аргументы функции без скобок
    t = re.sub(r'(?<=[A-Za-z0-9)])\.(?=[A-Za-z_])', ' dot ', t)      # df.info → df dot info
    t = re.sub(r'(?<![\w)])\.(?=[A-Za-z_])', 'dot ', t)
    t = re.sub(r'\(\)', '', t)
    t = re.sub(r"[A-Za-z][A-Za-z0-9]*", lambda m: word(m.group(0)), t)
    t = re.sub(r'(?<=\d)\s*-\s*(?=[a-z])', ' ', t)                      # 3-step → 3 step
    t = numbers(t)
    for a, b in SYM: t = t.replace(a, b)
    t = re.sub(r'\s+', ' ', t).strip(); t = re.sub(r'\s+([,.;:!?])', r'\1', t); t = re.sub(r',\s*,', ',', t)
    return t

if __name__ == '__main__':
    import sys
    for s in sys.argv[1:] or ["Run df.info() and get_order(4512); costs $2,300 or 15% in 2026, the 3rd of 3–7 APIs, JSON via n8n at 14:30."]:
        print(normalize(s))
