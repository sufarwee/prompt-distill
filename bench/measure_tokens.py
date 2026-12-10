#!/usr/bin/env python3
# Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com
"""Measure real prompt tokens before/after distillation.

Distills with agy; counts with Gemini countTokens (free, needs GEMINI_API_KEY).
Usage: python3 bench/measure_tokens.py [--limit N] [prompts.txt]   (one prompt per line)
"""
# shortcut: counts with Gemini's tokenizer, not Claude's; use Anthropic count_tokens before quoting Claude numbers
import json
import os
import subprocess
import sys
import urllib.request

DISTILL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "skills", "pdistill", "scripts", "distill.py")
MODEL = os.environ.get("COUNT_MODEL", "gemini-flash-latest")
SAMPLES = [
    "ช่วยแก้ bug login ให้หน่อยครับ คือกดปุ่มแล้วมันหมุนค้าง ไม่ไปหน้า dashboard สักที",
    "ช่วยเช็คเรื่องปุ่มที่อยู่มุมขวาบนข้างๆ about us หน่อยครับ ใน dark mode ดีแล้ว แต่ใน light mode มันเห็นจางๆ ไม่ชัด ช่วยปรับให้ชัด โดยคุมโทนสีของเว็บให้เหมือนเดิม และเพิ่มช่องไฟกับขอบปุ่มให้ดูสมส่วน",
    "ログイン画面でボタンを押すとスピナーが止まらず、ダッシュボードに移動しません。直してください。",
    "麻烦帮我看一下结账表单，用户输入的优惠码后面带空格时会静默失败，没有任何错误提示。",
    "من فضلك أصلح نموذج تسجيل الدخول، عند الضغط على الزر يستمر التحميل ولا ينتقل إلى لوحة التحكم.",
    "Could you please take a quick look at the checkout form, because when users enter a promo code with trailing spaces it just fails silently and I would really like that fixed?",
]


def count(text):
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:countTokens",
        data=json.dumps({"contents": [{"parts": [{"text": text}]}]}).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-goog-api-key": os.environ["GEMINI_API_KEY"]},
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)["totalTokens"]


def main():
    args = sys.argv[1:]
    limit = None
    if "--limit" in args:
        i = args.index("--limit")
        limit = int(args[i + 1])
        del args[i:i + 2]
    if args:
        with open(args[0], encoding="utf-8") as f:
            prompts = [line.strip() for line in f if line.strip()]
    else:
        prompts = SAMPLES
    if not os.environ.get("GEMINI_API_KEY"):
        sys.exit("Set GEMINI_API_KEY first.")

    before = after = full = 0
    print(f"{'#':>2} {'before':>6} {'spec':>6} {'change':>7} {'stdout':>6}  prompt")
    for n, prompt in enumerate(prompts[:limit], 1):
        res = subprocess.run([sys.executable, DISTILL, "--provider", "agy", "--level", "L1", "--force"],
                             input=prompt, capture_output=True, text=True, timeout=180)
        out = res.stdout.strip()
        if res.returncode or not out or out == prompt:
            print(f"{n:>2} FAILED (not distilled): {res.stderr.strip()[:200]}")
            continue
        # stdout = spec + "Constraints:" footer + savings bar
        a, b, c = count(prompt), count(out.split("\n\nConstraints:")[0]), count(out)
        before, after, full = before + a, after + b, full + c
        print(f"{n:>2} {a:>6} {b:>6} {(b - a) / a:>+7.0%} {c:>6}  {prompt[:40]}")
        if limit == 1:
            print("\n--- distilled output ---\n" + out)
    if before:
        print(f"\nTOTAL {before} -> {after} spec tokens ({(after - before) / before:+.0%}); full stdout {full}; counted with {MODEL}")


if __name__ == "__main__":
    main()
