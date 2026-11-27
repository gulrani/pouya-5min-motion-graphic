import json
import math
import os
import subprocess
import wave
from pathlib import Path
import numpy as np

WS = Path(r"c:\Users\G-family\Desktop\New folder (13)")
FFMPEG = r"C:\Users\G-family\Desktop\AIStudio2API-Portable-Win64\AIStudio2API-Portable\runtime\motion-python\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
MCP_OUT = Path(r"C:\Users\G-family\Desktop\AIStudio2API-Portable-Win64\AIStudio2API-Portable\mcp-outputs")

SR = 48000
FPS = 30
DURATION = 64.0

RAW_TTS = {
    "01": (MCP_OUT / "speech-3bd8442a-1047-4ded-bcfc-9409344c1c16.wav", "narrator", False),
    "02": (MCP_OUT / "speech-d8e3c4d7-750c-4fd9-8671-3825b7b68f8e.wav", "pouya", False),
    "03": (MCP_OUT / "speech-71781935-dcce-4127-94cc-d94075cf4703.wav", "boss", True),
    "04": (MCP_OUT / "speech-b77311bf-2bc8-435d-9dc2-02baedc003f1.wav", "narrator", False),
    "05": (MCP_OUT / "speech-91916a24-9ea0-4e18-9f13-48d03058b66c.wav", "narrator", False),
    "06": (MCP_OUT / "speech-e9edbc26-07b2-42c6-bb45-59e78a56d88e.wav", "narrator", False),
    "07": (MCP_OUT / "speech-bc58736d-da65-4551-9a7d-b05c134c9ff4.wav", "narrator", False),
    "08": (MCP_OUT / "speech-c098e468-85e5-44eb-ba9c-886b27361f44.wav", "pouya", False),
    "09": (MCP_OUT / "speech-a7a528c5-9ad3-4c4e-8edd-aea8bf4e08a6.wav", "boss", True),
    "10": (MCP_OUT / "speech-71537296-bbaf-4009-b922-5670786d8cd1.wav", "pouya", False),
    "11": (MCP_OUT / "speech-3f0fbba8-ed96-4b05-a4d4-2981496bd765.wav", "narrator", False),
}

# Start time of each trimmed TTS clip on master timeline
CLIP_STARTS = {
    "01": 0.45,
    "02": 4.65,
    "03": 8.55,
    "04": 12.75,
    "05": 19.00,
    "06": 24.65,
    "07": 31.10,
    "08": 40.65,
    "09": 45.80,
    "10": 51.15,
    "11": 56.95,
}

