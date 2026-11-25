"""Подготовка текста к озвучке русским голосом: латиница → кириллица (как это произносят по-русски),
аббревиатуры — по буквам, служебные символы — словами. Синтезатор русского голоса не умеет читать латиницу,
поэтому всё английское заранее переписывается так, как его сказал бы русскоязычный преподаватель."""
import re

# частые слова и названия — как их произносят в русской речи
WORDS = {
 'ai': 'эй-ай', 'claude': 'Клод', 'chatgpt': 'чат джи-пи-ти', 'gpt': 'джи-пи-ти', 'json': 'джейсон', 'n8n': 'эн-восемь-эн',
 'code': 'код', 'tool': 'тул', 'tools': 'тулз', 'use': 'юз', 'excel': 'эксель', 'id': 'ай-ди', 'workflow': 'воркфлоу',
 'email': 'имейл', 'e-mail': 'имейл', 'backend': 'бэкенд', 'frontend': 'фронтенд', 'null': 'налл', 'google': 'гугл',
 'midjourney': 'миджорни', 'md': 'эм-ди', 'diff': 'дифф', 'pandas': 'пандас', 'env': 'энв', 'cache': 'кэш', 'python': 'пайтон',
 'usage': 'юсидж', 'tokens': 'токены', 'token': 'токен', 'cursor': 'курсор', 'join': 'джойн', 'count': 'каунт',
 'anthropic': 'Антропик', 'notes': 'ноутс', 'sheets': 'шитс', 'gemini': 'джемини', 'left': 'лефт', 'make': 'мейк',
 'stop': 'стоп', 'reason': 'ризон', 'status': 'статус', 'amount': 'эмаунт', 'low': 'лоу', 'injection': 'инджекшн',
 'of': 'оф', 'order': 'ордер', 'git': 'гит', 'github': 'гитхаб', 'button': 'баттон', 'post': 'пост', 'where': 'вэр',
 'control': 'контрол', 'max': 'макс', 'contract': 'контракт', 'info': 'инфо', 'lovable': 'лавэбл', 'react': 'реакт',
 'paid': 'пэйд', 'few-shot': 'фью-шот', 'zero-shot': 'зироу-шот', 'markdown': 'маркдаун', 'replit': 'реплит', 'const': 'конст',
 'orders': 'ордерс', 'system': 'систем', 'schema': 'схема', 'medium': 'медиум', 'document': 'документ', 'name': 'нейм',
 'content': 'контент', 'example': 'экзампл', 'examples': 'экзамплз', 'input': 'инпут', 'description': 'дескрипшн',
 'tone': 'тоун', 'request': 'реквест', 'runway': 'ранвэй', 'enter': 'энтер', 'div': 'див', 'customer': 'кастомер',
 'matplotlib': 'мэтплотлиб', 'result': 'результ', 'messages': 'мессаджес', 'high': 'хай', 'answer': 'ансер',
 'perplexity': 'перплексити', 'voice': 'войс', 'title': 'тайтл', 'no': 'ноу', 'on': 'он', 'the': 'зе', 'light': 'лайт',
 'at': 'эт', 'user': 'юзер', 'explain': 'эксплейн', 'merge': 'мёрдж', 'validate': 'валидейт', 'pull': 'пул', 'sum': 'сам',
 'confidence': 'конфиденс', 'evals': 'ивалс', 'eval': 'ивал', 'prompt': 'промпт', 'priority': 'прайорити', 'text': 'текст',
 'flexbox': 'флексбокс', 'label': 'лейбл', 'created': 'криэйтед', 'read': 'рид', 'unit': 'юнит', 'by': 'бай', 'head': 'хэд',
 'df': 'ди-эф', 'value': 'вэлью', 'counts': 'каунтс', 'coerce': 'коэрс', 'errors': 'эррорс',
 'decimal': 'десимал', 'encoding': 'энкодинг', 'dropna': 'дроп эн-эй', 'dt': 'ди-ти', 'str': 'стр', 'sep': 'сеп', 'usecols': 'юз колс',
 'dtype': 'ди-тайп', 'csv': 'си-эс-ви', 'to': 'ту', 'fillna': 'филл эн-эй', 'isna': 'из эн-эй', 'groupby': 'груп бай', 'pd': 'пи-ди', 'date': 'дейт', 'month': 'манс', 'assert': 'ассерт', 'kling': 'клинг', 'find': 'файнд', 'desktop': 'десктоп', 'ticket': 'тикет',
 'end': 'энд', 'turn': 'тёрн', 'batch': 'батч', 'deadline': 'дедлайн', 'client': 'клиент', 'company': 'компани',
 'openai': 'оупен эй-ай', 'product': 'продакт', 'seed': 'сид', 'review': 'ревью', 'soft': 'софт', 'warm': 'ворм',
 'flux': 'флакс', 'typescript': 'тайпскрипт', 'javascript': 'джаваскрипт', 'lighthouse': 'лайтхаус', 'tasks': 'таскс',
 'task': 'таск', 'grid': 'грид', 'tab': 'таб', 'type': 'тайп', 'get': 'гет', 'end-to-end': 'энд-ту-энд', 'power': 'пауэр',
 'group': 'груп', 'postgresql': 'постгрес', 'distinct': 'дистинкт', 'datetime': 'дейттайм', 'streamlit': 'стримлит',
 'readme': 'ридми', 'elevenlabs': 'илевен лабс', 'enum': 'инам', 'is': 'из', 'error': 'эррор', 'report': 'репорт',
 'true': 'тру', 'false': 'фолс', 'discount': 'дискаунт', 'price': 'прайс', 'timing': 'тайминг', 'competitor': 'компетитор',
 'evidence': 'эвиденс', 'recall': 'рикол', 'rules': 'рулз', 'letter': 'леттер', 'source': 'сорс', 'analysis': 'анализ',
 'quotes': 'квоутс', 'invoice': 'инвойс', 'data': 'дата', 'logo': 'лого', 'follow-up': 'фоллоу-ап', 'by': 'бай',
 'window': 'виндоу', 'palette': 'палитра', 'right': 'райт', 'shadows': 'шэдоуз', 'and': 'энд', 'chrome': 'хром',
 'required': 'рекуайред', 'vite': 'вит', 'settasks': 'сет таскс', 'done': 'дан', 'push': 'пуш', 'onclick': 'он клик',
 'pay': 'пэй', 'escape': 'эскейп', 'patch': 'патч', 'delete': 'дилит', 'supabase': 'супабейс', 'firebase': 'файрбейс',
 'node': 'нод', 'key': 'кей', 'vibe': 'вайб', 'coding': 'кодинг', 'actions': 'экшнс', 'let': 'лет', 'query': 'квери',
 'sales': 'сейлз', 'revenue': 'ревеню', 'mysql': 'май эс-кью-эль', 'clickhouse': 'кликхаус', 'bigquery': 'биг квери',
 'between': 'битвин', 'limit': 'лимит', 'payments': 'пэйментс', 'select': 'селект', 'from': 'фром', 'customers': 'кастомерс',
 'inner': 'иннер', 'avg': 'эвридж', 'coalesce': 'коалеск', 'having': 'хэвинг', 'over': 'оувер', 'not': 'нот',
 'exists': 'экзистс', 'analyze': 'энэлайз', 'windows': 'виндоус', 'pd': 'пи-ди', 'to': 'ту', 'seaborn': 'сиборн',
 'plotly': 'плотли', 'monthly': 'мансли', 'search': 'сёрч', 'event': 'ивент', 'set': 'сет', 'mermaid': 'мермейд',
 'init': 'инит', 'model': 'модел', 'curl': 'кёрл', 'choice': 'чойс', 'ephemeral': 'эфемерал', 'creation': 'криэйшн',
 'workbench': 'воркбенч', 'save': 'сейв', 'top-p': 'топ-пи', 'softmax': 'софтмакс', 'logprobs': 'логпробс',
 'ebitda': 'эбитда', 'map-reduce': 'мэп-редьюс', 'new': 'нью', 'in': 'ин', 'progress': 'прогресс', 'duration': 'дюрейшн',
 'months': 'мансс', 'none': 'нан', 'pydantic': 'пайдантик', 'budget': 'баджет', 'other': 'азер', 'due': 'дью',
 'diligence': 'дилидженс', 'chunks': 'чанки', 'untrusted': 'антрастед', 'role': 'роль', 'format': 'формат', 'chain': 'чейн',
 'thought': 'сот', 'reasoning': 'ризонинг', 'output': 'аутпут', 'instructions': 'инстракшнс', 'audience': 'аудиенс',
 'number': 'намбер', 'history': 'хистори', 'lifestyle': 'лайфстайл', 'watermark': 'вотермарк', 'aida': 'аида',
 'needs': 'нидс', 'editorial': 'эдиториал', 'photo': 'фото', 'subject': 'сабджект', 'figma': 'фигма', 'notion': 'ноушн',
 'slack': 'слэк', 'telegram': 'телеграм', 'zapier': 'запиер', 'webhook': 'вебхук', 'webhooks': 'вебхуки', 'cron': 'крон',
 'docker': 'докер', 'linux': 'линукс', 'macos': 'мак оу-эс', 'terminal': 'терминал', 'vercel': 'версел', 'netlify': 'нетлифай',
 'html': 'эйч-ти-эм-эль', 'css': 'си-эс-эс', 'https': 'эйч-ти-ти-пи-эс', 'http': 'эйч-ти-ти-пи', 'url': 'ю-ар-эль',
 'pdf': 'пи-ди-эф', 'csv': 'си-эс-ви', 'xml': 'икс-эм-эль', 'sql': 'эс-кью-эль', 'api': 'эй-пи-ай', 'sdk': 'эс-ди-кей',
 'llm': 'эл-эл-эм', 'mcp': 'эм-си-пи', 'rag': 'раг', 'crm': 'си-ар-эм', 'kpi': 'кей-пи-ай', 'seo': 'сео', 'ux': 'ю-экс',
 'ui': 'ю-ай', 'faq': 'эф-эй-кью', 'mvp': 'эм-ви-пи', 'cta': 'си-ти-эй', 'ctr': 'си-ти-ар', 'cpa': 'си-пи-эй', 'cpc': 'си-пи-си',
 'cpm': 'си-пи-эм', 'roas': 'роас', 'romi': 'роми', 'b2b': 'би-ту-би', 'b2c': 'би-ту-си', 'hr': 'эйч-ар', 'bi': 'би-ай',
 'cfo': 'си-эф-оу', 'it': 'ай-ти', 'sop': 'эс-оу-пи', 'cte': 'си-ти-и', 'ice': 'айс', 'bant': 'бант', 'pas': 'пас',
 'wcag': 'дабл-ю-си-эй-джи', 'aria': 'ария', 'utc': 'ю-ти-си', 'iso': 'и-эс-о', 'ats': 'эй-ти-эс', 'usd': 'долларов',
 'eur': 'евро', 'rub': 'рублей', 'dns': 'ди-эн-эс', 'mvp': 'эм-ви-пи', 'a/b': 'эй-би', 'svg': 'эс-ви-джи', 'png': 'пи-эн-джи',
 'jpg': 'джей-пег', 'mp3': 'эм-пи-три', 'mp4': 'эм-пи-четыре', 'gif': 'гиф', 'ios': 'ай-оу-эс', 'android': 'андроид',
 'bm25': 'би-эм двадцать пять', 'h1': 'эйч один', 'h2': 'эйч два', 'h3': 'эйч три', 'v3': 'вэ три', 'v4': 'вэ четыре',
 'usestate': 'юз стейт', 'useeffect': 'юз эффект', 'calctotal': 'калк тотал', 'opentasks': 'оупен таскс', 'gitignore': 'гит игнор',
 'px': 'пикселей', 'iii': 'три', 'vs': 'против', 'etc': 'и так далее', 'ok': 'окей', 'wi-fi': 'вай-фай', 'youtube': 'ютуб',
 'tiktok': 'тикток', 'instagram': 'инстаграм', 'linkedin': 'линкедин', 'canva': 'канва', 'photoshop': 'фотошоп',
 'cloude': 'Клод', 'opus': 'опус', 'sonnet': 'сонет', 'haiku': 'хайку', 'artifacts': 'артефакты', 'projects': 'проекты',
}
LETTERS = {'a': 'эй', 'b': 'би', 'c': 'си', 'd': 'ди', 'e': 'и', 'f': 'эф', 'g': 'джи', 'h': 'эйч', 'i': 'ай', 'j': 'джей',
 'k': 'кей', 'l': 'эл', 'm': 'эм', 'n': 'эн', 'o': 'оу', 'p': 'пи', 'q': 'кью', 'r': 'ар', 's': 'эс', 't': 'ти', 'u': 'ю',
 'v': 'ви', 'w': 'дабл-ю', 'x': 'икс', 'y': 'уай', 'z': 'зед'}
