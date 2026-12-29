import { asset } from "../lib/asset";

export interface DevProject {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  codeSnippet: string;
  metrics: { label: string; value: string; percent: number }[];
  architecture: string[];
  repoUrl: string;
  file: string;
  lang: string;
  tree: string[];
}

export interface VisualProject {
  id: string;
  title: string;
  category: string;
  engine: string;
  resolution: string;
  polycount: string;
  renderTime: string;
  description: string;
  accent: string;
  image: string;
  wireImage?: string;
}

export const DEV_PROJECTS: DevProject[] = [
  {
    id: "rust-cad-engine",
    title: "MOTOR 3D RUST / CAD-BIM",
    subtitle: "Renderizado en tiempo real con wgpu y shaders WGSL",
    stack: ["Rust", "wgpu", "WGSL", "WASM"],
    codeSnippet: `// Pipeline PBR + Wireframe overlay en wgpu
pub fn render_pass(&mut self, encoder: &mut CommandEncoder) {
    let mut pass = encoder.begin_render_pass(&RenderPassDescriptor {
        label: Some("CyberCore PBR Pass"),
        color_attachments: &[Some(self.surface_attachment())],
        depth_stencil_attachment: Some(self.depth_buffer()),
        ..Default::default()
    });
    pass.set_pipeline(&self.pbr_pipeline);
    pass.set_bind_group(0, &self.camera_bind_group, &[]);
    pass.draw_indexed(0..self.mesh.indices_len, 0, 0..1);
}`,
    metrics: [
      { label: "Frame Time (1440p)", value: "4.2 ms / 238 FPS", percent: 94 },
      { label: "Uso de Memoria", value: "38 MB Zero-Copy", percent: 88 },
      { label: "Draw Calls Batching", value: "Instanced GPU", percent: 91 },
    ],
    architecture: [
      "Parser glTF / DWG -> Buffers alineados en memoria",
      "Uniform Buffers -> Cámara orbital + luces PBR",
      "Shaders WGSL -> Iluminación + modo Wireframe",
      "Target nativo (Windows/Vulkan) + WASM (WebGPU)",
    ],
    repoUrl: "#contacto",
    file: "render_pass.rs",
    lang: "Rust",
    tree: ["src/", "  main.rs", "  renderer/", "    render_pass.rs", "    pipeline.rs", "  shaders/", "    pbr.wgsl", "Cargo.toml"],
  },
  {
    id: "vr-walkthrough-web",
    title: "VISOR VR ARQUITECTÓNICO",
    subtitle: "Recorridos 360° interactivos para navegador y Oculus",
    stack: ["TypeScript", "WebXR", "Three.js", "React"],
    codeSnippet: `// Hotspots espaciales sincronizados con sesión WebXR
export function teleportToNode(rig: Group, node: TourNode) {
  const target = new Vector3(...node.position);
  gsap.to(rig.position, {
    x: target.x,
    y: target.y,
    z: target.z,
    duration: 0.85,
    ease: "power3.inOut",
  });
}`,
    metrics: [
      { label: "Estabilidad en Oculus", value: "72-90 FPS estables", percent: 92 },
      { label: "Carga de Panoramas", value: "KTX2 + Lazy Stream", percent: 86 },
      { label: "Latencia de Interacción", value: "< 12 ms", percent: 95 },
    ],
    architecture: [
      "Renders equirectangulares 8K -> Compresión progresiva",
      "Grafo de nodos -> Transiciones con fade espacial",
      "Soporte híbrido -> Mouse, Touch y controles VR",
      "Despliegue estático optimizado en CDN",
    ],
    repoUrl: "#contacto",
    file: "teleport.ts",
    lang: "TypeScript",
    tree: ["src/", "  xr/", "    session.ts", "    teleport.ts", "  tour/", "    nodes.json", "  App.tsx", "package.json"],
  },
  {
    id: "brand-express-app",
    title: "PLATAFORMA WEB & PRESENCIA DIGITAL",
    subtitle: "Apps dinámicas con Astro, React, Next.js y APIs rápidas",
    stack: ["Astro", "Next.js", "Tailwind", "Supabase"],
    codeSnippet: `// Generación dinámica de assets y estado reactivo
export async function syncWorkspace(projectId: string) {
  const { data, error } = await supabase
    .from("brand_kits")
    .select("palette, svg_logo, qr_vcard")
    .eq("id", projectId)
    .single();
  if (error) throw new Error(error.message);
  return data;
}`,
    metrics: [
      { label: "Lighthouse Performance", value: "99 / 100", percent: 99 },
      { label: "First Contentful Paint", value: "0.4 s", percent: 96 },
      { label: "Responsive Mobile-First", value: "100% Adaptativo", percent: 100 },
    ],
    architecture: [
      "Islas interactivas -> Cero JS innecesario en el cliente",
      "API REST / Edge -> Persistencia en PostgreSQL",
      "Exportación vectorial -> SVG + tarjetas QR listas",
      "Animaciones aceleradas por GPU (transform / opacity)",
    ],
    repoUrl: "#contacto",
    file: "workspace.ts",
    lang: "TypeScript",
    tree: ["src/", "  pages/", "    index.astro", "  lib/", "    workspace.ts", "    supabase.ts", "  components/", "astro.config.mjs"],
  },
];

export const VISUAL_PROJECTS: VisualProject[] = [
  {
    id: "bio-ruins-render",
    title: "RECORRIDO VR & RENDER FOTORREALISTA",
    category: "ARQUITECTURA / ENTORNOS 3D",
    engine: "Blender Cycles + D5 Render",
    resolution: "3840 × 2160 (4K PBR)",
    polycount: "2.4M Tris (Instanced Foliage)",
    renderTime: "1m 42s (RTX Raytracing)",
    description:
      "Escena de arquitectura brutalista invadida por vegetación orgánica con iluminación volumétrica en tiempo real y exportación optimizada para recorridos inmersivos.",
    accent: "#b9e05a",
    image: asset("img/vis-ruins-render.webp"),
    wireImage: asset("img/vis-ruins-wire.webp"),
  },
  {
    id: "interior-archviz",
    title: "VISUALIZACIÓN ARQUITECTÓNICA RESIDENCIAL",
    category: "PLANIMETRÍA 2D + MODELADO 3D",
    engine: "SketchUp + V-Ray / Enscape",
    resolution: "4K + Panoramas 360°",
    polycount: "1.8M Tris",
    renderTime: "Tiempo real + Postpro Affinity",
    description:
      "Desarrollo integral desde planos técnicos 2D hasta modelado detallado, materiales físicamente correctos y recorrido virtual para aprobación de clientes.",
    accent: "#4fe0c0",
    image: asset("img/vis-interior-render.webp"),
    wireImage: asset("img/vis-interior-wire.webp"),
  },
  {
    id: "cyber-branding-3d",
    title: "IDENTIDAD VISUAL & LOGOS 3D",
    category: "DISEÑO GRÁFICO / MOTION",
    engine: "Blender + DaVinci Resolve",
    resolution: "4K 60fps + Pack Vectorial",
    polycount: "320K Tris (SubD)",
    renderTime: "Cycles + Compositing",
    description:
      "Diseño de marcas con piezas tridimensionales, shaders metálicos/orgánicos, piezas publicitarias y videos promocionales integrados con entornos 3D.",
    accent: "#f2a93b",
    image: asset("img/vis-brand-render.webp"),
    wireImage: asset("img/vis-brand-wire.webp"),
  },
];