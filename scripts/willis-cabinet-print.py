# /// script
# requires-python = ">=3.10"
# dependencies = ["manifold3d==4.0.0", "numpy"]
# ///
"""Makes the 1:10 printable kit of the chess automaton: one closed solid per part, laid out for printing.

    uv run scripts/willis-cabinet-print.py [--draft DIR]

It checks every part (closed, one piece, stands on the bed) and every position (nothing collides), then writes
static/imgs/translation/willis/cabinet-print.zip. Outside sizes follow assets/js/willis-cabinet/model.js;
walls are thicker and gaps are added so that the parts can be printed and moved.
Coordinates are millimetres: x from the left, d from the front, h from the ground, as in the drawings.
"""
import io
import math
import pathlib
import sys
import zipfile
from collections import Counter

import numpy as np
from manifold3d import CrossSection, Error, Manifold

S = 2.54                  # one inch at 1:10
T, WALL, GAP = 4.4, 2.4, .35
R = T / 2                 # doors are as thick as their hinge edge, which leaves 1.15 mm around a pin
PIN = 1.05                # radius of a hole for a pin cut from 1.75 mm filament
W, D, CEIL = 48.6 * S, 30 * S, 36.2 * S
FLOOR, UNDER, BOTTOM = 11.4 * S, 26.9, 3.2 * S
AXIS = (69.6, 35.3 * S)   # the false back turns here (d, h)
RAISED = 52               # degrees, as measured in Fig. 11
ZIP = pathlib.Path(__file__).resolve().parent.parent / 'static/imgs/translation/willis/cabinet-print.zip'
ROUND = 32                # sides of a circle


def inch(*v): return tuple(S * k for k in v)
def cylinder(h, r, top=None): return Manifold.cylinder(h, r, r if top is None else top, ROUND)
def box(x0, x1, d0, d1, h0, h1): return Manifold.cube([x1 - x0, d1 - d0, h1 - h0]).translate([x0, d0, h0])
def ball(p, r): return (Manifold.sphere(1, 48).scale(list(r)) if isinstance(r, tuple) else Manifold.sphere(r, ROUND)).translate(list(p))
def capsule(a, b, r, s=None): return Manifold.batch_hull([ball(a, r), ball(b, s or r)])
def union(*parts): return sum(parts[1:], parts[0])


def rod(axis, p, length, r):
    c = cylinder(length, r)
    c = c.rotate([0, 90, 0]) if axis == 'x' else c.rotate([-90, 0, 0]) if axis == 'd' else c
    return c.translate(list(p))


def tube(points, r):
    p = [np.array(points[0])] + [np.array(q) for q in points] + [np.array(points[-1])]
    line = []
    for i in range(1, len(p) - 2):          # Catmull-Rom
        for t in np.linspace(0, 1, 8, endpoint=False):
            a, b, c, d = p[i - 1:i + 3]
            line.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    line.append(p[-1])
    return union(*(capsule(a, b, r) for a, b in zip(line, line[1:])))


def turn(m, axis, point, angle):
    """Turns m about an axis parallel to x or h."""
    x, y, z = point
    return m.translate([-x, -y, -z]).rotate([angle, 0, 0] if axis == 'x' else [0, 0, angle]).translate([x, y, z])


def flatten(m, there, back, depth):
    """Cuts a flat face to print on: `there` turns the part as it is printed, `back` undoes that."""
    m = there(m)
    return back(m.trim_by_plane([0, 0, 1], m.bounding_box()[2] + depth))


def grooves(x0, x1, h0, h1, front, depth=.6, o=4.4):
    """A panel sunk into the outer face at depth `front`."""
    return box(x0 + o, x1 - o, front - 1, front + depth, h0 + o, h1 - o)


PARTS, PRINT = {}, {}


def part(name, solid, orient=None, note=''):
    PARTS[name] = solid
    PRINT[name] = (orient or (lambda m: m), note)


# ---------------------------------------------------------------- the case
B, DD = inch(1.9, 8.9), inch(39.2, 45.8)
BH = inch(21.3, 32.7)
TX, TH = inch(11.2, 23.2), 20.5 * S
case = union(
    box(0, W, D - T, D, 2.3 * S, CEIL) - box(*B, 0, 99, *BH) - box(*DD, 0, 99, *BH) - box(*TX, D - T - 1, D + 1, TH, 99),
    box(0, WALL, T, D, 2.3 * S, CEIL), box(W - WALL, W, T, D, 2.3 * S, CEIL), box(0, W, T, D, 2.3 * S, BOTTOM),
    box(16.6 * S, W, T, D, UNDER, FLOOR) - box(45.5, 56.6, 17 * S, 27.8 * S, 0, 99),
    box(44.8, 46.2, T, 38, FLOOR - 1, FLOOR + 2.2))
for x0, x1, wall in ((WALL - .5, 4.4, WALL - .5), (40, 43, 42.4)):      # ledges for the loose floor, sloped where they begin
    case += Manifold.batch_hull([box(x0, x1, T, 21, 24.8, UNDER), box(wall, wall + .3, T, 24, 24.8, UNDER)])
seat_tabs = [(30, 57), (64, 78)]
for x0, x1 in seat_tabs:
    case -= box(x0 - .25, x1 + .25, D - T - 1, D + 1, 50.2, 53.4)
