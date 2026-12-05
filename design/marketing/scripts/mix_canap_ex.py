"""Soundtrack of « Ton canapé quand tu pars à la salle » (video-canap-ex/canap-ex.mp4): only the chat's own sounds,
like a real screen recording, plus the NOXCUSE notification and the couch's laugh.
Usage: python3 mix_canap_ex.py <audio_dir>"""
import sys

import numpy as np

from sfx import Mix, pop

# window.MSGS / window.BANNER in video-canap-ex/index.html (messages from the couch only)
MSGS = (0.9, 2.2, 3.4, 5.0, 6.9, 9.6, 12.3, 13.9, 17.4, 18.4)
m = Mix(20.5, sys.argv[1])
laugh = m.file("canap-laugh.wav")  # evil laugh (freesound_community « evil-laugh-89423 », Pixabay licence)
for t in MSGS:
    m.at(t, pop(760), 0.45)
clip = laugh[: int(len(laugh) * 0.6)].copy()
clip[-8000:] *= np.linspace(1, 0, 8000)
m.at(14.1, clip, 0.5)  # « je savais »
m.notif(15.3, 0.9)
m.write("sfx-canap-ex.wav")
