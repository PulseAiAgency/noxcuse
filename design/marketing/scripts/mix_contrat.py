"""Soundtrack of « Le contrat » (noxcuse-contrat.mp4): stamps, typewriter on the contract,
the signature stamp, comments popping in, then the call to comment.
Usage: python3 mix_contrat.py <audio_dir>"""
import sys

from sfx import Mix, pop, tick

TYPE = ((4.2, 0.5), (5.0, 0.8), (6.1, 0.6), (7.0, 0.8), (8.1, 0.8))
COMMENTS = (11.9, 12.5, 13.1, 13.7, 14.3)
m = Mix(25.0, sys.argv[1])
thud = m.file("thud.wav")

m.at(0.1, thud, 0.7); m.at(0.45, thud, 1.1)            # « On offre 20 accès »
m.at(1.0, pop(560), 0.4)
m.at(2.0, thud, 0.9)                                    # « Une seule condition. »
m.at(3.5, thud, 1.0)                                    # CONTRAT
for a, d in TYPE:                                       # typewriter
    k = 0
    while k * 0.06 < d:
        m.at(a + k * 0.06, tick(), 0.3)
        k += 1
m.at(8.4, pop(300), 0.5)                                # the Canap' peeks
m.at(9.9, thud, 1.2)                                    # signature stamp
for i, t in enumerate(COMMENTS):
    m.at(t, pop(520 + i * 50), 0.75)
m.at(11.65, thud, 0.6)
m.at(15.75, thud, 0.8); m.at(16.2, thud, 1.0)          # « 1 mois offert »
for t in (17.0, 17.7, 18.4):
    m.at(t, pop(600), 0.45)
m.at(20.0, thud, 0.8); m.at(20.45, thud, 1.2)          # JE REPRENDS
m.at(22.0, m.chime, 0.6)
m.write("sfx-contrat.wav")