# Caption chunks relative to each clip start (text, rel_start, rel_end, highlight_word)
CAPTION_SPEC = {
    "01": [
        ("وقتی ساعت ۹:۲۸ بیدار می‌شی...", 0.00, 2.05, "۹:۲۸"),
        ("ولی جلسه ساعت ۹:۳۰ شروع میشه!", 2.05, 3.95, "۹:۳۰"),
    ],
    "02": [
        ("الو سلام مهندس!", 0.00, 1.05, "مهندس!"),
        ("آره تو ترافیکم... ۵ دقیقه دیگه اونجام!", 1.15, 3.55, "۵ دقیقه دیگه"),
    ],
    "03": [
        ("پنج دقیقه؟!", 0.00, 1.05, "پنج دقیقه؟!"),
        ("پس چرا صدای پتو و بالِش میاد؟!", 1.10, 3.50, "پتو و بالِش"),
    ],
    "04": [
        ("از این لحظه مغز آدم دیگه مغز نیست؛", 0.00, 2.75, "مغز نیست؛"),
        ("تبدیل میشه به اتاق فرماندهی ناسا!", 2.75, 5.65, "ناسا!"),
    ],
    "05": [
        ("پیرهن برعکس، یه لنگه کفش،", 0.00, 1.55, "برعکس،"),
        ("تاکسی میگه ۱۲ دقیقه دیگه می‌رسه...", 1.60, 3.65, "۱۲ دقیقه"),
        ("تنها راه چاره؟ دو سرعت المپیک!", 3.65, 5.10, "المپیک!"),
    ],
    "06": [
        ("۴۰ ثانیه تا اخراج!", 0.00, 1.25, "اخراج!"),
        ("پرش از رو چاله، جاخالی از گربه محل...", 1.25, 3.55, "گربه محل..."),
        ("اگه برسه مدال طلا می‌گیره!", 3.55, 5.35, "مدال طلا"),
    ],
    "07": [
        ("ساعت ۹:۲۹ و ۵۸ ثانیه می‌رسی دم شرکت...", 0.00, 4.70, "۹:۲۹ و ۵۸"),
        ("یه نفس عمیق می‌کشی...", 5.35, 6.95, "نفس عمیق"),
        ("که انگار دو ساعته اینجایی!", 7.30, 9.05, "دو ساعته"),
    ],
    "08": [
        ("سلام به همه! ببخشید یکم...", 0.00, 2.45, "سلام به همه!"),
        ("اِ... چرا هیشکی نیست؟!", 3.05, 3.95, "هیشکی نیست؟!"),
    ],
    "09": [
        ("پویا؟ جلسه آنلاینه...", 0.00, 2.85, "آنلاینه..."),
        ("تو واسه چی رفتی شرکت؟!", 3.35, 4.65, "شرکت؟!"),
    ],
    "10": [
        ("داشتم...", 0.00, 0.90, "داشتم..."),
        ("سرعت اینترنت شرکت رو تست می‌کردم!", 1.65, 5.35, "تست می‌کردم!"),
    ],
    "11": [
        ("و اینجوری شد که پویا کارمند نمونه شد...", 0.00, 3.45, "کارمند نمونه"),
        ("البته فقط تو رشته دو و میدانی!", 3.85, 6.25, "دو و میدانی!"),
    ],
}


def save_wav(path: Path, data: np.ndarray, sr: int = SR):
    if data.ndim == 1:
        data = np.stack([data, data], axis=1)
    clipped = np.clip(data, -0.98, 0.98)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def read_wav_mono(path: Path):
    with wave.open(str(path), "rb") as w:
        ch = w.getnchannels()
        sr = w.getframerate()
        arr = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
        if ch > 1:
            arr = arr.reshape(-1, ch).mean(axis=1)
    return arr, sr


def resample_linear(x: np.ndarray, src_sr: int, dst_sr: int) -> np.ndarray:
    if src_sr == dst_sr:
        return x
    n_out = int(round(len(x) * dst_sr / src_sr))
    xp = np.linspace(0, len(x) - 1, n_out)
    return np.interp(xp, np.arange(len(x)), x).astype(np.float32)