case -= rod('x', (-1, D - R, BH[1] - GAP - R), B[1] + 5, PIN) + rod('x', (DD[0] - 4, D - R, BH[1] - GAP - R), 40, PIN)
slot = box(-9, 999, AXIS[0] - PIN, AXIS[0] + PIN, AXIS[1], 99) + rod('x', (-9, *AXIS), 999, PIN)
case -= slot ^ box(W - 5, W + 5, 0, 99, 0, 99)
lock = rod('x', (W - WALL - 1, AXIS[0], AXIS[1] - 9), 10, PIN)   # removable pin through lever and right wall holds false back up or down
case -= lock + turn(lock, 'x', (0, *AXIS), -RAISED)
case -= box(-1, .5, 12 * S, 26 * S, 11, 30 * S) - box(-1, .5, 12 * S + 1, 26 * S - 1, 12, 30 * S - 1)   # outline of the slide U
FEET = [(x, d) for x in (6, W - 6) for d in (7.5, D - 7)]
for x, d in FEET:
    case -= cylinder(2.3 * S + 1.5, 1.7).translate([x, d, 0])
part('01-case', case, lambda m: m.rotate([-90, 0, 0]), 'back down')

# ---------------------------------------------------------------- front frame and doors
AX, CX, SPLIT, OH = inch(2.7, 15.2), inch(18.1, 45.9), 33.2 * S, inch(11.6, 33.6)
DX, DH = inch(.8, 47.8), (BOTTOM, 9.4 * S)
frame = box(0, W, 0, T, 2.3 * S, CEIL) - box(*AX, -1, 9, *OH) - box(*CX, -1, 9, *OH) - box(*DX, -1, 9, *DH)
frame += union(*(box(x0, x1, T - .1, T + 1.6, 33, 88) for x0, x1 in ((2.65, 4.2), (W - 4.2, W - 2.65), (40.3, 42), (44.8, 45.9))))
DOORS = {}


def front_door(name, x0, x1, right):
    global frame
    a = x1 - R if right else x0 + R
    h0, h1 = OH[0] + GAP, OH[1] - GAP
    door = rod('h', (a, R, h0), h1 - h0, R) + (box(x0, a, 0, T, h0, h1) if right else box(a, x1, 0, T, h0, h1))
    door -= grooves(x0, x1, h0, h1, 0) + rod('h', (a, R, h1 - 9.5), 20, PIN) + rod('h', (a, R, h0 - 1), 10.5, PIN)
    k = x0 + 2.2 if right else x1 - 2.2
    door += ball((k, 0, 22 * S), 1.1)
    frame -= rod('h', (a, R, OH[1] - 1), 20, PIN) + rod('h', (a, R, DH[1] - 1), 9, .95)
    DOORS[name] = ('h', (a, R, 0), 90 if right else -90)
    part(name, door, lambda m: m.rotate([-90, 0, 0]), 'inside down')


front_door('03-door-A', AX[0] + GAP, AX[1] - GAP, False)
front_door('04-door-C-left', CX[0] + GAP, SPLIT - GAP / 2, False)
front_door('05-door-C-right', SPLIT + GAP / 2, CX[1] - GAP, True)
part('02-front-frame', frame, lambda m: m.rotate([90, 0, 0]), 'face down')
for name, (x0, x1) in (('06-door-B', B), ('07-door-D', DD)):
    x0, x1, h0, h1 = x0 + GAP, x1 - GAP, BH[0] + GAP, BH[1] - GAP
    a = h1 - R
    door = rod('x', (x0, D - R, a), x1 - x0, R) + box(x0, x1, D - T, D, h0, a)
    door -= rod('x', (x0 - 1, D - R, a), 99, PIN) + box(x0 + 3.6, x1 - 3.6, D - .6, D + 1, h0 + 3.6, h1 - 5.2)
    DOORS[name] = ('x', (0, D - R, a), 90)
    part(name, door, lambda m: m.rotate([90, 0, 0]), 'inside down')

# ---------------------------------------------------------------- drawer
dx0, dx1, dh0, dh1 = DX[0] + GAP, DX[1] - GAP, BOTTOM + .3, DH[1] - GAP
drawer = box(dx0, dx1, 0, 3, dh0, dh1) + (box(3, W - 3, 2, 38.4, dh0, 23) - box(4.6, W - 4.6, 3, 36.8, dh0 + 1.4, 99))
for x0, x1 in inch(2.6, 22.2), inch(26.4, 46):
    drawer -= box(x0, x1, -1, .5, 11.6, 20.6)
    m = (x0 + x1) / 2
    drawer += Manifold.batch_hull([box(m - 6, m + 6, .4, .6, 13, 18), box(m - 4, m + 4, -2.4, -2.2, 16.4, 18)])
part('08-drawer', drawer, note='as it stands')

# ---------------------------------------------------------------- loose floor, machinery H, screen I, partition
floor = box(WALL + .25, 42, T + .25, 23.6, UNDER + .05, FLOOR) + box(40.4, 42, T + 1.9, 23.6, FLOOR - 1, FLOOR + 2.2)
for d in (5.2, 8.95, 17.2, 20.95):
    floor += box(5, 39.8, d, d + 1.4, FLOOR - 1, FLOOR + 3)
part('09-small-floor', floor, note='flat side down')


def wheel(x, h, r, t):
    n = round(r * 1.5)
    g = CrossSection.circle(r + .7, 48) - CrossSection.circle(r - .8, 48) + CrossSection.circle(1.5, 24)
    for i in range(4):
        g += CrossSection.square([2 * r, 1.2], True).rotate(45 * i + 10)
    for i in range(n):
        g += CrossSection.square([1.2, 1.7], True).translate([0, r + 1.1]).rotate(360 * i / n)
    return g.extrude(t).rotate([90, 0, 0]).translate([x, 8.8, h])


