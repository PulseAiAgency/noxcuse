"""Soundtrack of the Canap's introduction video (canap-compte/canap-salut.mp4).
Usage: python3 mix_canap_intro.py <audio_dir>"""
import sys

from sfx import Mix, pop, snicker

LINES = (0.0, 2.0, 4.3, 6.7, 9.6)  # window.LINES in canap-compte/index.html
m = Mix(12.4, sys.argv[1])
thud = m.file("thud.wav")
hehe = snicker()  # synthesized « hé hé hé » (the old canap-snicker.wav sounded bad)
for t in LINES:
    m.at(t + 0.02, pop(480), 0.6)
m.at(0.5, hehe, 0.7)
m.at(4.3, thud, 1.0)                  # the barbell falls on him
m.at(10.6, snicker(bursts=6, f0=225, seed=9), 0.9)
m.write("sfx-canap-intro.wav")