def process_tts_clip(key: str, raw_path: Path, phone_fx: bool) -> np.ndarray:
    out_wav = WS / "assets" / "audio" / "tts" / f"line_{key}.wav"
    tmp_wav = WS / "assets" / "audio" / "tts" / f"line_{key}_tmp.wav"
    af = "aresample=48000,highpass=f=85,acompressor=threshold=-18dB:ratio=3:attack=5:release=60"
    if phone_fx:
        af = "aresample=48000,highpass=f=360,lowpass=f=3100,acompressor=threshold=-20dB:ratio=4.5:attack=3:release=40,volume=1.35"
    subprocess.run(
        [FFMPEG, "-y", "-i", str(raw_path), "-ac", "1", "-ar", str(SR), "-af", af, str(tmp_wav)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    mono, _ = read_wav_mono(tmp_wav)
    tmp_wav.unlink(missing_ok=True)
    # Trim leading/trailing silence (< 0.01)
    win = int(SR * 0.015)
    rms = np.array([np.sqrt(np.mean(mono[i:i+win]**2)) for i in range(0, max(1, len(mono)-win), win)])
    idx = np.where(rms > 0.012)[0]
    if len(idx):
        s = max(0, idx[0] * win - int(0.02 * SR))
        e = min(len(mono), (idx[-1] + 1) * win + int(0.03 * SR))
        mono = mono[s:e]
    # Normalize RMS cleanly
    cur_rms = np.sqrt(np.mean(mono**2)) + 1e-6
    target_rms = 0.17 if not phone_fx else 0.16
    mono = mono * (target_rms / cur_rms)
    mono = np.tanh(mono * 1.15) / 1.15  # soft warm limiter
    fade = min(int(0.012 * SR), len(mono) // 4)
    mono[:fade] *= np.linspace(0, 1, fade)
    mono[-fade:] *= np.linspace(1, 0, fade)
    save_wav(out_wav, mono)
    return mono


def env_adsr(n, a=0.01, d=0.1, sustain=0.5, r=0.1):
    t = np.linspace(0, 1, n)
    e = np.ones(n, dtype=np.float32)
    na = max(1, int(a * SR))
    nd = max(1, int(d * SR))
    nr = max(1, int(r * SR))
    if na < n:
        e[:na] = np.linspace(0, 1, na)
    if na + nd < n:
        e[na:na+nd] = np.linspace(1, sustain, nd)
        e[na+nd:] = sustain
    if nr < n:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def bp_noise(n, f_lo, f_hi, seed=42):
    rng = np.random.default_rng(seed)
    x = rng.standard_normal(n).astype(np.float32)
    spec = np.fft.rfft(x)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    mask = ((freqs >= f_lo) & (freqs <= f_hi)).astype(np.float32)
    return np.fft.irfft(spec * mask, n=n).astype(np.float32)


def make_sfx():
    sfx = {}
    rng = np.random.default_rng(101)

    # 1. alarm_ring (0.85s) - obnoxious twin digital/bell pulse
    n = int(0.85 * SR)
    t = np.arange(n) / SR
    gate = ((t % 0.19) < 0.11).astype(np.float32)
    rattle = 0.7 + 0.3 * np.sin(2 * np.pi * 24 * t)
    sig = (np.sin(2*np.pi*980*t) + 0.6*np.sin(2*np.pi*1310*t) + 0.25*np.sin(2*np.pi*2620*t)) * gate * rattle * env_adsr(n, 0.01, 0.05, 0.9, 0.08)
    sfx["alarm_ring"] = sig * 0.35

    # 2. phone_vibrate (0.7s) - desk buzz-buzz
    n = int(0.70 * SR)
    t = np.arange(n) / SR
    burst = (((t >= 0.02) & (t <= 0.24)) | ((t >= 0.36) & (t <= 0.62))).astype(np.float32)
    sig = (np.sin(2*np.pi*145*t) + 0.5*np.sin(2*np.pi*290*t) + 0.2*bp_noise(n, 180, 600, 2)) * burst
    sfx["phone_vibrate"] = sig * 0.32

    # 3. record_scratch (0.28s)
    n = int(0.28 * SR)
    t = np.arange(n) / SR
    f = 2400 * np.exp(-9.0 * t) + 120
    phase = 2 * np.pi * np.cumsum(f) / SR
    sig = (np.sin(phase) * 0.5 + bp_noise(n, 700, 3800, 3) * 0.6) * np.exp(-5.0 * t)
    sfx["record_scratch"] = sig * 0.45

    # 4. phone_pickup (0.18s)
    n = int(0.18 * SR)
    t = np.arange(n) / SR
    f = np.where(t < 0.07, 740.0, 1180.0)
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_adsr(n, 0.005, 0.04, 0.6, 0.06)
    sfx["phone_pickup"] = sig * 0.35

    # 5. sparkle_chime (0.75s)
    n = int(0.75 * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float32)
    notes = [(0.00, 1046.5), (0.07, 1318.5), (0.14, 1568.0), (0.21, 1975.5), (0.28, 2637.0)]
    for st, freq in notes:
        i0 = int(st * SR)
        m = n - i0
        tt = np.arange(m) / SR
        sig[i0:] += (np.sin(2*np.pi*freq*tt) + 0.3*np.sin(2*np.pi*freq*2*tt)) * np.exp(-5.5 * tt)
    sfx["sparkle_chime"] = sig * 0.25

    # 6. eye_pop_boing (0.55s)
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    f = 220 + 520 * np.exp(-6.0 * t) + 120 * np.sin(2 * np.pi * 19 * t) * np.exp(-3.5 * t)
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-4.0 * t)
    sfx["eye_pop_boing"] = sig * 0.50

    # 7. radar_ping (0.55s)
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float32)
    for st, freq in [(0.0, 1320.0), (0.16, 1760.0)]:
        i0 = int(st * SR)
        m = n - i0
        tt = np.arange(m) / SR
        sig[i0:] += np.sin(2 * np.pi * freq * tt) * np.exp(-9.0 * tt)
    sfx["radar_ping"] = sig * 0.35

    # 8. whoosh_fast (0.26s) & whoosh_heavy (0.45s)
    for name, dur, f0, f1 in [("whoosh_fast", 0.26, 400, 2600), ("whoosh_heavy", 0.45, 220, 1600)]:
        n = int(dur * SR)
        t = np.arange(n) / SR
        raw = rng.standard_normal(n).astype(np.float32)
        # time-varying filtered chirp + noise
        center = f0 + (f1 - f0) * np.sin(np.pi * t / dur)
        tone = np.sin(2 * np.pi * np.cumsum(center * 0.35) / SR) * 0.25
        noise = bp_noise(n, f0, f1, 8) * 0.9
        sig = (noise + tone) * np.sin(np.pi * t / dur) ** 1.3
        sfx[name] = sig * 0.48

    # 9. zip_pop (0.30s)
    n = int(0.30 * SR)
    t = np.arange(n) / SR
    f = 320 + 1400 * (t / 0.30) ** 1.5
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.30)
    pop_i = int(0.22 * SR)
    if pop_i + int(0.06 * SR) < n:
        pt = np.arange(int(0.06 * SR)) / SR
        sig[pop_i:pop_i+len(pt)] += np.sin(2 * np.pi * (800 * np.exp(-35 * pt)) * pt) * np.exp(-35 * pt) * 1.4
    sfx["zip_pop"] = sig * 0.42

    # 10. running_patter (4.5s loopable fast cartoon bongo steps)
    n = int(4.5 * SR)
    sig = np.zeros(n, dtype=np.float32)
    step_dt = 0.088
    k = 0
    while k * step_dt < 4.35:
        i0 = int(k * step_dt * SR)
        m = min(int(0.07 * SR), n - i0)
        tt = np.arange(m) / SR
        f0 = 230 + (k % 3) * 35
        hit = np.sin(2 * np.pi * (f0 * np.exp(-18 * tt)) * tt) * np.exp(-42 * tt)
        hit += bp_noise(m, 500, 1800, k + 10) * np.exp(-55 * tt) * 0.35
        sig[i0:i0+m] += hit
        k += 1
    sfx["running_patter"] = sig * 0.38

    # 11. notif_fail (0.45s)
    n = int(0.45 * SR)
    sig = np.zeros(n, dtype=np.float32)
    for st, f in [(0.0, 520.0), (0.16, 370.0)]:
        i0 = int(st * SR)
        m = n - i0
        tt = np.arange(m) / SR
        sig[i0:] += (np.sin(2*np.pi*f*tt) + 0.3*np.sin(2*np.pi*2*f*tt)) * np.exp(-8.5 * tt)
    sfx["notif_fail"] = sig * 0.38

    # 12. slowmo_drop (1.5s) - bass drop + heartbeat lub-dub
    n = int(1.5 * SR)
    t = np.arange(n) / SR
    drop = np.sin(2 * np.pi * np.cumsum(150 * np.exp(-2.8 * t) + 38) / SR) * np.exp(-1.9 * t)
    for hb in [0.35, 0.58, 1.05, 1.26]:
        i0 = int(hb * SR)
        m = min(int(0.18 * SR), n - i0)
        tt = np.arange(m) / SR
        drop[i0:i0+m] += np.sin(2 * np.pi * (85 * np.exp(-12 * tt)) * tt) * np.exp(-18 * tt) * 0.85
    sfx["slowmo_drop"] = drop * 0.55

    # 13. cat_meow (0.48s)
    n = int(0.48 * SR)
    t = np.arange(n) / SR
    f = 580 + 380 * np.sin(np.pi * (t / 0.48) ** 0.7) - 180 * (t / 0.48)
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = np.sin(ph) + 0.55*np.sin(2*ph) + 0.32*np.sin(3*ph) + 0.18*np.sin(4*ph)
    sfx["cat_meow"] = saw * np.sin(np.pi * t / 0.48) ** 0.7 * 0.25

    # 14. clock_tick (2.2s accelerating ticks)
    n = int(2.2 * SR)
    sig = np.zeros(n, dtype=np.float32)
    pos = 0.0
    dt = 0.22
    idx = 0
    while pos < 2.1:
        i0 = int(pos * SR)
        m = min(int(0.05 * SR), n - i0)
        tt = np.arange(m) / SR
        f = 1850 if idx % 2 == 0 else 1420
        sig[i0:i0+m] += (np.sin(2*np.pi*f*tt) + bp_noise(m, 1200, 4200, idx)*0.4) * np.exp(-85 * tt)
        pos += dt
        dt = max(0.095, dt * 0.92)
        idx += 1
    sfx["clock_tick"] = sig * 0.45

    # 15. door_burst (0.42s)
    n = int(0.42 * SR)
    t = np.arange(n) / SR
    sig = np.sin(2*np.pi*(140*np.exp(-14*t)+40)*t) * np.exp(-12*t) + bp_noise(n, 300, 3200, 15) * np.exp(-16*t) * 0.7
    sfx["door_burst"] = sig * 0.50

    # 16. tire_skid (1.4s)
    n = int(1.4 * SR)
    t = np.arange(n) / SR
    wob = 1 + 0.025 * np.sin(2 * np.pi * 27 * t)
    squeal = np.sin(2*np.pi*np.cumsum(2180 * wob)/SR) + 0.6*np.sin(2*np.pi*np.cumsum(2940 * wob)/SR)
    screech = (squeal * 0.45 + bp_noise(n, 1600, 4400, 16) * 0.55) * env_adsr(n, 0.04, 0.2, 0.7, 0.5)
    sfx["tire_skid"] = screech * 0.24

    # 17. cricket_chirp (0.85s)
    n = int(0.85 * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float32)
    for st in [0.05, 0.42]:
        for pulse in range(4):
            p0 = st + pulse * 0.042
            i0 = int(p0 * SR)
            m = min(int(0.026 * SR), n - i0)
            tt = np.arange(m) / SR
            car = np.sin(2 * np.pi * 4350 * tt) * (0.6 + 0.4 * np.sin(2 * np.pi * 65 * tt))
            sig[i0:i0+m] += car * np.sin(np.pi * tt / 0.026)
    sfx["cricket_chirp"] = sig * 0.34

    # 18. twitch_bloop (0.12s)
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    f = 340 + 780 * (t / 0.12)
    sfx["twitch_bloop"] = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.12) * 0.42

    # 19. thud_faceplant (0.35s)
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    sig = np.sin(2 * np.pi * np.cumsum(130 * np.exp(-16 * t) + 42) / SR) * np.exp(-10 * t)
    sig += bp_noise(n, 150, 950, 19) * np.exp(-26 * t) * 0.55
    sfx["thud_faceplant"] = sig * 0.65

    # 20. msg_ding (0.50s)
    n = int(0.50 * SR)
    sig = np.zeros(n, dtype=np.float32)
    for st, f in [(0.0, 987.77), (0.09, 1318.51)]:
        i0 = int(st * SR)
        m = n - i0
        tt = np.arange(m) / SR
        sig[i0:] += (np.sin(2*np.pi*f*tt) + 0.2*np.sin(2*np.pi*2*f*tt)) * np.exp(-7.5 * tt)
    sfx["msg_ding"] = sig * 0.35

    # 21. outro_rimshot (0.85s) - ba-dum-tss!
    n = int(0.85 * SR)
    sig = np.zeros(n, dtype=np.float32)
    for st, f in [(0.0, 210.0), (0.13, 155.0)]:
        i0 = int(st * SR)
        m = min(int(0.12 * SR), n - i0)
        tt = np.arange(m) / SR
        sig[i0:i0+m] += (np.sin(2*np.pi*f*np.exp(-7*tt)*tt) + bp_noise(m, 400, 2200, 21)*0.45) * np.exp(-24*tt)
    i_cym = int(0.28 * SR)
    mc = n - i_cym
    tc = np.arange(mc) / SR
    sig[i_cym:] += bp_noise(mc, 3200, 11000, 22) * np.exp(-4.5 * tc) * 0.55
    # add cheeky bass slap
    sig[i_cym:] += np.sin(2 * np.pi * 98.0 * tc) * np.exp(-6.0 * tc) * 0.55
    sfx["outro_rimshot"] = sig * 0.45

    for k, arr in sfx.items():
        save_wav(WS / "assets" / "audio" / "sfx" / f"{k}.wav", arr)
    return sfx