DIG = {'0': 'ноль', '1': 'один', '2': 'два', '3': 'три', '4': 'четыре', '5': 'пять', '6': 'шесть', '7': 'семь', '8': 'восемь', '9': 'девять'}
RULES = [('tion', 'шн'), ('sion', 'жн'), ('ture', 'чер'), ('igh', 'ай'), ('sch', 'ск'), ('tch', 'ч'), ('sh', 'ш'), ('ch', 'ч'),
 ('th', 'з'), ('ph', 'ф'), ('wh', 'в'), ('ck', 'к'), ('qu', 'кв'), ('oo', 'у'), ('ee', 'и'), ('ea', 'и'), ('ou', 'ау'),
 ('ow', 'оу'), ('ay', 'эй'), ('ai', 'эй'), ('ey', 'ей'), ('oy', 'ой'), ('oi', 'ой'), ('au', 'о'), ('aw', 'о'), ('ng', 'нг'),
 ('ge', 'дж'), ('gi', 'джи'), ('ce', 'се'), ('ci', 'си'), ('cy', 'си'), ('a', 'а'), ('b', 'б'), ('c', 'к'), ('d', 'д'),
 ('e', 'е'), ('f', 'ф'), ('g', 'г'), ('h', 'х'), ('i', 'и'), ('j', 'дж'), ('k', 'к'), ('l', 'л'), ('m', 'м'), ('n', 'н'),
 ('o', 'о'), ('p', 'п'), ('q', 'к'), ('r', 'р'), ('s', 'с'), ('t', 'т'), ('u', 'а'), ('v', 'в'), ('w', 'в'), ('x', 'кс'),
 ('y', 'и'), ('z', 'з')]

