"""Soundtrack of « On cherche 20 personnes » (noxcuse-20-personnes.mp4), sound effects only.
Every stamp hits a thud; the lock screen buzzes; the comment pops.
Usage: python3 mix_offre.py <audio_dir>"""
import sys

from sfx import Mix, munch, pop, tick, whoosh

m = Mix(17.6, sys.argv[1])
thud, clang, clap = (m.file(n) for n in ("thud.wav", "plate-clang.wav", "chalk-clap.wav"))

for t in (0.1, 0.45, 0.75):                            # 100 / comptes / offerts.
    m.at(t, thud, 1.0)
m.at(0.1, clang, 0.6)
m.at(1.2, pop(520), 0.5)
for s in (2.6, 5.2, 7.4, 10.0, 14.2):
    m.at(s - 0.06, whoosh(0.2), 0.7)
for t in (2.75, 3.45, 4.15):                           # notifications
    m.notif(t, 0.9)
m.at(5.3, thud, 1.1); m.at(5.6, thud, 1.1)             # SK / IP
munch(m, 5.95, bites=3)
m.at(7.5, thud, 0.9); m.at(7.85, clang, 0.9); m.at(7.87, clap, 0.5)  # 1 mois.
m.at(10.4, thud, 0.8); m.at(10.8, thud, 1.2); m.at(10.82, clap, 0.6)  # JE REPRENDS stamp
m.at(11.9, pop(900), 0.9)                              # the comment lands
for k in range(4):
    m.at(12.4 + k * 0.45, tick(), 0.3)
m.at(14.3, thud, 0.8); m.at(14.55, thud, 0.8); m.at(14.8, thud, 1.1)
m.at(16.0, m.chime, 0.6)
m.write("sfx-offre.wav")
