# Renders the picture of the 3D cabinet from cabinet-3d.glb with Blender (Cycles):
#   blender -b --python-exit-code 1 -P scripts/willis-cabinet-render.py
# The front boards, the doors and the machinery are left out, as in Fig. 9, to show the hidden player in the second position.
import math
import os

import bpy
from mathutils import Vector

HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'static', 'imgs', 'translation', 'willis')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(HERE, 'cabinet-3d.glb'))
scene = bpy.context.scene
for obj in list(scene.objects):
    if obj.name.startswith(('Front frame', 'A: ', 'C: ', 'Moulding, front', 'H: ', 'I: ', 'Frame of screen I')):
        for child in [obj, *obj.children_recursive]:
            child.hide_render = True

for mat in bpy.data.materials:   # a little grain on the wood
    if mat.name.split('.')[0] in ('wood', 'trim', 'box') and mat.use_nodes:
        nodes, links = mat.node_tree.nodes, mat.node_tree.links
        bsdf = next(n for n in nodes if n.type == 'BSDF_PRINCIPLED')
        color = tuple(bsdf.inputs['Base Color'].default_value)
        where, stretch, noise, ramp = (nodes.new(t) for t in ('ShaderNodeTexCoord', 'ShaderNodeMapping', 'ShaderNodeTexNoise', 'ShaderNodeValToRGB'))
        stretch.inputs['Scale'].default_value = (2, 26, 26)
        noise.inputs['Scale'].default_value, noise.inputs['Detail'].default_value = 3, 8
        ramp.color_ramp.elements[0].color = (*[c * .62 for c in color[:3]], 1)
        ramp.color_ramp.elements[1].color = (*[min(1, c * 1.2) for c in color[:3]], 1)
        links.new(where.outputs['Object'], stretch.inputs['Vector'])
        links.new(stretch.outputs['Vector'], noise.inputs['Vector'])
        links.new(noise.outputs['Fac'], ramp.inputs['Fac'])
        links.new(ramp.outputs['Color'], bsdf.inputs['Base Color'])


def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat('-Z', 'Y').to_euler()


bpy.ops.mesh.primitive_plane_add(size=60)
bpy.context.object.is_shadow_catcher = True
paper = bpy.data.materials.new('paper')
paper.use_nodes = True
paper.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.93, .88, .78, 1)
paper.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 1
bpy.context.object.data.materials.append(paper)
for spot, power, size in (((-2.6, -3.4, 3.6), 190, 1.6), ((3.4, -2.6, 2.2), 60, 2.4), ((1.5, 3, 3), 70, 2)):
    light = bpy.data.lights.new('light', 'AREA')
    light.energy, light.size = power, size
    lamp = bpy.data.objects.new('light', light)
    lamp.location = spot
    scene.collection.objects.link(lamp)
    aim(lamp, (0, 0, .6))
scene.world = bpy.data.worlds.new('world')
scene.world.use_nodes = True
scene.world.node_tree.nodes['Background'].inputs['Color'].default_value = (1, .96, .88, 1)
scene.world.node_tree.nodes['Background'].inputs['Strength'].default_value = .55

lens = bpy.data.cameras.new('camera')
lens.lens = 62
camera = bpy.data.objects.new('camera', lens)
camera.location = (-1.45, -4.35, 1.6)
scene.collection.objects.link(camera)
aim(camera, (.05, 0, .7))
scene.camera = camera
render = scene.render
render.engine = 'CYCLES'
scene.cycles.samples = 64
render.film_transparent = True   # the page puts the paper behind it
scene.cycles.use_denoising = True
scene.view_settings.view_transform = 'Standard'
render.resolution_x, render.resolution_y = 1200, 900
render.image_settings.file_format = 'WEBP'
render.image_settings.color_mode = 'RGBA'
render.image_settings.quality = 86
render.filepath = os.path.join(HERE, 'cabinet-3d.webp')
bpy.ops.render.render(write_still=True)