x0, x1, h0, h1 = 5, 39.6, FLOOR + .1, 34 * S
gears = box(x0, x1, 6.8, 8.8, h0, h1) - box(x0 + 1.8, x1 - 1.8, 0, 99, h0 + 3, h1 - 1.8)
gears += union(wheel(15, 72, 8.4, 2), wheel(29.5, 63.5, 6.4, 2.8), wheel(14, 56, 6.6, 2.8), wheel(31, 77, 5, 2.8), wheel(26.5, 52.5, 4.6, 2))
gears += union(*(box(x0, x1, 7, 8.8, h - .8, h + .8) for h in (49.6, 66)), *(box(x - .8, x + .8, 7, 8.8, h0, h1) for x in (22, 35)))
gears += (capsule((10, 8.8, 37.5), (34.6, 8.8, 37.5), 4.6) ^ box(0, 99, 5.6, 8.8, 0, 99)) + union(*(box(8 + 2.5 * i, 9.2 + 2.5 * i, 6.8, 8.8, 38, 49) for i in range(12)))
part('10-machinery-H', gears ^ box(x0, x1, 0, 99, h0, h1), lambda m: m.rotate([-90, 0, 0]), 'back down')
screen = box(5, 39.6, 18.75, 20.8, FLOOR + .1, 35 * S) + box(18, 26, 20.7, 22.2, 80, 82)
part('11-screen-I', screen, lambda m: m.rotate([90, 0, 0]), 'handle up')
PX = (42.2, 44.6)
partition = box(*PX, T + .3, 38.6, FLOOR + .1, CEIL - .15) + box(*PX, 38, 71.6, 34 * S, CEIL - .15) - slot
part('12-partition', partition, lambda m: m.rotate([0, 90, 0]), 'flat')

# ---------------------------------------------------------------- false back P-Q
fx = (45.1, W - WALL - .45)
foot = 19.4 * S
flap = box(*fx, 68.5, 70.7, foot, AXIS[1]) + rod('x', (fx[0], *AXIS), fx[1] - fx[0], 1.95)
flap -= box(*DD, 0, 99, *BH) + rod('x', (fx[0] - 1, *AXIS), 12, .95) + rod('x', (fx[1] - 11, *AXIS), 20, .95)
for x, s in ((fx[0], 1), (fx[1], -1)):
    r = 13 * S
    ring = CrossSection.circle(r, 96) - CrossSection.circle(r - 3.2, 96) + CrossSection.square([r, 3.2]).translate([0, 0]) + CrossSection.square([3.2, r])
    ring = ring ^ CrossSection.square([r, r])
    q = ring.extrude(2.2) + Manifold.batch_hull([cylinder(3.4, 1.6).translate([4 + k * 25, 4 + k * (27 if s > 0 else 18), 0]) for k in (0, 1)])
    q = q.scale([s, -1, 1]).translate([x, 70.7, foot])
    flap += q
part('13-false-back', flap, note='quadrants down')
lever = rod('x', (W + .5, *AXIS), 2.6, 2.2) + box(W + .5, W + 3.1, AXIS[0] - 2.2, AXIS[0] + 2.2, AXIS[1] - 12, AXIS[1]) + rod('x', (W + .5, AXIS[0], AXIS[1] - 12), 2.6, 2.2)
lever = lever - lock - rod('x', (W - 1, *AXIS), 9, .95)
part('14-lever', lever, lambda m: m.rotate([0, 90, 0]), 'flat')

# ---------------------------------------------------------------- boxes L and M
L = box(45, 57.6, 42, 68.8, FLOOR + .05, FLOOR + 12.7) - box(46.6, 56, 43.6, 67.2, 0, FLOOR + 11.1)
part('15-box-L', L, lambda m: m.rotate([180, 0, 0]), 'upside down')
M = box(109.4, 120.7, 47.8, 68.8, FLOOR + .05, FLOOR + 7.1) - box(111, 119.1, 49.4, 67.2, 0, FLOOR + 5.5)
part('16-box-M', M, lambda m: m.rotate([180, 0, 0]), 'upside down')

# ---------------------------------------------------------------- table
table = box(-2 * S, W + 2 * S, -1.6 * S, D - .2, CEIL + .05, 37.2 * S)
table += box(-S, W + S, -.9 * S, D - .2, CEIL - 1.8, CEIL + .1) - box(-.3, W + .3, -.3, 999, 0, 99) - box(W, 999, 60, 99, 0, 99)
table += union(box(60, 104, T + .3, T + 1.9, CEIL - 1.8, CEIL + .1), box(5, 24, 69.6, 71.4, CEIL - 1.8, CEIL + .1), box(WALL + .3, 4.4, 27, 60, CEIL - 1.8, CEIL + .1))
for i in range(8):
    for j in range(8):
        if (i + j) % 2:
            x, d = (15.9 + 2.1 * i) * S, (1.4 + 2.1 * j) * S
            table -= box(x + .01, x + 2.1 * S - .01, d + .01, d + 2.1 * S - .01, 37.2 * S - .6, 99)
part('17-table', table, lambda m: m.rotate([180, 0, 0]), 'chessboard down')

# ---------------------------------------------------------------- seat, trunk, inner box N
seat = box(9.8 * S, 31.9 * S, D + .15, 45.3 * S, 47.2, 53.1) - box(73.75, 79.25, 97.25, 108.75, 48.4, 53.5)
for x0, x1 in seat_tabs:
    seat += box(x0, x1, 73, D + 1, 50.5, 53.1)
