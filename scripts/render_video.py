import argparse
import concurrent.futures
import functools
import http.server
import json
import socketserver
import subprocess
import threading
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

WS = Path(r"c:\Users\G-family\Desktop\New folder (13)")
FFMPEG = r"C:\Users\G-family\Desktop\AIStudio2API-Portable-Win64\AIStudio2API-Portable\runtime\motion-python\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server(root: Path):
    handler = functools.partial(QuietHandler, directory=str(root))
    httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def render_slice(args):
    worker_id, port, start_f, end_f, seq_dir = args
    url = f"http://127.0.0.1:{port}/src/index.html"
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(url, wait_until="networkidle")
        page.evaluate("() => window.initTimeline()")
        # Warm-up
        page.evaluate(f"() => window.renderFrame({start_f})")
        for f_idx in range(start_f, end_f):
            page.evaluate(f"() => window.renderFrame({f_idx})")
            out_path = seq_dir / f"frame_{f_idx:05d}.jpg"
            page.screenshot(path=str(out_path), type="jpeg", quality=95)
            if (f_idx - start_f) % 100 == 0:
                print(f"[Worker {worker_id}] frame {f_idx}/{end_f}", flush=True)
        browser.close()
    return worker_id


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview", action="store_true")
    parser.add_argument("--full", action="store_true")
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()

    audio_data = json.loads((WS / "src" / "audio_data.json").read_text(encoding="utf-8"))
    n_frames = audio_data["n_frames"]
    fps = audio_data["fps"]

    httpd, port = start_server(WS)
    url = f"http://127.0.0.1:{port}/src/index.html"

    qa_dir = WS / "frames" / "qa"
    qa_dir.mkdir(parents=True, exist_ok=True)
    seq_dir = WS / "frames" / "seq"
    seq_dir.mkdir(parents=True, exist_ok=True)
    out_mp4 = WS / "out" / "pouya_5_minutes_away.mp4"
    out_mp4.parent.mkdir(parents=True, exist_ok=True)

    qa_times = [0.3, 2.5, 6.0, 10.2, 12.25, 14.3, 16.0, 20.8, 26.35, 29.0, 33.0, 36.6, 42.0, 47.5, 52.3, 60.8, 63.0]
    qa_frames = {int(round(sec * fps)): sec for sec in qa_times}

    if args.preview:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
            page.goto(url, wait_until="networkidle")
            page.evaluate("() => window.initTimeline()")
            for f_idx, sec in sorted(qa_frames.items()):
                page.evaluate(f"() => window.renderFrame({f_idx})")
                out_png = qa_dir / f"beat_{f_idx:04d}_{sec:.2f}s.png"
                page.screenshot(path=str(out_png), type="png")
                print(f"Saved QA frame: {out_png.name}")
            browser.close()

    if args.full:
        t0 = time.time()
        chunk = (n_frames + args.workers - 1) // args.workers
        tasks = []
        for wid in range(args.workers):
            sf = wid * chunk
            ef = min(n_frames, (wid + 1) * chunk)
            if sf < ef:
                tasks.append((wid, port, sf, ef, seq_dir))

        print(f"Launching {len(tasks)} parallel Chromium renderers for {n_frames} frames...", flush=True)
        with concurrent.futures.ProcessPoolExecutor(max_workers=len(tasks)) as ex:
            list(ex.map(render_slice, tasks))
        t_ren = time.time() - t0
        print(f"All {n_frames} frames rendered in {t_ren:.1f}s ({n_frames/t_ren:.1f} fps)! Encoding MP4...", flush=True)

        master_wav = WS / "assets" / "audio" / "master_mix.wav"
        cmd = [
            FFMPEG, "-y",
            "-framerate", str(fps),
            "-i", str(seq_dir / "frame_%05d.jpg"),
            "-i", str(master_wav),
            "-c:v", "libx264",
            "-preset", "medium",
            "-crf", "16",
            "-pix_fmt", "yuv420p",
            "-c:a", "aac",
            "-b:a", "192k",
            "-movflags", "+faststart",
            "-shortest",
            str(out_mp4),
        ]
        subprocess.run(cmd, check=True)
        print(f"SUCCESS! Final MP4 written to {out_mp4} in {time.time() - t0:.1f}s total")

    httpd.shutdown()


if __name__ == "__main__":
    main()
