"""Soundtrack of « Team matin ou team soir ? » (noxcuse-matin-ou-soir.mp4): a 10 s loop.
Usage: python3 mix_matin_soir.py <audio_dir>"""
import sys

from sfx import Mix, pop, tick, whoosh

R1, R2, ASK, PRIZE, BARS = 1.5, 2.6, 4.0, 5.4, 7.4  # window.BEATS in video-matin-soir/index.html
m = Mix(10.0, sys.argv[1])
thud = m.file("thud.wav")

m.at(0.0, thud, 0.9)                                    # first frame lands hard (loop point)
m.at(R1, whoosh(0.2), 0.5); m.at(R2, whoosh(0.2), 0.5)
m.at(ASK, thud, 1.0)
m.at(PRIZE, thud, 0.9); m.at(PRIZE + 0.1, m.chime, 0.5)
for k in range(10):                                     # the bars fight for the lead
    m.at(BARS + 0.25 * k, tick(), 0.25)
m.at(BARS, pop(520), 0.5)
m.write("sfx-matin-soir.wav")
