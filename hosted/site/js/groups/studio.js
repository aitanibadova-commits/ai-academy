I18N.add({"studi.dlya_avtorov":["Для авторов"],"studi.studiya_videourokov":["Студия видеоуроков"],"studi.voydite_chtoby_sobirat":["Войдите, чтобы собирать видеоуроки."],"studi.voyti":["Войти"],"studi.1_scenariy":["1. Сценарий"],"studi.zhivoy_tekst_po":["живой текст по слайдам, короткие фразы"],"studi.pauzy_udareniya_chisla":["паузы, ударения, числа"],"studi.3_neyro_golos":["3. Нейро-голос"],"studi.4_avatar":["4. Аватар"],"studi.sadtalker_full_ili":["SadTalker (full) или HeyGen"],"studi.mp4_1080p_subtitry":["MP4 1080p, субтитры, главы"],"studi.6_import":["6. Импорт"],"studi.video_golos_v":["видео + голос в урок"],"studi.golos_platformy":["Голос платформы"],"studi.publichnye_parametry_k":["Публичные параметры. Ключи задаются на сервере переменными окружения (ELEVENLABS_API_KEY, AZURE_TTS_KEY…)."],"studi.provayder":["Провайдер"],"studi.publichnyy_id_golosa":["публичный ID голоса"],"studi.model":["Модель"],"studi.klonirovannyy_golos_pl":["Клонированный «голос платформы» (voice ID из вашего аккаунта TTS)"],"studi.avatar":["Аватар"],"studi.odin_master_robot":["Один мастер-робот на всю платформу: одинаковый свет, фон и поза, умеренная мимика."],"studi.dvizhok":["Движок"],"studi.esli_heygen":["если HeyGen"],"studi.sohranit_konfiguraciyu":["Сохранить конфигурацию"],"studi.uroki":["Уроки"],"studi.yazyk_paketa_yazyk":["язык пакета — язык курса ("],"studi.kak_sobrat_video":["Как собрать видео (коротко)"],"studi.1_skachayte_pakety":["1) Скачайте пакеты, робота и media_pipeline.py. 2) На сервере с GPU:"],"studi.ili":["(или"],"studi.bez_gpu_dlya":["). Без GPU для проверки:"],"studi.bez_zatrat":[", без затрат:"],"studi.3_zagruzite_iz":[". 3) Загрузите из"],"studi.fayly_lesson_mp4":["файлы lesson.mp4, voice.mp3, subtitles.vtt, chapters.json, timings.json, poster.jpg кнопкой «Импорт». Видео до 20 МБ публикуется в курсе для всех учеников; крупнее — сохраняется на этом устройстве (разместите его на своём CDN и пропишите в LESSON_MEDIA)."],"studi.dlya_avtorov_kursa":["Для авторов курса"],"studi.edinyy_stil_robot":["Единый стиль: робот-ведущий «"],"studi.s_chelovecheskim_golos":["» с человеческим голосом. Сценарий и SSML готовы для всех уроков. Голос и видео собираются на вашем сервере — API-ключи никогда не попадают в браузер."],"studi.robot_png":["⤓ Робот (PNG)"],"studi.vse_pakety_zip":["⤓ Все пакеты (ZIP)"],"studi.sadtalker_svoy_server":["SadTalker (свой сервер, full)"],"studi.bez_avatara_poster":["Без аватара (постер + звук)"],"studi.slaydov":["слайдов ·"],"studi.slov":["слов · ≈"],"studi.min_rechi":["мин речи"],"studi.paket":["⤓ Пакет"],"studi.import":["⤒ Импорт"],"studi.studiya_videourokov_ai":["Студия видеоуроков · AI Academy"],"studi.sobiraem_pakety":["Собираем пакеты…"],"studi.pohozhe_na_sekretnyy":["Похоже на секретный ключ — его нельзя хранить в браузере. Укажите публичный voice ID."],"studi.konfiguraciya_sohranen":["Конфигурация сохранена"],"studi.scenariy_i_ssml":["Сценарий и SSML ·"],"studi.span_class_small":['<span class="small">Импортируем…</span>'],"studi.import_2":["Импорт: "],"studi.ne_naydeno_podhodyasch":["Не найдено подходящих файлов"],"studi.video":["▶ видео ·"],"studi.v_kurse":["в курсе"],"studi.na_ustroystve":["на устройстве"],"studi.katalog":["каталог"],"studi.span_class_badge":['<span class="badge">видео нет</span>'],"studi.span_class_badge_2":['<span class="badge ok">🎙 голос</span>']}),Pages.studio=()=>{if(!Auth.user)return`<div class="wrap">${pageHead($t("studi.dlya_avtorov"),$t("studi.studiya_videourokov"),$t("studi.voydite_chtoby_sobirat"),`<a class="btn primary" href="#/login?next=%23%2Fstudio">${$t("studi.voyti")}</a>`)}</div>`;const t=mediaCfg(),a=Object.values(LESSONS).filter(n=>n.course==="ai-foundations");return`<div class="wrap">${pageHead($t("studi.dlya_avtorov_kursa"),$t("studi.studiya_videourokov"),$t("studi.edinyy_stil_robot")+esc(t.avatar.name)+$t("studi.s_chelovecheskim_golos"),`<button class="btn" id="stuRobot">${$t("studi.robot_png")}</button><button class="btn" id="stuPy">⤓ media_pipeline.py</button><button class="btn primary" id="stuAll">${$t("studi.vse_pakety_zip")}</button>`)}
   <div class="studio-flow"><div><b>${$t("studi.1_scenariy")}</b><span>${$t("studi.zhivoy_tekst_po")}</span></div><i>→</i><div><b>2. SSML</b><span>${$t("studi.pauzy_udareniya_chisla")}</span></div><i>→</i><div><b>${$t("studi.3_neyro_golos")}</b><span>ElevenLabs · Azure · Google · Polly</span></div><i>→</i><div><b>${$t("studi.4_avatar")}</b><span>${$t("studi.sadtalker_full_ili")}</span></div><i>→</i><div><b>5. FFmpeg</b><span>${$t("studi.mp4_1080p_subtitry")}</span></div><i>→</i><div><b>${$t("studi.6_import")}</b><span>${$t("studi.video_golos_v")}</span></div></div>
   <div class="grid g2" style="margin-top:var(--s5);align-items:start"><div class="panel pad"><b>${$t("studi.golos_platformy")}</b><p class="xs muted" style="margin-top:4px">${$t("studi.publichnye_parametry_k")}</p>
     <div class="grid g2" style="margin-top:10px"><div><label class="label" for="cfProv">${$t("studi.provayder")}</label><select class="select" id="cfProv">${["elevenlabs","azure","google","polly"].map(n=>`<option ${n===t.voice.provider?"selected":""}>${n}</option>`).join("")}</select></div><div><label class="label" for="cfVoice">Voice ID (RU)</label><input class="input" id="cfVoice" value="${esc(t.voice.voiceId)}" placeholder="${$t("studi.publichnyy_id_golosa")}"></div>
     <div><label class="label" for="cfVoiceEn">Voice ID (EN)</label><input class="input" id="cfVoiceEn" value="${esc(t.voiceEn.voiceId)}"></div><div><label class="label" for="cfModel">${$t("studi.model")}</label><input class="input" id="cfModel" value="${esc(t.voice.model)}"></div>
     <div><label class="label" for="cfStab">Stability ${t.voice.stability}</label><input type="range" id="cfStab" min="0" max="1" step=".05" value="${t.voice.stability}" style="width:100%"></div><div><label class="label" for="cfSim">Similarity ${t.voice.similarity}</label><input type="range" id="cfSim" min="0" max="1" step=".05" value="${t.voice.similarity}" style="width:100%"></div></div>
     <label class="check" style="margin-top:8px"><input type="checkbox" id="cfClone" ${t.voice.clone?"checked":""}> ${$t("studi.klonirovannyy_golos_pl")}</label></div>
    <div class="panel pad"><div class="row" style="gap:16px;flex-wrap:nowrap"><div class="robo-disc lg">${ROBOT_SVG(110)}</div><div><b>${$t("studi.avatar")}</b><p class="xs muted" style="margin-top:4px">${$t("studi.odin_master_robot")}</p></div></div>
     <div class="grid g2" style="margin-top:10px"><div><label class="label" for="cfEng">${$t("studi.dvizhok")}</label><select class="select" id="cfEng">${[["sadtalker",$t("studi.sadtalker_svoy_server")],["heygen","HeyGen Avatar IV"],["none",$t("studi.bez_avatara_poster")]].map(([n,e])=>`<option value="${n}" ${n===t.avatar.engine?"selected":""}>${e}</option>`).join("")}</select></div><div><label class="label" for="cfHg">HeyGen avatar ID</label><input class="input" id="cfHg" value="${esc(t.avatar.heygenId||"")}" placeholder="${$t("studi.esli_heygen")}"></div></div>
     <label class="check" style="margin-top:8px"><input type="checkbox" id="cfCin" ${t.avatar.cinematic?"checked":""}> Cinematic Mode (HeyGen)</label><button class="btn sm primary" style="margin-top:10px" id="cfSave">${$t("studi.sohranit_konfiguraciyu")}</button></div></div>
   <div class="panel pad" style="margin-top:var(--s5)"><div class="row between"><b>${$t("studi.uroki")}</b><span class="xs muted">${$t("studi.yazyk_paketa_yazyk")}${lessonLang(a[0]).toUpperCase()})</span></div><div id="stuRows">${a.map(n=>`<div class="stu-row" data-l="${n.id}"><span class="small"><b>${esc(lTitle(n))}</b><span class="xs muted" style="display:block">${Deck.build(n).length} ${$t("studi.slaydov")} ${lessonScript(n).reduce((e,s)=>e+s.plain.split(/\s+/).length,0)} ${$t("studi.slov")} ${Math.round(lessonScript(n).reduce((e,s)=>e+s.plain.length,0)/14/60)} ${$t("studi.min_rechi")}</span></span><span class="stu-st" data-st="${n.id}"><span class="skeleton" style="display:inline-block;width:120px;height:20px"></span></span><span class="row" style="gap:4px"><button class="btn sm ghost" data-ssml="${n.id}">SSML</button><button class="btn sm ghost" data-pkg="${n.id}">${$t("studi.paket")}</button><label class="btn sm" style="cursor:pointer">${$t("studi.import")}<input type="file" hidden multiple data-imp="${n.id}" accept=".mp4,.webm,.mp3,.m4a,.wav,.vtt,.srt,.json,.jpg,.jpeg,.png"></label></span></div>`).join("")}</div></div>
   <details class="edge" style="margin-top:var(--s5)"><summary>${$t("studi.kak_sobrat_video")}</summary><p>${$t("studi.1_skachayte_pakety")} <code>export ELEVENLABS_API_KEY=…</code>, <code>python media_pipeline.py package-*.json --avatar sadtalker --sadtalker-dir ~/SadTalker --image robot_master.png</code> ${$t("studi.ili")} <code>--avatar heygen</code>${$t("studi.bez_gpu_dlya")} <code>--avatar none</code>${$t("studi.bez_zatrat")} <code>--dry-run</code>${$t("studi.3_zagruzite_iz")} <code>out/&lt;lessonId&gt;/</code> ${$t("studi.fayly_lesson_mp4")}</p></details></div>${footer()}`},Pages.studio.after=()=>{if(document.title=$t("studi.studiya_videourokov_ai"),!Auth.user)return;const t=()=>mediaCfg();$("#stuRobot").onclick=async()=>saveFile("robot_master.png",await RoboHost.png(),"image/png"),$("#stuPy").onclick=()=>saveFile("media_pipeline.py",$("#pipelineSrc").textContent,"text/x-python"),$("#stuAll").onclick=()=>{toast($t("studi.sobiraem_pakety")),MediaPipeline.exportAll()},$("#cfSave").onclick=()=>{const e={voice:{provider:$("#cfProv").value,voiceId:$("#cfVoice").value.trim(),model:$("#cfModel").value.trim(),stability:+$("#cfStab").value,similarity:+$("#cfSim").value,clone:$("#cfClone").checked},voiceEn:{provider:$("#cfProv").value,voiceId:$("#cfVoiceEn").value.trim(),model:$("#cfModel").value.trim(),stability:+$("#cfStab").value,similarity:+$("#cfSim").value,clone:$("#cfClone").checked},avatar:{engine:$("#cfEng").value,heygenId:$("#cfHg").value.trim()||null,cinematic:$("#cfCin").checked}};if(/^(sk|xi|sk_)[-_]?[A-Za-z0-9]{20,}$/.test(e.voice.voiceId)){toast($t("studi.pohozhe_na_sekretnyy"));return}Store.set({mediaCfg:e}),toast($t("studi.konfiguraciya_sohranen"))};const a=e=>LESSONS[e];$$("[data-ssml]").forEach(e=>e.onclick=()=>{const s=lessonScript(a(e.dataset.ssml));openModal(`<h2 class="h3">${$t("studi.scenariy_i_ssml")} ${esc(lTitle(a(e.dataset.ssml)))}</h2><div style="max-height:60vh;overflow:auto;margin-top:12px">${s.map(r=>`<div class="tile" style="margin-top:8px"><span class="xs muted">${String(r.i+1).padStart(2,"0")} · ${esc(r.chapter)}</span><p class="small" style="margin:6px 0">${esc(r.plain)}</p><pre class="md-code" style="font-size:11px;white-space:pre-wrap"><code>${esc(r.ssml)}</code></pre></div>`).join("")}</div>`,"SSML")}),$$("[data-pkg]").forEach(e=>e.onclick=()=>MediaPipeline.exportOne(a(e.dataset.pkg))),$$("[data-imp]").forEach(e=>e.onchange=async()=>{const s=a(e.dataset.imp),r=$(`[data-st="${s.id}"]`);r.innerHTML=$t("studi.span_class_small");const i=await MediaPipeline.importFiles(s,e.files);toast(i.length?$t("studi.import_2")+i.join(", "):$t("studi.ne_naydeno_podhodyasch")),n(s)});const n=async e=>{const s=$(`[data-st="${e.id}"]`);if(!s)return;const[r,i]=await Promise.all([MediaStore.video(e),MediaStore.voice(e)]);s.innerHTML=`${r?`<span class="badge ok">${$t("studi.video")} ${r.kind==="cloud"?$t("studi.v_kurse"):r.kind==="local"?$t("studi.na_ustroystve"):$t("studi.katalog")}</span>`:$t("studi.span_class_badge")} ${i?$t("studi.span_class_badge_2"):""}`};Object.values(LESSONS).filter(e=>e.course==="ai-foundations").forEach(n)},document.body.insertAdjacentHTML("beforeend",`<script type="text/plain" id="pipelineSrc">#!/usr/bin/env python3
"""MediaPipeline: сборка видеоурока AI Academy из «пакета урока» (JSON).

Шаги: валидация -> TTS по слайдам (с кэшем и ретраями) -> склейка и нормализация
громкости -> аватар (SadTalker / HeyGen / статичный постер + волна) -> MP4 1920x1080
-> субтитры, главы, таймкоды, манифест.

Зависимости: Python 3.10+, stdlib, \`requests\` (импортируется лениво, только когда
нужна сеть), ffmpeg/ffprobe в PATH (кроме --dry-run). Для Polly — boto3,
для Google через сервисный аккаунт — google-auth.

Секреты читаются только из переменных окружения и никогда не пишутся в файлы и логи.

Пример:
    python media_pipeline.py lesson.json --out out --avatar none
    python media_pipeline.py lesson.json --dry-run --provider azure
"""
from __future__ import annotations

import argparse
import base64
import dataclasses
import datetime as _dt
import hashlib
import json
import logging
import math
import os
import random
import re
import shutil
import subprocess
import sys
import time
import wave
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any, Callable, Iterable
from xml.sax.saxutils import escape as _xml_escape, quoteattr as _xml_quoteattr

__version__ = "1.0.0"

PACKAGE_FORMAT = "ai-academy-lesson-package"
SUPPORTED_VERSIONS = {1}
PROVIDERS = ("elevenlabs", "azure", "google", "polly")
AVATAR_ENGINES = ("sadtalker", "heygen", "none")
LOUDNORM = "loudnorm=I=-16:TP=-1.5:LRA=11"
AUDIO_RATE = 48000

# Переменные окружения с секретами: их значения вырезаются из любых логов и ошибок.
SECRET_ENV_VARS = (
    "ELEVENLABS_API_KEY", "AZURE_TTS_KEY", "GOOGLE_API_KEY", "HEYGEN_API_KEY",
    "AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY", "AWS_SESSION_TOKEN",
)

log = logging.getLogger("media_pipeline")


# --------------------------------------------------------------------------- errors / secrets

class PipelineError(Exception):
    """Ошибка, которую нужно показать пользователю как есть (без трейсбека)."""


class ProviderError(PipelineError):
    """Ошибка TTS-провайдера. После неё можно попробовать запасной провайдер."""


def _secret_values() -> list[str]:
    vals = [os.environ.get(k, "") for k in SECRET_ENV_VARS]
    return sorted((v for v in vals if len(v) >= 6), key=len, reverse=True)


def redact(text: str) -> str:
    for v in _secret_values():
        text = text.replace(v, "***")
    return text


class _RedactingFilter(logging.Filter):
    def filter(self, record: logging.LogRecord) -> bool:
        msg = record.getMessage()
        red = redact(msg)
        if red != msg:
            record.msg, record.args = red, None
        return True


def setup_logging(verbose: bool) -> None:
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)-7s %(message)s", "%H:%M:%S"))
    handler.addFilter(_RedactingFilter())
    log.handlers[:] = [handler]
    log.setLevel(logging.DEBUG if verbose else logging.INFO)
    log.propagate = False


def _requests():
    try:
        import requests  # noqa: PLC0415 — ленивый импорт, чтобы --dry-run работал без requests
    except ImportError as e:
        raise PipelineError("Не установлен пакет 'requests' (нужен для сетевых вызовов): pip install requests") from e
    return requests


def _require_env(*names: str, why: str) -> str:
    for n in names:
        if os.environ.get(n):
            return os.environ[n]
    raise ProviderError(f"{why}: не задана переменная окружения {' или '.join(names)}")


# --------------------------------------------------------------------------- utils

def write_text_atomic(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(text, encoding="utf-8")
    os.replace(tmp, path)


def write_json(path: Path, data: Any) -> None:
    write_text_atomic(path, json.dumps(data, ensure_ascii=False, indent=2) + "\\n")


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def ffmpeg_color(hex_color: str) -> str:
    return "0x" + hex_color.lstrip("#").upper()


def even(x: float) -> int:
    return max(2, int(round(x / 2.0)) * 2)


def run_cmd(cmd: list[str], what: str, cwd: Path | None = None, env: dict | None = None) -> str:
    log.debug("$ %s", " ".join(cmd))
    try:
        proc = subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True, errors="replace")
    except FileNotFoundError as e:
        raise PipelineError(f"{what}: не найдена программа '{cmd[0]}'") from e
    if proc.returncode != 0:
        tail = "\\n".join((proc.stderr or proc.stdout or "").strip().splitlines()[-25:])
        raise PipelineError(f"{what}: команда завершилась с кодом {proc.returncode}\\n{redact(tail)}")
    return proc.stdout


def check_ffmpeg() -> None:
    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            raise PipelineError(f"Не найден {tool} в PATH. Установите ffmpeg (apt install ffmpeg / brew install ffmpeg) "
                                f"или используйте --dry-run.")
    encoders = run_cmd(["ffmpeg", "-hide_banner", "-encoders"], "Проверка кодеков ffmpeg")
    missing = [e for e in ("libx264", "libmp3lame", "aac") if not re.search(rf"\\s{e}\\s", encoders)]
    if missing:
        raise PipelineError(f"ffmpeg собран без кодеков: {', '.join(missing)}. Нужна сборка с libx264 и libmp3lame.")


def ffprobe_duration(path: Path) -> float:
    out = run_cmd(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                   "-of", "default=nw=1:nk=1", str(path)], f"ffprobe {path.name}")
    try:
        return float(out.strip())
    except ValueError as e:
        raise PipelineError(f"ffprobe не смог определить длительность {path}") from e


def wav_duration(path: Path) -> float:
    try:
        with wave.open(str(path), "rb") as w:
            return w.getnframes() / float(w.getframerate())
    except (wave.Error, EOFError):
        return ffprobe_duration(path)


# --------------------------------------------------------------------------- validation

LESSON_ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$")
HEX_COLOR_RE = re.compile(r"^#[0-9A-Fa-f]{6}$")


def parse_ssml(ssml: str) -> ET.Element:
    root = ET.fromstring(ssml)
    if _local(root.tag) != "speak":
        raise ValueError(f"корневой тег должен быть <speak>, а не <{_local(root.tag)}>")
    return root


def validate_package(pkg: Any) -> list[str]:
    """Возвращает список всех найденных проблем (пустой — пакет корректен)."""
    errs: list[str] = []
    if not isinstance(pkg, dict):
        return ["пакет должен быть JSON-объектом"]

    def need(cond: bool, msg: str) -> bool:
        if not cond:
            errs.append(msg)
        return cond

    need(pkg.get("format") == PACKAGE_FORMAT, f"format: ожидается '{PACKAGE_FORMAT}', получено {pkg.get('format')!r}")
    need(pkg.get("version") in SUPPORTED_VERSIONS,
         f"version: поддерживаются {sorted(SUPPORTED_VERSIONS)}, получено {pkg.get('version')!r}")
    lid = pkg.get("lessonId")
    need(isinstance(lid, str) and bool(LESSON_ID_RE.match(lid)),
         f"lessonId: нужна непустая строка из латиницы/цифр/._- (используется как имя папки), получено {lid!r}")
    need(isinstance(pkg.get("title"), str) and pkg["title"].strip() != "", "title: нужна непустая строка")
    need(isinstance(pkg.get("lang"), str) and bool(re.match(r"^[a-z]{2}(-[A-Za-z]{2})?$", pkg.get("lang") or "")),
         f"lang: ожидается код языка вида 'ru' или 'en-US', получено {pkg.get('lang')!r}")

    cfg = pkg.get("config")
    if need(isinstance(cfg, dict), "config: нужен объект"):
        voice = cfg.get("voice")
        if need(isinstance(voice, dict), "config.voice: нужен объект"):
            need(voice.get("provider") in PROVIDERS,
                 f"config.voice.provider: одно из {PROVIDERS}, получено {voice.get('provider')!r}")
            need(isinstance(voice.get("voiceId") or voice.get("voice"), str) and (voice.get("voiceId") or voice.get("voice")),
                 "config.voice.voiceId: нужен идентификатор голоса")
            for k in ("stability", "similarity", "style"):
                if k in voice:
                    need(isinstance(voice[k], (int, float)) and 0 <= voice[k] <= 1,
                         f"config.voice.{k}: число от 0 до 1, получено {voice[k]!r}")
            fbs = voice.get("fallbacks", [])
            if need(isinstance(fbs, list), "config.voice.fallbacks: нужен массив"):
                for n, fb in enumerate(fbs):
                    ok = isinstance(fb, dict) and fb.get("provider") in PROVIDERS and \\
                        isinstance(fb.get("voice") or fb.get("voiceId"), str)
                    need(ok, f"config.voice.fallbacks[{n}]: нужен объект {{provider: {'|'.join(PROVIDERS)}, voice: str}}")
        avatar = cfg.get("avatar", {})
        if need(isinstance(avatar, dict), "config.avatar: нужен объект"):
            need(avatar.get("engine", "none") in AVATAR_ENGINES,
                 f"config.avatar.engine: одно из {AVATAR_ENGINES}, получено {avatar.get('engine')!r}")
        video = cfg.get("video", {})
        if need(isinstance(video, dict), "config.video: нужен объект"):
            for k, dflt in (("width", 1920), ("height", 1080)):
                v = video.get(k, dflt)
                need(isinstance(v, int) and 16 <= v <= 7680 and v % 2 == 0,
                     f"config.video.{k}: чётное целое 16..7680, получено {v!r}")
            fps = video.get("fps", 25)
            need(isinstance(fps, (int, float)) and 1 <= fps <= 120, f"config.video.fps: 1..120, получено {fps!r}")
            bg = video.get("background", "#000000")
            need(isinstance(bg, str) and bool(HEX_COLOR_RE.match(bg)),
                 f"config.video.background: цвет вида #RRGGBB, получено {bg!r}")

    slides = pkg.get("slides")
    if need(isinstance(slides, list) and len(slides) > 0, "slides: нужен непустой массив"):
        seen: set[int] = set()
        for n, s in enumerate(slides):
            p = f"slides[{n}]"
            if not need(isinstance(s, dict), f"{p}: нужен объект"):
                continue
            i = s.get("i")
            if need(isinstance(i, int) and not isinstance(i, bool) and i >= 0, f"{p}.i: неотрицательное целое, получено {i!r}"):
                need(i not in seen, f"{p}.i: индекс {i} повторяется")
                seen.add(i)
            need(isinstance(s.get("plain"), str) and s["plain"].strip() != "", f"{p}.plain: нужен непустой текст")
            if "chapter" in s:
                need(s["chapter"] is None or isinstance(s["chapter"], str), f"{p}.chapter: строка")
            ssml = s.get("ssml")
            if need(isinstance(ssml, str) and ssml.strip() != "", f"{p}.ssml: нужна непустая строка SSML"):
                try:
                    parse_ssml(ssml)
                except (ET.ParseError, ValueError) as e:
                    errs.append(f"{p}.ssml: некорректный SSML — {e}")
    return errs


# --------------------------------------------------------------------------- SSML adapters

def _local(tag: Any) -> str:
    return tag.rsplit("}", 1)[-1] if isinstance(tag, str) else ""


_STRENGTH_SEC = {"none": 0.0, "x-weak": 0.1, "weak": 0.25, "medium": 0.4, "strong": 0.7, "x-strong": 1.0}


def break_seconds(el: ET.Element) -> float:
    t = (el.get("time") or "").strip().lower()
    m = re.fullmatch(r"(\\d+(?:\\.\\d+)?)\\s*(ms|s)", t)
    if m:
        v = float(m.group(1))
        return v / 1000.0 if m.group(2) == "ms" else v
    return _STRENGTH_SEC.get((el.get("strength") or "medium").lower(), 0.4)


def _fmt_ms(sec: float) -> str:
    return f"{int(round(sec * 1000))}ms"


def _is_slow_rate(rate: str | None) -> bool:
    if not rate:
        return False
    rate = rate.strip().lower()
    if rate in ("slow", "x-slow"):
        return True
    m = re.fullmatch(r"(\\d+(?:\\.\\d+)?)%", rate)
    return bool(m and float(m.group(1)) < 100)


class SsmlEmitter:
    """Базовый обходчик SSML: сериализует дерево, передавая каждый тег в tag_<name>."""
    provider = "generic"
    max_break = 10.0
    say_as_supported: frozenset[str] = frozenset()
    prosody_attrs: tuple[str, ...] = ("rate", "pitch", "volume")
    keep_emphasis = True

    def __init__(self, voice: str, lang: str, warn: Callable[[str], None]):
        self.voice, self.lang, self.warn = voice, lang, warn

    # -- helpers
    def text(self, s: str | None) -> str:
        return _xml_escape(s or "")

    def children(self, el: ET.Element) -> str:
        parts = [self.text(el.text)]
        for c in el:
            parts.append(self.emit(c))
            parts.append(self.text(c.tail))
        return "".join(parts)

    def wrap(self, el: ET.Element, tag: str, attrs: dict[str, str] | None = None) -> str:
        a = "".join(f" {k}={_xml_quoteattr(v)}" for k, v in (attrs or {}).items())
        return f"<{tag}{a}>{self.children(el)}</{tag}>"

    def emit(self, el: ET.Element) -> str:
        tag = _local(el.tag)
        fn = getattr(self, "tag_" + tag.replace("-", "_"), None)
        if fn is None:
            self.warn(f"{self.provider}: тег <{tag}> не поддерживается — оставлен только текст")
            return self.children(el)
        return fn(el)

    def clamp_break(self, sec: float) -> float:
        if sec > self.max_break:
            self.warn(f"{self.provider}: пауза {sec:g}s длиннее допустимых {self.max_break:g}s — укорочена")
            return self.max_break
        return max(0.0, sec)

    # -- tags
    def tag_speak(self, el): return self.children(el)
    def tag_p(self, el): return self.wrap(el, "p")
    def tag_s(self, el): return self.wrap(el, "s")
    def tag_sub(self, el): return self.wrap(el, "sub", {"alias": el.get("alias", "")})
    def tag_phoneme(self, el): return self.wrap(el, "phoneme", {k: v for k, v in el.attrib.items() if k in ("alphabet", "ph")})

    def tag_break(self, el):
        return f'<break time="{_fmt_ms(self.clamp_break(break_seconds(el)))}"/>'

    def tag_emphasis(self, el):
        if not self.keep_emphasis:
            return self.children(el)
        return self.wrap(el, "emphasis", {"level": el.get("level", "moderate")})

    def tag_prosody(self, el):
        attrs = {k: v for k, v in el.attrib.items() if k in self.prosody_attrs}
        dropped = set(el.attrib) - set(attrs)
        if dropped:
            self.warn(f"{self.provider}: у <prosody> удалены неподдерживаемые атрибуты {sorted(dropped)}")
        return self.wrap(el, "prosody", attrs) if attrs else self.children(el)

    def tag_say_as(self, el):
        kind = el.get("interpret-as", "")
        if kind not in self.say_as_supported:
            return self.children(el)  # текст («95%», «2024») провайдер прочитает сам
        attrs = {k: v for k, v in el.attrib.items() if k in ("interpret-as", "format", "detail")}
        return self.wrap(el, "say-as", attrs)

    def render(self, root: ET.Element) -> str:
        return f"<speak>{self.children(root).strip()}</speak>"


class ElevenLabsEmitter(SsmlEmitter):
    """ElevenLabs понимает только <break> и <phoneme> внутри обычного текста."""
    provider = "elevenlabs"
    max_break = 3.0
    SLOW_PAUSE = 0.3
    MAX_CHARS = 10000  # лимит eleven_multilingual_v2 на один запрос

    def text(self, s):  # не XML — экранировать не нужно, только нормализуем пробелы
        return re.sub(r"\\s+", " ", s or "")

    def tag_p(self, el): return "\\n" + self.children(el).strip() + "\\n"
    def tag_s(self, el): return " " + self.children(el).strip() + " "
    def tag_sub(self, el): return el.get("alias") or self.children(el)
    def tag_emphasis(self, el): return self.children(el)

    def tag_break(self, el):
        return f' <break time="{self.clamp_break(break_seconds(el)):.1f}s" /> '

    def tag_prosody(self, el):
        inner = self.children(el)
        if not _is_slow_rate(el.get("rate")):
            return inner
        pause = f'<break time="{self.SLOW_PAUSE:.1f}s" />'
        # «медленно» = короткие паузы на знаках препинания внутри фрагмента и вокруг него
        inner = re.sub(r"([,;:.!?…])(\\s+)(?!<break)", rf"\\1 {pause}\\2", inner)
        inner = re.sub(r"\\s—\\s", f" {pause} — ", inner)
        return f" {pause} {inner.strip()} {pause} "

    def tag_say_as(self, el):
        txt = "".join(el.itertext())
        if el.get("interpret-as") == "characters":
            return " ".join(ch for ch in txt if not ch.isspace())
        return txt

    def render(self, root):
        out = self.children(root)
        lines = [re.sub(r"[ \\t]+", " ", ln).strip() for ln in out.split("\\n")]
        text = "\\n".join(ln for ln in lines if ln)
        text = re.sub(r'(<break time="[\\d.]+s" />)(\\s*<break time="[\\d.]+s" />)+', r"\\1", text)
        text = re.sub(r"\\s+([,.;:!?…])", r"\\1", text)
        if len(text) > self.MAX_CHARS:
            raise ProviderError(f"elevenlabs: текст слайда {len(text)} символов, лимит {self.MAX_CHARS} — разбейте слайд")
        return text


class AzureEmitter(SsmlEmitter):
    provider = "azure"
    max_break = 5.0
    say_as_supported = frozenset({"cardinal", "number", "ordinal", "characters", "spell-out", "digits",
                                  "date", "time", "telephone", "address", "name", "fraction", "currency"})
    prosody_attrs = ("rate", "pitch", "volume", "contour", "range")
    # <emphasis> Azure поддерживает лишь у нескольких en-US голосов, остальные вернут ошибку
    EMPHASIS_VOICES = {"en-US-GuyNeural", "en-US-DavisNeural", "en-US-JaneNeural"}

    @property
    def keep_emphasis(self):  # type: ignore[override]
        return self.voice in self.EMPHASIS_VOICES

    def locale(self) -> str:
        m = re.match(r"^([a-z]{2,3}-[A-Z]{2})-", self.voice)
        if m:
            return m.group(1)
        return {"ru": "ru-RU", "en": "en-US"}.get(self.lang[:2], self.lang)

    def render(self, root):
        body = self.children(root).strip()
        return ('<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" '
                'xmlns:mstts="https://www.w3.org/2001/mstts" '
                f'xml:lang="{self.locale()}"><voice name={_xml_quoteattr(self.voice)}>{body}</voice></speak>')


class GoogleEmitter(SsmlEmitter):
    provider = "google"
    max_break = 10.0
    say_as_supported = frozenset({"cardinal", "ordinal", "characters", "fraction", "expletive", "bleep",
                                  "unit", "verbatim", "date", "time", "telephone"})
    MAX_BYTES = 5000

    def render(self, root):
        out = super().render(root)
        if len(out.encode("utf-8")) > self.MAX_BYTES:
            raise ProviderError(f"google: SSML слайда {len(out.encode())} байт, лимит {self.MAX_BYTES} — разбейте слайд")
        return out


class PollyEmitter(SsmlEmitter):
    provider = "polly"
    max_break = 10.0
    say_as_supported = frozenset({"characters", "spell-out", "cardinal", "number", "ordinal", "digits",
                                  "fraction", "unit", "date", "time", "address", "expletive", "telephone"})
    MAX_CHARS = 6000

    def __init__(self, voice, lang, warn, engine: str = "neural"):
        super().__init__(voice, lang, warn)
        self.engine = engine
        if engine == "neural":  # neural: нет <emphasis>, у <prosody> только rate/volume
            self.keep_emphasis = False
            self.prosody_attrs = ("rate", "volume")

    def render(self, root):
        out = super().render(root)
        if len(out) > self.MAX_CHARS:
            raise ProviderError(f"polly: SSML слайда {len(out)} символов, лимит {self.MAX_CHARS} — разбейте слайд")
        return out


# Голоса Polly, у которых есть только движок standard (neural для них вернёт ошибку).
# Для остальных по умолчанию neural; переопределить: "engine" в fallbacks или env POLLY_ENGINE.
POLLY_STANDARD_ONLY = frozenset({
    "Maxim", "Tatyana", "Carmen", "Mads", "Naja", "Karl", "Dora", "Giorgio", "Carla", "Jacek", "Jan", "Ewa",
    "Maja", "Cristiano", "Astrid", "Filiz", "Gwyneth", "Russell", "Nicole", "Raveena", "Mathieu",
    "Chantal", "Hans", "Marlene", "Conchita", "Enrique", "Mizuki", "Lotte", "Ruben",
    "Liv", "Vitoria", "Ricardo", "Penelope", "Miguel", "Celine", "Geraint", "Aditi", "Zeina",
})


def polly_engine(choice: "VoiceChoice") -> str:
    eng = choice.params.get("engine") or os.environ.get("POLLY_ENGINE")
    if eng:
        return str(eng)
    return "standard" if choice.voice in POLLY_STANDARD_ONLY else "neural"


def adapt_ssml(ssml: str, choice: "VoiceChoice", lang: str, warn: Callable[[str], None]) -> str:
    root = parse_ssml(ssml)
    p = choice.provider
    if p == "elevenlabs":
        em: SsmlEmitter = ElevenLabsEmitter(choice.voice, lang, warn)
    elif p == "azure":
        em = AzureEmitter(choice.voice, lang, warn)
    elif p == "google":
        if re.search(r"Chirp|Journey", choice.voice):
            warn(f"google: голоса Chirp/Journey не поддерживают SSML полностью ({choice.voice})")
        em = GoogleEmitter(choice.voice, lang, warn)
    elif p == "polly":
        em = PollyEmitter(choice.voice, lang, warn, engine=polly_engine(choice))
    else:
        raise PipelineError(f"Неизвестный провайдер TTS: {p}")
    return em.render(root)


def ssml_break_total(ssml: str) -> float:
    root = parse_ssml(ssml)
    return sum(break_seconds(el) for el in root.iter() if _local(el.tag) == "break")


# --------------------------------------------------------------------------- voices / TTS

@dataclasses.dataclass(frozen=True)
class VoiceChoice:
    provider: str
    voice: str
    params: dict = dataclasses.field(default_factory=dict, hash=False, compare=False)

    def describe(self) -> dict:
        d = {"provider": self.provider, "voice": self.voice}
        d.update({k: v for k, v in self.params.items() if k in ("model", "engine")})
        return d

    def cache_voice_key(self) -> str:
        """Голос + параметры синтеза (модель, stability …), чтобы смена настроек не брала старый кэш."""
        return self.voice + "|" + json.dumps(self.params, sort_keys=True, ensure_ascii=False)


def voice_chain(voice_cfg: dict, provider_override: str | None) -> list[VoiceChoice]:
    primary_params = {
        "model": voice_cfg.get("model", "eleven_multilingual_v2"),
        "stability": voice_cfg.get("stability", 0.5),
        "similarity": voice_cfg.get("similarity", 0.75),
        "style": voice_cfg.get("style", 0.0),
        "speakerBoost": bool(voice_cfg.get("speakerBoost", True)),
    } if voice_cfg["provider"] == "elevenlabs" else {
        k: v for k, v in voice_cfg.items() if k in ("engine", "model")}
    chain = [VoiceChoice(voice_cfg["provider"], voice_cfg.get("voiceId") or voice_cfg.get("voice"), primary_params)]
    for fb in voice_cfg.get("fallbacks") or []:
        params = {k: v for k, v in fb.items() if k not in ("provider", "voice", "voiceId")}
        chain.append(VoiceChoice(fb["provider"], fb.get("voice") or fb.get("voiceId"), params))
    if provider_override:
        chosen = [c for c in chain if c.provider == provider_override]
        if not chosen:
            raise PipelineError(f"--provider {provider_override}: в config.voice нет голоса для этого провайдера "
                                f"(есть: {', '.join(c.provider for c in chain)}). Добавьте его в config.voice.fallbacks.")
        return chosen[:1]
    return chain


def preflight(choice: VoiceChoice) -> None:
    """Проверка, что для провайдера есть креды/библиотеки. Ничего не тратит."""
    p = choice.provider
    if p == "elevenlabs":
        _require_env("ELEVENLABS_API_KEY", why="elevenlabs")
    elif p == "azure":
        _require_env("AZURE_TTS_KEY", why="azure")
        _require_env("AZURE_TTS_REGION", why="azure")
    elif p == "google":
        if not os.environ.get("GOOGLE_API_KEY"):
            _require_env("GOOGLE_APPLICATION_CREDENTIALS", "GOOGLE_API_KEY", why="google")
            try:
                import google.auth  # noqa: F401,PLC0415
            except ImportError as e:
                raise ProviderError("google: для GOOGLE_APPLICATION_CREDENTIALS нужен пакет google-auth "
                                    "(pip install google-auth) — или задайте GOOGLE_API_KEY") from e
    elif p == "polly":
        try:
            import boto3  # noqa: PLC0415
        except ImportError as e:
            raise ProviderError("polly: не установлен boto3 (pip install boto3)") from e
        if boto3.session.Session().get_credentials() is None:
            raise ProviderError("polly: не найдены AWS-креды (AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY, "
                                "AWS_PROFILE или роль инстанса)")
    if p in ("elevenlabs", "azure", "google"):
        _requests()


def http_request(method: str, url: str, what: str, *, retries: int = 5, timeout: float = 180, **kw):
    """HTTP с ретраями на 429/5xx/сетевые ошибки (экспоненциальная пауза + jitter, учитывает Retry-After)."""
    requests = _requests()
    for attempt in range(retries + 1):
        retry_after: float | None = None
        try:
            resp = requests.request(method, url, timeout=timeout, **kw)
        except (requests.ConnectionError, requests.Timeout) as e:
            reason = f"сетевая ошибка: {type(e).__name__}"
        else:
            if resp.status_code < 400:
                return resp
            body = redact((resp.text or "")[:500].replace("\\n", " "))
            if resp.status_code != 429 and resp.status_code < 500:
                hint = " (проверьте ключ API и права)" if resp.status_code in (401, 403) else ""
                raise ProviderError(f"{what}: HTTP {resp.status_code}{hint}: {body}")
            reason = f"HTTP {resp.status_code}: {body[:200]}"
            ra = resp.headers.get("Retry-After", "")
            retry_after = float(ra) if ra.replace(".", "", 1).isdigit() else None
        if attempt == retries:
            raise ProviderError(f"{what}: не удалось после {retries + 1} попыток — {reason}")
        delay = retry_after if retry_after is not None else min(60.0, 1.5 * 2 ** attempt) + random.uniform(0, 1)
        log.warning("%s: %s — повтор через %.1fs (%d/%d)", what, reason, delay, attempt + 1, retries)
        time.sleep(delay)
    raise AssertionError("unreachable")


def tts_elevenlabs(text: str, c: VoiceChoice, what: str) -> tuple[bytes, str]:
    key = _require_env("ELEVENLABS_API_KEY", why="elevenlabs")
    p = c.params
    resp = http_request(
        "POST", f"https://api.elevenlabs.io/v1/text-to-speech/{c.voice}", what,
        params={"output_format": "mp3_44100_128"},
        headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "audio/mpeg"},
        json={"text": text, "model_id": p.get("model", "eleven_multilingual_v2"),
              "voice_settings": {"stability": p.get("stability", 0.5), "similarity_boost": p.get("similarity", 0.75),
                                 "style": p.get("style", 0.0), "use_speaker_boost": p.get("speakerBoost", True)}})
    return resp.content, "mp3"


def tts_azure(ssml: str, c: VoiceChoice, what: str) -> tuple[bytes, str]:
    key = _require_env("AZURE_TTS_KEY", why="azure")
    region = _require_env("AZURE_TTS_REGION", why="azure")
    resp = http_request(
        "POST", f"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1", what,
        headers={"Ocp-Apim-Subscription-Key": key, "Content-Type": "application/ssml+xml",
                 "X-Microsoft-OutputFormat": "riff-48khz-16bit-mono-pcm", "User-Agent": "ai-academy-media-pipeline"},
        data=ssml.encode("utf-8"))
    return resp.content, "wav"


def _google_auth_headers() -> dict[str, str]:
    if os.environ.get("GOOGLE_API_KEY"):
        return {"X-Goog-Api-Key": os.environ["GOOGLE_API_KEY"]}  # в заголовке, не в URL — чтобы не попал в логи
    try:
        import google.auth  # noqa: PLC0415
        import google.auth.transport.requests  # noqa: PLC0415
    except ImportError as e:
        raise ProviderError("google: нужен GOOGLE_API_KEY или пакет google-auth для GOOGLE_APPLICATION_CREDENTIALS") from e
    try:
        creds, _ = google.auth.default(scopes=["https://www.googleapis.com/auth/cloud-platform"])
        creds.refresh(google.auth.transport.requests.Request())
    except Exception as e:  # noqa: BLE001 — google-auth кидает много разных типов
        raise ProviderError(f"google: не удалось получить токен сервисного аккаунта: {redact(str(e))}") from e
    return {"Authorization": f"Bearer {creds.token}"}


def tts_google(ssml: str, c: VoiceChoice, lang: str, what: str) -> tuple[bytes, str]:
    m = re.match(r"^([a-z]{2,3}-[A-Z]{2})-", c.voice)
    lang_code = m.group(1) if m else {"ru": "ru-RU", "en": "en-US"}.get(lang[:2], lang)
    resp = http_request(
        "POST", "https://texttospeech.googleapis.com/v1/text:synthesize", what,
        headers={**_google_auth_headers(), "Content-Type": "application/json"},
        json={"input": {"ssml": ssml}, "voice": {"languageCode": lang_code, "name": c.voice},
              "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": AUDIO_RATE}})
    try:
        return base64.b64decode(resp.json()["audioContent"]), "wav"
    except (KeyError, ValueError) as e:
        raise ProviderError(f"{what}: неожиданный ответ Google TTS (нет audioContent)") from e


def tts_polly(ssml: str, c: VoiceChoice, what: str, retries: int = 5) -> tuple[bytes, str]:
    try:
        import boto3  # noqa: PLC0415
        from botocore.exceptions import BotoCoreError, ClientError  # noqa: PLC0415
    except ImportError as e:
        raise ProviderError("polly: не установлен boto3 (pip install boto3)") from e
    client = boto3.client("polly", region_name=os.environ.get("AWS_REGION") or os.environ.get("AWS_DEFAULT_REGION") or "eu-central-1")
    engine = polly_engine(c)
    for attempt in range(retries + 1):
        try:
            r = client.synthesize_speech(Text=ssml, TextType="ssml", VoiceId=c.voice, Engine=engine, OutputFormat="mp3")
            return r["AudioStream"].read(), "mp3"
        except ClientError as e:
            code = e.response.get("Error", {}).get("Code", "")
            status = e.response.get("ResponseMetadata", {}).get("HTTPStatusCode", 0)
            if not (code in ("ThrottlingException", "ServiceFailureException") or status == 429 or status >= 500):
                raise ProviderError(f"{what}: {code}: {redact(str(e))}") from e
            reason = code or f"HTTP {status}"
        except BotoCoreError as e:
            reason = type(e).__name__
        if attempt == retries:
            raise ProviderError(f"{what}: не удалось после {retries + 1} попыток — {reason}")
        delay = min(60.0, 1.5 * 2 ** attempt) + random.uniform(0, 1)
        log.warning("%s: %s — повтор через %.1fs", what, reason, delay)
        time.sleep(delay)
    raise AssertionError("unreachable")


def tts_fake(duration: float, index: int, dest: Path) -> None:
    freq = 220 + 55 * (index % 6)
    run_cmd(["ffmpeg", "-hide_banner", "-y", "-f", "lavfi",
             "-i", f"sine=frequency={freq}:sample_rate={AUDIO_RATE}:duration={duration:.3f}",
             "-af", "volume=0.35", "-ac", "1", "-c:a", "pcm_s16le", str(dest)], "Синтетическое аудио (--fake-tts)")


# --------------------------------------------------------------------------- timings / subtitles

def chars_per_sec(lang: str) -> float:
    return 14.0 if lang.lower().startswith("ru") else 15.0


def estimate_duration(slide: dict, lang: str) -> float:
    return max(1.0, len(slide["plain"].strip()) / chars_per_sec(lang) + ssml_break_total(slide["ssml"]))


def build_timings(slides: list[dict], durations: list[float]) -> list[dict]:
    out, t = [], 0.0
    for s, d in zip(slides, durations):
        out.append({"i": s["i"], "start": round(t, 3), "end": round(t + d, 3)})
        t += d
    return out


def build_chapters(slides: list[dict], timings: list[dict]) -> list[dict]:
    chapters, prev = [], object()
    for s, tm in zip(slides, timings):
        ch = (s.get("chapter") or "").strip()
        if not ch or ch == prev:
            continue
        chapters.append({"t": tm["start"], "title": ch})
        prev = ch
    if chapters:
        chapters[0]["t"] = 0.0
    return chapters


_SENT_RE = re.compile(r"(?<=[.!?…])[»\\"”)\\]]*\\s+")


def split_sentences(text: str) -> list[str]:
    text = re.sub(r"\\s+", " ", text).strip()
    parts: list[str] = []
    pos = 0
    for m in _SENT_RE.finditer(text):
        parts.append(text[pos:m.end()].strip())
        pos = m.end()
    if pos < len(text):
        parts.append(text[pos:].strip())
    merged: list[str] = []
    for p in parts:  # склеиваем обрывки вроде «т. е.»
        if merged and (len(p) <= 4 or len(merged[-1]) <= 4):
            merged[-1] += " " + p
        elif p:
            merged.append(p)
    return merged


def split_long(sentence: str, limit: int = 110, target: int = 90) -> list[str]:
    """Очень длинное предложение режем по запятым/тире, чтобы титр помещался в 2 строки."""
    if len(sentence) <= limit:
        return [sentence]
    pieces = re.split(r"(?<=[,;:])\\s+|\\s+(?=— )", sentence)
    chunks: list[str] = []
    cur = ""
    for p in pieces:
        if cur and len(cur) + 1 + len(p) > target:
            chunks.append(cur)
            cur = p
        else:
            cur = f"{cur} {p}".strip()
    if cur:
        chunks.append(cur)
    return chunks


def wrap_cue(text: str, width: int = 42) -> str:
    if len(text) <= width:
        return text
    mid = len(text) // 2
    spaces = [m.start() for m in re.finditer(" ", text)]
    if not spaces:
        return text
    cut = min(spaces, key=lambda i: abs(i - mid))
    return text[:cut] + "\\n" + text[cut + 1:]


def vtt_ts(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def build_vtt(slides: list[dict], timings: list[dict]) -> str:
    lines = ["WEBVTT", ""]
    n = 0
    for s, tm in zip(slides, timings):
        cues = [c for sent in split_sentences(s["plain"]) for c in split_long(sent)]
        total = sum(len(c) for c in cues) or 1
        start, dur, acc = tm["start"], tm["end"] - tm["start"], 0
        for c in cues:
            a = start + dur * acc / total
            acc += len(c)
            b = start + dur * acc / total
            if b - a < 0.001:
                continue
            n += 1
            body = _xml_escape(wrap_cue(c))
            lines += [str(n), f"{vtt_ts(a)} --> {vtt_ts(b)}", body, ""]
    return "\\n".join(lines)


# --------------------------------------------------------------------------- avatar / video

@dataclasses.dataclass
class Lesson:
    pkg: dict
    pkg_path: Path
    out_dir: Path
    work_dir: Path
    slides: list[dict]
    lang: str
    width: int
    height: int
    fps: float
    background: str
    avatar_engine: str
    image: Path | None

    @property
    def lesson_id(self) -> str:
        return self.pkg["lessonId"]


def resolve_image(raw: str | None, pkg_path: Path) -> Path | None:
    if not raw:
        return None
    p = Path(raw).expanduser()
    for cand in ([p] if p.is_absolute() else [pkg_path.parent / p, Path.cwd() / p]):
        if cand.is_file():
            return cand.resolve()
    return None


def avatar_preflight(lesson: Lesson, opt: "Options") -> None:
    """Проверка настроек аватара до синтеза речи."""
    if lesson.avatar_engine == "sadtalker":
        _sadtalker_path(lesson, opt.sadtalker_dir)
    elif lesson.avatar_engine == "heygen":
        _require_env("HEYGEN_API_KEY", why="heygen")
        _requests()
        if not lesson.pkg["config"].get("avatar", {}).get("heygenId") and not lesson.image:
            raise PipelineError("heygen: нет config.avatar.heygenId и не найдено изображение для talking photo")


def _sadtalker_path(lesson: Lesson, sadtalker_dir: str | None) -> Path:
    sd = sadtalker_dir or os.environ.get("SADTALKER_DIR")
    if not sd:
        raise PipelineError("sadtalker: укажите путь к репозиторию SadTalker через --sadtalker-dir или SADTALKER_DIR")
    sd_path = Path(sd).expanduser().resolve()
    if not (sd_path / "inference.py").is_file():
        raise PipelineError(f"sadtalker: в {sd_path} нет inference.py — это точно репозиторий SadTalker?")
    if not lesson.image:
        raise PipelineError("sadtalker: не найдено изображение аватара (config.avatar.image или --image)")
    return sd_path


def avatar_sadtalker(lesson: Lesson, voice_wav: Path, sadtalker_dir: str | None) -> Path:
    sd_path = _sadtalker_path(lesson, sadtalker_dir)
    result_dir = lesson.work_dir / "sadtalker"
    result_dir.mkdir(parents=True, exist_ok=True)
    python = os.environ.get("SADTALKER_PYTHON", sys.executable)
    cmd = [python, "inference.py", "--driven_audio", str(voice_wav), "--source_image", str(lesson.image),
           "--result_dir", str(result_dir), "--preprocess", "full", "--still", "--enhancer", "gfpgan"]
    scale = {"subtle": "0.8", "expressive": "1.3"}.get(str(lesson.pkg["config"].get("avatar", {}).get("expressions")))
    if scale:
        cmd += ["--expression_scale", scale]
    started = time.time()
    log.info("SadTalker: генерация аватара (может занять долго, нужен GPU)…")
    run_cmd(cmd, "SadTalker", cwd=sd_path)
    videos = [p for p in result_dir.rglob("*.mp4") if p.stat().st_mtime >= started - 1]
    if not videos:
        raise PipelineError(f"sadtalker: команда завершилась, но в {result_dir} нет нового .mp4")
    return max(videos, key=lambda p: p.stat().st_mtime)


def avatar_heygen(lesson: Lesson, voice_mp3: Path, poll_timeout: float = 3600) -> Path:
    key = _require_env("HEYGEN_API_KEY", why="heygen")
    hdr = {"X-Api-Key": key}
    av = lesson.pkg["config"].get("avatar", {})

    def data_of(resp, what):
        try:
            j = resp.json()
        except ValueError as e:
            raise PipelineError(f"heygen: {what}: ответ не JSON") from e
        if j.get("error"):
            raise PipelineError(f"heygen: {what}: {redact(json.dumps(j['error'], ensure_ascii=False))}")
        return j.get("data") or {}

    log.info("HeyGen: загрузка аудио…")
    asset = data_of(http_request("POST", "https://upload.heygen.com/v1/asset", "heygen upload audio",
                                 headers={**hdr, "Content-Type": "audio/mpeg"}, data=voice_mp3.read_bytes()), "upload audio")
    audio_id = asset.get("id")
    if not audio_id:
        raise PipelineError("heygen: загрузка аудио не вернула id")

    if av.get("heygenId"):
        character = {"type": "avatar", "avatar_id": av["heygenId"], "avatar_style": "normal"}
    else:
        if not lesson.image:
            raise PipelineError("heygen: нет config.avatar.heygenId и не найдено изображение для talking photo")
        ctype = "image/png" if lesson.image.suffix.lower() == ".png" else "image/jpeg"
        tp = data_of(http_request("POST", "https://upload.heygen.com/v1/talking_photo", "heygen upload photo",
                                  headers={**hdr, "Content-Type": ctype}, data=lesson.image.read_bytes()), "talking photo")
        if not tp.get("talking_photo_id"):
            raise PipelineError("heygen: загрузка talking photo не вернула talking_photo_id")
        character = {"type": "talking_photo", "talking_photo_id": tp["talking_photo_id"]}

    body = {"video_inputs": [{"character": character, "voice": {"type": "audio", "audio_asset_id": audio_id},
                              "background": {"type": "color", "value": lesson.background}}],
            "dimension": {"width": lesson.width, "height": lesson.height}, "title": lesson.lesson_id}
    vid = data_of(http_request("POST", "https://api.heygen.com/v2/video/generate", "heygen generate",
                               headers={**hdr, "Content-Type": "application/json"}, json=body), "generate").get("video_id")
    if not vid:
        raise PipelineError("heygen: generate не вернул video_id")
    log.info("HeyGen: видео %s поставлено в очередь, ожидаю…", vid)
    deadline, delay = time.time() + poll_timeout, 10.0
    while True:
        st = data_of(http_request("GET", "https://api.heygen.com/v1/video_status.get", "heygen status",
                                  headers=hdr, params={"video_id": vid}), "status")
        status = st.get("status")
        if status == "completed" and st.get("video_url"):
            break
        if status == "failed":
            raise PipelineError(f"heygen: рендер завершился ошибкой: {redact(json.dumps(st.get('error'), ensure_ascii=False))}")
        if time.time() > deadline:
            raise PipelineError(f"heygen: видео {vid} не готово за {poll_timeout:.0f}s (статус {status}); "
                                "перезапустите позже — аудио из кэша повторно не синтезируется")
        log.info("HeyGen: статус %s, следующая проверка через %.0fs", status, delay)
        time.sleep(delay)
        delay = min(60.0, delay * 1.5)
    dest = lesson.work_dir / "heygen.mp4"
    resp = http_request("GET", st["video_url"], "heygen download", stream=True, timeout=600)
    with dest.open("wb") as f:
        for chunk in resp.iter_content(1 << 20):
            f.write(chunk)
    return dest


def encode_lesson(lesson: Lesson, voice_wav: Path, duration: float, avatar_video: Path | None, dest: Path) -> None:
    W, H, fps, bg = lesson.width, lesson.height, lesson.fps, ffmpeg_color(lesson.background)
    inputs: list[str] = []
    graph: list[str] = []
    if avatar_video is not None:
        inputs += ["-i", str(avatar_video)]
        graph.append(f"[0:v]tpad=stop_mode=clone:stop_duration={math.ceil(duration) + 1}[vsrc]")
    else:  # --avatar none: фон + постер робота + волна
        inputs += ["-f", "lavfi", "-i", f"color=c={bg}:s={W}x{H}:r={fps}"]
        base = "[0:v]"
        if lesson.image:
            inputs += ["-loop", "1", "-framerate", str(fps), "-i", str(lesson.image)]
            img_h, top = even(H * 0.66), even(H * 0.06)
            graph.append(f"[1:v]scale={even(W * 0.9)}:{img_h}:force_original_aspect_ratio=decrease,format=rgba[img]")
            graph.append(f"[0:v][img]overlay=x=(W-w)/2:y={top}:shortest=1[bg]")
            base = "[bg]"
        else:
            log.warning("Изображение аватара не найдено — в кадре будет только фон и волна")
        a_idx = len([x for x in inputs if x == "-i"])
        wave_h = even(H * 0.2)
        graph.append(f"[{a_idx}:a]showwaves=s={W}x{wave_h}:mode=cline:rate={fps}:colors=0x7AA2FF:scale=sqrt,format=rgba[wav]")
        graph.append(f"{base}[wav]overlay=x=0:y={H - wave_h - even(H * 0.04)}:shortest=1[vsrc]")
    a_idx = len([x for x in inputs if x == "-i"])
    inputs += ["-i", str(voice_wav)]
    graph.append(f"[vsrc]scale={W}:{H}:force_original_aspect_ratio=decrease,"
                 f"pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color={bg},setsar=1,fps={fps},format=yuv420p[vout]")
    tmp = dest.with_name(dest.stem + ".partial" + dest.suffix)
    cmd = ["ffmpeg", "-hide_banner", "-y", *inputs, "-filter_complex", ";".join(graph),
           "-map", "[vout]", "-map", f"{a_idx}:a", "-t", f"{duration:.3f}",
           "-c:v", "libx264", "-profile:v", "high", "-crf", "18", "-preset", "slow", "-pix_fmt", "yuv420p",
           "-c:a", "aac", "-b:a", "192k", "-ar", str(AUDIO_RATE), "-movflags", "+faststart", str(tmp)]
    log.info("Кодирование MP4 %dx%d (%.1fs аудио)…", W, H, duration)
    run_cmd(cmd, "Сборка MP4")
    os.replace(tmp, dest)


def make_poster(video: Path, duration: float, dest: Path) -> None:
    t = 1.0 if duration > 1.5 else 0.0
    tmp = dest.with_name(dest.stem + ".partial" + dest.suffix)
    run_cmd(["ffmpeg", "-hide_banner", "-y", "-ss", f"{t}", "-i", str(video), "-frames:v", "1", "-q:v", "2", str(tmp)],
            "Постер")
    os.replace(tmp, dest)


# --------------------------------------------------------------------------- pipeline

@dataclasses.dataclass
class Options:
    out: Path
    provider: str | None
    avatar: str | None
    dry_run: bool
    fake_tts: bool
    sadtalker_dir: str | None
    image: str | None
    keep_work: bool


def load_package(path: Path) -> dict:
    try:
        raw = path.read_text(encoding="utf-8-sig")
    except OSError as e:
        raise PipelineError(f"Не удалось прочитать {path}: {e.strerror}") from e
    try:
        pkg = json.loads(raw)
    except json.JSONDecodeError as e:
        raise PipelineError(f"{path}: невалидный JSON (строка {e.lineno}, столбец {e.colno}): {e.msg}") from e
    errs = validate_package(pkg)
    if errs:
        raise PipelineError(f"{path}: пакет урока не прошёл проверку ({len(errs)}):\\n  - " + "\\n  - ".join(errs))
    return pkg


def slide_tag(i: int, n_slides: int) -> str:
    return f"{i:0{max(2, len(str(n_slides - 1)))}d}"


def write_ssml_files(lesson: Lesson, choice: VoiceChoice) -> list[str]:
    ssml_dir = lesson.out_dir / "ssml"
    if ssml_dir.exists():
        for old in ssml_dir.glob("slide_*.xml"):
            old.unlink()
    adapted = []
    for s in lesson.slides:
        warned: set[str] = set()

        def warn(msg: str, _i=s["i"], _w=warned) -> None:
            if msg not in _w:
                _w.add(msg)
                log.warning("слайд %s: %s", _i, msg)

        text = adapt_ssml(s["ssml"], choice, lesson.lang, warn)
        write_text_atomic(ssml_dir / f"slide_{slide_tag(s['i'], len(lesson.slides))}.xml", text + "\\n")
        adapted.append(text)
    return adapted


def synthesize_all(lesson: Lesson, choice: VoiceChoice, adapted: list[str], cache_dir: Path,
                   fake: bool, stats: dict) -> list[Path]:
    """Синтез всех слайдов одним голосом. Возвращает нормализованные WAV (48 кГц, моно)."""
    cache_dir.mkdir(parents=True, exist_ok=True)
    norm_dir = lesson.work_dir / "slides"
    norm_dir.mkdir(parents=True, exist_ok=True)
    provider_key = "fake" if fake else choice.provider
    result = []
    for s, text in zip(lesson.slides, adapted):
        tag = slide_tag(s["i"], len(lesson.slides))
        extra = f"|{estimate_duration(s, lesson.lang):.3f}" if fake else ""
        digest = hashlib.sha256(f"{provider_key}\\n{choice.cache_voice_key()}\\n{text}{extra}".encode()).hexdigest()
        hits = list(cache_dir.glob(digest + ".*"))
        if hits:
            src = hits[0]
            stats["hits"] += 1
            log.info("слайд %s: из кэша (%s)", tag, src.name[:12])
        else:
            what = f"{choice.provider} слайд {tag}"
            if fake:
                src = cache_dir / f"{digest}.wav"
                tts_fake(estimate_duration(s, lesson.lang), s["i"], src.with_suffix(".tmp.wav"))
                os.replace(src.with_suffix(".tmp.wav"), src)
            else:
                log.info("слайд %s: синтез (%s, %s)…", tag, choice.provider, choice.voice)
                if choice.provider == "elevenlabs":
                    data, ext = tts_elevenlabs(text, choice, what)
                elif choice.provider == "azure":
                    data, ext = tts_azure(text, choice, what)
                elif choice.provider == "google":
                    data, ext = tts_google(text, choice, lesson.lang, what)
                else:
                    data, ext = tts_polly(text, choice, what)
                if len(data) < 128:
                    raise ProviderError(f"{what}: провайдер вернул пустой аудиофайл ({len(data)} байт)")
                src = cache_dir / f"{digest}.{ext}"
                tmp = cache_dir / f"{digest}.partial"
                tmp.write_bytes(data)
                os.replace(tmp, src)
            stats["misses"] += 1
        dst = norm_dir / f"slide_{tag}.wav"
        run_cmd(["ffmpeg", "-hide_banner", "-y", "-i", str(src), "-ar", str(AUDIO_RATE), "-ac", "1",
                 "-c:a", "pcm_s16le", str(dst)], f"Декодирование аудио слайда {tag}")
        result.append(dst)
    return result


def concat_audio(lesson: Lesson, parts: list[Path]) -> tuple[Path, Path]:
    lst = lesson.work_dir / "concat.txt"
    lst.write_text("".join("file '" + str(p).replace("'", "'\\\\''") + "'\\n" for p in parts), encoding="utf-8")
    voice_wav = lesson.work_dir / "voice.wav"
    run_cmd(["ffmpeg", "-hide_banner", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-af", LOUDNORM,
             "-ar", str(AUDIO_RATE), "-ac", "1", "-c:a", "pcm_s16le", str(voice_wav)], "Склейка и нормализация аудио")
    voice_mp3 = lesson.out_dir / "voice.mp3"
    tmp = lesson.out_dir / "voice.partial.mp3"
    run_cmd(["ffmpeg", "-hide_banner", "-y", "-i", str(voice_wav), "-c:a", "libmp3lame", "-b:a", "192k", str(tmp)],
            "Кодирование voice.mp3")
    os.replace(tmp, voice_mp3)
    return voice_wav, voice_mp3


def write_metadata(lesson: Lesson, timings: list[dict], extra: dict, estimated: bool) -> None:
    out = lesson.out_dir
    write_text_atomic(out / "subtitles.vtt", build_vtt(lesson.slides, timings))
    write_json(out / "chapters.json", build_chapters(lesson.slides, timings))
    write_json(out / "timings.json", timings)
    files = {}
    for p in sorted(out.rglob("*")):
        if p.is_file() and p.name != "manifest.json" and "work" not in p.relative_to(out).parts:
            files[p.relative_to(out).as_posix()] = {"sha256": sha256_file(p), "bytes": p.stat().st_size}
    manifest = {
        "format": "ai-academy-lesson-media", "version": 1, "generator": f"media_pipeline.py {__version__}",
        "generatedAt": _dt.datetime.now(_dt.timezone.utc).isoformat(timespec="seconds"),
        "lessonId": lesson.lesson_id, "title": lesson.pkg["title"], "lang": lesson.lang,
        "estimated": estimated, "duration": timings[-1]["end"] if timings else 0.0, "slides": len(lesson.slides),
        "video": {"width": lesson.width, "height": lesson.height, "fps": lesson.fps, "background": lesson.background},
        "avatar": {"engine": lesson.avatar_engine, "image": lesson.image.name if lesson.image else None},
        **extra, "files": files,
    }
    write_json(out / "manifest.json", manifest)


def process_package(pkg_path: Path, opt: Options) -> Path:
    pkg = load_package(pkg_path)
    cfg = pkg["config"]
    slides = sorted(pkg["slides"], key=lambda s: s["i"])
    video = cfg.get("video", {})
    avatar_cfg = cfg.get("avatar", {})
    out_dir = (opt.out / pkg["lessonId"]).resolve()
    lesson = Lesson(
        pkg=pkg, pkg_path=pkg_path, out_dir=out_dir, work_dir=out_dir / "work", slides=slides, lang=pkg["lang"],
        width=video.get("width", 1920), height=video.get("height", 1080), fps=video.get("fps", 25),
        background=video.get("background", "#000000"),
        avatar_engine=opt.avatar or avatar_cfg.get("engine", "none"),
        image=resolve_image(opt.image or avatar_cfg.get("image"), pkg_path),
    )
    out_dir.mkdir(parents=True, exist_ok=True)
    log.info("Урок %s «%s»: %d слайдов → %s", lesson.lesson_id, pkg["title"], len(slides), out_dir)
    if (opt.image or avatar_cfg.get("image")) and not lesson.image:
        log.warning("Изображение аватара %r не найдено (искал рядом с пакетом и в текущей папке)",
                    opt.image or avatar_cfg.get("image"))

    chain = voice_chain(cfg["voice"], opt.provider)

    if opt.dry_run:
        choice = chain[0]
        adapted = write_ssml_files(lesson, choice)
        if not opt.fake_tts:
            try:
                preflight(choice)
            except PipelineError as e:
                log.warning("dry-run: реальный запуск с %s сейчас не пройдёт — %s", choice.provider, e)
        durations = [estimate_duration(s, lesson.lang) for s in slides]
        timings = build_timings(slides, durations)
        write_metadata(lesson, timings, {
            "tts": {**choice.describe(), "fallbackUsed": False, "charsPerSec": chars_per_sec(lesson.lang),
                    "adaptedChars": sum(len(a) for a in adapted)},
            "dryRun": True}, estimated=True)
        log.info("dry-run готов: оценочная длительность %.1fs, %d глав", timings[-1]["end"],
                 len(build_chapters(slides, timings)))
        return out_dir

    check_ffmpeg()
    avatar_preflight(lesson, opt)  # до TTS, чтобы не тратить деньги на урок, который не соберётся
    if lesson.work_dir.exists():
        shutil.rmtree(lesson.work_dir)
    lesson.work_dir.mkdir(parents=True)
    cache_dir = opt.out.resolve() / ".cache" / "tts"
    stats = {"hits": 0, "misses": 0}
    parts: list[Path] | None = None
    used: VoiceChoice | None = None
    failures: list[str] = []
    for n, choice in enumerate(chain):
        try:
            if not opt.fake_tts:
                preflight(choice)
            adapted = write_ssml_files(lesson, choice)
            parts = synthesize_all(lesson, choice, adapted, cache_dir, opt.fake_tts, stats)
            used = choice
            break
        except ProviderError as e:
            failures.append(f"{choice.provider}/{choice.voice}: {e}")
            nxt = chain[n + 1] if n + 1 < len(chain) else None
            log.error("TTS %s недоступен: %s%s", choice.provider, e,
                      f" — пробую запасной {nxt.provider}/{nxt.voice}" if nxt else "")
    if parts is None or used is None:
        raise PipelineError("Ни один TTS-провайдер не сработал:\\n  - " + "\\n  - ".join(failures))

    durations = [wav_duration(p) for p in parts]
    timings = build_timings(slides, durations)
    voice_wav, voice_mp3 = concat_audio(lesson, parts)
    total = wav_duration(voice_wav)

    if lesson.avatar_engine == "sadtalker":
        avatar_video = avatar_sadtalker(lesson, voice_wav, opt.sadtalker_dir)
    elif lesson.avatar_engine == "heygen":
        avatar_video = avatar_heygen(lesson, voice_mp3)
    else:
        avatar_video = None
    lesson_mp4 = out_dir / "lesson.mp4"
    encode_lesson(lesson, voice_wav, total, avatar_video, lesson_mp4)
    make_poster(lesson_mp4, total, out_dir / "poster.jpg")

    write_metadata(lesson, timings, {
        "tts": {**used.describe(), "fallbackUsed": used != chain[0] or bool(failures), "fake": opt.fake_tts,
                "cache": stats, "failedProviders": [f.split(":", 1)[0] for f in failures]},
        "audio": {"loudnorm": LOUDNORM, "sampleRate": AUDIO_RATE, "duration": round(total, 3)},
    }, estimated=False)
    if not opt.keep_work:
        shutil.rmtree(lesson.work_dir, ignore_errors=True)
    log.info("Готово: %s (%.1fs, TTS %s/%s, кэш: %d попаданий, %d синтезов)", lesson_mp4, total,
             used.provider, used.voice, stats["hits"], stats["misses"])
    return out_dir


def parse_args(argv: Iterable[str] | None = None) -> argparse.Namespace:
    ap = argparse.ArgumentParser(
        prog="media_pipeline.py",
        description="Сборка видеоурока AI Academy (TTS → аватар → MP4 + субтитры/главы/таймкоды) из пакета урока.")
    ap.add_argument("packages", nargs="+", type=Path, help="JSON-пакет(ы) урока, экспортированные приложением")
    ap.add_argument("--out", type=Path, default=Path("out"), help="папка результатов (default: out)")
    ap.add_argument("--provider", choices=PROVIDERS,
                    help="принудительно один TTS-провайдер (голос берётся из config.voice/fallbacks, без фолбэка)")
    ap.add_argument("--avatar", choices=AVATAR_ENGINES, help="движок аватара (по умолчанию config.avatar.engine)")
    ap.add_argument("--dry-run", action="store_true",
                    help="без сети и ffmpeg: проверка пакета, адаптированный SSML, оценочные таймкоды/субтитры/главы")
    ap.add_argument("--fake-tts", action="store_true",
                    help="для тестов: вместо TTS синус оценочной длины на слайд (без сети и ключей)")
    ap.add_argument("--sadtalker-dir", help="путь к репозиторию SadTalker (или env SADTALKER_DIR)")
    ap.add_argument("--image", help="изображение аватара (перекрывает config.avatar.image)")
    ap.add_argument("--keep-work", action="store_true", help="не удалять промежуточные файлы out/<lessonId>/work")
    ap.add_argument("-v", "--verbose", action="store_true", help="подробный лог (включая команды ffmpeg)")
    return ap.parse_args(argv)


def main(argv: Iterable[str] | None = None) -> int:
    args = parse_args(argv)
    setup_logging(args.verbose)
    opt = Options(out=args.out, provider=args.provider, avatar=args.avatar, dry_run=args.dry_run,
                  fake_tts=args.fake_tts, sadtalker_dir=args.sadtalker_dir, image=args.image, keep_work=args.keep_work)
    ok, failed = [], []
    for pkg in args.packages:
        try:
            ok.append(process_package(pkg, opt))
        except PipelineError as e:
            log.error("%s: %s", pkg, redact(str(e)))
            failed.append(pkg)
        except KeyboardInterrupt:
            log.error("Прервано пользователем")
            return 130
    if len(args.packages) > 1:
        log.info("Итого: успешно %d, с ошибками %d", len(ok), len(failed))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
<\/script>
<script type="text/plain" id="pipelineReadme"># MediaPipeline: сборка видеоуроков AI Academy

\`media_pipeline.py\` превращает «пакет урока» (JSON, кнопка «Экспорт пакета» в приложении)
в готовое видео с говорящим роботом: озвучка по слайдам, аватар, MP4 1920×1080,
субтитры, главы и таймкоды. API-ключи хранятся только на машине, где запускается
пайплайн, а в приложение попадают только готовые файлы.

## Установка

1. Python 3.10+ и ffmpeg (с \`libx264\` и \`libmp3lame\`):
   \`apt install ffmpeg\` / \`brew install ffmpeg\`.
2. \`pip install requests\`, он нужен для ElevenLabs, Azure, Google и HeyGen.
3. Установите по необходимости:
   - \`pip install boto3\` для Amazon Polly;
   - \`pip install google-auth\` для Google через сервисный аккаунт;
   - SadTalker (https://github.com/OpenTalker/SadTalker) со скачанными чекпойнтами и GPU.

Для \`--dry-run\` ничего из этого не нужно: хватает только Python.

## Переменные окружения (секреты)

| Переменная | Для чего |
|---|---|
| \`ELEVENLABS_API_KEY\` | ElevenLabs TTS |
| \`AZURE_TTS_KEY\`, \`AZURE_TTS_REGION\` | Azure Speech (например, \`westeurope\`) |
| \`GOOGLE_API_KEY\` или \`GOOGLE_APPLICATION_CREDENTIALS\` | Google Cloud TTS |
| \`AWS_ACCESS_KEY_ID\`/\`AWS_SECRET_ACCESS_KEY\`/\`AWS_REGION\` или \`AWS_PROFILE\` | Amazon Polly |
| \`HEYGEN_API_KEY\` | аватар HeyGen |
| \`SADTALKER_DIR\` (+ опц. \`SADTALKER_PYTHON\`) | путь к репозиторию SadTalker и его python |
| \`POLLY_ENGINE\` (опц.) | \`neural\`/\`standard\`; по умолчанию выбирается по голосу |

Ключи никогда не пишутся в выходные файлы. В логах и сообщениях об ошибках они
заменяются на \`***\`. Не кладите ключи в пакет урока.

## Запуск

\`\`\`bash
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
\`\`\`

Флаги: \`--provider elevenlabs|azure|google|polly\` включает только указанного
провайдера и отключает фолбэк; голос для него берётся из \`config.voice\` или
\`config.voice.fallbacks\`. Ещё есть \`--avatar sadtalker|heygen|none\`, \`--image\`,
\`--sadtalker-dir\`, \`--keep-work\` (сохранить промежуточные файлы) и \`-v\` (подробный лог).
Код выхода: 0, если все пакеты собраны, и 1, если хотя бы один упал (остальные
при этом всё равно обрабатываются).

## Как это работает

1. **Валидация.** Выводится полный список проблем с путём к полю, например \`slides[3].ssml: …\`.
2. **TTS.** Каждый слайд синтезируется отдельным файлом, поэтому таймкоды точные. SSML адаптируется под провайдера:
   - ElevenLabs получает текст, в котором остаются только \`<break>\` (не длиннее 3 с) и \`<phoneme>\`;
     \`prosody rate="slow"\` превращается в короткие паузы, \`say-as characters\` — в «L L M».
   - Azure получает полный SSML с \`<voice name>\`.
   - Google получает \`input.ssml\`.
   - Polly neural не поддерживает \`<emphasis>\` и \`pitch\`, поэтому они удаляются.
   Если провайдер не поддерживает \`say-as\` определённого типа (например, \`percentage\`),
   тег снимается, а текст остаётся.
   Ретраи на 429 и 5xx идут с экспоненциальной паузой и учитывают \`Retry-After\`.
   Если основной провайдер недоступен, урок **целиком** переозвучивается следующим
   из \`fallbacks\`. Голоса внутри одного урока не смешиваются.
3. **Кэш** лежит в \`out/.cache/tts/\`. Имя файла — sha256(провайдер + голос с параметрами + SSML).
   При повторном запуске уже оплаченное аудио заново не синтезируется.
4. **Склейка.** ffmpeg concat, затем \`loudnorm=I=-16:TP=-1.5:LRA=11\`. Таймкоды — это накопленные длительности слайдов.
5. **Аватар и MP4.** H.264 High, CRF 18, yuv420p, AAC 192k, \`+faststart\`. Кадр
   вписывается в размер из \`config.video\` с паддингом цветом \`background\`.

## Результат: \`out/<lessonId>/\`

| Файл | Содержимое |
|---|---|
| \`lesson.mp4\` | видео урока |
| \`voice.mp3\` | озвучка целиком |
| \`poster.jpg\` | кадр на 1-й секунде |
| \`subtitles.vtt\` | субтитры по предложениям |
| \`chapters.json\` | \`[{"t": сек, "title": глава}]\` |
| \`timings.json\` | \`[{"i": 0, "start": 0.0, "end": 12.3}]\` |
| \`manifest.json\` | провайдер, голос, длительность, sha256 файлов; \`"estimated": true\` для dry-run |
| \`ssml/slide_XX.xml\` | SSML/текст, отправленный провайдеру |

В режиме \`--dry-run\` создаются только \`ssml/\`, \`subtitles.vtt\`, \`chapters.json\`,
\`timings.json\` и \`manifest.json\`. Таймкоды в этом случае оценочные: около 14 символов
в секунду для RU и 15 для EN, плюс паузы \`<break>\`.

## Что загрузить в приложение

В уроке нажмите «Импорт пакета» и выберите файлы из \`out/<lessonId>/\`:
\`lesson.mp4\`, \`poster.jpg\`, \`subtitles.vtt\`, \`chapters.json\`, \`timings.json\`, \`manifest.json\`
и, если нужна отдельная аудиоверсия, \`voice.mp3\`. \`lessonId\` и sha256 файлов для сверки
есть в манифесте. Результаты dry-run (\`"estimated": true\`) подходят только для предпросмотра
субтитров и глав, публиковать их не нужно.
<\/script>`),Lazy.mark("studio");
