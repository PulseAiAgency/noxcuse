"""Soundtrack of « Ton canapé quand tu pars à la salle » (video-canap-ex/canap-ex.mp4): only the chat's own sounds,
like a real screen recording, plus the NOXCUSE notification (no laugh: a text chat doesn't laugh).
Usage: python3 mix_canap_ex.py <audio_dir>"""
import sys

from sfx import Mix, buzz, pop

# window.MSGS / window.BANNER in video-canap-ex/index.html (messages from the couch only)
SPAM = (0.0, 0.35, 0.7, 1.05)  # the hook: buzz + pop, like a phone being spammed
MSGS = (2.0, 3.5, 5.3, 7.9, 10.4, 11.9, 15.4, 16.4)
m = Mix(18.5, sys.argv[1])
for t in SPAM:
    m.at(t, buzz(), 0.5)
    m.at(t + 0.01, pop(760), 0.55)
for t in MSGS:
    m.at(t, pop(760), 0.45)
m.notif(13.3, 0.9)
m.write("sfx-canap-ex.wav")
