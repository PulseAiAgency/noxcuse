"""Soundtrack of the Canap's introduction video (canap-compte/canap-salut.mp4).
Usage: python3 mix_canap_intro.py <audio_dir>"""
import sys

import numpy as np

from sfx import SR, Mix, pop

LINES = (0.0, 2.0, 4.3, 6.7, 9.6)  # window.LINES in canap-compte/index.html
m = Mix(12.4, sys.argv[1])
thud = m.file("thud.wav")
laugh = m.file("canap-laugh.wav")  # evil laugh (freesound_community « evil-laugh-89423 », Pixabay licence)


def cut(clip, length, fade=0.25):
    """First `length` seconds of a clip, faded out."""
    n = min(len(clip), int(SR * length))
    out = clip[:n].copy()
    f = int(SR * fade)
    out[-f:] *= np.linspace(1, 0, f)
    return out


for t in LINES:
    m.at(t + 0.02, pop(480), 0.6)
m.at(0.4, cut(laugh, 1.3), 0.55)
m.at(4.3, thud, 1.0)                  # the barbell falls on him
m.at(10.0, cut(laugh, 2.4, 0.4), 1.0)
m.write("sfx-canap-intro.wav")
