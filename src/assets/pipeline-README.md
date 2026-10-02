# MediaPipeline: сборка видеоуроков AI Academy

`media_pipeline.py` превращает «пакет урока» (JSON, кнопка «Экспорт пакета» в приложении)
в готовое видео с говорящим роботом: озвучка по слайдам, аватар, MP4 1920×1080,
субтитры, главы и таймкоды. API-ключи хранятся только на машине, где запускается
пайплайн, а в приложение попадают только готовые файлы.

## Установка

1. Python 3.10+ и ffmpeg (с `libx264` и `libmp3lame`):
   `apt install ffmpeg` / `brew install ffmpeg`.
2. `pip install requests`, он нужен для ElevenLabs, Azure, Google и HeyGen.
3. Установите по необходимости:
   - `pip install boto3` для Amazon Polly;
   - `pip install google-auth` для Google через сервисный аккаунт;
   - SadTalker (https://github.com/OpenTalker/SadTalker) со скачанными чекпойнтами и GPU.

Для `--dry-run` ничего из этого не нужно: хватает только Python.

## Переменные окружения (секреты)

| Переменная | Для чего |
|---|---|
| `ELEVENLABS_API_KEY` | ElevenLabs TTS |
| `AZURE_TTS_KEY`, `AZURE_TTS_REGION` | Azure Speech (например, `westeurope`) |
| `GOOGLE_API_KEY` или `GOOGLE_APPLICATION_CREDENTIALS` | Google Cloud TTS |
| `AWS_ACCESS_KEY_ID`/`AWS_SECRET_ACCESS_KEY`/`AWS_REGION` или `AWS_PROFILE` | Amazon Polly |
| `HEYGEN_API_KEY` | аватар HeyGen |
| `SADTALKER_DIR` (+ опц. `SADTALKER_PYTHON`) | путь к репозиторию SadTalker и его python |
| `POLLY_ENGINE` (опц.) | `neural`/`standard`; по умолчанию выбирается по голосу |

Ключи никогда не пишутся в выходные файлы. В логах и сообщениях об ошибках они
заменяются на `***`. Не кладите ключи в пакет урока.

## Запуск

```bash
# Проверка пакета без сети и ffmpeg: адаптированный SSML и оценочные таймкоды
python media_pipeline.py lesson.json --dry-run
python media_pipeline.py lesson.json --dry-run --provider azure

# Полная сборка (голос и аватар берутся из config пакета)
python media_pipeline.py lesson.json --out out

# Без GPU: постер робота и волна аудио
python media_pipeline.py lesson.json --avatar none --image robot_master.png

# SadTalker / HeyGen
python media_pipeline.py lesson.json --avatar sadtalker --sadtalker-dir ~/SadTalker
python media_pipeline.py lesson.json --avatar heygen

# Несколько уроков за раз
python media_pipeline.py pkg/*.json --out out

# Тест сборки без TTS: синус оценочной длины вместо голоса
python media_pipeline.py lesson.json --avatar none --fake-tts
```

Флаги: `--provider elevenlabs|azure|google|polly` включает только указанного
провайдера и отключает фолбэк; голос для него берётся из `config.voice` или
`config.voice.fallbacks`. Ещё есть `--avatar sadtalker|heygen|none`, `--image`,
`--sadtalker-dir`, `--keep-work` (сохранить промежуточные файлы) и `-v` (подробный лог).
Код выхода: 0, если все пакеты собраны, и 1, если хотя бы один упал (остальные
при этом всё равно обрабатываются).

## Как это работает

1. **Валидация.** Выводится полный список проблем с путём к полю, например `slides[3].ssml: …`.
2. **TTS.** Каждый слайд синтезируется отдельным файлом, поэтому таймкоды точные. SSML адаптируется под провайдера:
   - ElevenLabs получает текст, в котором остаются только `<break>` (не длиннее 3 с) и `<phoneme>`;
     `prosody rate="slow"` превращается в короткие паузы, `say-as characters` — в «L L M».
   - Azure получает полный SSML с `<voice name>`.
   - Google получает `input.ssml`.
   - Polly neural не поддерживает `<emphasis>` и `pitch`, поэтому они удаляются.
   Если провайдер не поддерживает `say-as` определённого типа (например, `percentage`),
   тег снимается, а текст остаётся.
   Ретраи на 429 и 5xx идут с экспоненциальной паузой и учитывают `Retry-After`.
   Если основной провайдер недоступен, урок **целиком** переозвучивается следующим
   из `fallbacks`. Голоса внутри одного урока не смешиваются.
3. **Кэш** лежит в `out/.cache/tts/`. Имя файла — sha256(провайдер + голос с параметрами + SSML).
   При повторном запуске уже оплаченное аудио заново не синтезируется.
4. **Склейка.** ffmpeg concat, затем `loudnorm=I=-16:TP=-1.5:LRA=11`. Таймкоды — это накопленные длительности слайдов.
5. **Аватар и MP4.** H.264 High, CRF 18, yuv420p, AAC 192k, `+faststart`. Кадр
   вписывается в размер из `config.video` с паддингом цветом `background`.

## Результат: `out/<lessonId>/`

| Файл | Содержимое |
|---|---|
| `lesson.mp4` | видео урока |
| `voice.mp3` | озвучка целиком |
| `poster.jpg` | кадр на 1-й секунде |
| `subtitles.vtt` | субтитры по предложениям |
| `chapters.json` | `[{"t": сек, "title": глава}]` |
| `timings.json` | `[{"i": 0, "start": 0.0, "end": 12.3}]` |
| `manifest.json` | провайдер, голос, длительность, sha256 файлов; `"estimated": true` для dry-run |
| `ssml/slide_XX.xml` | SSML/текст, отправленный провайдеру |

В режиме `--dry-run` создаются только `ssml/`, `subtitles.vtt`, `chapters.json`,
`timings.json` и `manifest.json`. Таймкоды в этом случае оценочные: около 14 символов
в секунду для RU и 15 для EN, плюс паузы `<break>`.

## Что загрузить в приложение

В уроке нажмите «Импорт пакета» и выберите файлы из `out/<lessonId>/`:
`lesson.mp4`, `poster.jpg`, `subtitles.vtt`, `chapters.json`, `timings.json`, `manifest.json`
и, если нужна отдельная аудиоверсия, `voice.mp3`. `lessonId` и sha256 файлов для сверки
есть в манифесте. Результаты dry-run (`"estimated": true`) подходят только для предпросмотра
субтитров и глав, публиковать их не нужно.
