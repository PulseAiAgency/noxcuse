"""Soundtrack of « Ce que ton canapé entend tous les soirs » (video-canap-excuses/canap-excuses.mp4):
a pop for each excuse, a game-show "wrong answer" buzzer for each of the couch's replies. No laugh, no music.
Usage: python3 mix_canap_excuses.py <audio_dir>"""
import sys

import numpy as np

from sfx import SR, Mix, pop

ROUNDS = (0.0, 2.7, 5.6, 8.1, 10.8)  # window.ROUNDS in video-canap-excuses/index.html
REPLY, END = 0.9, 13.9


def wrong(length=0.42, freq=118.0):
    """Two-tone game-show buzzer, soft square wave."""
    n = int(SR * length)
    t = np.arange(n) / SR
    f = np.where(t < length * 0.45, freq * 1.26, freq)
    sq = np.tanh(4 * np.sin(2 * np.pi * np.cumsum(f) / SR))
    env = np.minimum(1, t / 0.01) * np.minimum(1, (length - t) / 0.06)
    return sq * env * 0.5


m = Mix(17.0, sys.argv[1])
for a in ROUNDS:
    if a > 0:
        m.at(a, pop(620), 0.5)
    m.at(a + REPLY, wrong(), 0.55)
m.at(END, pop(880), 0.6)
m.write("sfx-canap-excuses.wav")