profile = CrossSection.non_zero([np.array([[0, 0], [2.6, 0], [3.3, 2.5], [2.8, 5], [4.8, 25.4], [5.3, 29.2], [5.3, 33], [3.6, 34.7], [3.6, 38], [4.8, 39.6], [4.8, 47.3], [0, 47.3]], float)])
for x in (31, 75):
    seat += profile.revolve(36).translate([x, 41 * S, 0])
part('18-seat', seat, lambda m: m.rotate([180, 0, 0]), 'upside down')
RX, RD, RH = (27.9, 62.5), (D + .2, 97.5), (53.15, 43 * S)
EX, EH = inch(12.6, 23), (55.4, 85.3)
trunk = box(*RX, *RD, *RH) - box(RX[0] + 2, RX[1] - 2, 0, RD[1] - T, 0, 999) - box(*EX, 90, 99, *EH)
ea = EX[0] + GAP + R
trunk -= rod('h', (ea, RD[1] - R, 50), 99, PIN)
door = rod('h', (ea, RD[1] - R, EH[0] + GAP), EH[1] - EH[0] - 2 * GAP, R) + box(ea, EX[1] - GAP, RD[1] - T, RD[1], EH[0] + GAP, EH[1] - GAP)
door -= rod('h', (ea, RD[1] - R, 0), 200, PIN) - box(0, 99, 0, 99, EH[0] + 10, EH[1] - 10)
door -= ball((EX[1] - 3, RD[1] + .6, 70), 1.5)
DOORS['20-door-E'] = ('h', (ea, RD[1] - R, 0), 90)
part('20-door-E', door, lambda m: m.rotate([90, 0, 0]), 'inside down')
arch = [(84, 53.3), (84, 69.8), (88.2, 74.2), (88.2, 79.8), (91.8, 86.4)]
inner = union(*(Manifold.batch_hull([rod('x', (RX[0] + 2.4, *p), RX[1] - RX[0] - 4.8, .8) for p in pair]) for pair in zip(arch, arch[1:]))) ^ box(0, 99, 0, 99, 53.2, 99)
part('21-inner-box-N', inner, lambda m: m.rotate([0, 90, 0]), 'on its side')

# ---------------------------------------------------------------- the hidden player
SLIM = .85
P1 = dict(hip=(7.4, 22.6, 8.6), chest=(18.4, 23, 19.2), head=(29.6, 22.4, 22.4), elbowL=(27, 17.8, 17), handL=(32, 19, 15.6), elbowR=(25, 27, 17), handR=(30.6, 25.4, 15.2))
P2 = dict(hip=(7.4, 22.6, 8.6), chest=(7.4, 22, 20.5), head=(7.4, 21, 30), elbowL=(12.6, 21, 15), handL=(9.4, 16.6, 13), elbowR=(3.6, 18.4, 15), handR=(6.6, 15.4, 14.6))
P3 = dict(hip=(19.4, 23.4, 19.8), chest=(18, 33.2, 34.2), head=(17.6, 34.2, 43.4), kneeL=(12.6, 13.4, 20.4), footL=(12.4, 18.8, 6), kneeR=(6.6, 13.8, 20), footR=(6, 19, 6), elbowL=(28, 31, 44), handL=(33.6, 20.6, 41.8), elbowR=(13.4, 26, 26.4), handR=(18.4, 20.8, 25))


def body(J, fat=0, sink=0, arm=None):
    """The player as rounded limbs; `sink` also fills the space each limb passes through when lowered.
    With arm=True only the left arm, with arm=False everything else."""
    J = {k: np.array(v, float) for k, v in J.items()}
    unit = lambda v: v / np.linalg.norm(v)
    trunk_dir = unit(J['chest'] - J['hip'])
    wide = J['elbowL'] - J['elbowR']
    wide = unit(wide - trunk_dir * wide.dot(trunk_dir))
    J['shoulderL'], J['shoulderR'] = J['chest'] + trunk_dir * 1.4 + wide * 3.6, J['chest'] + trunk_dir * 1.4 - wide * 3.6
    bones = [('hip', 'chest', 3.9, 4.4), ('chest', 'head', 1.9, 1.8), ('head', 'head', 3.5, 3.5)]
    for s in 'LR':
        bones += [(f'shoulder{s}', f'elbow{s}', 1.7, 1.45), (f'elbow{s}', f'hand{s}', 1.45, 1.35), ('chest', f'shoulder{s}', 2.2, 1.7)]
        if f'knee{s}' in J:
            J[f'hip{s}'] = J['hip'] + wide * (1.8 if s == 'L' else -1.8)
            bones += [(f'hip{s}', f'knee{s}', 2.4, 2), (f'knee{s}', f'foot{s}', 1.9, 1.7)]
    out = []
    for a, b, r, q in bones:
        if arm is not None and arm != (a in ('shoulderL', 'elbowL')):
            continue
        ends = [ball(J[a] * S, r * SLIM * S + fat), ball(J[b] * S, q * SLIM * S + fat)]
        out.append(Manifold.batch_hull(ends + [e.translate([0, 0, -sink]) for e in ends] if sink else ends))
    JOINT[:] = J['shoulderL'] * S
    return union(*out)


JOINT = [0, 0, 0]          # the left shoulder of the body made last
CUT = 7.7 * S
peg = (7.4 * S, 22.6 * S)
for name, J in (('23-player-first', P1), ('24-player-second', P2)):
    solid = (body(J) ^ box(0, 999, 0, 99, CUT + .1, 999)) - cylinder(4, 2.1).translate([*peg, CUT])
    part(name, solid, None, 'as it sits; supports')
