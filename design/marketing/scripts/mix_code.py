"""Soundtrack of « Commente ta pire excuse » (noxcuse-code-offert.mp4), sound effects only.
Cuts: canape 0, excuses 3.2, offre 7.6, regles 12.0, fin 16.6, end 20.0.
Usage: python3 mix_code.py <audio_dir>"""
import sys

from sfx import Mix, munch, pop, whoosh

A, B, C, D, E = 0.0, 3.2, 7.6, 12.0, 16.6
m = Mix(20.0, sys.argv[1])
thud = m.file("thud.wav")

m.at(A + 0.15, pop(480), 0.7); m.at(A + 0.8, pop(560), 0.7); m.at(A + 1.2, pop(640), 0.7)
for s in (B, C, D, E):
    m.at(s - 0.08, whoosh(0.22), 0.6)
m.at(B + 0.05, pop(420), 0.6); m.at(B + 0.5, thud, 0.8)
for i, t in enumerate((1.5, 2.3, 3.1)):                 # the classic excuses
    m.at(B + t, pop(360 - i * 30), 0.55)
m.at(C + 0.1, thud, 0.9); m.notif(C + 1.0)              # « je te réponds avec un code »
m.at(C + 2.4, pop(700), 0.6)
m.at(D + 0.05, pop(520), 0.5)
munch(m, E + 0.3, bites=3)                              # the Canap' waits with its chips
m.at(E + 0.5, thud, 0.8); m.at(E + 1.0, thud, 0.9); m.at(E + 1.6, m.chime, 0.6)
m.write("sfx-code.wav")
