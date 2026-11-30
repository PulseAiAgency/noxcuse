"""Soundtrack of « Écran verrouillé » (noxcuse-ecran-verrouille.mp4): vibrations and notification
chimes only, the evening getting heavier, then the SKIP stamp.
Usage: python3 mix_lock.py <audio_dir>"""
import sys

from sfx import Mix, munch, pop, tick

NOTIFS = (2.3, 3.9, 5.4, 6.9, 8.4, 9.9)
HOT = 8.4
SKIP, OUT = 11.6, 14.2
m = Mix(16.4, sys.argv[1])
thud = m.file("thud.wav")

m.at(0.05, pop(420), 0.6)                              # hook
for k in range(22):                                    # the clock, slowly (time passing)
    m.at(0.4 + k * 0.5, tick(), 0.18)
for t in NOTIFS:
    m.notif(t, 1.0 if t == HOT else 0.85)
m.at(HOT, thud, 0.7)                                   # « Sauf toi. »
m.at(SKIP, thud, 1.1); m.at(SKIP + 0.35, thud, 1.1)    # SK / IP
munch(m, SKIP + 0.9, bites=4)                          # the Canap' eats its chips
m.at(OUT + 0.1, thud, 0.8); m.at(OUT + 0.55, thud, 0.9)
m.at(OUT + 1.1, m.chime, 0.6)
m.write("sfx-lock.wav")