legs = ball((*peg, 6 * S), (3.7 * S, 3.6 * S, 3.4 * S))
for d in (20.4, 24.8):
    legs += capsule(inch(8, d, 5.2), inch(25.5, d, 5), 2.1 * S, 1.9 * S) + capsule(inch(25.5, d, 5), inch(42, d, 4.6), 1.8 * S, 1.5 * S) + capsule(inch(42, d, 4.6), inch(43.6, d, 6.4), 1.5 * S)
legs = (legs ^ box(0, 999, 0, 99, BOTTOM + .3, CUT)) + cylinder(4.4, 1.85).translate([*peg, CUT - 1])
part('22-player-legs', legs, note='flat side down')
part('19-trunk', trunk - body(P3, fat=.8, sink=-90), note='as it stands')   # open for the arm that reaches into the sleeve
third, arm = body(P3, arm=False), body(P3, arm=True)
jx, jd, jh = JOINT                        # the left arm goes on last, over the table
arm_top = arm ^ box(-99, 999, -99, 999, jh, 999)
third = third + (arm - arm_top) - body(P3, fat=.15, sink=-40, arm=True) .trim_by_plane([0, 0, 1], jh) - cylinder(5, 1.65).translate([jx, jd, jh - 4.6])
a, b = (np.array(P3[q]) * S - JOINT for q in ('elbowL', 'handL'))
flat, a = np.cross(a, b) / np.linalg.norm(np.cross(a, b)), a / np.linalg.norm(a)
axes = np.array([a, np.cross(flat, a), flat])          # lays the arm on its side
lay_arm, lift_arm = (lambda m: m.transform(np.c_[axes, np.zeros(3)])), (lambda m: m.transform(np.c_[axes.T, np.zeros(3)]))
part('29-player-third-arm', flatten(arm_top + cylinder(5, 1.4).translate([jx, jd, jh - 4]), lay_arm, lift_arm, .7), lay_arm, 'on its side')
third -= box(45, 57.6, 42, 68.8, 0, FLOOR + 12.75)
third -= box(0, 999, RD[1] - T - .15, 999, 0, EH[1] + 1)      # clear of door E
third = flatten(third, lambda m: m.rotate([65, 0, 0]), lambda m: m.rotate([-65, 0, 0]), 1.2)
part('25-player-third', third, lambda m: m.rotate([65, 0, 0]), 'on its back; supports')

# ---------------------------------------------------------------- the figure
TOPH = 37.2 * S
cx, cd = 45.4, 34 * S
gown = Manifold.batch_hull([ball((x, d, h), 4.4) for x in (RX[0] + 1.4, RX[1] - 1.4) for d in (75.6, RD[1] - 1.4) for h in (54, 108)] + [ball((x, 88, 50), 4.4) for x in (29.4, 61.4)])
turk = union(gown, ball((cx, 34.6 * S, 44.8 * S), (9.8 * S, 5.6 * S, 4.8 * S)), *(ball((x * S, 33.6 * S, 42 * S), (3.4 * S, 3.6 * S, 4.4 * S)) for x in (10.6, 25.4)))
turk = turk ^ (box(0, 999, 72, 999, TOPH + .4, 999) + box(0, 999, D + .3, 999, 53.4, 999))
head = union(ball(inch(18.7, 34.4, 47.8), (2.6 * S, 2.8 * S, 2.4 * S)), ball(inch(18.7, 34.2, 51.8), (2.9 * S, 4 * S, 3.6 * S)), ball(inch(18.7, 32, 49.4), (2.4 * S, 2 * S, 1.7 * S)), capsule(inch(18.7, 30.5, 52.3), inch(18.7, 30, 51.2), .9))
head -= union(*(ball(((18.7 + s * 1.2) * S, 30.75 * S, 52.7 * S), .7) for s in (-1, 1)))
for tilt, r, t in ((17, 3.1, 1.55), (-15, 3.2, 1.5), (2, 3.4, 1.3)):
    ring = CrossSection.circle(t * S, 24).translate([r * S, 0]).revolve(48)
    head += ring.rotate([-7, tilt, 0]).translate(list(inch(18.7, 34.4, 56.4)))
