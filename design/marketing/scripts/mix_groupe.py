"""Soundtrack of « Le groupe de la salle, 1 mois après » (noxcuse-groupe-salle.mp4, and with --code noxcuse-groupe-code.mp4): only the
chat's own sounds (received pops, sent swoosh), like a real screen recording.
Usage: python3 mix_groupe.py <audio_dir> [--code]"""
import sys

from sfx import Mix, pop, tick, whoosh

# Same timings as video-groupe/index.html (window.MSGS).
MSGS = [
    (0.6, "m", "Karim"), (1.4, "m", "Sam"), (1.9, "m", "Lucas"), (2.6, "m", "me"),
    (3.9, "m", "Karim"), (4.8, "m", "Sam"), (5.9, "m", "Lucas"),
    (7.3, "m", "Karim"), (8.2, "m", "me"), (8.9, "m", "Karim"),
    (10.3, "m", "Sam"), (12.0, "m", "Lucas"), (12.5, "m", "me"), (13.2, "m", "Karim"),
    (14.5, "s", ""), (15.6, "m", "Lucas"),
]
CODE = "--code" in sys.argv
if CODE:  # the 20-codes version (video-groupe-code): the group signs up together
    MSGS += [
        (17.3, "m", "me"), (18.6, "m", "me"), (20.0, "m", "Karim"), (21.0, "m", "me"),
        (21.6, "m", "Sam"), (22.2, "m", "Karim"), (23.0, "m", "Lucas"), (24.2, "s", ""),
    ]
m = Mix(27.5 if CODE else 18.0, sys.argv[1])
for t, kind, who in MSGS:
    if kind == "s":
        m.at(t, tick(), 0.5)
    elif who == "me":
        m.at(t, whoosh(0.18), 0.35)
    else:
        m.at(t, pop(760), 0.45)
m.write("sfx-groupe-code.wav" if CODE else "sfx-groupe.wav")
