# Renders the exploded view of the printable kit with Blender (Cycles):
#   uv run scripts/willis-cabinet-print.py --draft DIR
#   blender -b --python-exit-code 1 -P scripts/willis-cabinet-print-render.py -- DIR
import glob
import os
import sys

import bpy
from mathutils import Vector

DRAFT = sys.argv[sys.argv.index('--') + 1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'static', 'imgs', 'translation', 'willis', 'cabinet-print.webp')
# How far each part is moved from its place (mm), and where its number goes.
MOVE = {1: (0, 0, 0), 2: (0, -75, 0), 3: (-8, -112, 0), 4: (0, -112, 0), 5: (8, -112, 0), 6: (-66, 0, -14), 7: (50, 40, 14), 8: (0, -140, -8),
        9: (0, 0, 78), 10: (-14, -8, 84), 11: (-34, 22, 108), 12: (0, 0, 76), 13: (10, 0, 80), 14: (40, 0, 66), 15: (0, 0, 0), 16: (0, 0, 0),
        17: (0, 0, 176), 18: (-10, 135, 8), 19: (-30, 130, 96), 20: (-52, 160, 96), 21: (36, 150, 110), 26: (0, 40, 212), 28: (34, -4, 226), 30: (-14, 0, -20)}
# The hidden player and the legs of the figure stand to the right.
ROW = {22: (150, -150, -10), 23: (170, -110, 10), 24: (292, -84, 6), 25: (220, -10, 74), 29: (262, -30, 40), 27: (212, 0, 190)}
NUDGE = {1: (0, -40), 2: (0, -76), 15: (0, 9), 16: (12, 9), 17: (22, -44), 9: (0, -10), 8: (0, -18)}   # numbers that would fall on another part
COLOR = dict(wood=(.58, .33, .13), brass=(.62, .4, .07), turk=(.72, .78, .8), player=(.7, .12, .06))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
mats = {}
for name, color in COLOR.items():
    mats[name] = bpy.data.materials.new(name)
    mats[name].use_nodes = True
    mats[name].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*color, 1)
    mats[name].node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = .6
ink = bpy.data.materials.new('ink')
ink.use_nodes = True
ink.node_tree.nodes.clear()
glow, end = ink.node_tree.nodes.new('ShaderNodeEmission'), ink.node_tree.nodes.new('ShaderNodeOutputMaterial')
glow.inputs['Color'].default_value = (.03, .1, .2, 1)
ink.node_tree.links.new(glow.outputs[0], end.inputs[0])

lens = bpy.data.cameras.new('camera')
lens.type, lens.ortho_scale, lens.clip_end = 'ORTHO', 520, 5000
camera = bpy.data.objects.new('camera', lens)
camera.location = (-420, -1000, 620)
scene.collection.objects.link(camera)
target = Vector((112, -20, 172))
camera.rotation_euler = (target - camera.location).to_track_quat('-Z', 'Y').to_euler()
scene.camera = camera
bpy.context.view_layer.update()
side, up, toward = (camera.matrix_world.to_quaternion() @ Vector(v) for v in ((1, 0, 0), (0, 1, 0), (0, 0, 1)))

for path in sorted(glob.glob(os.path.join(DRAFT, 'parts', '*.stl'))):
    name = os.path.basename(path)[:-4]
    n = int(name[:2])
    bpy.ops.wm.stl_import(filepath=path)
    obj = bpy.context.object
    obj.data.materials.append(mats['player' if 'player' in name else 'turk' if 'turk' in name else 'brass' if n in (10, 13, 14) else 'wood'])
    obj.location = MOVE.get(n) or ROW[n]
    bpy.context.view_layer.update()
    corners = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    # Beside the part, at its left edge as the camera sees it.
    left = min(corners, key=lambda c: c.dot(side)).dot(side)
    high = max(c.dot(up) for c in corners)
    words = bpy.data.curves.new('label', 'FONT')
    words.body, words.size, words.align_x = str(n), 10, 'RIGHT'
    words.materials.append(ink)
    label = bpy.data.objects.new('label', words)
    dx, dy = NUDGE.get(n, (0, 0))
    left, high = left + dx, high + dy
    label.location = side * (left - 1.5) + up * (high - 9) + toward * 400
    label.rotation_euler = camera.rotation_euler
    label.visible_shadow = False
    scene.collection.objects.link(label)

for spot, power, size in (((-350, -500, 700), 4.2e6, 300), ((600, -300, 400), 1.2e6, 400)):
    light = bpy.data.lights.new('light', 'AREA')
    light.energy, light.size = power, size
    lamp = bpy.data.objects.new('light', light)
    lamp.location = spot
    lamp.rotation_euler = (target - lamp.location).to_track_quat('-Z', 'Y').to_euler()
    scene.collection.objects.link(lamp)
scene.world = bpy.data.worlds.new('world')
scene.world.use_nodes = True
scene.world.node_tree.nodes['Background'].inputs['Color'].default_value = (1, .97, .9, 1)
scene.world.node_tree.nodes['Background'].inputs['Strength'].default_value = .45
render = scene.render
render.engine = 'CYCLES'
QUICK = '--quick' in sys.argv        # a small picture, to look at the arrangement
scene.cycles.samples = 8 if QUICK else 48
scene.cycles.use_denoising = True
scene.view_settings.view_transform = 'Standard'
render.film_transparent = True
render.resolution_x, render.resolution_y, render.resolution_percentage = 1400, 1260, 60 if QUICK else 100
render.image_settings.file_format, render.image_settings.color_mode, render.image_settings.quality = 'WEBP', 'RGBA', 86
render.filepath = os.path.join(DRAFT, 'quick.webp') if QUICK else OUT
bpy.ops.render.render(write_still=True)
