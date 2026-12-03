'use strict';
// Notas de la pizarra: un título de más de 120 caracteres es válido (la lista solo muestra el principio); solo se rechaza lo que de verdad se pasa del tope
module.exports = async ({ req, prueba, igual, cierto }) => {
  await prueba('pizarra: un título largo se guarda entero (con el título de lista recortado)', async () => {
    const t = 'Título largo de prueba '.repeat(10);          // 230 caracteres
    const r = await req('POST', '/api/creativos/pizarra', { titulo: t, tituloHtml: `<strong>${t}</strong>`, contenido: '<div>hola</div>', color: 'amarillo' });
    igual(r.s, 201); igual(r.j.item.titulo.length, 120, 'título plano recortado para listas'); cierto(r.j.item.tituloHtml.includes(t), 'el título con formato, entero');
    await req('DELETE', '/api/creativos/pizarra/' + r.j.item.id);
  });
  await prueba('pizarra: lo que supera el tope se rechaza con un mensaje que dice qué sobra', async () => {
    const mal = await req('POST', '/api/creativos/pizarra', { titulo: 'x', tituloHtml: 'x'.repeat(8001), contenido: '', color: 'rosa' });
    igual(mal.s, 400); cierto(/título es demasiado largo/.test(mal.j.error), mal.j.error);
    const mal2 = await req('POST', '/api/creativos/pizarra', { titulo: 'x', contenido: 'x'.repeat(100001), color: 'rosa' });
    igual(mal2.s, 400); cierto(/nota es demasiado larga/.test(mal2.j.error), mal2.j.error);
    const bien = await req('POST', '/api/creativos/pizarra', { titulo: 'x', contenido: 'x'.repeat(100000), color: 'rosa' });
    igual(bien.s, 201, 'justo en el tope entra'); await req('DELETE', '/api/creativos/pizarra/' + bien.j.item.id);
  });
};
