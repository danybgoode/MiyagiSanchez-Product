"""Local voice tools for voice.mjs: no keys, nothing leaves the Mac.

  .venv/bin/python local.py tts   --text "…" --ref <wav> --out <wav> [--exaggeration .8] [--cfg .4]
  .venv/bin/python local.py words <wav>          → JSON [{word, start, end}] on stdout
  .venv/bin/python local.py batch <jobs.json>    → jobs [{text, out}]: every line spoken, then every line timed, with
                                                    each model loaded once; prints {out: words} as JSON

tts: Chatterbox Multilingual (Resemble AI, MIT licence), Spanish, cloning the MC from a reference line we already made,
so every new line sounds like the same sonidero. words: MLX Whisper (large-v3-turbo) with word timestamps.
The model cache lives in ~/.cache/huggingface unless HF_HOME says otherwise (the shell's default points at an external
drive that is not always mounted).
"""
import argparse, json, os, sys

# a cache on a drive that is not mounted breaks every download: fall back to the home cache
_home = os.path.expanduser("~/.cache/huggingface")
for var, default in (("HF_HOME", _home), ("HF_HUB_CACHE", os.path.join(_home, "hub"))):
    v = os.environ.get(var)
    if not v or not os.path.isdir(os.path.dirname(v.rstrip("/"))):
        os.environ[var] = default


def tts(a):
    import torch, torchaudio
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    dev = "mps" if torch.backends.mps.is_available() else "cpu"
    model = ChatterboxMultilingualTTS.from_pretrained(device=dev)
    torch.manual_seed(a.seed)
    wav = model.generate(a.text, language_id="es", audio_prompt_path=a.ref, exaggeration=a.exaggeration, cfg_weight=a.cfg)
    torchaudio.save(a.out, wav.cpu(), model.sr)
    print(json.dumps({"out": a.out, "sr": model.sr, "device": dev}))


def words(a):
    import mlx_whisper
    r = mlx_whisper.transcribe(a.wav, path_or_hf_repo="mlx-community/whisper-large-v3-turbo", word_timestamps=True, language="es")
    out = [{"word": w["word"].strip(), "start": round(w["start"], 3), "end": round(w["end"], 3)} for s in r["segments"] for w in s.get("words", [])]
    print(json.dumps(out, ensure_ascii=False))


def batch(a):
    import torch, torchaudio, mlx_whisper
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    jobs = json.load(open(a.jobs))
    dev = "mps" if torch.backends.mps.is_available() else "cpu"
    model = ChatterboxMultilingualTTS.from_pretrained(device=dev)
    for j in jobs:
        torch.manual_seed(int(j.get("seed", 7)))
        wav = model.generate(j["text"], language_id="es", audio_prompt_path=j["ref"], exaggeration=j.get("exaggeration", 0.8), cfg_weight=j.get("cfg", 0.4))
        torchaudio.save(j["out"], wav.cpu(), model.sr)
    res = {}
    for j in jobs:
        r = mlx_whisper.transcribe(j["out"], path_or_hf_repo="mlx-community/whisper-large-v3-turbo", word_timestamps=True, language="es")
        res[j["out"]] = [{"word": w["word"].strip(), "start": round(w["start"], 3), "end": round(w["end"], 3)} for s in r["segments"] for w in s.get("words", [])]
    print("@@JSON@@" + json.dumps(res, ensure_ascii=False))


p = argparse.ArgumentParser()
sub = p.add_subparsers(dest="cmd", required=True)
t = sub.add_parser("tts"); t.add_argument("--text", required=True); t.add_argument("--ref", required=True); t.add_argument("--out", required=True)
t.add_argument("--exaggeration", type=float, default=0.8); t.add_argument("--cfg", type=float, default=0.4); t.add_argument("--seed", type=int, default=7)
w = sub.add_parser("words"); w.add_argument("wav")
b = sub.add_parser("batch"); b.add_argument("jobs")
a = p.parse_args()
{"tts": tts, "words": words, "batch": batch}[a.cmd](a)