def translit(w):
    w = w.lower(); out = ''; i = 0
    if len(w) > 3 and w.endswith('e') and w[-2] not in 'aeiou': w = w[:-1]
    while i < len(w):
        for a, b in RULES:
            if w.startswith(a, i): out += b; i += len(a); break
        else: out += DIG.get(w[i], ''); i += 1
    return out

def spell(tok):
    return '-'.join(LETTERS.get(ch, DIG.get(ch, '')) for ch in tok.lower() if ch.isalnum())

def word(tok):
    low = tok.lower()
    if low in WORDS: return WORDS[low]
    parts = re.split(r'([-/])', low)
    if len(parts) > 1 and all(p in WORDS or p in '-/' or p.isdigit() for p in parts):
        return ''.join(WORDS.get(p, ' слэш ' if p == '/' else p) for p in parts)
    if len(parts) > 1:                                                 # «top-5», «api/tasks» — по частям
        return ''.join(' слэш ' if p == '/' else '-' if p == '-' else (p if p.isdigit() else word(p)) for p in re.split(r'([-/])', tok) if p)
    if tok.isupper() and len(tok) <= 5: return spell(tok)            # аббревиатура — по буквам
    if re.fullmatch(r'[a-z]+[A-Z][A-Za-z]*', tok):                     # camelCase → слова
        return ' '.join(word(x) for x in re.findall(r'[A-Z]?[a-z]+|[A-Z]+(?![a-z])', tok))
    if any(ch.isdigit() for ch in tok) and re.search(r'[A-Za-z]', tok):  # смесь букв и цифр — по символам
        return ' '.join(DIG[c] if c.isdigit() else LETTERS.get(c.lower(), '') for c in tok if c.isalnum())
    return translit(tok)

