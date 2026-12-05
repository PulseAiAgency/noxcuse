"""Soundtrack of « Le journal du Canap' » (canap-journal/canap-journal.mp4).
Usage: python3 mix_canap_journal.py <audio_dir>"""
import sys

import numpy as np

from sfx import SR, Mix, tick, whoosh

# window.PAGES in canap-journal/index.html: (start, mood)
PAGES = ((0.0, "idle"), (3.0, "sad"), (5.8, "smug"), (8.8, "sad"),
         (11.2, "crushed"), (14.4, "crushed"), (17.4, "smug"))
m = Mix(21.0, sys.argv[1])
thud = m.file("thud.wav")
laugh = m.file("canap-laugh.wav")  # evil laugh (freesound_community « evil-laugh-89423 », Pixabay licence)


def cut(clip, length, fade=0.25):
    """First `length` seconds of a clip, faded out."""
    n = min(len(clip), int(SR * length))
    out = clip[:n].copy()
    f = int(SR * fade)
    out[-f:] *= np.linspace(1, 0, f)
    return out


for i, (t, mood) in enumerate(PAGES):
    m.at(t, whoosh(0.3), 0.55)          # page flip
    for k in range(0, 14, 2):           # pen scratching while the line writes itself
        m.at(t + 0.28 + k * 0.1, tick(), 0.18)
    if mood == "crushed" and i == 4:
        m.at(t + 0.05, thud, 1.0)       # the barbell lands on him
m.at(6.4, cut(laugh, 1.2), 0.5)          # « soirée avec moi »
m.at(18.6, cut(laugh, 2.4, 0.4), 1.0)    # « toi, peut-être ? »
m.write("sfx-canap-journal.wav")