head += cylinder(6 * S, 3 * S, 2.5 * S).translate(list(inch(18.7, 34.4, 55)))
sleeves = tube([inch(*p) for p in ((11, 34.6, 45), (5.4, 30.5, 42), (6.6, 25, 40), (11.4, 21.6, 39.4))], 2.1 * S) + tube([inch(*p) for p in ((25, 34.6, 45.2), (29, 29.6, 43.8), (32.4, 23, 42.6), (34.6, 18.6, 41))], 2.9 * S)
hands = ball(inch(13.4, 20.6, 38.8), (2 * S, 1.2 * S, 1.5 * S)) + ball(inch(35.6, 16.8, 40), (1.6 * S, 1.8 * S, 1.9 * S)) + ball(inch(36, 19, 38.4), (5 * S, 3.2 * S, 1.6 * S)) + ball((88.5, 40.2, 103.5), (5.2, 4.0, 3.8))
arms = (sleeves + hands) ^ box(-99, 999, 0, 999, TOPH + .3, 999)
hollow = box(RX[0] - .45, RX[1] + .45, D - .1, RD[1] + .45, 0, RH[1] + .5) + body(P3, fat=.8, sink=70) - box(0, 999, 0, D - .3, 0, TOPH)
PIPE = [inch(16.5, 20.4, 43), inch(60, 9, 37.8)]
stem = np.array(PIPE)
pipe_socket = capsule(PIPE[0], PIPE[1], 1.55)
turk = union(turk, head, arms) - hollow - pipe_socket
turk = max(turk.decompose(), key=lambda m: m.volume())
part('26-turk', turk, note='as it sits; supports under the arms')
thigh = tube([inch(*p) for p in ((29.8, 38, 23.4), (33.4, 40.5, 23.6), (35.2, 39.8, 14), (34.6, 38.8, 3))], 2.3 * S) + ball(inch(34.6, 36.6, 1.6), (1.6 * S, 3.4 * S, 1.8 * S))
thigh += tube([inch(*p) for p in ((29.8, 42, 24), (36, 44.6, 24.6), (39.6, 47, 18), (42, 48.6, 12))], 2.2 * S) + ball(inch(42.6, 51, 10.4), (1.5 * S, 3 * S, 1.6 * S))
thigh = (thigh ^ box(27.6 * S + .5, 999, 0, 999, 0, 999)) + box(72.5, 80.5, 96, 110, 53.15, 58) + box(74.0, 79.0, 97.5, 108.5, 48.6, 53.4)
thigh -= box(9 * S, 31.9 * S + .05, 0, 45.3 * S + .05, 0, 53.15) - box(73.75, 79.25, 97.25, 108.75, 48.4, 53.5)
part('27-turk-legs', thigh, note='as it sits; supports')
pipe = capsule(PIPE[0], PIPE[1], 1.2) + capsule(PIPE[1], PIPE[1] + np.array([0, 0, 5]), 2.2)
along = stem[1] - stem[0]
yaw, pitch = math.degrees(math.atan2(along[1], along[0])), math.degrees(math.asin(along[2] / np.linalg.norm(along)))
lay = lambda m: m.translate(list(-stem[0])).rotate([0, 0, -yaw]).rotate([0, pitch, 0])
unlay = lambda m: m.rotate([0, -pitch, 0]).rotate([0, 0, yaw]).translate(list(stem[0]))
part('28-pipe', unlay(lay(pipe) ^ Manifold.cube([400, 400, 400], True).translate([0, 0, 199.2])), lay, 'flat side down')

foot_h = 2.3 * S - .05
foot_solid = lambda x, d: ((ball((0, 0, 1.7), 3.2) + cylinder(1.5, 2.4).translate([0, 0, foot_h - 1.5])) ^ box(-9, 9, -9, 9, 0, foot_h)) + cylinder(1.5, 1.45).translate([0, 0, foot_h - .2])
part('30-foot-print-4', foot_solid(0, 0).translate([*FEET[0], 0]), None, 'print four')

# Pins cut from 1.75 mm filament: where each one starts, its length, and the parts it must hold together.
PINS = [(label, axis, start, length, holds) for label, axis, start, length, holds in (
    *(('正面三扇门，上端', 'h', (DOORS[n][1][0], R, OH[1] - GAP - 9.2), 15, (n, '02-front-frame')) for n in ('03-door-A', '04-door-C-left', '05-door-C-right')),
    *(('正面三扇门，下端', 'h', (DOORS[n][1][0], R, DH[1] + .1), 12, (n, '02-front-frame')) for n in ('03-door-A', '04-door-C-left', '05-door-C-right')),
    ('后门 B', 'x', (.5, *DOORS['06-door-B'][1][1:]), 25, ('06-door-B', '01-case')),
    ('后门 D', 'x', (W - 27.3, *DOORS['07-door-D'][1][1:]), 27, ('07-door-D', '01-case')),
    ('假后壁，左端', 'x', (fx[0] - 2.4, *AXIS), 13, ('13-false-back', '12-partition')),
    ('假后壁，右端，穿出侧壁接拨杆', 'x', (fx[1] - 9.9, *AXIS), 16, ('13-false-back', '14-lever')),
    ('拨杆的插销', 'x', (W - WALL, AXIS[0], AXIS[1] - 9), 13, ('14-lever', '01-case')),
    ('躯干门 E，上端', 'h', (ea, RD[1] - R, EH[1] - GAP - 9.5), 33, ('20-door-E', '19-trunk')),
    ('躯干门 E，下端', 'h', (ea, RD[1] - R, RH[0] + .1), 9, ('20-door-E', '19-trunk')))]


# ---------------------------------------------------------------- checks
def bed(name):
    m = PRINT[name][0](PARTS[name])
    b = m.bounding_box()
    return m.translate([-b[0], -b[1], -b[2]])


def overhang(m, layer=.2):
    """Area (mm2) that starts in mid air: more than one layer of 55 degrees beyond what lies below, and bridges longer than 12 mm."""
    top = m.bounding_box()[5]
    below, worst, total, thin = m.slice(layer / 2), 0, 0, 0
    foot_area = below.area()
    z = layer * 1.5
    while z < top:
        now = m.slice(z)
        loose = (now - below.offset(layer * math.tan(math.radians(55)))).offset(-.35).offset(.35)
        a = loose.area()
        thin += (now - now.offset(-.38).offset(.58)).area()
        total += a
        worst = max(worst, a)
        below, z = now, z + layer
    return foot_area, worst, total, thin


