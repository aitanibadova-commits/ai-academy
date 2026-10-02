#!/usr/bin/env python3
"""Этап 1: механическое разбиение монолита ai-academy.html на файлы.
Каждый <script>-блок режется по заголовкам разделов; порядок файлов = порядок в оригинале.
Результат: src/index.html (каркас), src/styles.css, src/js/**.js, src/manifest.json (порядок загрузки)."""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
lines = open(os.path.join(ROOT, 'orig.html'), encoding='utf-8').read().split('\n')
L = lambda a, b: '\n'.join(lines[a-1:b])  # строки a..b включительно (нумерация с 1)

# (первая строка, последняя строка, файл) — только внутренности <script>-блоков
MAP = [
 (1121, 1352, 'data/catalog.js'),
 (1355, 1362, 'core/util.js'), (1363, 1401, 'core/store.js'), (1402, 1442, 'core/ai.js'),
 (1443, 1467, 'core/prompt-score.js'), (1468, 1499, 'core/lesson-blocks.js'), (1500, 1518, 'core/search.js'),
 (1521, 1569, 'ui/components.js'), (1570, 1657, 'pages/home.js'), (1658, 1697, 'pages/catalog.js'),
 (1698, 1760, 'pages/course.js'), (1761, 1880, 'pages/lesson-base.js'),
 (1883, 1938, 'pages/simulator.js'), (1939, 2010, 'pages/practice.js'), (2011, 2047, 'pages/dashboard.js'),
 (2048, 2066, 'pages/models.js'), (2067, 2080, 'pages/tools.js'), (2081, 2104, 'pages/prompts.js'),
 (2105, 2119, 'pages/projects.js'), (2120, 2128, 'pages/community.js'), (2129, 2434, 'pages/admin.js'),
 (2438, 2499, 'core/plan.js'), (2500, 2544, 'pages/onboarding.js'), (2545, 2581, 'pages/plan.js'), (2582, 2588, 'ui/nav-auth.js'),
 (2591, 2734, 'data/content/pro.ru.1.js'), (2737, 2870, 'data/content/pro.ru.2.js'), (2873, 3007, 'data/content/pro.ru.3.js'),
 (3010, 3026, 'core/video.js'), (3027, 3063, 'core/pro-lessons.js'), (3064, 3085, 'pages/review.js'), (3086, 3115, 'pages/exams.js'),
 (3118, 3146, 'pages/account.js'), (3147, 3197, 'ui/physics.js'),
 (3200, 3256, 'core/vault.js'), (3257, 3362, 'core/auth.js'), (3363, 3437, 'pages/auth.js'),
 (3440, 3495, 'core/mentor.js'), (3496, 3529, 'ui/chat.js'),
 (3532, 3588, 'core/slides.js'), (3589, 3678, 'pages/lesson-stages.js'), (3679, 3705, 'core/trainer.js'),
 (3706, 3736, 'core/lab.js'), (3737, 3742, 'core/enroll.js'), (3743, 3762, 'core/automation.js'),
 (3765, 3805, 'pages/account-v4.js'),
 (3808, 3947, 'data/content/pro.en.1.js'), (3950, 4083, 'data/content/pro.en.2.js'), (4086, 4219, 'data/content/pro.en.3.js'),
 (4222, 4291, 'core/i18n.js'), (4294, 4298, 'core/i18n-lang.js'),
 (4301, 4376, 'pages/onboarding-v2.js'), (4377, 4406, 'core/program.js'), (4407, 4421, 'core/memory.js'),
 (4422, 4440, 'core/signals.js'), (4441, 4457, 'core/adaptation.js'), (4458, 4465, 'pages/methodologist.js'),
 (4468, 4525, 'ui/chapters.js'), (4526, 4556, 'core/podcast.js'), (4557, 4585, 'core/idb.js'),
 (4588, 4607, 'core/mentor-actions.js'), (4608, 4618, 'core/lesson-rhythm.js'), (4619, 4630, 'pages/account-memory.js'),
 (4633, 4639, 'ui/page-head.js'), (4640, 4679, 'pages/journey.js'), (4680, 4691, 'pages/progress.js'),
 (4692, 4700, 'pages/portfolio.js'), (4701, 4707, 'pages/my-courses.js'), (4708, 4722, 'pages/program.js'),
 (4723, 4733, 'pages/mentor.js'), (4734, 4739, 'pages/signals.js'), (4740, 4743, 'pages/course-tabs.js'), (4744, 4747, 'ui/wash.js'),
 (4750, 7759, 'data/content/pro-x.js'),
 (7762, 7815, 'core/lesson-x.js'), (7816, 7825, 'core/keeper.js'), (7826, 7832, 'ui/undo.js'), (7833, 7842, 'core/ts-notes.js'),
 (7843, 7847, 'core/files.js'), (7848, 7871, 'core/media-store.js'), (7872, 7880, 'core/media-hints.js'), (7881, 7921, 'core/deck.js'),
 (7922, 7963, 'ui/slides-player.js'), (7964, 8008, 'ui/video-player.js'), (8009, 8022, 'ui/ts-note.js'),
 (8023, 8083, 'core/podcast-engine.js'), (8084, 8096, 'core/lesson-export.js'), (8097, 8335, 'pages/lesson.js'), (8336, 8417, 'core/comfort.js'),
 (8420, 9264, 'data/content/narr.js'),
 (9267, 9358, 'core/crypto.js'), (9359, 9387, 'core/guard.js'), (9388, 9404, 'core/zip.js'), (9405, 9431, 'core/storage-mgr.js'),
 (9432, 9502, 'pages/account-security.js'), (9503, 9517, 'core/media-config.js'), (9518, 9535, 'core/narr-markup.js'),
 (9536, 9549, 'ui/robo-host.js'), (9550, 9579, 'core/voice.js'), (9580, 9597, 'core/media-pipeline.js'),
 (9598, 9622, 'pages/studio.js'), (9623, 9630, 'core/security-notices.js'),
 (9633, 9674, 'core/router.js'), (9675, 9755, 'core/actions.js'), (9756, 9769, 'ui/search.js'), (9770, 9855, 'ui/hero3d.js'),
 (9856, 9858, 'ui/nav-scroll.js'), (9859, 9873, 'core/boot.js'),
 (9876, 9885, 'core/late-patches.js'),
 (9888, 9946, 'ui/tour.js'), (9947, 10018, 'ui/tour-scenarios.js'),
]