SYM = [('→', ', затем '), ('←', ' '), ('≈', ' примерно '), ('≥', ' не меньше '), ('≤', ' не больше '), ('×', ' на '),
       ('%', ' процентов'), ('&', ' и '), ('+', ' плюс '), ('=', ' равно '), ('…', '...'), ('«', ''), ('»', ''), ('"', ''),
       ('“', ''), ('”', ''), ('`', ''), ('*', ''), ('_', ' '), ('#', ''), ('|', ', '), ('{', ''), ('}', ''), ('[', ''), (']', ''),
       ('<', ''), ('>', '')]

def numbers(t):
    """Числа — словами (так синтезатор не ошибается в разрядах): «2 300 $» → «две тысячи триста долларов», «3–7» → «от трёх до семи» не делаем —
    падежи сложны; диапазон читается как «три — семь». Дроби: «0,5» → «ноль целых пять десятых»."""
    try: from num2words import num2words
    except ImportError: return t
    t = re.sub(r'(?<=\d)[ \u00a0\u202f](?=\d{3}\b)', '', t)                     # «2 300» → «2300»
    t = re.sub(r'(\d+)\s*\$', r'\1 долларов', t); t = re.sub(r'\$\s*(\d+)', r'\1 долларов', t)
    t = re.sub(r'(\d+)\s*€', r'\1 евро', t); t = re.sub(r'(\d+)\s*₽', r'\1 рублей', t)
    def conv(m):
        x = m.group(0).replace(',', '.')
        try: return num2words(float(x) if '.' in x else int(x), lang='ru')
        except Exception: return m.group(0)
    return re.sub(r'\d+(?:[.,]\d+)?', conv, t)