def pose(step):
    """The parts in place at a step of the performance, 1 to 7 (see viewer.js)."""
    P = dict(PARTS)
    opened = {1: '', 2: 'AB', 3: 'A', 4: 'A', 5: 'ACD', 6: 'ACE', 7: ''}[step]
    for name, (axis, point, angle) in DOORS.items():
        if name[8:9] in opened and opened:
            P[name] = turn(P[name], axis, point, angle)
    if step in (4, 5, 6):
        P['08-drawer'] = P['08-drawer'].translate([0, -26, 0])
    for i, (x, d) in enumerate(FEET[1:], 2):
        P[f'30-foot-{i}'] = foot_solid(0, 0).translate([x, d, 0])
    up = step in (1, 2, 3, 7)
    if up:
        for n in ('13-false-back', '14-lever'):
            P[n] = turn(P[n], 'x', (0, *AXIS), -RAISED)
    keep = {'23': step in (1, 2, 3), '24': step in (4, 5, 6), '22': step < 7, '25': step == 7, '29': step == 7, '28': step < 6, '26': step != 6, '11': step != 2, '21': step < 7}
    if step in (1, 2, 3):   # the box is turned out of the way, as in Fig. 11
        P['15-box-L'] = P['15-box-L'].translate([-51.3, -55.4, 0]).rotate([0, 0, 90]).translate([64, 33, 0])
    return {n: m for n, m in P.items() if keep.get(n[:2], True)}


def clashes(P, least=.02):
    names, out = list(P), []
    boxes = {n: P[n].bounding_box() for n in names}
    for i, a in enumerate(names):
        for b in names[i + 1:]:
            p, q = boxes[a], boxes[b]
            if all(p[k] < q[k + 3] and q[k] < p[k + 3] for k in range(3)):
                v = (P[a] ^ P[b]).volume()
                if v > least:
                    out.append((a, b, round(v, 2)))
    return out


def path(name, still, move, steps, what):
    """Moves one part along a path and reports what it hits."""
    hit = {}
    for k in steps:
        m = move(PARTS[name], k)
        for n in still:
            v = (m ^ still[n]).volume()
            if v > .02:
                hit.setdefault(n, []).append((k, round(v, 2)))
    return [f'{what}: {name} hits {n} at {ks[0][0]}..{ks[-1][0]} ({max(v for _, v in ks)} mm3)' for n, ks in hit.items()]


def moving():
    """Every door through its whole swing, and the way each loose part goes in."""
    out = []
    for name, (axis, point, angle) in DOORS.items():
        still = {n: m for n, m in pose(6 if name[8] == 'E' else 5).items() if n != name}
        out += path(name, still, lambda m, k: turn(m, axis, point, angle * k / 12), range(13), 'swing')
    lift, slide = (lambda m, k: m.translate([0, 0, k])), (lambda m, k: m.translate([0, -k, 0]))
    up, along = range(0, 105, 3), range(0, 90, 3)
    rear = ('18-seat', '19-trunk', '25-player-third')
    box_up = lambda *names: {n: PARTS[n] for n in ('01-case', '02-front-frame', '09-small-floor', *names)}
    raised = lambda m, k: turn(m, 'x', (0, *AXIS), -RAISED).translate([0, 0, k])
    shut = {n: PARTS[n] for n in ('03-door-A', '04-door-C-left', '05-door-C-right')}
    out += path('09-small-floor', {'01-case': PARTS['01-case']}, slide, along, 'put in from the front')
    out += path('01-case', {'02-front-frame': PARTS['02-front-frame'], **shut}, lambda m, k: m.translate([0, k, 0]) , along, 'join')
    out += path('09-small-floor', {'02-front-frame': PARTS['02-front-frame'], **shut}, lambda m, k: m.translate([0, k, 0]), along, 'join')
    out += path('18-seat', box_up('22-player-legs'), lambda m, k: m.translate([0, k, 0]), along, 'push in from behind')
    out += path('15-box-L', box_up(), lift, up, 'lower') + path('16-box-M', box_up(), lift, up, 'lower')
    out += path('08-drawer', box_up('22-player-legs'), slide, along, 'pull')
    out += path('22-player-legs', box_up('12-partition', '13-false-back'), slide, along, 'push in from the front')
    out += path('24-player-second', box_up('22-player-legs', '10-machinery-H', '18-seat', '19-trunk'), lift, up, 'lower')
    out += path('23-player-first', box_up('22-player-legs', '10-machinery-H', '18-seat', '19-trunk'), lift, up, 'lower')
    out += path('25-player-third', box_up('10-machinery-H', '11-screen-I', '15-box-L', '18-seat', '19-trunk'), lift, up, 'lower')
    for who in ('23-player-first', '24-player-second', '25-player-third'):
        rest = box_up(who, '10-machinery-H', '18-seat', '19-trunk')
        out += path('12-partition', rest, lift, up, 'lower')
        out += path('13-false-back', rest | {'12-partition': PARTS['12-partition']}, lift if '24' in who else raised, up, 'lower')
    out += path('17-table', box_up('12-partition', '14-lever', *rear), lift, up, 'lower')
    out += path('29-player-third-arm', box_up('17-table', *rear), lift, up, 'lower')
    out += path('10-machinery-H', box_up(), lift, up, 'lower') + path('11-screen-I', box_up('24-player-second'), lift, up, 'lower')
    out += path('26-turk', {n: PARTS[n] for n in ('17-table', '18-seat', '19-trunk', '20-door-E', '25-player-third', '27-turk-legs', '29-player-third-arm')}, lift, up, 'lower')
    out += path('27-turk-legs', {n: PARTS[n] for n in ('18-seat', '19-trunk', '26-turk')}, lift, up, 'lower')
    pdir = (stem[1] - stem[0]) / np.linalg.norm(stem[1] - stem[0])
    out += path('28-pipe', {'26-turk': PARTS['26-turk']}, lambda m, k: m.translate(list(pdir * k)), range(0, 80, 4), 'slide into hand')
    out += path('21-inner-box-N', {n: PARTS[n] for n in ('18-seat', '19-trunk')}, lift, up, 'lower')
    return out


