/**
 * /llms.txt — resumen del perfil para agentes de IA y buscadores con LLM
 * (formato https://llmstxt.org).
 *
 * Se genera desde src/data en cada build, igual que la web y los PDF, así
 * que nunca hay que editarlo a mano. Va en inglés porque es el idioma que
 * mejor procesan los agentes de selección; enlaza también la versión en español.
 */
import type { APIRoute } from 'astro';
import { getPerfil } from '@/data/perfil';
import { getExperiencia, getMetricas } from '@/data/experiencia';
import { getProyectos, getProyectosPersonales } from '@/data/proyectos';
import { getStack } from '@/data/stack';

export const GET: APIRoute = () => {
  const perfil = getPerfil('en');
  const experiencia = getExperiencia('en');
  const proyectos = getProyectos('en');
  const personales = getProyectosPersonales('en');
  const stack = getStack('en');
  const [anios] = getMetricas('en');
  const sitio = perfil.sitio;

  const lineas: string[] = [];
  const add = (...l: string[]) => lineas.push(...l);

  add(
    `# ${perfil.nombre}`,
    '',
    `> ${perfil.rol} based in ${perfil.ubicacion}. ${perfil.claim} ` +
      `${perfil.disponibilidad} (${perfil.modalidad.toLowerCase()}).`,
    '',
    'This file is generated from the same data as the website and the CV, so it is always up to date.',
    '',
    '## Summary',
    '',
    ...perfil.resumenCv.flatMap((p) => [p, '']),
    '## Key facts',
    '',
    `- **Target roles**: ${perfil.puestosObjetivo.join(', ')}`,
    `- **Experience**: ${anios.valor} ${anios.unidad} ${anios.etiqueta}`,
    `- **Location**: ${perfil.ubicacion}`,
    `- **Work authorization**: ${perfil.permiso}`,
    `- **Availability**: ${perfil.disponibilidad} · ${perfil.modalidad}`,
    `- **Languages**: ${perfil.idiomas.map((i) => `${i.idioma} (${i.nivel})`).join(', ')}`,
    `- **Education**: ${perfil.formacion}`,
    '',
    '## Experience',
    '',
  );

  for (const puesto of experiencia) {
    add(
      `### ${puesto.cargo} — ${puesto.empresa}`,
      '',
      `${puesto.periodo} · ${puesto.ubicacion}`,
      '',
      ...puesto.logros.map((l) => `- ${l}`),
      '',
      `Technologies: ${puesto.tecnologias.join(', ')}`,
      '',
    );
  }

  add('## Skills', '', ...stack.map((g) => `- **${g.categoria}**: ${g.items.join(', ')}`), '');

  add(
    '## Case studies',
    '',
    ...proyectos.map((p) => `- [${p.titulo}](${sitio}/en/proyectos/${p.slug}): ${p.gancho}`),
    '',
    '## Personal projects',
    '',
    ...personales.map((p) => {
      const url = p.enlaces[0]?.url;
      const nombre = url ? `[${p.nombre}](${url})` : p.nombre;
      return `- ${nombre}: ${p.resumen} ${p.tecnologias.join(', ')}. Status: ${p.estado}.`;
    }),
    '',
    '## CV',
    '',
    `- [CV (PDF, English)](${sitio}${perfil.cvPdf})`,
    `- [CV (PDF, Spanish)](${sitio}${getPerfil('es').cvPdf})`,
    `- [CV (web, English)](${sitio}/en/cv)`,
    `- [CV (web, Spanish)](${sitio}/cv)`,
    '',
    '## Contact',
    '',
    `- [Email](mailto:${perfil.email})`,
    `- [LinkedIn](${perfil.linkedin})`,
    `- [GitHub](${perfil.github})`,
    `- [Website](${sitio}/en)`,
    '',
  );

  return new Response(lineas.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