_ORD = ('первое второе третье четвёртое пятое шестое седьмое восьмое девятое десятое одиннадцатое двенадцатое тринадцатое '
        'четырнадцатое пятнадцатое шестнадцатое семнадцатое восемнадцатое девятнадцатое двадцатое').split()
_ORD += ['двадцать ' + x for x in _ORD[:9]] + ['тридцатое', 'тридцать первое']
_MON = 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split()

def _year(y):
    try:
        from num2words import num2words
        w = num2words(int(y), lang='ru', to='ordinal'); return re.sub(r'(ый|ой|ий)$', 'ого', w) + ' года'
    except Exception: return y + ' года'

def dates_and_points(t):
    """«12.03» → «двенадцатое марта»; «пункт 7.2» → «пункт семь точка два» (а не «семь целых две десятых»)."""
    t = re.sub(r'(?i)\b(пункт\w*|раздел\w*|глав\w*|приложени\w*|п\.|v)\s*(\d+)\.(\d+)\b', r'\1 \2 точка \3', t)
    def d(m):
        dd, mm = int(m.group(1)), int(m.group(2))
        if 1 <= dd <= 31 and 1 <= mm <= 12 and len(m.group(2)) == 2:
            return _ORD[dd - 1] + ' ' + _MON[mm - 1] + (' ' + _year(m.group(3)) if m.group(3) else '')
        return m.group(0)
    return re.sub(r'(?<![\d.,])(\d{1,2})\.(\d{2})(?:\.(\d{4}))?(?![\d.,]\d)', d, t)

def normalize(text):
    t = re.sub(r'(?<=[A-Za-z_])\(([^()а-яёА-ЯЁ]*)\)', r' \1', text)     # аргументы функции без скобок
    t = re.sub(r'(?<=[A-Za-z0-9)])\.(?=[A-Za-z_])', ' точка ', t)   # код: «df.info()» → «ди-эф точка инфо»
    t = re.sub(r'(?<![\w)])\.(?=[A-Za-z_])', 'точка ', t)            # «.dt.month» в начале
    t = re.sub(r'\(\)', '', t); t = re.sub(r"(?<=[A-Za-z(=])'|'(?=[A-Za-z)])", '', t)
    t = re.sub(r"[A-Za-z][A-Za-z0-9]*(?:[-/][A-Za-z0-9]+)*", lambda m: word(m.group(0)), t)
    for a, b in SYM: t = t.replace(a, b)
    t = re.sub(r'(\d)\s*[-–]\s*(\d)', r'\1 — \2', t)   # «2-3» → «2 — 3» (диапазон, а не минус)
    t = dates_and_points(t); t = numbers(t)
    t = re.sub(r'\s+', ' ', t).strip(); t = re.sub(r'\s+([,.;:!?])', r'\1', t); t = re.sub(r',\s*,', ',', t)
    return t