def pins():
    """Every pin fits its holes, stays covered, and reaches at least 1.8 mm into both parts."""
    out, whole = [], pose(1) | {n: PARTS[n] for n in ('13-false-back', '14-lever')} | {n: PARTS[n] for n in DOORS}
    for label, axis, start, length, holds in PINS:
        for n, m in whole.items():
            v = (rod(axis, start, length, .875) ^ m).volume()
            if v > .02:
                out.append(f'pin {label}: hits {n} ({v:.2f} mm3)')
        for n in holds:
            sleeve = (rod(axis, start, length, 1.3) - rod(axis, start, length, 1.1)) ^ PARTS[n]
            b = sleeve.bounding_box() if sleeve.volume() > .01 else (0,) * 6
            reach = b[3] - b[0] if axis == 'x' else b[5] - b[2]
            if reach < 1.8:
                out.append(f'pin {label}: only {reach:.1f} mm inside {n}')
    return out


def stl(m):
    mesh = m.to_mesh()
    v, t = np.asarray(mesh.vert_properties)[:, :3], np.asarray(mesh.tri_verts)
    tri = v[t].astype('<f4')
    n = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
    rec = np.zeros(len(t), dtype=[('n', '<f4', 3), ('v', '<f4', (3, 3)), ('a', '<u2')])
    rec['n'], rec['v'] = n, tri
    return b'willis chess automaton 1:10'.ljust(80) + np.uint32(len(t)).tobytes() + rec.tobytes()


README = '''自动下棋机，1:10 打印套件
按罗伯特·威利斯《自动下棋机解析》（1821 年）的图版重建。
说明和组装步骤：https://yuhangzang.github.io/zh/translations/willis-chess-player-1821/cabinet/#print-kit

STL 的单位是毫米，都已转到适合打印的方向，不要缩放。
30-foot-print-4 打印四个，其余各打印一个。
需要支撑的：13 和 19（只在门洞下面）、23、24、25、26、27。
铰链用 1.75 毫米耗材剪成的销子，长度（毫米）：
{pins}
'''


def pack():
    files = {'README.txt': README.format(pins='\n'.join(f'  {k}：{n} 根，每根 {mm}' for (k, mm), n in Counter((p[0], p[3]) for p in PINS).items())).encode()}
    files |= {f'{n}.stl': stl(bed(n)) for n in sorted(PARTS)}
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for n, data in files.items():
            z.writestr(zipfile.ZipInfo('willis-chess-automaton/' + n, (2026, 1, 1, 0, 0, 0)), data, zipfile.ZIP_DEFLATED)
    ZIP.write_bytes(out.getvalue())
    volume = sum(PARTS[n].volume() * (4 if n.startswith('30') else 1) for n in PARTS) / 1000
    print(f'{ZIP.name}: {len(files) - 1} parts, {len(out.getvalue()) / 1024:.0f} KB, {volume:.0f} cm3 of solid')


def main():
    problems = []
    print(f'{"part":22}{"size (mm)":>22}{"cm3":>7}{"pieces":>8}{"on bed":>8}{"loose":>8}{"total":>8}{"thin":>7}')
    for name in sorted(PARTS):
        m = bed(name)
        PARTS[name] = PARTS[name].simplify(.005)
        size, pieces = m.bounding_box()[3:], len(m.decompose())
        foot_area, worst, total, thin = overhang(m)
        print(f'{name:22}{" x ".join(f"{k:.1f}" for k in size):>22}{m.volume() / 1000:7.1f}{pieces:8}{foot_area:8.0f}{worst:8.1f}{total:8.0f}{thin:7.1f}  {PRINT[name][1]}')
        if pieces != 1 or m.volume() <= 0 or m.status() != Error.NoError:
            problems.append(f'{name}: {pieces} pieces, {m.status()}')
        if foot_area < 14:
            problems.append(f'{name}: only {foot_area:.1f} mm2 on the bed')
        if max(size[:2]) > 178 or size[2] > 178:
            problems.append(f'{name}: larger than a 180 mm printer')
    for step in range(1, 8):
        for c in clashes(pose(step)):
            problems.append(f'step {step}: {c[0]} and {c[1]} overlap by {c[2]} mm3')
    problems += moving() + pins()
    free = [a for a in range(0, 70) if not clashes({n: (turn(PARTS[n], 'x', (0, *AXIS), -a) if n == '13-false-back' else PARTS[n]) for n in ('01-case', '12-partition', '13-false-back', '16-box-M', '17-table')})]
    print('false back turns freely from', free[0] if free else None, 'to', free[-1] if free else None)
    if '--draft' in sys.argv:            # the parts in place at each step, to look at or to render
        out = pathlib.Path(sys.argv[sys.argv.index('--draft') + 1])
        (out / 'parts').mkdir(parents=True, exist_ok=True)
        for n, m in PARTS.items():
            (out / 'parts' / f'{n}.stl').write_bytes(stl(m))
        for step in range(1, 8):
            for n, m in pose(step).items():
                (out / f'step{step}').mkdir(exist_ok=True)
                (out / f'step{step}' / f'{n}.stl').write_bytes(stl(m))
    if not problems:
        pack()
    print('\n'.join(problems) or 'all checks passed')
    return problems


if __name__ == '__main__':
    raise SystemExit(1 if main() else 0)