def main():
    # проверка покрытия: каждая строка внутри каждого исполняемого <script> входит ровно в один файл
    blocks, cur = [], None
    for i, s in enumerate(lines, 1):
        if s == '<script>': cur = i
        elif s == '</script>' and cur: blocks.append((cur+1, i-1)); cur = None
    covered = set()
    for a, b, f in MAP:
        r = set(range(a, b+1))
        assert not (covered & r), ('overlap', f); covered |= r
    need = set().union(*[set(range(a, b+1)) for a, b in blocks])
    miss = sorted(need - covered); extra = sorted(covered - need)
    assert not miss and not extra, (miss[:5], extra[:5])
    order = []
    for a, b, f in MAP:
        p = os.path.join(SRC, 'js', f); os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'w', encoding='utf-8').write(L(a, b) + '\n'); order.append(f)
    open(os.path.join(SRC, 'styles.css'), 'w', encoding='utf-8').write(L(13, 1076) + '\n')
    # текстовые вложения (исходник пайплайна и README) — как есть
    os.makedirs(os.path.join(SRC, 'assets'), exist_ok=True)
    txt = '\n'.join(lines)
    for key, name in (('pipelineSrc', 'media_pipeline.py'), ('pipelineReadme', 'pipeline-README.md')):
        m = re.search(r'<script type="text/plain" id="%s">(.*?)</script>' % key, txt, re.S)
        open(os.path.join(SRC, 'assets', name), 'w', encoding='utf-8').write(m.group(1))
    shell = L(1, 11) + '\n<!--STYLES-->\n' + L(1078, 1119) + '\n<!--SCRIPTS-->\n<!--ASSETS-->\n</body>\n</html>\n'
    open(os.path.join(SRC, 'index.html'), 'w', encoding='utf-8').write(shell)
    json.dump({'scripts': order}, open(os.path.join(SRC, 'manifest.json'), 'w'), ensure_ascii=False, indent=1)
    print('files', len(order))

if __name__ == '__main__': main()
