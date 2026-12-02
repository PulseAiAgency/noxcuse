"""Soundtrack of « Le toi du 1er janvier » (noxcuse-1er-janvier.mp4): message pops, typing that
stops, the turn stamped, the team's notifications, the answer, then the offer (20 free months).
Usage: python3 mix_janvier.py <audio_dir>"""
import sys

from sfx import Mix, pop, tick

THREAD = (0.5, 1.7, 3.0, 4.2, 5.4, 6.6, 7.9)
ANSWER = (19.0, 19.9, 20.9, 22.0)
m = Mix(33.0, sys.argv[1])
thud = m.file("thud.wav")

m.at(0.15, pop(380), 0.5)                               # hook
for i, t in enumerate(THREAD):                          # her messages, each one heavier
    m.at(t, pop(620 - i * 25), 0.55 + i * 0.05)
m.at(7.9, thud, 0.45)                                   # « T'avais promis. »
for k in range(12):                                     # you type… then stop
    m.at(8.95 + k * 0.14, tick(), 0.22)
m.at(11.1, thud, 0.6)                                   # guilt question
m.at(12.6, thud, 0.7); m.at(13.0, thud, 0.75); m.at(13.9, thud, 1.1)  # the turn
for t in (15.8, 16.6, 17.5):
    m.notif(t, 1.0 if t == 17.5 else 0.85)
for i, t in enumerate(ANSWER):
    m.at(t, pop(520 + i * 60), 0.7)
m.at(23.6, thud, 0.9); m.at(24.0, thud, 1.0)
m.at(24.8, m.chime, 0.6)
# The offer: « On offre 20 accès », then « Commente JE REPRENDS »
m.at(27.2, thud, 0.8); m.at(27.6, thud, 1.1)
m.at(28.4, pop(560), 0.6); m.at(28.7, pop(600), 0.4)
m.at(29.6, thud, 0.8); m.at(30.0, thud, 1.1)
m.at(30.8, m.chime, 0.6)
m.write("sfx-janvier.wav")