def main():
    total_n = int(DURATION * SR)
    voice_bus = np.zeros((total_n, 2), dtype=np.float32)
    pouya_track = np.zeros(total_n, dtype=np.float32)
    boss_track = np.zeros(total_n, dtype=np.float32)

    captions_timeline = []
    clip_meta = {}

    for key, (raw_path, speaker, is_phone) in RAW_TTS.items():
        mono = process_tts_clip(key, raw_path, is_phone)
        dur = len(mono) / SR
        start_t = CLIP_STARTS[key]
        i0 = int(round(start_t * SR))
        i1 = min(total_n, i0 + len(mono))
        seg = mono[:i1 - i0]

        # Panning subtly: Boss slightly off-left/center, Pouya centered
        pan = 0.0 if speaker != "boss" else -0.15
        gL = math.cos((pan + 1) * math.pi / 4) * 1.15
        gR = math.sin((pan + 1) * math.pi / 4) * 1.15
        voice_bus[i0:i1, 0] += seg * gL
        voice_bus[i0:i1, 1] += seg * gR

        if speaker == "pouya":
            pouya_track[i0:i1] += np.abs(seg)
        elif speaker == "boss":
            boss_track[i0:i1] += np.abs(seg)

        clip_meta[key] = {"start": round(start_t, 3), "end": round(start_t + dur, 3), "dur": round(dur, 3), "speaker": speaker}

        for text, rs, re, hl in CAPTION_SPEC[key]:
            captions_timeline.append({
                "start": round(start_t + rs, 3),
                "end": round(min(start_t + dur + 0.15, start_t + re), 3),
                "text": text,
                "highlight": hl,
                "speaker": speaker,
            })

    # Compute 30fps lip-sync mouth envelopes
    n_frames = int(DURATION * FPS)
    spf = SR // FPS
    def frame_env(arr):
        out = []
        for f in range(n_frames):
            seg = arr[f*spf:(f+1)*spf]
            val = float(np.sqrt(np.mean(seg**2))) if len(seg) else 0.0
            # scale cleanly to 0..1
            out.append(round(min(1.0, max(0.0, (val - 0.015) / 0.18)), 3))
        return out

    pouya_env = frame_env(pouya_track)
    boss_env = frame_env(boss_track)

    # Generate & schedule SFX
    sfx = make_sfx()
    sfx_events = [
        (0.05, "alarm_ring", 0.0, 0.75),
        (0.15, "phone_vibrate", 0.35, 0.70),
        (4.32, "record_scratch", 0.0, 0.60),
        (4.55, "phone_pickup", 0.1, 0.75),
        (5.70, "sparkle_chime", -0.2, 0.65),
        (8.42, "whoosh_fast", 0.0, 0.60),
        (11.98, "eye_pop_boing", 0.0, 0.85),
        (12.52, "radar_ping", 0.0, 0.75),
        (13.20, "whoosh_fast", -0.2, 0.55),
        (14.35, "zip_pop", 0.1, 0.70),
        (15.70, "zip_pop", -0.1, 0.70),
        (17.10, "whoosh_heavy", 0.2, 0.65),
        (18.78, "whoosh_fast", 0.0, 0.65),
        (19.05, "running_patter", 0.0, 0.50),
        (21.15, "notif_fail", -0.25, 0.75),
        (24.10, "whoosh_heavy", 0.25, 0.65),
        (25.55, "slowmo_drop", 0.0, 0.80),
        (27.20, "cat_meow", 0.35, 0.80),
        (28.50, "clock_tick", -0.2, 0.65),
        (30.82, "door_burst", -0.3, 0.75),
        (31.15, "tire_skid", 0.1, 0.65),
        (36.15, "sparkle_chime", 0.0, 0.70),
        (40.42, "door_burst", -0.2, 0.60),
        (43.00, "record_scratch", 0.0, 0.85),
        (44.95, "cricket_chirp", 0.25, 0.75),
        (50.35, "cricket_chirp", 0.25, 0.60),
        (52.20, "twitch_bloop", 0.0, 0.80),
        (56.72, "whoosh_fast", 0.0, 0.55),
        (60.55, "thud_faceplant", 0.0, 0.90),
        (62.15, "msg_ding", 0.25, 0.80),
        (63.20, "outro_rimshot", 0.0, 0.85),
    ]
    sfx_bus = np.zeros((total_n, 2), dtype=np.float32)
    for t0, name, pan, gain in sfx_events:
        arr = sfx[name]
        i0 = int(round(t0 * SR))
        i1 = min(total_n, i0 + len(arr))
        if i1 <= i0:
            continue
        seg = arr[:i1 - i0] * gain
        gL = math.cos((pan + 1) * math.pi / 4)
        gR = math.sin((pan + 1) * math.pi / 4)
        sfx_bus[i0:i1, 0] += seg * gL
        sfx_bus[i0:i1, 1] += seg * gR

    # Decode music to 48kHz stereo wav
    music_wav = WS / "assets" / "audio" / "raw" / "music_bg_48k.wav"
    subprocess.run(
        [FFMPEG, "-y", "-i", str(WS / "assets" / "audio" / "raw" / "music_bg.mp3"),
         "-t", str(DURATION), "-ac", "2", "-ar", str(SR), str(music_wav)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    with wave.open(str(music_wav), "rb") as w:
        m_arr = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
        m_arr = m_arr.reshape(-1, 2)
    if len(m_arr) < total_n:
        m_arr = np.pad(m_arr, ((0, total_n - len(m_arr)), (0, 0)))
    m_arr = m_arr[:total_n]

    # Dynamic music volume automation + sidechain ducking under voice!
    voice_mono = np.max(np.abs(voice_bus), axis=1)
    # Smooth voice duck envelope
    win = int(0.15 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    duck = np.convolve(voice_mono, kernel, mode="same")
    duck_gain = np.clip(1.0 - duck * 3.8, 0.38, 1.0)

    t_axis = np.arange(total_n, dtype=np.float32) / SR
    music_curve = np.full(total_n, 0.28, dtype=np.float32)
    # Boost slightly during high-energy street sprint
    music_curve[(t_axis >= 12.5) & (t_axis < 35.5)] = 0.34
    # Abrupt comedy silence cut at 43.00s..56.75s!
    cut_fade = int(0.05 * SR)
    silence_mask = (t_axis >= 43.00) & (t_axis < 56.75)
    music_curve[silence_mask] = 0.0
    # Smooth fade-in back at 56.75s
    r_idx = np.where((t_axis >= 56.75) & (t_axis < 56.85))[0]
    if len(r_idx):
        music_curve[r_idx] = np.linspace(0.0, 0.34, len(r_idx))
    music_curve[(t_axis >= 56.85) & (t_axis < 63.2)] = 0.34
    # Fade out at very end
    end_idx = np.where(t_axis >= 63.1)[0]
    if len(end_idx):
        music_curve[end_idx] = np.linspace(0.34, 0.0, len(end_idx))

    final_music = m_arr * (music_curve * duck_gain)[:, None]
    master = voice_bus * 1.05 + sfx_bus * 0.90 + final_music
    # Gentle soft limiter
    master = np.tanh(master * 0.92) / 0.92
    master = np.clip(master, -0.97, 0.97)

    master_wav = WS / "assets" / "audio" / "master_mix.wav"
    save_wav(master_wav, master)

    audio_data = {
        "duration": DURATION,
        "fps": FPS,
        "n_frames": n_frames,
        "clips": clip_meta,
        "captions": captions_timeline,
        "pouyaMouth": pouya_env,
        "bossMouth": boss_env,
    }
    (WS / "src" / "audio_data.json").write_text(json.dumps(audio_data, ensure_ascii=False), encoding="utf-8")
    print("Master audio built:", master_wav)
    print("Clips metadata:", json.dumps(clip_meta, indent=2))


if __name__ == "__main__":
    main()
